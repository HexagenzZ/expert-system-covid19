"use client";

import { useState } from "react";
import {
    CheckCircleIcon,
    ExclamationTriangleIcon,
    ArrowPathIcon,
    ChevronDownIcon,
    ChevronUpIcon,
    DocumentDuplicateIcon
} from "@heroicons/react/24/outline";
import { DiagnoseResponse } from "../types";
import { cn } from "../lib/utils";

interface ResultCardProps {
    result: DiagnoseResponse;
    onReset: () => void;
}

export default function ResultCard({ result, onReset }: ResultCardProps) {
    const [showRaw, setShowRaw] = useState(false);
    const isPositive = result.result;

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className={cn(
                "p-8 rounded-3xl border shadow-xl flex flex-col items-center text-center space-y-4 backdrop-blur-md",
                isPositive
                    ? "bg-danger/5 border-danger/20 ring-1 ring-danger/10 shadow-danger/10"
                    : "bg-success/5 border-success/20 ring-1 ring-success/10 shadow-success/10"
            )}>
                <div className={cn(
                    "w-20 h-20 rounded-full flex items-center justify-center mb-2 shadow-inner",
                    isPositive ? "bg-danger/10 text-danger" : "bg-success/10 text-success"
                )}>
                    {isPositive ? (
                        <ExclamationTriangleIcon className="w-12 h-12" />
                    ) : (
                        <CheckCircleIcon className="w-12 h-12" />
                    )}
                </div>

                <h2 className={cn(
                    "text-3xl font-black uppercase tracking-tight",
                    isPositive ? "text-danger" : "text-success"
                )}>
                    {isPositive ? "Terindikasi" : "Tidak Terindikasi"}
                </h2>

                <p className={cn(
                    "text-lg font-medium max-w-md",
                    isPositive ? "text-danger/80" : "text-success/80"
                )}>
                    {isPositive
                        ? "Indikasi PDP / COVID-19 — mohon konsultasikan ke layanan kesehatan, pertimbangkan pemeriksaan PCR."
                        : "Tidak terindikasi PDP menurut rule jurnal."
                    }
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-card/60 backdrop-blur-md p-6 rounded-2xl border border-muted/50 shadow-sm space-y-4">
                    <h3 className="font-bold text-foreground flex items-center gap-2">
                        <span className="w-1.5 h-5 bg-accent rounded-full shadow-[0_0_8px_-2px_rgba(45,212,191,0.5)]"></span>
                        Fakta Ditemukan
                    </h3>
                    <div className="flex flex-wrap gap-2">
                        {result.final_facts.map(fact => (
                            <div
                                key={fact}
                                className="group relative flex items-center gap-1.5 px-3 py-1.5 bg-muted/50 text-foreground/80 border border-muted/50 rounded-lg text-sm font-semibold hover:bg-muted transition-colors cursor-help"
                                title={result.final_facts_descriptions[fact]}
                            >
                                <span className="w-2 h-2 rounded-full bg-slate-400"></span>
                                {fact}
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-card/60 backdrop-blur-md p-6 rounded-2xl border border-muted/50 shadow-sm space-y-4">
                    <h3 className="font-bold text-foreground flex items-center gap-2">
                        <span className="w-1.5 h-5 bg-warning rounded-full shadow-[0_0_8px_-2px_rgba(251,191,36,0.5)]"></span>
                        Rule yang Terpanggil
                    </h3>
                    <div className="flex flex-wrap gap-2">
                        {result.fired_rules.length > 0 ? (
                            result.fired_rules.map(rule => (
                                <span key={rule} className="px-3 py-1 bg-warning/10 text-warning-foreground border border-warning/20 rounded-lg text-sm font-bold shadow-sm text-yellow-700 dark:text-yellow-400">
                                    {rule}
                                </span>
                            ))
                        ) : (
                            <span className="text-muted-foreground text-sm italic">Tidak ada rule yang aktif</span>
                        )}
                    </div>
                </div>
            </div>

            {result.unknown_literals.length > 0 && (
                <div className="bg-warning/10 border border-warning/20 p-4 rounded-xl flex items-start gap-3">
                    <ExclamationTriangleIcon className="w-5 h-5 text-warning mt-0.5" />
                    <div>
                        <p className="text-sm font-bold text-warning-foreground dark:text-warning">Peringatan Input</p>
                        <p className="text-sm text-warning-foreground/80 dark:text-warning/80">
                            Beberapa input tidak dikenali dan akan diabaikan: {result.unknown_literals.join(", ")}
                        </p>
                    </div>
                </div>
            )}

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button
                    onClick={onReset}
                    className="flex-1 flex items-center justify-center gap-2 py-4 bg-foreground text-background rounded-2xl font-bold hover:bg-foreground/90 transition-all active:scale-[0.98] shadow-lg shadow-foreground/20"
                >
                    <ArrowPathIcon className="w-5 h-5" />
                    Mulai Ulang Diagnosa
                </button>
                <button
                    className="flex-1 flex items-center justify-center gap-2 py-4 bg-card text-foreground border-2 border-muted rounded-2xl font-bold hover:bg-muted/30 transition-all active:scale-[0.98]"
                    onClick={() => window.print()}
                >
                    <DocumentDuplicateIcon className="w-5 h-5" />
                    Simpan Hasil (Print)
                </button>
            </div>

            <div className="border-t border-dashed border-muted/50 pt-6">
                <button
                    onClick={() => setShowRaw(!showRaw)}
                    className="text-xs font-semibold text-muted-foreground hover:text-foreground flex items-center gap-1 transition-colors mx-auto"
                >
                    {showRaw ? <ChevronUpIcon className="w-4 h-4" /> : <ChevronDownIcon className="w-4 h-4" />}
                    {showRaw ? "Sembunyikan Raw JSON (Debug)" : "Tampilkan Raw JSON (Debug)"}
                </button>

                {showRaw && (
                    <div className="mt-4 p-4 bg-slate-950 rounded-xl overflow-x-auto border border-slate-800">
                        <pre className="text-[10px] text-slate-300 font-mono">
                            {JSON.stringify(result, null, 2)}
                        </pre>
                    </div>
                )}
            </div>
        </div>
    );
}
