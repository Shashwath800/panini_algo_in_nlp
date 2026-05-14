"""SQLAlchemy database models."""
from sqlalchemy import Column, Integer, String, Text
from database import Base


class SanskritRule(Base):
    """A grammatical rule (sūtra) from Pāṇini's system."""
    __tablename__ = "sanskrit_rules"

    id = Column(Integer, primary_key=True, index=True)
    sutra_number = Column(String(20), nullable=False)
    rule_name = Column(String(200), nullable=False)
    rule_name_devanagari = Column(String(200), nullable=True)
    rule_description = Column(Text, nullable=False)
    input_pattern = Column(String(200), nullable=True)
    output_pattern = Column(String(200), nullable=True)
    category = Column(String(50), nullable=False)  # verb, sandhi, declension, phonology


class TransformationExample(Base):
    """A predefined demo example with full pipeline data."""
    __tablename__ = "transformation_examples"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(200), nullable=False)
    input_text = Column(String(500), nullable=False)
    output_text = Column(String(500), nullable=False)
    mode = Column(String(50), nullable=False)  # conjugate, parse, sandhi
    steps_json = Column(Text, nullable=False)  # JSON string of processing steps
    category = Column(String(50), nullable=False)


class NLPComparison(Base):
    """Mapping between Sanskrit grammar concepts and AI/NLP equivalents."""
    __tablename__ = "nlp_comparisons"

    id = Column(Integer, primary_key=True, index=True)
    sanskrit_concept = Column(String(200), nullable=False)
    sanskrit_concept_devanagari = Column(String(200), nullable=True)
    nlp_concept = Column(String(200), nullable=False)
    description = Column(Text, nullable=False)
    category = Column(String(50), nullable=False)  # core, parsing, transformation, analysis


class GrammarMetadata(Base):
    """General metadata about Pāṇini and the grammar system."""
    __tablename__ = "grammar_metadata"

    id = Column(Integer, primary_key=True, index=True)
    key = Column(String(100), nullable=False, unique=True)
    value = Column(Text, nullable=False)
    category = Column(String(50), nullable=False)
