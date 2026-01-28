import { DiagnoseRequest, DiagnoseResponse } from "../types";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export async function diagnose(data: DiagnoseRequest): Promise<DiagnoseResponse> {
    const response = await fetch(`${API_URL}/diagnose`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
    });

    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.detail || "Terjadi kesalahan saat menghubungi server.");
    }

    return response.json();
}
