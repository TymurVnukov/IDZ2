let timer = null;
let remaining = 0;
let paused = false;

const timeDisplay = document.getElementById('timeDisplay');
const durationInput = document.getElementById('duration');
const modeSelect = document.getElementById('mode');

function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function updateUI() {
    timeDisplay.textContent = formatTime(remaining);
    document.title = `⏳ ${formatTime(remaining)}`;
}

function notify() {
    if (Notification.permission === 'granted') {
        new Notification('⏰ Таймер завершено');
    }
}

function startTimer() {
    if (timer) return;

    if (!remaining) {
        remaining = Number(durationInput.value);
    }

    updateUI();

    timer = setInterval(() => {
        if (remaining <= 0) {
            clearInterval(timer);
            timer = null;
            notify();

            if (modeSelect.value === 'repeat') {
                remaining = Number(durationInput.value);
                startTimer();
            }
            return;
        }

        remaining--;
        updateUI();
    }, 1000);
}

function pauseTimer() {
    if (!timer) return;
    clearInterval(timer);
    timer = null;
}

function cancelTimer() {
    pauseTimer();
    remaining = 0;
    updateUI();
    document.title = 'Таймер';
}

document.getElementById('startBtn').onclick = startTimer;
document.getElementById('pauseBtn').onclick = pauseTimer;
document.getElementById('cancelBtn').onclick = cancelTimer;

if (Notification.permission !== 'granted') {
    Notification.requestPermission();
}

const params = new URLSearchParams(window.location.search);

if (params.has('duration')) {
    durationInput.value = params.get('duration');
}

if (params.has('mode')) {
    modeSelect.value = params.get('mode');
}

if (params.get('autostart') === 'true') {
    remaining = Number(durationInput.value);
    startTimer();
}
