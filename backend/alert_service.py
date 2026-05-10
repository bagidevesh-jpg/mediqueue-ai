def send_emergency_alert(doctor_number: str) -> bool:
    message = f"Emergency alert sent to doctor number: {doctor_number}"
    print(message)
    # Placeholder for SMS integration.
    # Later you can replace this with a real provider such as Twilio.
    # Example:
    # client.messages.create(body=body, from_=twilio_number, to=doctor_number)
    return True
