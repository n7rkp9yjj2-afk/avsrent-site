"""Deploy the site to OVH over SFTP. Called by .github/workflows/deploy.yml.

Nothing outside the file list is ever touched, and no site file is deleted.
The repository and its Actions logs are public: never print credentials or
the names of files that exist only on the server.
"""
import hashlib
import io
import json
import os
import posixpath
import re
import stat
import subprocess
import sys
import time
import uuid

import paramiko

BACKUP_ROOT = "avsrent-backups"
# Hashes of the site files as the last deploy left them.
STATE = f"{BACKUP_ROOT}/last-deploy.json"
BACKUP_ID = re.compile(r"\d{8}-\d{6}-\d+")
# index.html of the August 2026 site. Deploying it would undo the December redesign.
OUTDATED_INDEX = "69395e8bfd7b4c958473d93cc0112a644b7a618eb029aa8ced3515b43009ed74"
SKIP_FOLDERS = ("tools", "design-mockup")
SKIP_SUFFIXES = (".md", ".py", ".ps1", ".sh", ".bat", ".cmd", ".log")


class DeployError(Exception):
    pass


def need(name):
    value = os.environ.get(name, "").strip()
    if not value:
        raise DeployError(f"{name} is not set, see .github/deploy/README.md")
    return value


def is_site_file(path):
    parts = path.split("/")
    if any(p.startswith(".") and p not in (".htaccess", ".well-known") for p in parts):
        return False
    if len(parts) > 1 and parts[0] in SKIP_FOLDERS:
        return False
    return not path.lower().endswith(SKIP_SUFFIXES)


def local_files():
    listing = subprocess.run(
        ["git", "ls-files", "-s", "-z"], check=True, capture_output=True, text=True
    ).stdout
    files = {}
    for entry in filter(None, listing.split("\0")):
        meta, path = entry.split("\t", 1)
        if meta.startswith("100") and is_site_file(path):
            with open(path, "rb") as fh:
                files[path] = fh.read()
    if "index.html" not in files:
        raise DeployError("index.html is missing from the repository")
    return files


def connect():
    host, user, password = need("SFTP_HOST"), need("SFTP_USER"), need("SFTP_PASSWORD")
    client = paramiko.SSHClient()
    client.set_missing_host_key_policy(paramiko.RejectPolicy())
    keys = client.get_host_keys()
    for line in need("SFTP_KNOWN_HOSTS").splitlines():
        if line.strip() and not line.startswith("#"):
            entry = paramiko.hostkeys.HostKeyEntry.from_line(line.strip())
            if entry is None:
                raise DeployError("SFTP_KNOWN_HOSTS has a line that is not a host key")
            for name in entry.hostnames:
                keys.add(name, entry.key.get_name(), entry.key)
    if keys.lookup(host) is None:
        raise DeployError("SFTP_KNOWN_HOSTS has no key for the host in SFTP_HOST")
    client.connect(
        host, port=22, username=user, password=password,
        allow_agent=False, look_for_keys=False, timeout=30,
    )
    return client


def read(sftp, path):
    """Return the file's bytes, or None if it does not exist."""
    try:
        with sftp.open(path, "rb") as fh:
            fh.prefetch()
            return fh.read()
    except FileNotFoundError:
        return None


def make_dirs(sftp, path):
    current = ""
    for part in path.split("/"):
        current = posixpath.join(current, part)
        try:
            sftp.stat(current)
        except FileNotFoundError:
            sftp.mkdir(current)


def write(sftp, path, data):
    """Upload beside the target, check the bytes, then swap it in."""
    parent = posixpath.dirname(path)
    if parent:
        make_dirs(sftp, parent)
    temp = posixpath.join(parent, f".upload-{uuid.uuid4().hex}")
    try:
        sftp.putfo(io.BytesIO(data), temp)
        if read(sftp, temp) != data:
            raise DeployError(f"{path}: the uploaded copy does not match")
        try:
            sftp.posix_rename(temp, path)
        except FileNotFoundError:
            raise
        except OSError:
            # The server has no atomic rename: overwrite in place.
            sftp.putfo(io.BytesIO(data), path)
            if read(sftp, path) != data:
                raise DeployError(f"{path}: the uploaded copy does not match")
    finally:
        try:
            sftp.remove(temp)
        except OSError:
            pass


def digest(data):
    return hashlib.sha256(data).hexdigest()


def load_state(sftp):
    raw = read(sftp, STATE)
    return None if raw is None else json.loads(raw)


def same(old, new):
    if old == new:
        return True
    # The live files were uploaded from Windows: ignore CRLF/LF differences in text.
    if b"\0" in old or b"\0" in new:
        return False
    return old.replace(b"\r\n", b"\n") == new.replace(b"\r\n", b"\n")


