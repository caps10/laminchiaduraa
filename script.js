const STARTING_BUDGET = 1000;
const budgetValueEl = document.getElementById('budgetValue');
const costInputs = document.querySelectorAll('.cost-input');
const btnFantacalcio = document.getElementById('btnFantacalcio');

// Calcola il budget rimanente in tempo reale
function updateBudget() {
    let totalSpent = 0;

    costInputs.forEach(input => {
        let value = parseInt(input.value);
        
        // Controllo range 1 - 1000
        if (value > 1000) {
            input.value = 1000;
            value = 1000;
        } else if (value < 0) {
            input.value = '';
            value = 0;
        }

        if (!isNaN(value)) {
            totalSpent += value;
        }
    });

    const currentRemaining = STARTING_BUDGET - totalSpent;
    budgetValueEl.textContent = currentRemaining;
}

// Event listener per ogni cella di costo
costInputs.forEach(input => {
    input.addEventListener('input', updateBudget);
});

// Bottone "FANTACALCIO" per alert con controllo e ricarica
btnFantacalcio.addEventListener('click', () => {
    let totalSpent = 0;
    costInputs.forEach(input => {
        let value = parseInt(input.value);
        if (!isNaN(value)) totalSpent += value;
    });

    const currentRemaining = STARTING_BUDGET - totalSpent;

    // Mostra un popup con i dettagli richiesti
    alert(`Budget Attuale: ${currentRemaining} crediti\nIl budget è stato ricalcolato con successo!`);
    
    updateBudget();
});
