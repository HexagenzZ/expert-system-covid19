import { Symptom } from "../types";

export const SYMPTOMS: Symptom[] = [
    {
        code: "B",
        label: "Demam ≥ 38°C",
        description: "Suhu tubuh yang diukur menggunakan termometer menunjukkan angka 38 derajat Celcius atau lebih.",
    },
    {
        code: "C",
        label: "Batuk",
        description: "Refleks pertahanan tubuh untuk mengeluarkan benda asing atau lendir dari saluran pernapasan.",
    },
    {
        code: "D",
        label: "Flu",
        description: "Gejala pilek, hidung tersumbat, atau bersin-bersin.",
    },
    {
        code: "E",
        label: "Sakit tenggorokan",
        description: "Rasa nyeri, gatal, atau iritasi pada tenggorokan yang seringkali bertambah parah saat menelan.",
    },
    {
        code: "F",
        label: "Pneumonia",
        description: "Peradangan paru-paru yang terlihat dari temuan klinis atau hasil radiologi.",
    },
    {
        code: "G",
        label: "Immunocompromised",
        description: "Kondisi sistem imun yang melemah akibat penyakit penyerta atau penggunaan obat imunosupresi.",
    },
    {
        code: "H",
        label: "Riwayat perjalanan",
        description: "Memiliki riwayat bepergian ke daerah terinfeksi dalam 14 hari terakhir.",
    },
    {
        code: "I",
        label: "Paparan tenaga medis",
        description: "Tenaga medis yang merawat atau terpapar pasien ARI yang tidak jelas penyebabnya.",
    },
    {
        code: "J",
        label: "Infeksi Saluran Pernapasan Akut",
        description: "Infeksi akut yang menyerang salah satu bagian atau lebih dari saluran napas (ringan hingga berat).",
    },
    {
        code: "K",
        label: "Kontak kasus konfirmasi",
        description: "Kontak erat dengan kasus terkonfirmasi atau probable COVID-19.",
    },
    {
        code: "L",
        label: "Kontak hewan terinfeksi",
        description: "Kontak dengan hewan yang diketahui terinfeksi (jika ada bukti).",
    },
    {
        code: "M",
        label: "Kunjungan fasilitas kesehatan",
        description: "Bekerja atau melakukan kunjungan ke fasilitas kesehatan yang menangani kasus COVID-19.",
    },
];
