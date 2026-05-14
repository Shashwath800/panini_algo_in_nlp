"""Main processing endpoint — orchestrates the full Sanskrit NLP pipeline."""
from fastapi import APIRouter
from schemas import ProcessRequest, ProcessResponse
from services.parser import parse_sentence, tokenize
from services.transformer import transform
from services.ai_mapper import map_to_ai

router = APIRouter(prefix="/api", tags=["process"])


@router.post("/process", response_model=ProcessResponse)
def process_text(req: ProcessRequest):
    """Process Sanskrit text through the full pipeline."""
    if req.mode == "parse":
        result = parse_sentence(req.text)
        ai_parallels = map_to_ai(result["steps"])
        return ProcessResponse(
            input_text=req.text, output_text=result["output"], mode=req.mode,
            steps=result["steps"], ai_parallels=ai_parallels,
            syntax_tree=result.get("syntax_tree"), tokens=result.get("tokens", [])
        )

    # conjugate or sandhi
    result = transform(req.text, mode=req.mode, tense=req.tense, person=req.person, number=req.number)
    tokens = tokenize(req.text) if req.mode != "sandhi" else [{"index": 0, "text": req.text, "base": req.text, "role": "input", "meaning": "", "metadata": {}}]
    ai_parallels = map_to_ai(result["steps"])

    return ProcessResponse(
        input_text=req.text, output_text=result["output"], mode=req.mode,
        steps=result["steps"], ai_parallels=ai_parallels, syntax_tree=None, tokens=tokens
    )
