"use client";

import { InformationCircleIcon } from "@heroicons/react/24/outline";
import { Symptom } from "../types";
import { cn } from "../lib/utils";

interface SymptomCheckboxListProps {
    symptoms: Symptom[];
    selected: string[];
    onChange: (selected: string[]) => void;
}

export default function SymptomCheckboxList({
    symptoms,
    selected,
    onChange,
}: SymptomCheckboxListProps) {
    const toggleSymptom = (code: string) => {
        if (selected.includes(code)) {
            onChange(selected.filter((s) => s !== code));
        } else {
            onChange([...selected, code]);
        }
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {symptoms.map((symptom) => {
                const isSelected = selected.includes(symptom.code);
                return (
                    <div
                        key={symptom.code}
                        className={cn(
                            "relative flex items-start p-4 rounded-xl border transition-all cursor-pointer group hover:shadow-md",
                            isSelected
                                ? "border-accent bg-accent/5 ring-1 ring-accent/20"
                                : "border-muted bg-card hover:border-accent/30"
                        )}
                        onClick={() => toggleSymptom(symptom.code)}
                    >
                        <div className="flex items-center h-6">
                            <input
                                id={`symptom-${symptom.code}`}
                                name={`symptom-${symptom.code}`}
                                type="checkbox"
                                checked={isSelected}
                                onChange={() => toggleSymptom(symptom.code)}
                                className="h-5 w-5 rounded border-muted text-accent focus:ring-accent accent-accent transition-colors"
                                onClick={(e) => e.stopPropagation()}
                            />
                        </div>
                        <div className="ml-3 text-sm leading-6 flex-1">
                            <label
                                htmlFor={`symptom-${symptom.code}`}
                                className={cn(
                                    "font-semibold transition-colors",
                                    isSelected ? "text-accent" : "text-foreground"
                                )}
                            >
                                {symptom.code} — {symptom.label}
                            </label>
                            <p className="text-muted-foreground text-xs mt-0.5 group-hover:text-foreground/80 transition-colors">
                                {symptom.description}
                            </p>
                        </div>
                        <div className="ml-2 flex flex-shrink-0 items-center">
                            <button
                                type="button"
                                className="text-muted-foreground hover:text-accent transition-colors hidden sm:block"
                                title={symptom.description}
                            >
                                <InformationCircleIcon className="h-5 w-5" />
                            </button>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
