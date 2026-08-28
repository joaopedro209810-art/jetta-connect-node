const loginButton = document.getElementById('loginButton');
const logoutButton = document.getElementById('logoutButton');

const loginScreen = document.getElementById('loginScreen');
const appScreen = document.getElementById('appScreen');

loginButton.addEventListener('click', () => {
    loginScreen.classList.add('hidden');
    appScreen.classList.remove('hidden');
});

logoutButton.addEventListener('click', () => {
    appScreen.classList.add('hidden');
    loginScreen.classList.remove('hidden');
});


// NAVEGAÇÃO

const navButtons = document.querySelectorAll('.nav-button');
const pages = document.querySelectorAll('.page');

navButtons.forEach(button => {

    button.addEventListener('click', () => {

        const pageName = button.dataset.page;

        navButtons.forEach(btn => {
            btn.classList.remove('active');
        });

        button.classList.add('active');

        pages.forEach(page => {
            page.classList.remove('active-page');
        });

        document
            .getElementById(pageName)
            .classList.add('active-page');

    });

});


// MOTOR

const engineButton = document.getElementById('engineButton');
const engineStatus = document.getElementById('engineStatus');
const engineCard = document.getElementById('engineCard');

let engineOn = false;

engineButton.addEventListener('click', () => {

    engineOn = !engineOn;

    if (engineOn) {

        engineStatus.textContent = 'Ligado';
        engineStatus.style.color = '#10b981';

        engineButton.textContent = 'Desligar Motor';

        engineCard.style.borderColor = '#10b981';

    } else {

        engineStatus.textContent = 'Desligado';
        engineStatus.style.color = '#8093ad';

        engineButton.textContent = 'Ligar Motor';

        engineCard.style.borderColor = '#233044';
    }

});


// PORTAS

const lockButton = document.getElementById('lockButton');
const lockStatus = document.getElementById('lockStatus');
const lockIcon = document.getElementById('lockIcon');

let locked = true;

lockButton.addEventListener('click', () => {

    locked = !locked;

    if (locked) {

        lockStatus.textContent = 'Trancado';
        lockButton.textContent = 'Destrancar';

        lockIcon.className = 'fa-solid fa-lock';

    } else {

        lockStatus.textContent = 'Destrancado';
        lockButton.textContent = 'Trancar';

        lockIcon.className = 'fa-solid fa-lock-open';

    }

});


// TEMPERATURA

const minusTemp = document.getElementById('minusTemp');
const plusTemp = document.getElementById('plusTemp');

const temperature = document.getElementById('temperature');

let temp = 21;

function updateTemperature() {
    temperature.textContent = temp + '°C';
}

minusTemp.addEventListener('click', () => {

    if (temp > 16) {
        temp--;
        updateTemperature();
    }

});

plusTemp.addEventListener('click', () => {

    if (temp < 30) {
        temp++;
        updateTemperature();
    }

});


// AR-CONDICIONADO

const acSwitch = document.getElementById('acSwitch');
const temperatureControls =
    document.getElementById('temperatureControls');

acSwitch.addEventListener('change', () => {

    if (acSwitch.checked) {
        temperatureControls.style.display = 'flex';
    } else {
        temperatureControls.style.display = 'none';
    }

});