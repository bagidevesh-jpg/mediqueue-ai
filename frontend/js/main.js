let currentStep = 0;
let selectedSymptoms = [];
let selectedLanguage = 'en';

const stepSections = [
  document.getElementById('pageLanguage'),
  document.getElementById('pageDetails'),
  document.getElementById('pageSymptoms'),
  document.getElementById('pageLoading'),
  document.getElementById('pageResult')
];

const progressSteps = Array.from(document.querySelectorAll('.progress-step'));
const breadcrumbItems = [
  document.getElementById('breadcrumb1'),
  document.getElementById('breadcrumb2'),
  document.getElementById('breadcrumb3'),
  document.getElementById('breadcrumb4'),
  document.getElementById('breadcrumb5')
];
const breadcrumbNav = document.getElementById('breadcrumbNav');
const backButton = document.getElementById('backButton');
const nextButton = document.getElementById('nextButton');
const restartButton = document.getElementById('restartButton');

const formState = {
  language: 'en',
  name: '',
  age: '',
  gender: '',
  occupation: '',
  bloodGroup: '',
  address: '',
  doctorNumber: '',
  selectedSymptoms: [],
  otherSymptoms: '',
  painLevel: 5,
  duration: ''
};

function updateProgressBar() {
  progressSteps.forEach((step, idx) => {
    step.classList.toggle('active', idx === currentStep);
  });
  
  breadcrumbItems.forEach((item, idx) => {
    item.classList.toggle('active', idx === currentStep);
  });
  
  if (currentStep > 0) {
    breadcrumbNav.classList.remove('hidden');
  } else {
    breadcrumbNav.classList.add('hidden');
  }
}

function animatePageChange(oldIndex, newIndex) {
  const oldSection = stepSections[oldIndex];
  const newSection = stepSections[newIndex];
  
  if (oldSection && !oldSection.classList.contains('hidden')) {
    oldSection.classList.add('slide-left');
    setTimeout(() => {
      oldSection.classList.remove('slide-left');
      oldSection.classList.add('hidden');
      newSection.classList.remove('hidden');
    }, 350);
  } else {
    newSection.classList.remove('hidden');
  }
}

function showStep(index) {
  const oldStep = currentStep;
  currentStep = index;
  
  animatePageChange(oldStep, index);
  updateProgressBar();
  updateButtonVisibility();
  
  if (index === 2) {
    syncFormStateToUI();
  }
}

function updateButtonVisibility() {
  const isLanguageStep = currentStep === 0;
  const isResultStep = currentStep === 4;
  const isLoadingStep = currentStep === 3;
  
  backButton.classList.toggle('hidden', isLanguageStep || isLoadingStep || isResultStep);
  nextButton.classList.toggle('hidden', isLoadingStep || isResultStep);
  restartButton.classList.toggle('hidden', !isResultStep);
}

function setLanguage(lang) {
  selectedLanguage = lang;
  formState.language = lang;
  translatePage(lang);
  document.body.dataset.language = lang;
  showStep(1);
}

function validateDetailsForm() {
  const name = document.getElementById('name').value.trim();
  const age = document.getElementById('age').value.trim();
  const gender = document.getElementById('gender').value;
  const doctor = document.getElementById('doctorNumber').value.trim();
  
  const isValid = name && age && gender && doctor;
  nextButton.disabled = !isValid;
  return isValid;
}

function saveFormState() {
  formState.name = document.getElementById('name').value.trim();
  formState.age = parseInt(document.getElementById('age').value, 10) || 0;
  formState.gender = document.getElementById('gender').value;
  formState.occupation = document.getElementById('occupation').value.trim();
  formState.bloodGroup = document.getElementById('bloodGroup').value.trim();
  formState.address = document.getElementById('address').value.trim();
  formState.doctorNumber = document.getElementById('doctorNumber').value.trim();
  formState.selectedSymptoms = selectedSymptoms;
  formState.otherSymptoms = document.getElementById('otherSymptoms').value.trim();
  formState.painLevel = parseInt(document.getElementById('painLevel').value, 10) || 0;
  formState.duration = document.getElementById('duration').value.trim();
}

