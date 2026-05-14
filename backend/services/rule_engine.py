"""
Sanskrit Grammar Rule Engine — verb conjugation, sandhi, declension.
"""

VERB_STEMS = {
    "गम्": {"stem": "गच्छ", "meaning": "to go", "gana": "bhvādi"},
    "पठ्": {"stem": "पठ", "meaning": "to read", "gana": "bhvādi"},
    "लिख्": {"stem": "लिख", "meaning": "to write", "gana": "tudādi"},
    "कृ": {"stem": "करो", "meaning": "to do", "gana": "tanādi"},
    "भू": {"stem": "भव", "meaning": "to be", "gana": "bhvādi"},
    "दा": {"stem": "ददा", "meaning": "to give", "gana": "juhotyādi"},
    "स्था": {"stem": "तिष्ठ", "meaning": "to stand", "gana": "bhvādi"},
    "नी": {"stem": "नय", "meaning": "to lead", "gana": "bhvādi"},
    "वद्": {"stem": "वद", "meaning": "to speak", "gana": "bhvādi"},
    "खाद्": {"stem": "खाद", "meaning": "to eat", "gana": "bhvādi"},
    "पा": {"stem": "पिब", "meaning": "to drink", "gana": "bhvādi"},
    "दृश्": {"stem": "पश्य", "meaning": "to see", "gana": "bhvādi"},
    "श्रु": {"stem": "शृणो", "meaning": "to hear", "gana": "svādi"},
    "हस्": {"stem": "हस", "meaning": "to laugh", "gana": "bhvādi"},
    "चल्": {"stem": "चल", "meaning": "to move", "gana": "bhvādi"},
    "नम्": {"stem": "नम", "meaning": "to bow", "gana": "bhvādi"},
    "जीव्": {"stem": "जीव", "meaning": "to live", "gana": "bhvādi"},
}

LAT_SUFFIXES = {
    ("third","singular"):"ति",("third","dual"):"तः",("third","plural"):"न्ति",
    ("second","singular"):"सि",("second","dual"):"थः",("second","plural"):"थ",
    ("first","singular"):"मि",("first","dual"):"वः",("first","plural"):"मः",
}
LANG_SUFFIXES = {
    ("third","singular"):"त्",("third","dual"):"ताम्",("third","plural"):"न्",
    ("second","singular"):"ः",("second","dual"):"तम्",("second","plural"):"त",
    ("first","singular"):"म्",("first","dual"):"व",("first","plural"):"म",
}
LRT_SUFFIXES = {
    ("third","singular"):"ष्यति",("third","dual"):"ष्यतः",("third","plural"):"ष्यन्ति",
    ("second","singular"):"ष्यसि",("second","dual"):"ष्यथः",("second","plural"):"ष्यथ",
    ("first","singular"):"ष्यामि",("first","dual"):"ष्यावः",("first","plural"):"ष्यामः",
}

VOWEL_SANDHI = {
    ("अ","अ"):"आ",("अ","इ"):"ए",("अ","उ"):"ओ",("अ","ऋ"):"अर्",
    ("आ","अ"):"आ",("आ","इ"):"ए",("आ","उ"):"ओ",
    ("इ","अ"):"य",("इ","इ"):"ई",("इ","उ"):"यु",
    ("उ","अ"):"व",("उ","इ"):"वि",("उ","उ"):"ऊ",
}

NOUN_STEMS = {
    "राम": {"stem":"राम","gender":"masculine","meaning":"Rāma"},
    "वन": {"stem":"वन","gender":"neuter","meaning":"forest"},
    "देव": {"stem":"देव","gender":"masculine","meaning":"god"},
    "नर": {"stem":"नर","gender":"masculine","meaning":"man"},
    "बाल": {"stem":"बाल","gender":"masculine","meaning":"boy"},
    "विद्या": {"stem":"विद्या","gender":"feminine","meaning":"knowledge"},
}


