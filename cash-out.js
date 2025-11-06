document.getElementById('withdraw-btn').addEventListener('click', function(e) {
    e.preventDefault();
    const  cashOutAccount = document.getElementById('cash-out-account').value;
     const withdrawAmount = getInputValuebyIdFloat('withdraw-amount');
     const withdrawPin = getInputValueByIdInt('withdraw-pin');
     const mainBalance = getInnerTextValueById('main-balance');
     
    if(withdrawAmount > mainBalance){
        alert('insufficient balance to withdraw');
        return;
    }


    if (withdrawPin === 1234){
        const newWithdraw = mainBalance - withdrawAmount;
       setInnerTextValueById('main-balance',newWithdraw);
       clearElementValueById('withdraw-amount');
       clearElementValueById('withdraw-pin');

       const transitionContainer = document.getElementById('Transition-history');


       const div = document.createElement('div');
       div.classList.add('bg-indigo-500', 'p-5', 'rounded-md', 'mb-5', 'text-white', 'mt-5');
       div.innerHTML = `                    
        <h2>Added ${amount} Taka</h2>
        <h3>From ${banks}</h3>
        <h3>Account Number Is ${accountNumber}</h3>
       `
       transitionContainer.appendChild(div);

    }
    else {
        alert('invalid pin')
        clearElementValueById('withdraw-amount');
       clearElementValueById('withdraw-pin');
    }
     
})