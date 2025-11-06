document.getElementById('add-money-btn').addEventListener('click', function(e) {
    e.preventDefault();

   const accountNumber = document.getElementById('account-number').value;

   const amount = getInputValuebyIdFloat('add-amount');
   const pin = getInputValueByIdInt('add-pin');
   
    const mainBalance = getInnerTextValueById('main-balance');

    if(amount < 0){
        alert('insufficient balance to add');
        return;
    }

     if (pin === 1234) {
        const newAmount = amount + mainBalance;
         setInnerTextValueById('main-balance',newAmount);
         clearElementValueById('add-amount');
         clearElementValueById('add-pin');
        //  mainBalance.innerText = newAmount; 
        //  amount.value = '';
        //  pin.value = '';
        const transitionContainer = document.getElementById('Transition-history');
        
        const banks = document.getElementById('all-bank').value;
        const div = document.createElement('div');
        div.classList.add('bg-indigo-500', 'text-white', 'p-5', 'mb-5', 'mt-5')
        div.innerHTML = `
        <h2>Added ${amount} Taka</h2>
        <h3>From ${banks}</h3>
        <h3>Account Number Is ${accountNumber}</h3>

        `
        transitionContainer.appendChild(div);
    }

    else {
        alert('invalid pin');
        clearElementValueById('add-amount');
         clearElementValueById('add-pin');
        // amount.value = '';
        // pin.value = '';

    }
    
    })   