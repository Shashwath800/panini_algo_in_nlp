"""Rules and examples API endpoints."""
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import get_db
from models import SanskritRule, TransformationExample, NLPComparison

router = APIRouter(prefix="/api", tags=["data"])


@router.get("/rules")
def get_rules(category: str = None, db: Session = Depends(get_db)):
    q = db.query(SanskritRule)
    if category:
        q = q.filter(SanskritRule.category == category)
    return q.all()


@router.get("/rules/{rule_id}")
def get_rule(rule_id: int, db: Session = Depends(get_db)):
    return db.query(SanskritRule).filter(SanskritRule.id == rule_id).first()


@router.get("/examples")
def get_examples(db: Session = Depends(get_db)):
    return db.query(TransformationExample).all()


@router.get("/examples/{example_id}")
def get_example(example_id: int, db: Session = Depends(get_db)):
    return db.query(TransformationExample).filter(TransformationExample.id == example_id).first()


@router.get("/comparisons")
def get_comparisons(category: str = None, db: Session = Depends(get_db)):
    q = db.query(NLPComparison)
    if category:
        q = q.filter(NLPComparison.category == category)
    return q.all()
