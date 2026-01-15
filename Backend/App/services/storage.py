import os
import shutil
import tempfile
from typing import Optional
from fastapi import UploadFile
from settings import settings

UPLOAD_BASE = settings.UPLOAD_BASE
TMP_DIR = os.path.join(UPLOAD_BASE, "tmp")
os.makedirs(TMP_DIR, exist_ok=True)


def _safe_filename(prefix: str, original_name: str) -> str:
    # keep original extension
    ext = os.path.splitext(original_name)[1]
    name = f"{prefix}_{int(__import__('time').time() * 1000)}{ext}"
    return name


def save_file_temp(upload: UploadFile, prefix: str) -> str:
    """Save UploadFile to a temp dir and return temp file path."""
    filename = _safe_filename(prefix, upload.filename)
    temp_path = os.path.join(TMP_DIR, filename)
    with open(temp_path, "wb") as buffer:
        shutil.copyfileobj(upload.file, buffer)
    return temp_path


def move_temp_to_uploads(temp_path: str, subdir: str, final_name: Optional[str] = None) -> str:
    dest_dir = os.path.join(UPLOAD_BASE, subdir)
    os.makedirs(dest_dir, exist_ok=True)
    if final_name:
        dest_name = final_name
    else:
        dest_name = os.path.basename(temp_path)
    dest_path = os.path.join(dest_dir, dest_name)
    shutil.move(temp_path, dest_path)
    return dest_path


def delete_file(path: str) -> None:
    try:
        if path and os.path.exists(path):
            os.remove(path)
    except Exception:
        pass
