from typing import List, Optional
from pydantic import BaseModel, Field


class ParticipantInfo(BaseModel):
    """
    Optional metadata tentang pasien/participant.
    Tidak dipakai oleh engine inferensi — hanya untuk logging / laporan.
    """
    name: Optional[str] = Field(None, example="Budi")
    age: Optional[int] = Field(None, example=30)
    gender: Optional[str] = Field(None, example="Laki-laki")


class DiagnoseRequest(BaseModel):
    """
    Body request untuk endpoint /diagnose
    - facts: daftar literal (kode) sesuai KB, mis. ["B","C","F"]
    - participant: optional metadata tentang pasien
    """
    facts: List[str] = Field(..., example=["B", "C", "F"])
    participant: Optional[ParticipantInfo] = None

