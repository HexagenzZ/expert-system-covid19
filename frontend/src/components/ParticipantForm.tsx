"use client";

import { Participant } from "../types";

interface ParticipantFormProps {
    data: Participant;
    onChange: (data: Participant) => void;
}

export default function ParticipantForm({ data, onChange }: ParticipantFormProps) {
    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target;
        onChange({
            ...data,
            [name]: name === "age" ? (value ? parseInt(value) : undefined) : value,
        });
    };

    return (
        <div className="bg-card/50 backdrop-blur-md p-6 rounded-2xl border border-muted/50 shadow-sm space-y-5">
            <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
                <span className="w-1.5 h-6 bg-accent rounded-full shadow-[0_0_10px_-2px_rgba(45,212,191,0.5)]"></span>
                Informasi Peserta (Opsional)
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-semibold text-muted-foreground">
                        Nama Lengkap
                    </label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={data.name || ""}
                        onChange={handleChange}
                        placeholder="Contoh: Budi Santoso"
                        className="w-full px-4 py-2.5 rounded-xl border border-muted bg-background/50 focus:bg-background focus:border-accent focus:ring-4 focus:ring-accent/10 transition-all outline-none text-foreground placeholder:text-muted-foreground/60"
                    />
                </div>

                <div className="space-y-2">
                    <label htmlFor="age" className="text-sm font-semibold text-muted-foreground">
                        Umur
                    </label>
                    <input
                        type="number"
                        id="age"
                        name="age"
                        value={data.age || ""}
                        onChange={handleChange}
                        placeholder="Contoh: 30"
                        min="0"
                        max="120"
                        className="w-full px-4 py-2.5 rounded-xl border border-muted bg-background/50 focus:bg-background focus:border-accent focus:ring-4 focus:ring-accent/10 transition-all outline-none text-foreground placeholder:text-muted-foreground/60"
                    />
                </div>

                <div className="space-y-2">
                    <label htmlFor="gender" className="text-sm font-semibold text-muted-foreground">
                        Jenis Kelamin
                    </label>
                    <div className="relative">
                        <select
                            id="gender"
                            name="gender"
                            value={data.gender || ""}
                            onChange={handleChange}
                            className="w-full px-4 py-2.5 rounded-xl border border-muted bg-background/50 focus:bg-background focus:border-accent focus:ring-4 focus:ring-accent/10 transition-all outline-none text-foreground appearance-none cursor-pointer"
                        >
                            <option value="">Pilih...</option>
                            <option value="Laki-laki">Laki-laki</option>
                            <option value="Perempuan">Perempuan</option>
                        </select>
                        <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-muted-foreground">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
