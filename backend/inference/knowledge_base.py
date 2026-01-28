from typing import Dict

LITERALS: Dict[str, str] = {
    "A": "PDP / Indikasi COVID-19 (hasil kesimpulan)",
    "B": "Demam >= 38°C",
    "C": "Batuk",
    "D": "Flu",
    "E": "Sakit tenggorokan",
    "F": "Pneumonia (temuan klinik / radiologi)",
    "G": "Immunocompromised (penyakit penyerta/imunosupresi)",
    "H": "Riwayat perjalanan ke daerah terinfeksi dalam 14 hari",
    "I": "Tenaga medis yang merawat/paparan ke pasien ARI tak jelas penyebab",
    "J": "Infeksi saluran pernapasan akut (mild -> severe)",
    "K": "Kontak dengan kasus terkonfirmasi/probable COVID-19",
    "L": "Kontak dengan hewan terinfeksi (jika ada bukti)",
    "M": "Bekerja/kunjungan ke fasilitas kesehatan yang ada kasus"
}


def describe(literal: str) -> str:
    """Return human friendly description for a literal."""
    return LITERALS.get(literal, f"[Unknown literal: {literal}]")


def all_literals() -> Dict[str, str]:
    """Return the whole dictionary of literals."""
    return dict(LITERALS)
