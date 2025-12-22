// history.js

// Save crop prediction to history
function saveCropPrediction(cropName, symptoms, result) {
    let history = JSON.parse(localStorage.getItem("userHistory")) || [];

    let newEntry = {
        type: "Crop Prediction",
        crop: cropName,
        symptoms: symptoms,
        result: result,
        date: new Date().toLocaleString()
    };

    history.push(newEntry);
    localStorage.setItem("userHistory", JSON.stringify(history));
}

// Save soil check to history
function saveSoilCheck(soilData, result) {
    let history = JSON.parse(localStorage.getItem("userHistory")) || [];

    let newEntry = {
        type: "Soil Check",
        soil: soilData,
        result: result,
        date: new Date().toLocaleString()
    };

    history.push(newEntry);
    localStorage.setItem("userHistory", JSON.stringify(history));
}

// Get history
function getHistory() {
    return JSON.parse(localStorage.getItem("userHistory")) || [];
}

// Clear history
function clearHistory() {
    localStorage.removeItem("userHistory");
}