def upload_order(path):
    """Images and styles first, then pages, then .htaccess."""
    if path.endswith(".htaccess"):
        return 2, path
    return int(path.endswith((".html", ".php"))), path


def load_backup(sftp, backup_id):
    if not BACKUP_ID.fullmatch(backup_id):
        raise DeployError("backup_id must look like 20261226-101500-7")
    root = posixpath.join(BACKUP_ROOT, backup_id)
    if read(sftp, posixpath.join(root, "COMPLETE")) is None:
        raise DeployError(f"there is no complete backup {backup_id}")
    files = {}

    def walk(rel):
        for item in sftp.listdir_attr(posixpath.join(root, "files", rel)):
            child = posixpath.join(rel, item.filename)
            if stat.S_ISDIR(item.st_mode):
                walk(child)
            else:
                files[child] = read(sftp, posixpath.join(root, "files", child))

    walk("")
    return files


def run():
    action = need("ACTION")
    if action not in ("dry-run", "deploy", "auto", "rollback-dry-run", "rollback"):
        raise DeployError("unknown action")
    remote = posixpath.normpath(need("REMOTE_DIR"))
    if remote.startswith(("/", ".")):
        raise DeployError("REMOTE_DIR must be a folder inside the FTP home, such as www")
    if remote.split("/")[0] == BACKUP_ROOT:
        raise DeployError(f"REMOTE_DIR must not be {BACKUP_ROOT}")
    if action == "auto" and not os.environ.get("SFTP_PASSWORD"):
        print("::warning::Automatic deploy is not set up yet: no secrets. Nothing was uploaded.")
        return
    rollback = action.startswith("rollback")
    dry = action.endswith("dry-run")

    files = {}
    if not rollback:
        files = local_files()
        outdated = digest(files["index.html"]) == OUTDATED_INDEX
        if outdated and not dry:
            raise DeployError("the repository still holds the August site, deploy refused")
        if outdated:
            print("::warning::The repository still holds the August site. A deploy is refused.")

    client = connect()
    try:
        sftp = client.open_sftp()
        try:
            sftp.stat(remote)
        except FileNotFoundError:
            raise DeployError("the folder in REMOTE_DIR does not exist on the server") from None
        state = load_state(sftp)
        if action == "auto" and state is None:
            print("::warning::Automatic deploy starts after the first manual deploy. "
                  "Nothing was uploaded.")
            return
        if rollback:
            files = load_backup(sftp, need("BACKUP_ID"))

        old = {path: read(sftp, posixpath.join(remote, path)) for path in files}
        added = [p for p in files if old[p] is None]
        changed = [p for p in files if old[p] is not None and not same(old[p], files[p])]
        todo = sorted(added + changed, key=upload_order)
        for path in todo:
            print(f"{'NEW    ' if old[path] is None else 'CHANGED'} {path}")
        print(f"{len(added)} new, {len(changed)} changed, {len(files) - len(todo)} unchanged.")
        print("Files that exist only on the server are left alone.")
        if dry:
            print("Dry run: nothing was written.")
            return
        if action == "auto":
            # A file edited on the server since the last deploy must not be lost silently.
            edited = [p for p in todo if old[p] is not None and digest(old[p]) != state.get(p)]
            if edited:
                raise DeployError(
                    "changed on the server since the last deploy: " + ", ".join(edited)
                    + ". Nothing was uploaded, check them and run a manual deploy")

        state = state or {}
        state.update({p: digest(old[p]) for p in files if p not in todo})
        if not todo:
            make_dirs(sftp, BACKUP_ROOT)
            write(sftp, STATE, json.dumps(state).encode())
            print("Nothing to do.")
            return

        backup_id = f"{time.strftime('%Y%m%d-%H%M%S', time.gmtime())}-{need('RUN_NUMBER')}"
        root = posixpath.join(BACKUP_ROOT, backup_id)
        make_dirs(sftp, posixpath.join(root, "files"))
        for path in changed:
            write(sftp, posixpath.join(root, "files", path), old[path])
        write(sftp, posixpath.join(root, "COMPLETE"), b"ok\n")
        print(f"::notice::Backup ID for a rollback: {backup_id}")

        try:
            for path in todo:
                write(sftp, posixpath.join(remote, path), files[path])
                state[path] = digest(files[path])
                print(f"uploaded {path}")
        finally:
            write(sftp, STATE, json.dumps(state).encode())
        print("Done.")
    finally:
        client.close()


if __name__ == "__main__":
    try:
        run()
    except paramiko.BadHostKeyException:
        sys.exit("::error::The server's key differs from SFTP_KNOWN_HOSTS. Stopped before login.")
    except paramiko.AuthenticationException:
        sys.exit("::error::The server refused the login or password.")
    except (DeployError, paramiko.SSHException, OSError) as err:
        sys.exit(f"::error::{err}")
