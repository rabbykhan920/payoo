document.getElementById('add-money-btn').addEventListener('click', function(e) {
    e.preventDefault();
    const amount = document.getElementById('add-amount');
     const amountValue = amount.value;
     const pin = document.getElementById('add-pin');    
    const pinValue = pin.value;
    const convertedPinValue = parseInt(pinValue);
    const convertedAmountValue = parseFloat(amountValue);
    const mainBalance = document.getElementById('main-balance');
    const mainBalanceValue = mainBalance.innerText;
    const convertedMainBalanceValue = parseFloat(mainBalanceValue);
    console.log(convertedMainBalanceValue); 

     if (convertedPinValue === 1234) {
        const newAmount = convertedAmountValue + convertedMainBalanceValue ;
         console.log(newAmount);
         mainBalance.innerText = newAmount; 
         amount.value = '';
         pin.value = '';
    }
    else {
        alert('invalid pin')
    }
    
    })   