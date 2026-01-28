from typing import List, Set, Any
from pprint import pprint

from . import rules
from . import knowledge_base


class ForwardChainingEngine:
    """
    Engine menerima list of rule-like objects with:
      - .premises: list of clauses (AND)
          each clause is a list of alternatives (OR)
          each alternative can be either:
            - str  -> literal must be present
            - tuple -> all literals in tuple must be present (AND)
      - .conclusion: str
    """

    def __init__(self, rules_list: List[Any]):
        self.rules = rules_list
        self.fired_rules = []

    def infer(self, facts: Set[str], max_iterations: int = 1000) -> Set[str]:
        """
        Forward chaining loop:
          - iterate through rules and fire any rule whose premises are satisfied
          - add conclusion to facts
          - repeat until no new facts are added or iteration limit reached
        Returns final facts (set)
        """
        facts = set(facts)  # copy
        self.fired_rules = []
        changed = True
        iterations = 0

        while changed and iterations < max_iterations:
            changed = False
            iterations += 1
            for rule in self.rules:
                if rule.conclusion in facts:
                    continue  
                if self._check_premises(rule.premises, facts):
                    facts.add(rule.conclusion)
                    self.fired_rules.append(rule.name or rule.conclusion)
                    changed = True

        if iterations >= max_iterations:
            raise RuntimeError("Max iterations reached in forward chaining (possible loop)")

        return facts

    def _check_premises(self, premises: List[List], facts: Set[str]) -> bool:
        """
        premises: list of clauses (AND)
        each clause: list of alternatives (OR)
            alternative: str -> check presence in facts
                         tuple -> check all items in tuple are in facts
        All clauses must be satisfied (AND).
        """
        for clause in premises:
            satisfied_clause = False
            for alt in clause:
                if isinstance(alt, str):
                    if alt in facts:
                        satisfied_clause = True
                        break
                elif isinstance(alt, (tuple, list)):
                    if all(item in facts for item in alt):
                        satisfied_clause = True
                        break
                else:
                    raise TypeError(f"Unsupported alternative type: {type(alt)} in clause {clause}")
            if not satisfied_clause:
                return False
        return True

def ask_user_for_facts() -> Set[str]:
    """
    Simple CLI to collect facts from user (y/n). Returns set of selected literal codes.
    """
    print("Masukkan gejala/riwayat (y/n). Jawab 'y' jika YA, selain itu dianggap NO.\n")
    facts = set()
    for code, desc in knowledge_base.all_literals().items():
        if code == "A":
            continue  
        ans = input(f"{code} - {desc}? (y/n): ").strip().lower()
        if ans == "y":
            facts.add(code)
    return facts


if __name__ == "__main__":
    print(" COVID Expert System (Forward Chaining) \n")
    user_facts = ask_user_for_facts()

    engine = ForwardChainingEngine(rules.RULES)
    final_facts = engine.infer(user_facts)

    print("\n-- Fakta awal --")
    pprint(sorted(list(user_facts)), compact=True)

    print("\n-- Fakta akhir setelah inferensi --")
    pprint(sorted(list(final_facts)), compact=True)

    print("\n-- Aturan yang terpanggil (urutan firing) --")
    pprint(engine.fired_rules)

    print("\n-- Kesimpulan --")
    if "A" in final_facts:
        print("TERINDIKASI PDP / Indikasi COVID-19 (literal A ditemukan).")
    else:
        print("Tidak terindikasi PDP berdasarkan rule jurnal.")

    # print("\n\nCatatan: implementasi mengikuti struktur aturan di jurnal (R1, R2, R3).")

