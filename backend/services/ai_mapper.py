"""AI/NLP parallel mapper — maps Sanskrit grammar steps to explainable AI equivalents.
Focus: how Pāṇinian rules improve interpretability and reduce ambiguity vs black-box NLP.
"""

AI_STAGE_MAP = {
    "input_detection": {
        "ai_operation": "Tokenization & Ambiguity Detection",
        "ai_description": "Black-box NLP tokenizers (BPE, WordPiece) split text into sub-word units without linguistic awareness, often creating ambiguous token boundaries. Pāṇini's dhātu-pāṭha provides linguistically grounded root identification — every token maps to an explicit, interpretable unit.",
        "ambiguity_problem": "Sub-word tokenizers can fragment morphemes, losing grammatical meaning and introducing spurious ambiguity.",
        "panini_solution": "Root-based identification ensures each unit has a single, well-defined linguistic identity — fully interpretable."
    },
    "grammar_engine": {
        "ai_operation": "Explainable Rule Execution vs Opaque Weights",
        "ai_description": "Neural networks apply billions of opaque learned weights — no single weight has a human-readable meaning. Pāṇini's sūtras are explicit, ordered rules with defined precedence. Each rule application is traceable, auditable, and explainable.",
        "ambiguity_problem": "Black-box models cannot explain WHY they chose a particular parse or transformation.",
        "panini_solution": "Every transformation cites the specific sūtra applied — full auditability and zero ambiguity in rule selection."
    },
    "morphological_transformation": {
        "ai_operation": "Interpretable Morphological Analysis",
        "ai_description": "Statistical NLP often treats morphology as a learned pattern, producing errors on unseen forms. Pāṇini's rule-based morphology systematically applies guṇa/vṛddhi substitutions and suffix rules — every step is deterministic and explainable.",
        "ambiguity_problem": "Neural morphological analyzers fail on rare/novel word forms and cannot explain their derivations.",
        "panini_solution": "Rule-based derivation produces correct forms for any valid input, with each step fully traceable."
    },
    "syntax_analysis": {
        "ai_operation": "Structured Dependency Resolution",
        "ai_description": "Modern dependency parsers use attention scores as proxies for relationships — often ambiguous and inconsistent. Pāṇini's kāraka theory explicitly assigns semantic roles (agent, patient, instrument) based on formal case-marking rules.",
        "ambiguity_problem": "Attention-based parsers produce ambiguous dependency attachments, especially in complex sentences.",
        "panini_solution": "Kāraka-vibhakti rules unambiguously assign semantic roles — each word's function is explicitly determined."
    },
    "output_generation": {
        "ai_operation": "Verified Structured Output",
        "ai_description": "Neural decoders can hallucinate or produce grammatically invalid output. A Pāṇinian pipeline produces only grammatically valid forms — the output is guaranteed correct by the rule system.",
        "ambiguity_problem": "Generative models have no formal guarantee of output correctness.",
        "panini_solution": "Rule-derived output is provably correct — every form is validated by the grammar system."
    }
}


def map_to_ai(steps):
    """Map each Sanskrit processing step to its explainable-AI equivalent."""
    parallels = []
    for step in steps:
        stage = step.get("stage", "")
        ai_info = AI_STAGE_MAP.get(stage, {
            "ai_operation": "General Processing",
            "ai_description": "A computational processing step.",
            "ambiguity_problem": "Standard NLP may introduce ambiguity at this stage.",
            "panini_solution": "Rule-based approach provides interpretable processing."
        })
        parallels.append({
            "stage": stage,
            "ai_operation": ai_info["ai_operation"],
            "ai_description": ai_info["ai_description"],
            "similarity": ai_info.get("panini_solution", "")
        })
    return parallels
