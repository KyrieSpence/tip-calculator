let selectedTip = 0;
 document.querySelector('#tip-15').addEventListener('click', (event) => {
        selectedTip = 0.15;
        document.querySelectorAll('button').forEach(b => b.classList.remove('active'));
        event.target.classList.add('active');
    });
 document.querySelector('#tip-18').addEventListener('click', () => {
        selectedTip = 0.18;
        document.querySelectorAll('button').forEach(b => b.classList.remove('active'));
        event.target.classList.add('active');
    });
document.querySelector('#tip-20').addEventListener('click', (event) => {
        selectedTip = 0.20;
        document.querySelectorAll('button').forEach(b => b.classList.remove('active'));
        event.target.classList.add('active');
    });
document.querySelector('#tip-25').addEventListener('click', (event) => {
        selectedTip = 0.25;
        document.querySelectorAll('button').forEach(b => b.classList.remove('active'));
        event.target.classList.add('active');
    });
document.querySelector('#calculate-btn').addEventListener('click', (event) => {
        let billAmount = parseFloat(document.querySelector('#bill-amount').value);

        if (isNaN(billAmount) || billAmount <= 0) {
            alert('Please enter a valid bill amount.');
            return;
        }
        if (selectedTip === 0) {
            alert('Please select a tip percentage.');
            return;
        }
        let tipAmount = billAmount * selectedTip;
        let totalAmount = billAmount + tipAmount;
        document.querySelector('#tip-amount').textContent = 'Tip: $' + tipAmount.toFixed(2);
        document.querySelector('#total-amount').textContent = 'Total: $' + totalAmount.toFixed(2);
});