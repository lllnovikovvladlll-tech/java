const userInput = document.getElementById('userInput');
const submitBtn = document.getElementById('submitBtn');
const responseBox = document.getElementById('responseBox');
const responseText = document.getElementById('responseText');

let step = 'name';
let userName = '';

function handleSubmit() {
    const input = userInput.value.trim();
    
    if (input === '') {
        responseText.textContent = 'Пожалуйста, введите данные!';
        responseBox.classList.add('show');
        return;
    }
    
    if (step === 'name') {
        userName = input;
        const response = `Привет, ${userName}! Рад с вами познакомиться! 👋`;
        responseText.textContent = response;
        responseBox.classList.add('show');
        userInput.value = '';
        userInput.placeholder = 'Введите год рождения (например, 1990)';
        step = 'year';
    } 
    else if (step === 'year') {
        const birthYear = Number(input);
        
        if (isNaN(birthYear) || birthYear < 1900 || birthYear > 2026) {
            responseText.textContent = 'Пожалуйста, введите корректный год рождения!';
            responseBox.classList.add('show');
            return;
        }
        
        const currentYear = new Date().getFullYear();
        const age = currentYear - birthYear;
        const response = `${userName}, вам сейчас ${age} лет!`;
        responseText.textContent = response;
        responseBox.classList.add('show');
        userInput.value = '';
        userInput.placeholder = 'Напишите длинну одной из сторон квадрата';
        step = 'side';
    } 
    else if (step === 'side') {
        const sideleghth = Number(input);

        if (isNaN(sideleghth) || sideleghth <= 0) {
            responseText.textContent = 'Пожалуйста, введите корректную длину стороны!';
            responseBox.classList.add('show');
            return;
        }

        const area = sideleghth * 4;
        const response = `${userName}, периметр квадрата с длиной стороны ${sideleghth} равен ${area}!`;
        responseText.textContent = response;
        responseBox.classList.add('show');
        userInput.value = '';
        userInput.placeholder = 'Как вас зовут?';
        step = 'name';
        userName = '';
    }
}

submitBtn.addEventListener('click', handleSubmit);

userInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        handleSubmit();
    }
});
