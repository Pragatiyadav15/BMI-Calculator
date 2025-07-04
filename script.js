// 1. the submit button is in form itslef so we will select form itself in queryselector 
// 2. to stop the default action of form we will apply some method in events itself
// 3. addevelistener is same for all

  const form = document.querySelector('form');

  form.addEventListener('submit' , function(e) {
e.preventDefault(); // to stop the deafult actionn

const height = parseInt(document.querySelector('#height').value);
const weight = parseInt(document.querySelector('#weight').value);
const results = document.querySelector('#results');

if(height === ''|| height < 0 || isNaN(height)){
    results.innerHTML = `please give a valid height ${height}`;
}
else if(weight === ''|| weight < 0 || isNaN(weight)){
    results.innerHTML = `please give a valid weight ${weight}`;
}else{
    const bmi = (weight / ((height*height)/10000)).toFixed(2);

    let category = '';

    if(bmi < 18.6){
        category = 'underweight';
    }
    else if(bmi >18.6 || bmi < 24.9 ){
        category = 'Normal Range';
    }
    else {
        category = 'Overweight';
    }
    results.innerHTML = `<span> ${bmi} - ${category} </span>`;
}

  


  

});

