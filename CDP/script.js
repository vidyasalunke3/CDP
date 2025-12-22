// script.js
document.addEventListener('DOMContentLoaded', function() {
    const cropSelect = document.getElementById('crop-select');
    const symptomsChecklist = document.getElementById('symptoms-checklist');
    const envConditionsChecklist = document.getElementById('env-conditions-checklist');
    const historyChecklist = document.getElementById('history-checklist');
    const predictBtn = document.getElementById('predict-btn');
    const predictionResults = document.getElementById('prediction-results');

    // Populate checklists when crop is selected
    cropSelect.addEventListener('change', function() {
        const selectedCrop = this.value;
        if (!selectedCrop) {
            symptomsChecklist.innerHTML = '';
            envConditionsChecklist.innerHTML = '';
            historyChecklist.innerHTML = '';
            return;
        }

        const cropDiseases = diseaseDatabase.filter(d => d.crop === selectedCrop);

        const cropSymptoms = [...new Set(cropDiseases.flatMap(d => d.symptoms))];
        const cropEnv = [...new Set(cropDiseases.flatMap(d => d.environmentalConditions))];
        const cropHistory = [...new Set(cropDiseases.flatMap(d => d.history))];

        populateChecklist(symptomsChecklist, cropSymptoms, 'symptom');
        populateChecklist(envConditionsChecklist, cropEnv, 'env-condition');
        populateChecklist(historyChecklist, cropHistory, 'history-factor');
    });

    // Function to populate checklists
    function populateChecklist(container, items, prefix) {
        container.innerHTML = '';
        items.forEach((item, index) => {
            const id = `${prefix}-${index}`;
            const div = document.createElement('div');
            div.className = 'checkbox-item';
            div.innerHTML = `<input type="checkbox" id="${id}" value="${item}"><label for="${id}">${item}</label>`;
            container.appendChild(div);
        });
    }

    // Predict button click
    predictBtn.addEventListener('click', function() {
        const selectedCrop = cropSelect.value;
        if (!selectedCrop) {
            predictionResults.innerHTML = '<p class="placeholder-text">Please select a crop first</p>';
            return;
        }

        const selectedSymptoms = Array.from(document.querySelectorAll('#symptoms-checklist input:checked')).map(cb => cb.value);
        const selectedEnv = Array.from(document.querySelectorAll('#env-conditions-checklist input:checked')).map(cb => cb.value);
        const selectedHistory = Array.from(document.querySelectorAll('#history-checklist input:checked')).map(cb => cb.value);

        if (selectedSymptoms.length === 0 && selectedEnv.length === 0 && selectedHistory.length === 0) {
            predictionResults.innerHTML = '<p class="placeholder-text">Please select at least one factor to make a prediction</p>';
            return;
        }

        const cropDiseases = diseaseDatabase.filter(d => d.crop === selectedCrop);

        const matches = cropDiseases.map(d => {
            const symptomMatches = selectedSymptoms.filter(s => d.symptoms.includes(s)).length;
            const envMatches = selectedEnv.filter(e => d.environmentalConditions.includes(e)).length;
            const historyMatches = selectedHistory.filter(h => d.history.includes(h)).length;

            const totalMatches = symptomMatches + envMatches + historyMatches;
            const possibleMatches = selectedSymptoms.length + selectedEnv.length + selectedHistory.length;
            const score = possibleMatches > 0 ? (totalMatches / possibleMatches) * 100 : 0;

            return { disease: d, score: score.toFixed(2), symptomMatches, envMatches, historyMatches };
        });

        matches.sort((a, b) => b.score - a.score);

        // --- Save history of top match ---
        if (matches.length > 0) {
            let topResult = matches[0];
            saveCropPrediction(
                selectedCrop,
                selectedSymptoms,
                topResult.disease.disease
            );
        }

        displayResults(matches, selectedSymptoms.length, selectedEnv.length, selectedHistory.length);
    });

    // Display prediction results
    function displayResults(matches, totalSymptoms, totalEnv, totalHistory) {
        predictionResults.innerHTML = '';
        if (matches.length === 0) {
            predictionResults.innerHTML = '<p class="placeholder-text">No diseases found for the selected crop</p>';
            return;
        }

        matches.slice(0, 3).forEach(m => {
            const div = document.createElement('div');
            div.className = 'prediction-card';
            div.innerHTML = `
                <h3>${m.disease.disease}</h3>
                <p class="confidence">Confidence: ${m.score}%</p>
                ${totalSymptoms>0? `<p>Matching symptoms: ${m.symptomMatches}/${totalSymptoms}</p>`: ''}
                ${totalEnv>0? `<p>Matching environmental conditions: ${m.envMatches}/${totalEnv}</p>`: ''}
                ${totalHistory>0? `<p>Matching history factors: ${m.historyMatches}/${totalHistory}</p>`: ''}
                <div class="treatment-section"><h4>Treatment:</h4><p>${m.disease.treatment}</p></div>
                <div class="prevention-section"><h4>Prevention:</h4><p>${m.disease.prevention}</p></div>
            `;
            predictionResults.appendChild(div);
        });
    }

    // --- History saving function ---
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
});