function syncFormStateToUI() {
  document.getElementById('name').value = formState.name;
  document.getElementById('age').value = formState.age;
  document.getElementById('gender').value = formState.gender;
  document.getElementById('occupation').value = formState.occupation;
  document.getElementById('bloodGroup').value = formState.bloodGroup;
  document.getElementById('address').value = formState.address;
  document.getElementById('doctorNumber').value = formState.doctorNumber;
  document.getElementById('otherSymptoms').value = formState.otherSymptoms;
  document.getElementById('painLevel').value = formState.painLevel;
  document.getElementById('painLabel').textContent = formState.painLevel;
  document.getElementById('duration').value = formState.duration;
  
  selectedSymptoms = [...formState.selectedSymptoms];
  updateSymptomButtonStates();
}

function updateSymptomButtonStates() {
  document.querySelectorAll('.symptom-button').forEach((btn) => {
    const symptom = btn.dataset.symptom;
    btn.classList.toggle('selected', selectedSymptoms.includes(symptom));
  });
}

function gatherPatientData() {
  saveFormState();
  return {
    language: formState.language,
    name: formState.name,
    age: formState.age,
    gender: formState.gender,
    occupation: formState.occupation,
    bloodGroup: formState.bloodGroup,
    address: formState.address,
    doctorNumber: formState.doctorNumber,
    selectedSymptoms: formState.selectedSymptoms,
    otherSymptoms: formState.otherSymptoms,
    painLevel: formState.painLevel,
    duration: formState.duration,
  };
}

function handleNext() {
  if (currentStep === 1) {
    if (!validateDetailsForm()) {
      alert(getTranslation('buttonNext'));
      return;
    }
    saveFormState();
    showStep(2);
  } else if (currentStep === 2) {
    saveFormState();
    showStep(3);
    const patientData = gatherPatientData();
    submitPatientData(patientData);
  }
}

function handleBack() {
  if (currentStep > 0 && currentStep < 4) {
    showStep(currentStep - 1);
  }
}

function restartAssessment() {
  currentStep = 0;
  selectedSymptoms = [];
  selectedLanguage = 'en';
  
  formState.language = 'en';
  formState.name = '';
  formState.age = '';
  formState.gender = '';
  formState.occupation = '';
  formState.bloodGroup = '';
  formState.address = '';
  formState.doctorNumber = '';
  formState.selectedSymptoms = [];
  formState.otherSymptoms = '';
  formState.painLevel = 5;
  formState.duration = '';
  
  document.getElementById('detailsForm').reset();
  document.getElementById('painLabel').textContent = '5';
  document.querySelectorAll('.symptom-button').forEach(btn => btn.classList.remove('selected'));
  
  translatePage('en');
  showStep(0);
}

function displayLoading() {
  showStep(3);
}

function displayResult(response) {
  document.getElementById('riskLevel').textContent = response.riskLevel;
  document.getElementById('recommendedDepartment').textContent = response.recommendedDepartment;
  document.getElementById('explanation').textContent = response.explanation;
  document.getElementById('action').textContent = response.action;
  document.getElementById('priorityStatus').textContent = response.priorityStatus;
  document.getElementById('treatmentOption').textContent = response.treatmentOption || response.recommendedDepartment;

  const emergencyCard = document.getElementById('emergencyCard');
  const emergencyMessage = document.getElementById('emergencyMessage');
  if (response.emergencyAlertSent) {
    emergencyCard.classList.remove('hidden');
    emergencyMessage.textContent = getTranslation('resultEmergency');
  } else {
    emergencyCard.classList.add('hidden');
  }
  
  setTimeout(() => {
    showStep(4);
  }, 2000);
}

function initializeApp() {
  translatePage(selectedLanguage);
  showStep(0);
  
  document.querySelectorAll('.language-card').forEach((button) => {
    button.addEventListener('click', () => setLanguage(button.dataset.lang));
  });
  
  backButton.addEventListener('click', handleBack);
  nextButton.addEventListener('click', handleNext);
  restartButton.addEventListener('click', restartAssessment);
  
  document.getElementById('detailsForm').addEventListener('input', () => {
    validateDetailsForm();
  });
  
  document.getElementById('painLevel').addEventListener('input', (event) => {
    document.getElementById('painLabel').textContent = event.target.value;
    formState.painLevel = parseInt(event.target.value, 10);
  });
  
  updateProgressBar();
  updateButtonVisibility();
}

window.addEventListener('DOMContentLoaded', initializeApp);
window.submitAnalysisResult = displayResult;
window.displayLoading = displayLoading;
window.currentLanguage = () => selectedLanguage;
window.updateSelectedSymptoms = (symptoms) => {
  selectedSymptoms = symptoms;
};
