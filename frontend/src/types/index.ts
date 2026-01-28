export interface Symptom {
    code: string;
    label: string;
    description: string;
}

export interface Participant {
    name?: string;
    age?: number;
    gender?: string;
}

export interface DiagnoseRequest {
    facts: string[];
    participant?: Participant;
}

export interface DiagnoseResponse {
    result: boolean;
    conclusion_literal: string | null;
    final_facts: string[];
    final_facts_descriptions: Record<string, string>;
    fired_rules: string[];
    unknown_literals: string[];
    participant: Participant | null;
}
