from .models import AnalyzeRequest, AnalyzeResponse
from .triage_rules import (
    is_emergency_symptoms,
    recommend_department,
    classify_risk_level,
    build_treatment_option,
)
from .alert_service import send_emergency_alert


def analyze_patient(request: AnalyzeRequest) -> AnalyzeResponse:
    """
    Rule-based triage analysis.

    Steps:
    1. Build symptom list from selected and other symptoms
    2. Check emergency rules
    3. Recommend department, classify risk, build treatment suggestion
    4. Send emergency alert if emergency
    """

    symptoms = request.selectedSymptoms[:] if request.selectedSymptoms else []
    if request.otherSymptoms:
        symptoms.append(request.otherSymptoms)

    emergency, emergency_reason = is_emergency_symptoms(request, symptoms)
    recommended_department = recommend_department(request, symptoms)
    risk_level = classify_risk_level(request, symptoms, emergency)
    treatment_option = build_treatment_option(risk_level, recommended_department)

    if emergency:
        explanation = emergency_reason
        action = 'Seek immediate medical care and notify your doctor right away.'
        priority_status = 'Immediate priority'
        emergency_alert_sent = send_emergency_alert(request.doctorNumber)
    else:
        explanation = 'Based on the information provided, the current risk appears to be ' + risk_level.lower() + '. '
        action = 'Follow the recommended department guidance and monitor symptoms closely.'
        priority_status = 'High priority' if risk_level == 'High' else 'Routine priority'
        emergency_alert_sent = False

    return AnalyzeResponse(
        riskLevel=risk_level,
        recommendedDepartment=recommended_department,
        explanation=explanation,
        action=action,
        priorityStatus=priority_status,
        emergencyAlertSent=emergency_alert_sent,
        treatmentOption=treatment_option,
    )
