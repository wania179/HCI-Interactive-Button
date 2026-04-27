document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('clickBtn');
    const statusDiv = document.getElementById('statusDiv');
    const statusText = document.getElementById('statusText');
    
    let count = 0;
    const LIMIT = 5;

    btn.addEventListener('click', () => {
        if (count < LIMIT) {
            count++;
            
            // 1. Provide immediate feedback (Gulf of Evaluation)
            // Visual feedback: Change color and scale
            btn.classList.add('pressed');
            btn.disabled = true;

            // Immediate partial info in status area
            statusDiv.style.display = 'block';
            statusText.textContent = `Processing...`;

            // 2. Simulate feedback duration (e.g., waiting for server)
            setTimeout(() => {
                // Revert button state
                btn.classList.remove('pressed');
                
                if (count < LIMIT) {
                    btn.disabled = false;
                }

                // Final state update
                statusText.textContent = `Processed ${count} time${count > 1 ? 's' : ''}`;
                
                // 3. Handle Constraints
                if (count >= LIMIT) {
                    btn.disabled = true;
                    btn.textContent = 'Limit Reached';
                    statusText.textContent += ' (Constraint Active)';
                }
            }, 1500); // 1.5 seconds delay for demonstration
        }
    });
});
