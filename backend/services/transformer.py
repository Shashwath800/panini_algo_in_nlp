"""Morphological transformer — applies suffix/prefix transformations."""

from services.rule_engine import conjugate_verb, apply_sandhi


def transform(text, mode="conjugate", **kwargs):
    """Main transformation dispatcher."""
    if mode == "conjugate":
        return conjugate_verb(text, tense=kwargs.get("tense", "present"),
                              person=kwargs.get("person", "third"),
                              number=kwargs.get("number", "singular"))
    elif mode == "sandhi":
        parts = [p.strip() for p in text.split("+")]
        if len(parts) == 2:
            return apply_sandhi(parts[0], parts[1])
        return {"success": False, "error": "Use format: word1 + word2", "steps": [], "output": text}
    return {"success": False, "error": f"Unknown mode: {mode}", "steps": [], "output": text}
