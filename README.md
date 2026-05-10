# MediQueue AI

MediQueue AI is a multilingual healthcare triage website designed to reduce outpatient department (OPD) crowding by helping patients identify the urgency of their symptoms and recommending the most suitable department.

## Problem Statement

Many patients arrive at hospitals without understanding whether their symptoms require emergency care, general consultation, or a specialist visit. MediQueue AI provides a patient-friendly triage assistant to support safer, calmer hospital visits.

## Website Workflow

1. Language Selection Page
2. Patient Details Page
3. Symptoms Page
4. AI Analysis Loading Page
5. Result Dashboard with urgency, department recommendation, risk explanation, action suggestion, priority status, and treatment option

## Multilingual Feature

The application supports:
- English
- Hindi
- Kannada

All labels, instructions, and result messages change based on the selected language.

## AI Analysis Explanation

The backend uses a rule-based AI triage engine to evaluate:
- emergency symptom combinations
- department routing
- risk level classification
- treatment suggestion

The system does not provide a medical diagnosis. It supports triage decisions only.

## Emergency Alert Explanation

When dangerous symptoms are detected, MediQueue AI triggers a mock emergency alert to the provided family doctor mobile number. The backend prints a message such as:

`Emergency alert sent to doctor number: [doctor number]`

The code is structured to allow integration with SMS APIs like Twilio later.

## Folder Structure

```
MediQueue-AI/
│
├── frontend/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   ├── main.js
│   │   ├── language.js
│   │   ├── triage.js
│   │   └── api.js
│   └── assets/
│       ├── images/
│       └── icons/
│
├── backend/
│   ├── main.py
│   ├── ai_engine.py
│   ├── triage_rules.py
│   ├── models.py
│   ├── alert_service.py
│   └── requirements.txt
│
└── README.md
```

## How to Run Backend

1. Open a terminal in `MediQueue AI/backend`
2. Install dependencies:

```bash
pip install -r requirements.txt
```

3. Start the FastAPI server from the project root:

```bash
uvicorn backend.main:app --reload --host 127.0.0.1 --port 8000
```

## How to Run Frontend

1. Open `frontend/index.html` in a browser.
2. Or serve the `frontend` folder with a local static server.
3. Ensure the backend is running at `http://127.0.0.1:8000`.

## API Endpoint

### POST /analyze

Input JSON:

```json
{
  "language": "en",
  "name": "John Doe",
  "age": 35,
  "gender": "Male",
  "occupation": "Teacher",
  "bloodGroup": "A+",
  "address": "City center",
  "doctorNumber": "+919876543210",
  "selectedSymptoms": ["Fever", "Cough"],
  "otherSymptoms": "",
  "painLevel": 4,
  "duration": "2 days"
}
```

Response JSON:

```json
{
  "riskLevel": "Medium",
  "recommendedDepartment": "General Medicine",
  "explanation": "...",
  "action": "...",
  "priorityStatus": "Routine priority",
  "emergencyAlertSent": false,
  "treatmentOption": "..."
}
```

## Future Scope

- Add real SMS integration with Twilio or other notification services
- Extend condition recognition for more symptom categories
- Add patient history, medication list, and hospital location support
- Add server-side translation support for advanced localization

## Disclaimer

This system provides triage support only and does not replace professional medical advice.
