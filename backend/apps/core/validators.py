"""Shared validators and file formatting helpers."""

from pathlib import Path
from django.core.exceptions import ValidationError

ALLOWED_DOCUMENT_EXTENSIONS = {'.pdf', '.doc', '.docx', '.xls', '.xlsx'}
ALLOWED_IMAGE_EXTENSIONS = {'.jpg', '.jpeg', '.png', '.webp', '.avif'}
MAX_DOCUMENT_BYTES = 25 * 1024 * 1024  # 25 MB
MAX_IMAGE_BYTES = 15 * 1024 * 1024     # 15 MB


def validate_document_file(file_obj) -> None:
    """Validate uploaded official document extension and size."""
    ext = Path(file_obj.name).suffix.lower()
    if ext not in ALLOWED_DOCUMENT_EXTENSIONS:
        allowed = ', '.join(sorted(ALLOWED_DOCUMENT_EXTENSIONS))
        raise ValidationError(
            f'Tip de fișier neacceptat ({ext}). Extensii permise: {allowed}.'
        )
    if file_obj.size and file_obj.size > MAX_DOCUMENT_BYTES:
        raise ValidationError('Fișierul depășește limita maximă de 25 MB.')


def validate_image_file(file_obj) -> None:
    """Validate uploaded image extension and size."""
    ext = Path(file_obj.name).suffix.lower()
    if ext not in ALLOWED_IMAGE_EXTENSIONS:
        allowed = ', '.join(sorted(ALLOWED_IMAGE_EXTENSIONS))
        raise ValidationError(
            f'Format imagine neacceptat ({ext}). Formate permise: {allowed}.'
        )
    if file_obj.size and file_obj.size > MAX_IMAGE_BYTES:
        raise ValidationError('Imaginea depășește limita maximă de 15 MB.')


def format_file_size(num_bytes: int | None) -> str:
    """Convert byte size into a human-readable string (KB / MB)."""
    if not num_bytes or num_bytes <= 0:
        return '0 KB'
    size = float(num_bytes)
    for unit in ('B', 'KB', 'MB', 'GB'):
        if size < 1024.0 or unit == 'GB':
            return f'{size:.1f} {unit}' if unit != 'B' else f'{int(size)} B'
        size /= 1024.0
    return f'{size:.1f} GB'
