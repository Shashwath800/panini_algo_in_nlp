# AI in Sanskrit & Pāṇini's Grammar — Explainable NLP

> Using principles from Pāṇini's rule-based Sanskrit grammar system to improve interpretability and reduce ambiguity in NLP pipelines.

## Project Objective

This platform demonstrates how **ancient Indian linguistic systems** can inspire **modern explainable AI and NLP architectures**. It shows:

- How modern NLP systems face ambiguity problems
- How rule-based Sanskrit grammatical structures help resolve ambiguity
- How Indian Knowledge Systems can inspire explainable AI systems

## Tech Stack

**Frontend:** Next.js 15, React 19, TypeScript, Tailwind CSS, Framer Motion, Three.js, Lucide React

**Backend:** Python FastAPI, SQLite, SQLAlchemy

## Running the Project

### Backend (Terminal 1)
```bash
cd backend
pip install fastapi uvicorn sqlalchemy pydantic
python -m uvicorn main:app --reload --port 8000
```

### Frontend (Terminal 2)
```bash
cd frontend
npm install
npm run dev
```

Open **http://localhost:3000**

## Pages

| Page | Description |
|------|-------------|
| `/` | Home — Problem & Solution, pipeline overview |
| `/demo` | Interactive Sanskrit NLP ambiguity resolution simulator |
| `/comparison` | Black-box NLP vs Pāṇini's explainable grammar |
| `/applications` | Real-world interpretable NLP applications |
| `/future` | IKS-inspired explainable AI research frontiers |
| `/about` | About Pāṇini and the Aṣṭādhyāyī |