def conjugate_verb(root, tense="present", person="third", number="singular"):
    steps = []
    verb_data = VERB_STEMS.get(root)
    if not verb_data:
        return {"success": False, "error": f"Root '{root}' not found", "steps": [], "output": root}

    steps.append({
        "stage": "input_detection", "stage_name": "धातु-पहचान (Root Detection)",
        "description": f"Identified root '{root}' ({verb_data['meaning']}) from {verb_data['gana']} gaṇa",
        "input_text": root, "output_text": root,
        "rule_applied": "Dhātu-Pāṭha Lookup", "rule_devanagari": "धातु-पाठ",
        "details": {"meaning": verb_data["meaning"], "gana": verb_data["gana"]}
    })

    stem = verb_data["stem"]
    steps.append({
        "stage": "grammar_engine", "stage_name": "प्रत्यय-योजना (Sūtra Application)",
        "description": f"Applied guṇa substitution: '{root}' → '{stem}'",
        "input_text": root, "output_text": stem,
        "rule_applied": "Sūtra 7.3.84 — sārvadhātukārdhadhātukayoḥ",
        "rule_devanagari": "सार्वधातुकार्धधातुकयोः (७.३.८४)",
        "details": {"transformation": "guṇa", "original": root, "result": stem}
    })

    tense_map = {"present": LAT_SUFFIXES, "past": LANG_SUFFIXES, "future": LRT_SUFFIXES}
    tense_names = {"present": "laṭ (वर्तमान)", "past": "laṅ (भूत)", "future": "lṛṭ (भविष्यत्)"}
    suffixes = tense_map.get(tense, LAT_SUFFIXES)
    suffix = suffixes.get((person, number), "ति")
    tense_name = tense_names.get(tense, "laṭ")

    steps.append({
        "stage": "morphological_transformation", "stage_name": "रूप-परिवर्तन (Morphological Transform)",
        "description": f"Selected {tense_name} lakāra suffix '-{suffix}' for {person} person {number}",
        "input_text": stem, "output_text": stem + suffix,
        "rule_applied": f"Lakāra selection — {tense_name}", "rule_devanagari": f"लकार — {tense_name}",
        "details": {"tense": tense, "person": person, "number": number, "suffix": suffix}
    })

    final_form = stem + suffix
    if tense == "past":
        final_form = "अ" + final_form
        steps.append({
            "stage": "morphological_transformation", "stage_name": "आगम (Augment Addition)",
            "description": "Added augment 'अ' (āgama) for past tense",
            "input_text": stem + suffix, "output_text": final_form,
            "rule_applied": "Sūtra 6.4.71", "rule_devanagari": "लुङ्लङ्लृङ्क्ष्वडुदात्तः (६.४.७१)",
            "details": {"augment": "अ"}
        })

    steps.append({
        "stage": "output_generation", "stage_name": "अन्तिम-रूप (Output Generation)",
        "description": f"Final conjugated form: {final_form}",
        "input_text": root, "output_text": final_form,
        "rule_applied": "Complete derivation", "rule_devanagari": "सम्पूर्ण-प्रक्रिया",
        "details": {"root": root, "final": final_form}
    })

    return {"success": True, "output": final_form, "steps": steps}


def apply_sandhi(word1, word2):
    steps = []
    if not word1 or not word2:
        return {"success": False, "error": "Two words required", "steps": [], "output": ""}

    last_char, first_char = word1[-1], word2[0]
    steps.append({
        "stage": "input_detection", "stage_name": "संधि-स्थान (Junction Detection)",
        "description": f"Detected junction: '{last_char}' + '{first_char}'",
        "input_text": f"{word1} + {word2}", "output_text": f"{word1} + {word2}",
        "rule_applied": "Junction identification", "rule_devanagari": "संधि-स्थान-निर्णय",
        "details": {"word1": word1, "word2": word2}
    })

    sandhi_result = VOWEL_SANDHI.get((last_char, first_char))
    if sandhi_result:
        result = word1[:-1] + sandhi_result + word2[1:]
        steps.append({
            "stage": "grammar_engine", "stage_name": "संधि-नियम (Sandhi Rule)",
            "description": f"Applied vowel sandhi: '{last_char}' + '{first_char}' → '{sandhi_result}'",
            "input_text": f"{last_char} + {first_char}", "output_text": sandhi_result,
            "rule_applied": "Sūtra 6.1.87 — ādguṇaḥ", "rule_devanagari": "आद्गुणः (६.१.८७)",
            "details": {"rule_type": "vowel_sandhi"}
        })
    else:
        result = word1 + word2
        steps.append({
            "stage": "grammar_engine", "stage_name": "संधि-नियम (Sandhi Rule)",
            "description": "No special sandhi rule — direct concatenation",
            "input_text": f"{word1} + {word2}", "output_text": result,
            "rule_applied": "Direct concatenation", "rule_devanagari": "प्रत्यक्ष-संयोजन",
            "details": {"rule_type": "direct_join"}
        })

    steps.append({
        "stage": "output_generation", "stage_name": "अन्तिम-रूप (Output Generation)",
        "description": f"Final sandhi result: {result}",
        "input_text": f"{word1} + {word2}", "output_text": result,
        "rule_applied": "Complete sandhi process", "rule_devanagari": "सम्पूर्ण-संधि-प्रक्रिया",
        "details": {"result": result}
    })

    return {"success": True, "output": result, "steps": steps}
