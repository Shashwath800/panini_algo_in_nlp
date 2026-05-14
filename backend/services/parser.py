"""Sanskrit text parser — tokenization and sentence analysis."""

from services.rule_engine import VERB_STEMS, NOUN_STEMS

KNOWN_WORDS = {
    "रामः": {"base": "राम", "role": "subject", "vibhakti": "nominative", "number": "singular", "meaning": "Rāma"},
    "वनम्": {"base": "वन", "role": "object", "vibhakti": "accusative", "number": "singular", "meaning": "forest"},
    "वनं": {"base": "वन", "role": "object", "vibhakti": "accusative", "number": "singular", "meaning": "forest"},
    "गच्छति": {"base": "गम्", "role": "verb", "tense": "present", "person": "third", "number": "singular", "meaning": "goes"},
    "पठति": {"base": "पठ्", "role": "verb", "tense": "present", "person": "third", "number": "singular", "meaning": "reads"},
    "लिखति": {"base": "लिख्", "role": "verb", "tense": "present", "person": "third", "number": "singular", "meaning": "writes"},
    "बालः": {"base": "बाल", "role": "subject", "vibhakti": "nominative", "number": "singular", "meaning": "boy"},
    "देवः": {"base": "देव", "role": "subject", "vibhakti": "nominative", "number": "singular", "meaning": "god"},
    "नरः": {"base": "नर", "role": "subject", "vibhakti": "nominative", "number": "singular", "meaning": "man"},
    "फलम्": {"base": "फल", "role": "object", "vibhakti": "accusative", "number": "singular", "meaning": "fruit"},
    "गृहम्": {"base": "गृह", "role": "object", "vibhakti": "accusative", "number": "singular", "meaning": "house"},
    "खादति": {"base": "खाद्", "role": "verb", "tense": "present", "person": "third", "number": "singular", "meaning": "eats"},
    "भवति": {"base": "भू", "role": "verb", "tense": "present", "person": "third", "number": "singular", "meaning": "becomes"},
    "नमति": {"base": "नम्", "role": "verb", "tense": "present", "person": "third", "number": "singular", "meaning": "bows"},
    "पश्यति": {"base": "दृश्", "role": "verb", "tense": "present", "person": "third", "number": "singular", "meaning": "sees"},
}


def tokenize(text):
    """Split Sanskrit text into tokens with metadata."""
    raw_tokens = text.strip().split()
    tokens = []
    for i, t in enumerate(raw_tokens):
        info = KNOWN_WORDS.get(t, {})
        tokens.append({
            "index": i, "text": t,
            "base": info.get("base", t),
            "role": info.get("role", "unknown"),
            "meaning": info.get("meaning", ""),
            "metadata": {k: v for k, v in info.items() if k not in ("base", "role", "meaning")}
        })
    return tokens


def parse_sentence(text):
    """Full sentence parse — tokenization + role assignment + syntax tree."""
    steps = []
    tokens = tokenize(text)

    steps.append({
        "stage": "input_detection", "stage_name": "शब्द-विभाजन (Tokenization)",
        "description": f"Split input into {len(tokens)} tokens",
        "input_text": text, "output_text": " | ".join(t["text"] for t in tokens),
        "rule_applied": "Pada-vibhāga (word splitting)", "rule_devanagari": "पद-विभाग",
        "details": {"token_count": len(tokens), "tokens": [t["text"] for t in tokens]}
    })

    subject = next((t for t in tokens if t["role"] == "subject"), None)
    obj = next((t for t in tokens if t["role"] == "object"), None)
    verb = next((t for t in tokens if t["role"] == "verb"), None)

    roles_desc = []
    if subject: roles_desc.append(f"Subject (kartā): {subject['text']}")
    if obj: roles_desc.append(f"Object (karma): {obj['text']}")
    if verb: roles_desc.append(f"Verb (kriyā): {verb['text']}")

    steps.append({
        "stage": "grammar_engine", "stage_name": "कारक-विश्लेषण (Role Analysis)",
        "description": "; ".join(roles_desc) if roles_desc else "Could not identify roles",
        "input_text": text, "output_text": text,
        "rule_applied": "Kāraka-vibhakti analysis", "rule_devanagari": "कारक-विभक्ति-विश्लेषण",
        "details": {
            "subject": subject["text"] if subject else None,
            "object": obj["text"] if obj else None,
            "verb": verb["text"] if verb else None,
        }
    })

    steps.append({
        "stage": "syntax_analysis", "stage_name": "वाक्य-विश्लेषण (Syntax Analysis)",
        "description": "Generated dependency tree for sentence structure",
        "input_text": text, "output_text": text,
        "rule_applied": "Anvaya (sentence construction)", "rule_devanagari": "अन्वय",
        "details": {"structure": "SOV (Subject-Object-Verb)"}
    })

    # Build syntax tree nodes
    syntax_tree = [{"id": "root", "label": "S (Sentence)", "role": "root", "parent_id": None}]
    if subject:
        syntax_tree.append({"id": "subj", "label": subject["text"], "label_devanagari": subject["text"],
                            "role": "subject", "parent_id": "root"})
    if obj:
        syntax_tree.append({"id": "obj", "label": obj["text"], "label_devanagari": obj["text"],
                            "role": "object", "parent_id": "root"})
    if verb:
        syntax_tree.append({"id": "verb", "label": verb["text"], "label_devanagari": verb["text"],
                            "role": "verb", "parent_id": "root"})

    steps.append({
        "stage": "output_generation", "stage_name": "अन्तिम-विश्लेषण (Final Analysis)",
        "description": f"Complete parse of: {text}",
        "input_text": text, "output_text": text,
        "rule_applied": "Complete analysis", "rule_devanagari": "सम्पूर्ण-विश्लेषण",
        "details": {"token_count": len(tokens)}
    })

    return {"success": True, "output": text, "steps": steps, "tokens": tokens, "syntax_tree": syntax_tree}
