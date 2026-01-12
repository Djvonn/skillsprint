# SkillSprint — Build Notes (Living Doc)

## Vision
A modular, offline-capable study app for tech certifications with:
- Knowledge base (terms → applied usage → best practices → deep dive)
- Practice quizzes + weighted full practice exams
- Progress tracking + section-level analytics
- Extensible platform/cert system (Salesforce now; AWS/PMP later)

## Information Architecture
Home → Platforms → Salesforce → Admin (ADM-201)
- Knowledge Base (by domain)
- Quizzes (3× per domain)
- Practice Exam (weighted)

## Data Model
All content is stored as JSON:
- Domains (name, weight)
- Knowledge base per domain
- Question bank
- Quizzes (lists of question IDs)
- Practice exam (question IDs + weighting map)

## Progress Tracking
Stored in `localStorage`:
- Best score per quiz
- Attempts, last score, last taken timestamp

## Next Steps
- Fill knowledge base + deep dive for all domains
- Expand question bank (more variety and scenarios)
- Add timed mode + review mode
- Add flashcards + spaced repetition
- Add export/import progress
