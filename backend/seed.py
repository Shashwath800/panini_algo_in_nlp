"""Database seeder — populates initial data."""
import json
from sqlalchemy.orm import Session
from models import SanskritRule, TransformationExample, NLPComparison, GrammarMetadata


def seed_database(db: Session):
    """Seed all tables with initial data."""
    if db.query(SanskritRule).count() > 0:
        return  # Already seeded

    # --- Sanskrit Rules ---
    rules = [
        SanskritRule(sutra_number="1.1.1", rule_name="vṛddhir ādaic", rule_name_devanagari="वृद्धिरादैच्", rule_description="The vowels ā, ai, au are called vṛddhi.", category="phonology"),
        SanskritRule(sutra_number="1.1.2", rule_name="adengguṇaḥ", rule_name_devanagari="अदेङ्गुणः", rule_description="The vowels a, e, o are called guṇa.", category="phonology"),
        SanskritRule(sutra_number="3.1.1", rule_name="pratyayāḥ", rule_name_devanagari="प्रत्ययाः", rule_description="What follows is a pratyaya (suffix).", category="verb"),
        SanskritRule(sutra_number="3.4.78", rule_name="tiptasjhi", rule_name_devanagari="तिप्तस्झि", rule_description="The personal endings ti, tas, jhi etc. are designated.", category="verb"),
        SanskritRule(sutra_number="6.1.87", rule_name="ādguṇaḥ", rule_name_devanagari="आद्गुणः", rule_description="When a/ā is followed by i/ī, u/ū, ṛ/ṝ, guṇa substitution occurs.", category="sandhi"),
        SanskritRule(sutra_number="6.1.101", rule_name="akaḥ savarṇe dīrghaḥ", rule_name_devanagari="अकः सवर्णे दीर्घः", rule_description="A simple vowel followed by its homogeneous vowel is replaced by a long vowel.", category="sandhi"),
        SanskritRule(sutra_number="7.3.84", rule_name="sārvadhātukārdhadhātukayoḥ", rule_name_devanagari="सार्वधातुकार्धधातुकयोः", rule_description="Guṇa substitution before sārvadhātuka and ārdhadhātuka affixes.", category="verb"),
        SanskritRule(sutra_number="6.4.71", rule_name="luṅlaṅlṛṅkṣv aḍ", rule_name_devanagari="लुङ्लङ्लृङ्क्ष्वड्", rule_description="The augment aṬ is added before the verb in luṄ, laṄ, lṛṄ.", category="verb"),
        SanskritRule(sutra_number="1.4.49", rule_name="kartur īpsitatamaṃ karma", rule_name_devanagari="कर्तुरीप्सिततमं कर्म", rule_description="The object most desired by the agent is called karma.", category="syntax"),
        SanskritRule(sutra_number="2.3.1", rule_name="anabhihite", rule_name_devanagari="अनभिहिते", rule_description="Case suffixes are introduced when meaning is not already expressed.", category="declension"),
    ]
    db.add_all(rules)

    # --- Demo Examples ---
    examples = [
        TransformationExample(
            title="Verb Conjugation: गम् → गच्छति",
            input_text="गम्", output_text="गच्छति", mode="conjugate",
            steps_json=json.dumps({"tense": "present", "person": "third", "number": "singular"}),
            category="verb"
        ),
        TransformationExample(
            title="Sentence Analysis: रामः वनं गच्छति",
            input_text="रामः वनं गच्छति", output_text="रामः वनं गच्छति", mode="parse",
            steps_json=json.dumps({"subject": "रामः", "object": "वनं", "verb": "गच्छति"}),
            category="sentence"
        ),
        TransformationExample(
            title="Sandhi: राम + अश्व",
            input_text="राम + अश्व", output_text="रामाश्व", mode="sandhi",
            steps_json=json.dumps({"word1": "राम", "word2": "अश्व", "rule": "vowel sandhi"}),
            category="sandhi"
        ),
    ]
    db.add_all(examples)

    # --- NLP Comparisons (interpretability focus) ---
    comparisons = [
        NLPComparison(sanskrit_concept="Sūtra (सूत्र)", sanskrit_concept_devanagari="सूत्र", nlp_concept="Explainable Rule vs Opaque Weight", description="Sūtras are explicit, citable rules. Neural weights are opaque statistical parameters. Sūtras provide auditability; weights do not.", category="interpretability"),
        NLPComparison(sanskrit_concept="Dhātu (धातु)", sanskrit_concept_devanagari="धातु", nlp_concept="Interpretable Root vs Sub-word Token", description="Dhātu identification is linguistically grounded with zero ambiguity. BPE tokens can fragment morphemes, losing semantic identity.", category="interpretability"),
        NLPComparison(sanskrit_concept="Kāraka (कारक)", sanskrit_concept_devanagari="कारक", nlp_concept="Deterministic Role vs Probabilistic SRL", description="Kāraka rules unambiguously assign semantic roles. Statistical SRL produces probability distributions — ambiguous by nature.", category="ambiguity"),
        NLPComparison(sanskrit_concept="Vibhakti (विभक्ति)", sanskrit_concept_devanagari="विभक्ति", nlp_concept="Explicit Case vs Implicit Attention", description="Case-marking morphemes explicitly encode syntactic relationships. Attention scores are implicit proxies that can be inconsistent.", category="ambiguity"),
        NLPComparison(sanskrit_concept="Paribhāṣā (परिभाषा)", sanskrit_concept_devanagari="परिभाषा", nlp_concept="Formal Meta-Rules vs Hyperparameters", description="Meta-rules that govern rule application are explicit and interpretable. Hyperparameters are opaque configuration that affects behavior unpredictably.", category="interpretability"),
        NLPComparison(sanskrit_concept="Anvaya (अन्वय)", sanskrit_concept_devanagari="अन्वय", nlp_concept="Rule-Based Parsing vs Attention Parsing", description="Anvaya deterministically constructs sentence structure. Attention-based parsing produces ambiguous attachment decisions.", category="ambiguity"),
        NLPComparison(sanskrit_concept="Pratyaya (प्रत्यय)", sanskrit_concept_devanagari="प्रत्यय", nlp_concept="Traceable Morphology vs Learned Patterns", description="Suffix rules are deterministic and work on novel forms. Neural morphology fails on unseen words and cannot explain derivations.", category="interpretability"),
        NLPComparison(sanskrit_concept="Sandhi (संधि)", sanskrit_concept_devanagari="संधि", nlp_concept="Deterministic vs Statistical Normalization", description="Sandhi rules are explicit phonological transformations. Statistical text normalization can introduce errors without explanation.", category="interpretability"),
    ]
    db.add_all(comparisons)

    # --- Metadata ---
    metadata = [
        GrammarMetadata(key="panini_era", value="c. 4th century BCE", category="history"),
        GrammarMetadata(key="panini_work", value="Aṣṭādhyāyī (अष्टाध्यायी) — Eight Chapters", category="history"),
        GrammarMetadata(key="sutra_count", value="Approximately 3,996 sūtras", category="history"),
        GrammarMetadata(key="panini_bio", value="Pāṇini was an ancient Indian grammarian from Śalātura (modern Lahur, Pakistan). His Aṣṭādhyāyī is the earliest known formal grammar of any language and is recognized as one of the greatest intellectual achievements of the ancient world.", category="biography"),
    ]
    db.add_all(metadata)

    db.commit()
