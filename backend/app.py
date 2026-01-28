from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from typing import List, Dict
import uvicorn

from models.request import DiagnoseRequest
from inference.engine import ForwardChainingEngine
from inference import rules
from inference import knowledge_base

engine = ForwardChainingEngine(rules.RULES)

app = FastAPI(
    title="COVID Expert System API",
    description="API untuk menjalankan forward chaining expert system (reimplementasi jurnal).",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.post("/diagnose")
def diagnose(req: DiagnoseRequest):
    """
    Menerima JSON: { "facts": ["B","C"], "participant": {...} }
    Mengembalikan inference result (final facts, apakah A ada, dll).
    """

    received = [f.strip().upper() for f in req.facts if isinstance(f, str) and f.strip()]
    if not received:
        raise HTTPException(status_code=400, detail="Field 'facts' harus berisi setidaknya 1 literal.")
 
    known_literals = set(knowledge_base.all_literals().keys())
    unknown = [f for f in received if f not in known_literals]

    facts = set([f for f in received if f in known_literals])

    final_facts = engine.infer(facts)

    final_facts_list = sorted(list(final_facts))
    descriptions: Dict[str, str] = {
        lit: knowledge_base.describe(lit) for lit in final_facts_list
    }

    result = {
        "result": ("A" in final_facts),
        "conclusion_literal": "A" if "A" in final_facts else None,
        "final_facts": final_facts_list,
        "final_facts_descriptions": descriptions,
        "fired_rules": engine.fired_rules,
        "unknown_literals": unknown,
        "participant": req.participant.dict() if req.participant else None,
    }

    return result


if __name__ == "__main__":
    uvicorn.run("app:app", host="0.0.0.0", port=8000, reload=True)

