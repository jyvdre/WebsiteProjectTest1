let timerInterval = null;
let timeRemaining = 1500; // 25 minutes in seconds
let isRunning = false;
let pomodoroCount = 1;
let currentSessionDuration = 25;

// Session Panel Functions
function showSessionPanel() {
  const panel = document.getElementById('session-panel');
  if (!panel) return;
  panel.classList.remove('hidden');
  // add a show class for animations
  panel.classList.add('show');
  showModeSelection();
}

function hideSessionPanel() {
  const panel = document.getElementById('session-panel');
  if (!panel) return;
  panel.classList.remove('show');
  panel.classList.add('hidden');
}

function showModeSelection() {
  document.getElementById('mode-selection').classList.remove('hidden');
  document.getElementById('create-session').classList.add('hidden');
  document.getElementById('join-session').classList.add('hidden');
}

function showCreateSession() {
  const createForm = document.getElementById('create-session');
  const modeSelection = document.getElementById('mode-selection');
  
  if (createForm.classList.contains('hidden')) {
    modeSelection.classList.add('hidden');
    createForm.classList.remove('hidden');
  } else {
    modeSelection.classList.remove('hidden');
    createForm.classList.add('hidden');
  }
}

function showJoinSession() {
  const joinForm = document.getElementById('join-session');
  const modeSelection = document.getElementById('mode-selection');
  
  if (joinForm.classList.contains('hidden')) {
    modeSelection.classList.add('hidden');
    joinForm.classList.remove('hidden');
    populateAvailableSessions();
  } else {
    modeSelection.classList.remove('hidden');
    joinForm.classList.add('hidden');
  }
}

function populateAvailableSessions() {
  const sessionsList = document.getElementById('available-sessions');
  const mockSessions = [
    { id: 1, subject: 'Mathematics', duration: 25, buddy: 'Student A' },
    { id: 2, subject: 'Programming', duration: 50, buddy: 'Student B' },
    { id: 3, subject: 'Physics', duration: 25, buddy: 'Student C' }
  ];

  sessionsList.innerHTML = mockSessions.map(session => `
    <div class="session-item" onclick="joinSession(${session.id}, '${session.subject}')">
      <strong>${session.subject}</strong><br>
      <small>${session.duration} minutes • ${session.buddy}</small>
    </div>
  `).join('');
}

// Session Management
function createSession(event) {
  event.preventDefault();
  const form = event.target;
  const subject = form.querySelector('input').value;
  const duration = parseInt(form.querySelector('select').value);
  
  currentSessionDuration = duration;
  timeRemaining = duration * 60;
  startActiveSession(subject);
}

function joinSession(sessionId, subject) {
  startActiveSession(subject);
}

function startActiveSession(subject) {
  const panel = document.getElementById('session-panel');
  if (panel) { panel.classList.remove('show'); panel.classList.add('hidden'); }
  document.getElementById('active-session').classList.remove('hidden');
  document.getElementById('session-subject').textContent = subject;
  pomodoroCount = 1;
  updatePomodoroCount();
  updateTimerDisplay();
}

function endSession() {
  if (confirm('End study session?')) {
    resetSession();
    document.getElementById('active-session').classList.add('hidden');
    document.getElementById('session-panel').classList.remove('hidden');
    showModeSelection();
    alert('Great work! Session completed! 🎉');
  }
}

// Pomodoro Timer Functions
function startTimer() {
  if (isRunning) return;
  
  isRunning = true;
  document.getElementById('start-btn').classList.add('hidden');
  document.getElementById('pause-btn').classList.remove('hidden');

  timerInterval = setInterval(() => {
    timeRemaining--;
    updateTimerDisplay();

    if (timeRemaining === 0) {
      completePomodoro();
    }
  }, 1000);
}

function pauseTimer() {
  isRunning = false;
  clearInterval(timerInterval);
  document.getElementById('start-btn').classList.remove('hidden');
  document.getElementById('pause-btn').classList.add('hidden');
}

function completePomodoro() {
  clearInterval(timerInterval);
  isRunning = false;
  
  if (pomodoroCount < 3) {
    // Short break (5 minutes)
    alert('Pomodoro complete! Take a 5-minute break.');
    timeRemaining = 300;
    pomodoroCount++;
    updatePomodoroCount();
    updateTimerDisplay();
    document.getElementById('start-btn').classList.remove('hidden');
    document.getElementById('pause-btn').classList.add('hidden');
  } else {
    // Long break (15 minutes)
    alert('Amazing! You completed 3 pomodoros! Take a 15-minute break.');
    timeRemaining = 900;
    pomodoroCount = 1;
    updatePomodoroCount();
    updateTimerDisplay();
  }
}

function updateTimerDisplay() {
  const minutes = Math.floor(timeRemaining / 60);
  const seconds = timeRemaining % 60;
  document.getElementById('timer-display').textContent = 
    `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

function updatePomodoroCount() {
  document.getElementById('pomodoro-count').textContent = pomodoroCount;
}

function resetSession() {
  clearInterval(timerInterval);
  isRunning = false;
  timeRemaining = 1500;
  pomodoroCount = 1;
  updateTimerDisplay();
  document.getElementById('start-btn').classList.remove('hidden');
  document.getElementById('pause-btn').classList.add('hidden');
}

// Chat Functions
function sendMessage() {
  const input = document.getElementById('message-input');
  const message = input.value.trim();
  
  if (message) {
    const chatMessages = document.getElementById('chat-messages');
    const messageElement = document.createElement('div');
    messageElement.className = 'message own';
    messageElement.textContent = message;
    chatMessages.appendChild(messageElement);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    input.value = '';

    // Simulate buddy response
    setTimeout(() => {
      const buddyMessage = document.createElement('div');
      buddyMessage.className = 'message buddy';
      buddyMessage.textContent = 'Good point! Keep it up! 💪';
      chatMessages.appendChild(buddyMessage);
      chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 1000);
  }
}
