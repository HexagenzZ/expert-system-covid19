"use client";

import { useState, useRef } from "react";
import { SYMPTOMS } from "@/data/literals";
import { Participant, DiagnoseResponse } from "@/types";
import { diagnose } from "@/lib/api";
import SymptomCheckboxList from "@/components/SymptomCheckboxList";
import ParticipantForm from "@/components/ParticipantForm";
import ResultCard from "@/components/ResultCard";
import {
  ShieldCheckIcon,
  BeakerIcon,
  ExclamationCircleIcon,
  ChevronRightIcon
} from "@heroicons/react/24/outline";

export default function Home() {
  const [selectedFacts, setSelectedFacts] = useState<string[]>([]);
  const [participant, setParticipant] = useState<Participant>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<DiagnoseResponse | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (selectedFacts.length === 0) {
      setError("Pilih minimal 1 gejala / riwayat.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await diagnose({
        facts: selectedFacts,
        participant: Object.keys(participant).length > 0 ? participant : undefined
      });
      setResult(res);
      // Scroll to result after a short delay for animation
      setTimeout(() => {
        resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    } catch (err: any) {
      setError(err.message || "Gagal melakukan diagnosa. Pastikan backend aktif.");
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setSelectedFacts([]);
    setParticipant({});
    setResult(null);
    setError(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="min-h-screen bg-background py-12 px-4 sm:px-6 lg:px-8 selection:bg-accent/30 selection:text-foreground">
      <div className="max-w-4xl mx-auto space-y-12">

        {/* Header Section */}
        <header className="text-center space-y-6 animate-in fade-in slide-in-from-top-4 duration-700">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-bold tracking-wide border border-accent/20 shadow-[0_0_15px_-3px_rgba(45,212,191,0.2)]">
            <ShieldCheckIcon className="w-5 h-5" />
            SISTEM PAKAR (FORWARD CHAINING)
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-foreground leading-tight tracking-tight">
            Deteksi Indikasi <span className="text-accent underline decoration-accent/30 underline-offset-8 decoration-4">COVID-19</span>
          </h1>
          <div className="max-w-2xl mx-auto space-y-4">
            <p className="text-muted-foreground text-lg leading-relaxed font-medium">
              Reimplementasi Sistem Pakar berbasis Jurnal Ibnu Akil menggunakan metode Forward Chaining untuk mendeteksi dini indikasi COVID-19.
            </p>
            <div className="p-5 bg-card/80 backdrop-blur-md rounded-2xl border border-muted/60 flex items-start gap-3 text-left shadow-lg shadow-muted/50 dark:shadow-none">
              <ExclamationCircleIcon className="w-5 h-5 text-muted-foreground mt-0.5 shrink-0" />
              <p className="text-xs text-muted-foreground leading-relaxed font-medium">
                <span className="font-bold text-foreground">PENTING:</span> Hasil dari sistem ini hanyalah deteksi indikasi berdasarkan aturan sistem pakar dan <span className="underline italic decoration-accent/50">bukan merupakan diagnosis medis final</span>. Segera hubungi tenaga medis atau layanan kesehatan untuk verifikasi lebih lanjut.
              </p>
            </div>
          </div>
        </header>

        {/* Content Section */}
        <section className="space-y-10 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-150">
          {!result ? (
            <form onSubmit={handleSubmit} className="space-y-10">
              {/* Symptom List */}
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-black text-foreground flex items-center gap-3">
                    <BeakerIcon className="w-7 h-7 text-accent" />
                    Pilih Gejala & Riwayat
                  </h2>
                  <span className="px-3 py-1 bg-muted text-muted-foreground rounded-lg text-xs font-bold ring-1 ring-inset ring-muted-foreground/10">
                    {selectedFacts.length} terpilih
                  </span>
                </div>

                <div className="bg-card/50 backdrop-blur-sm rounded-3xl p-1 border border-muted/50">
                  <SymptomCheckboxList
                    symptoms={SYMPTOMS}
                    selected={selectedFacts}
                    onChange={(newSelected) => {
                      setSelectedFacts(newSelected);
                      if (newSelected.length > 0) setError(null);
                    }}
                  />
                </div>
              </div>

              {/* Participant Form */}
              <ParticipantForm
                data={participant}
                onChange={setParticipant}
              />

              {/* Error State */}
              {error && (
                <div className="p-4 bg-danger/10 border border-danger/20 rounded-xl flex items-center gap-3 text-danger animate-in fade-in slide-in-from-top-1">
                  <ExclamationCircleIcon className="w-5 h-5 shrink-0" />
                  <p className="text-sm font-bold">{error}</p>
                </div>
              )}

              {/* Action Buttons */}
              <div className="pt-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full relative group bg-accent text-accent-foreground py-5 rounded-2xl font-black text-xl hover:bg-accent/90 transition-all active:scale-[0.98] disabled:opacity-70 disabled:grayscale disabled:pointer-events-none shadow-xl shadow-accent/20 hover:shadow-2xl hover:shadow-accent/30"
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-3">
                      <svg className="animate-spin h-6 w-6 text-current" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      MEMPROSES...
                    </span>
                  ) : (
                    <span className="flex items-center justify-center gap-2">
                      DIAGNOSA SEKARANG
                      <ChevronRightIcon className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                    </span>
                  )}
                </button>
              </div>
            </form>
          ) : (
            <div ref={resultRef}>
              <ResultCard result={result} onReset={resetForm} />
            </div>
          )}
        </section>

        {/* Footer */}
        <footer className="pt-12 border-t border-muted text-center space-y-2 pb-8">
          <p className="text-sm text-muted-foreground font-medium">
            © 2026 COVID-19 Expert System · Forward Chaining Engine
          </p>
          <p className="text-xs text-muted-foreground/60">
            Dibuat untuk keperluan akademik - Implementasi Jurnal Ibnu Akil
          </p>
        </footer>
      </div>
    </main>
  );
}
