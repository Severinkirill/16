let initialTimeInSeconds = 20;

const timerDisplay = document.getElementById('timer-display');

function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
}

function updateTimer() {
    if (initialTimeInSeconds <= 0) {
            clearInterval(timerInterval);
            timerDisplay.textContent = '00:00';
            return;
    }

    timerDisplay.textContent = formatTime(initialTimeInSeconds);
            initialTimeInSeconds--;
    }

const timerInterval = setInterval(updateTimer, 1000);

updateTimer();