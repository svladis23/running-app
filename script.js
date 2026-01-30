// Timer state
let timerInterval = null;
let remainingSeconds = 60;
let currentPhase = 'ready'; // 'ready', 'running', 'rest'
let isPaused = false;
let isRunning = false;

// DOM elements
const phaseIndicator = document.getElementById('phaseIndicator');
const phaseText = document.getElementById('phaseText');
const timerValue = document.getElementById('timerValue');
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const resetBtn = document.getElementById('resetBtn');

// Voice synthesis setup
let speechSynthesis = window.speechSynthesis;
let isVoiceEnabled = false;

// Initialize voice on user interaction
function initializeVoice() {
    if (speechSynthesis && !isVoiceEnabled) {
        // Test if speech synthesis is available
        try {
            const testUtterance = new SpeechSynthesisUtterance('');
            isVoiceEnabled = true;
        } catch (e) {
            console.warn('Speech synthesis not available:', e);
            isVoiceEnabled = false;
        }
    }
}

// Speak function with queue management
function speak(text, priority = false) {
    if (!isVoiceEnabled || !speechSynthesis) return;
    
    // Cancel any pending speech if priority
    if (priority) {
        speechSynthesis.cancel();
    }
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    utterance.volume = 1.0;
    
    utterance.onerror = (event) => {
        console.warn('Speech synthesis error:', event);
    };
    
    speechSynthesis.speak(utterance);
}

// Format time as MM:SS
function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

// Update UI
function updateUI() {
    // Update timer display
    timerValue.textContent = formatTime(remainingSeconds);
    
    // Update phase indicator
    phaseIndicator.className = 'phase-indicator ' + currentPhase;
    
    if (currentPhase === 'running') {
        phaseText.textContent = 'Running';
    } else if (currentPhase === 'rest') {
        phaseText.textContent = 'Rest';
    } else {
        phaseText.textContent = 'Ready';
    }
    
    // Update buttons
    if (isRunning && !isPaused) {
        startBtn.disabled = true;
        pauseBtn.disabled = false;
    } else if (isRunning && isPaused) {
        startBtn.disabled = false;
        pauseBtn.disabled = true;
    } else {
        startBtn.disabled = false;
        pauseBtn.disabled = true;
    }
}

// Switch phase
function switchPhase() {
    if (currentPhase === 'running') {
        currentPhase = 'rest';
        remainingSeconds = 60;
        speak('Start rest', true);
    } else if (currentPhase === 'rest') {
        currentPhase = 'running';
        remainingSeconds = 60;
        speak('Start running', true);
    }
    updateUI();
}

// Countdown announcements
function announceCountdown(seconds) {
    if (seconds === 10) {
        speak('10 seconds');
    } else if (seconds === 5) {
        speak('5 seconds');
    } else if (seconds === 3) {
        speak('3');
    } else if (seconds === 2) {
        speak('2');
    } else if (seconds === 1) {
        speak('1');
    }
}

// Timer tick
function tick() {
    if (isPaused) return;
    
    remainingSeconds--;
    
    // Announce countdown
    if (remainingSeconds <= 10 && remainingSeconds > 0) {
        announceCountdown(remainingSeconds);
    }
    
    // Update UI
    updateUI();
    
    // Check if timer reached zero
    if (remainingSeconds <= 0) {
        switchPhase();
    }
}

// Start timer
function startTimer() {
    if (isRunning && isPaused) {
        // Resume
        isPaused = false;
        updateUI();
    } else if (!isRunning) {
        // Start new
        initializeVoice();
        isRunning = true;
        isPaused = false;
        currentPhase = 'running';
        remainingSeconds = 60;
        speak('Start running', true);
        updateUI();
    }
    
    // Start interval
    if (timerInterval) {
        clearInterval(timerInterval);
    }
    timerInterval = setInterval(tick, 1000);
}

// Pause timer
function pauseTimer() {
    isPaused = true;
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
    updateUI();
}

// Reset timer
function resetTimer() {
    isRunning = false;
    isPaused = false;
    currentPhase = 'ready';
    remainingSeconds = 60;
    
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
    
    // Cancel any ongoing speech
    if (speechSynthesis) {
        speechSynthesis.cancel();
    }
    
    updateUI();
}

// Event listeners
startBtn.addEventListener('click', () => {
    initializeVoice();
    startTimer();
});

pauseBtn.addEventListener('click', pauseTimer);

resetBtn.addEventListener('click', resetTimer);

// Initialize UI
updateUI();

// Initialize voice on any user interaction
document.addEventListener('touchstart', initializeVoice, { once: true });
document.addEventListener('click', initializeVoice, { once: true });

// Prevent page from sleeping (Android optimization)
if ('wakeLock' in navigator) {
    let wakeLock = null;
    
    async function requestWakeLock() {
        try {
            wakeLock = await navigator.wakeLock.request('screen');
            wakeLock.addEventListener('release', () => {
                console.log('Wake lock released');
            });
        } catch (err) {
            console.warn('Wake lock not supported:', err);
        }
    }
    
    // Request wake lock when timer starts
    startBtn.addEventListener('click', requestWakeLock);
    
    // Release wake lock when timer stops
    resetBtn.addEventListener('click', () => {
        if (wakeLock) {
            wakeLock.release();
            wakeLock = null;
        }
    });
}
