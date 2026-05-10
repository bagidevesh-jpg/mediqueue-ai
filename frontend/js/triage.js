const symptomButtons = Array.from(
  document.querySelectorAll('.symptom-button')
);

let activeSymptoms = new Set();

function updateSymptomButtons() {

  symptomButtons.forEach((button) => {

    const symptom = button.dataset.symptom;

    if (activeSymptoms.has(symptom)) {
      button.classList.add('selected');
    } else {
      button.classList.remove('selected');
    }
  });

  window.updateSelectedSymptoms(
    Array.from(activeSymptoms)
  );
}

symptomButtons.forEach((button) => {

  button.addEventListener('click', (e) => {

    e.preventDefault();

    const symptom = button.dataset.symptom;

    if (activeSymptoms.has(symptom)) {
      activeSymptoms.delete(symptom);
    } else {
      activeSymptoms.add(symptom);
    }

    updateSymptomButtons();
  });
});

function populateResultUI(result) {

  console.log("Result received:", result);

  if (typeof window.submitAnalysisResult === "function") {

    window.submitAnalysisResult(result);

  } else {

    console.error("submitAnalysisResult function not found");

    alert("Result display function missing in main.js");
  }
}

function showError(message) {

  console.error(message);

  alert(message);
}

window.displayResultFromBackend = populateResultUI;

window.displayLoadingScreen = () => {

  if (typeof window.displayLoading === "function") {

    window.displayLoading();

  } else {

    console.error("displayLoading function missing");
  }
};