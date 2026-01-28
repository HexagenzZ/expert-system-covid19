from dataclasses import dataclass
from typing import List, Union, Tuple

Alternative = Union[str, Tuple[str, ...]]

Clause = List[Alternative]

Premises = List[Clause]


@dataclass
class Rule:
    premises: Premises
    conclusion: str
    name: str = ""

    def __repr__(self):
        return f"<Rule {self.name or self.conclusion}: {self.premises} => {self.conclusion}>"

# R1: IF B AND (C OR D OR E) AND F THEN A
R1 = Rule(
    name="R1",
    premises=[
        ["B"],                   # B
        ["C", "D", "E"],         # C OR D OR E
        ["F"]                    # F
    ],
    conclusion="A"
)

# R2: IF B AND (C OR D OR E) AND G AND (H OR I) THEN A
R2 = Rule(
    name="R2",
    premises=[
        ["B"],
        ["C", "D", "E"],
        ["G"],
        ["H", "I"]
    ],
    conclusion="A"
)

# R3: IF J AND (K OR L OR M OR (H AND B)) THEN A
R3 = Rule(
    name="R3",
    premises=[
        ["J"],
        ["K", "L", "M", ("H", "B")]
    ],
    conclusion="A"
)

RULES: List[Rule] = [R1, R2, R3]
