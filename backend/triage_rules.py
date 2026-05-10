from typing import List, Tuple


def normalize_symptoms(symptoms: List[str]) -> List[str]:
    return [symptom.strip().lower() for symptom in symptoms if symptom]


def contains_symptom(symptoms: List[str], keyword: str) -> bool:
    keyword = keyword.lower()
    return any(keyword in symptom for symptom in symptoms)


CRITICAL_KEYWORDS = [
    'chest pain',
    'severe bleeding',
    'unconscious',
    'no pulse',
    'not breathing',
    'loss of consciousness',
    'severe difficulty breathing',
    'sudden weakness',
    'slurred speech',
    'sudden vision',
]

SYMPTOM_WEIGHTS = {
    'chest pain': 4,
    'shortness of breath': 4,
    'breathing difficulty': 4,
    'severe difficulty breathing': 5,
    'severe bleeding': 5,
    'unconscious': 5,
    'loss of consciousness': 5,
    'sudden weakness': 4,
    'slurred speech': 4,
    'severe headache': 3,
    'high fever': 2,
    'fever': 2,
    'cough': 1,
    'injury': 3,
    'pregnancy': 2,
    'dizziness': 2,
    'weakness': 2,
    'bleeding': 4,
    'abdominal pain': 3,
}


def score_symptoms(normalized: List[str]) -> Tuple[int, List[str]]:
    score = 0
    matched = []
    for s in normalized:
        for key, w in SYMPTOM_WEIGHTS.items():
            if key in s:
                score += w
                matched.append(key)
    return score, list(set(matched))


def is_emergency_symptoms(request, symptoms: List[str]) -> Tuple[bool, str]:
    normalized = normalize_symptoms(symptoms)
    # Quick check for explicit critical words
    for term in CRITICAL_KEYWORDS:
        if any(term in s for s in normalized):
            return True, f'Immediate emergency: {term} detected. Seek urgent care.'

    score, matched = score_symptoms(normalized)

    # Adjust score by pain level and age
    score += int(request.painLevel / 2)  # painLevel 10 -> +5
    if request.age >= 65:
        score += 1
    if request.age <= 2:
        score += 1

    # If symptoms have been present for many days, increase concern
    duration = (request.duration or '').lower()
    if 'day' in duration:
        # extract number of days if present
        nums = [int(''.join(filter(str.isdigit, part))) for part in duration.split() if any(ch.isdigit() for ch in part)]
        if nums and nums[0] >= 7:
            score += 2

    # Emergency thresholds
    if score >= 9:
        reason = 'High combined symptom score: ' + ', '.join(matched)
        return True, reason

    # Specific hard rules
    if contains_symptom(normalized, 'severe bleeding') or contains_symptom(normalized, 'unconscious'):
        return True, 'Severe bleeding or unconscious state requires immediate emergency care.'

    return False, 'Symptoms do not indicate an immediate emergency, but appropriate care is recommended.'


def recommend_department(request, symptoms: List[str]) -> str:
    normalized = normalize_symptoms(symptoms)
    if contains_symptom(normalized, 'chest') or contains_symptom(normalized, 'heart'):
        return 'Cardiology / Emergency'
    if contains_symptom(normalized, 'breath') or contains_symptom(normalized, 'cough'):
        return 'Pulmonology / General Medicine'
    if contains_symptom(normalized, 'pregnancy') or request.gender and request.gender.lower() in ('female', 'f') and request.age >= 12 and contains_symptom(normalized, 'abdominal'):
        return 'Gynecology / Obstetrics'
    if contains_symptom(normalized, 'injury') or contains_symptom(normalized, 'fracture'):
        return 'Orthopedics / Emergency'
    if contains_symptom(normalized, 'headache') or contains_symptom(normalized, 'seizure') or contains_symptom(normalized, 'slurred speech'):
        return 'Neurology'
    if request.age < 13:
        return 'Pediatrics'
    return 'General Medicine'


def classify_risk_level(request, symptoms: List[str], emergency: bool) -> str:
    if emergency:
        return 'Emergency'

    normalized = normalize_symptoms(symptoms)
    score, matched = score_symptoms(normalized)
    score += int(request.painLevel / 2)
    if request.age >= 65:
        score += 1

    # Map score to levels
    if score >= 8:
        return 'High'
    if score >= 4:
        return 'Medium'
    return 'Low'


def build_treatment_option(risk_level: str, department: str) -> str:
    if risk_level == 'Emergency':
        return 'Immediate hospital consultation and emergency department evaluation.'
    if 'Pediatrics' in department:
        return 'Pediatric review and age-appropriate supportive care.'
    if 'Gynecology' in department:
        return 'Obstetric or gynecology consultation for pregnancy-related care.'
    if 'Orthopedics' in department:
        return 'Stabilize injury, immobilize if needed, and arrange orthopedic assessment.'
    if 'Neurology' in department:
        return 'Neurological evaluation for focused assessment and imaging if required.'
    return 'Symptom management, rest, hydration, medications as indicated, and timely follow-up with General Medicine.'
