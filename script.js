const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const questionContainer = document.getElementById('questionContainer');
const acceptedContainer = document.getElementById('acceptedContainer');
const buttonsContainer = document.querySelector('.buttons');

function positionNoButton() {
    if (!noBtn.classList.contains('running')) {
        noBtn.classList.add('running');
    }
    
    const buttonsRect = buttonsContainer.getBoundingClientRect();
    const btnWidth = noBtn.offsetWidth;
    const btnHeight = noBtn.offsetHeight;
    
    const maxX = buttonsRect.width - btnWidth - 20;
    const maxY = buttonsRect.height - btnHeight - 20;
    
    const randomX = Math.max(20, Math.random() * maxX);
    const randomY = Math.max(20, Math.random() * maxY);
    
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
}

yesBtn.addEventListener('click', () => {
    questionContainer.classList.add('hidden');
    acceptedContainer.classList.remove('hidden');
});

noBtn.addEventListener('mouseenter', () => {
    positionNoButton();
});

noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    positionNoButton();
});

noBtn.addEventListener('click', (e) => {
    e.preventDefault();
});