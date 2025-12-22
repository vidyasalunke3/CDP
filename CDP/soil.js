// ================= SAVE SOIL HISTORY =================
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

// ================= ANALYZE SOIL =================
function analyzeSoil(soilData) {
    const ph = soilData.pH;
    const moisture = soilData.moisture;
    const nitrogen = soilData.nitrogen;
    const phosphorus = soilData.phosphorus;
    const potassium = soilData.potassium;

    let soilType = "";
    let recommendation = "";

    // pH analysis
    if (ph === "acidic") {
        soilType = "Acidic Soil";
        recommendation += "Add lime to reduce acidity. ";
    } else if (ph === "neutral") {
        soilType = "Neutral Soil";
        recommendation += "Soil pH is ideal for most crops. ";
    } else if (ph === "alkaline") {
        soilType = "Alkaline Soil";
        recommendation += "Use gypsum or organic compost. ";
    }

    // Nutrient analysis
    if (nitrogen === "low") recommendation += "Apply nitrogen-based fertilizers. ";
    if (phosphorus === "low") recommendation += "Use phosphorus-rich fertilizers. ";
    if (potassium === "low") recommendation += "Apply potash fertilizers. ";

    // Moisture analysis
    if (moisture === "low") recommendation += "Increase irrigation. ";
    if (moisture === "high") recommendation += "Improve drainage system. ";

    return {
        soilType: soilType,
        recommendation: recommendation
    };
}

// ================= DISPLAY RESULT =================
function displaySoilResult(result) {
    const resultDiv = document.getElementById("soil-result");

    resultDiv.innerHTML = `
        <div class="prediction-card">
            <h3>Soil Type: ${result.soilType}</h3>
            <p class="confidence">Soil Health Status: Analyzed</p>
            <div class="treatment-section">
                <h4>Recommendations:</h4>
                <p>${result.recommendation}</p>
            </div>
        </div>
    `;
}

// ================= BUTTON CLICK FUNCTION =================
function checkSoil() {
    const soilData = {
        pH: document.getElementById("ph").value,
        moisture: document.getElementById("moisture").value,
        nitrogen: document.getElementById("nitrogen").value,
        phosphorus: document.getElementById("phosphorus").value,
        potassium: document.getElementById("potassium").value
    };

    // Validation
    if (
        !soilData.pH ||
        !soilData.moisture ||
        !soilData.nitrogen ||
        !soilData.phosphorus ||
        !soilData.potassium
    ) {
        document.getElementById("soil-result").innerHTML =
            `<p class="placeholder-text">Please select all soil parameters</p>`;
        return;
    }

    // Analyze soil
    const result = analyzeSoil(soilData);

    // Save history
    saveSoilCheck(soilData, result);

    // Display result
    displaySoilResult(result);
}
