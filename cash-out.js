document.getElementById('withdraw-btn').addEventListener('click', function(e) {
    e.preventDefault();
     const withdrawAmount = document.getElementById('withdraw-amount');
     const withdrawAmountValue = withdrawAmount.value;
     const convertedAmountValue = parseFloat(withdrawAmountValue);
     const withdrawPin = document.getElementById('withdraw-pin');
     const withdrawPinValue = withdrawPin.value;
     const converedWithdrawPinValue = parseInt(withdrawPinValue);
     const mainBalance = document.getElementById('main-balance');
    const mainBalanceValue = mainBalance.innerText;
    const convertedMainBalance = parseFloat(mainBalanceValue);
     
    if (converedWithdrawPin === 1234){
        const newWithdraw = convertedMainBalance - convertedWithdrawAmountValue;
        mainBalance.innerText = newWithdraw; 
        withdrawAmount.value = '';
        withdrawPin.value = '';
    }
    else {
        alert('invalid pin')
        withdrawAmount.value = '';
        withdrawPin.value = '';
    }
     
})