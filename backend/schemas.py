"""Pydantic schemas for API request/response models."""
from pydantic import BaseModel
from typing import Optional


# --- Request schemas ---

class ProcessRequest(BaseModel):
    """Request to process Sanskrit text through the pipeline."""
    text: str
    mode: str = "conjugate"  # conjugate, parse, sandhi
    tense: Optional[str] = "present"
    person: Optional[str] = "third"
    number: Optional[str] = "singular"


# --- Response schemas ---

class PipelineStep(BaseModel):
    """A single step in the processing pipeline."""
    stage: str
    stage_name: str
    description: str
    input_text: str
    output_text: str
    rule_applied: Optional[str] = None
    rule_devanagari: Optional[str] = None
    details: Optional[dict] = None


class AIParallel(BaseModel):
    """AI/NLP equivalent for a pipeline step."""
    stage: str
    ai_operation: str
    ai_description: str
    similarity: str


class SyntaxNode(BaseModel):
    """A node in the syntax tree."""
    id: str
    label: str
    label_devanagari: Optional[str] = None
    role: str  # subject, verb, object, root, etc.
    parent_id: Optional[str] = None


class ProcessResponse(BaseModel):
    """Full processing pipeline response."""
    input_text: str
    output_text: str
    mode: str
    steps: list[PipelineStep]
    ai_parallels: list[AIParallel]
    syntax_tree: Optional[list[SyntaxNode]] = None
    tokens: list[dict]


class RuleResponse(BaseModel):
    """Response for a single rule."""
    id: int
    sutra_number: str
    rule_name: str
    rule_name_devanagari: Optional[str] = None
    rule_description: str
    input_pattern: Optional[str] = None
    output_pattern: Optional[str] = None
    category: str

    class Config:
        from_attributes = True


class ExampleResponse(BaseModel):
    """Response for a demo example."""
    id: int
    title: str
    input_text: str
    output_text: str
    mode: str
    steps_json: str
    category: str

    class Config:
        from_attributes = True


class ComparisonResponse(BaseModel):
    """Response for an NLP comparison."""
    id: int
    sanskrit_concept: str
    sanskrit_concept_devanagari: Optional[str] = None
    nlp_concept: str
    description: str
    category: str

    class Config:
        from_attributes = True
