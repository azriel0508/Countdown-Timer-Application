// Constants
// The timer always starts from 60 seconds (1 minute) as required by the assignment
const TOTAL_SECONDS = 60;

// State variables
// secondsLeft tracks how many seconds remain on the countdown
let secondsLeft = TOTAL_SECONDS;

// intervalId holds the reference to our repeating timer so we can stop it later
// It's null when the timer is not running
let intervalId = null;

// isPaused tracks whether the timer is currently paused
let isPaused = false;

// Get references to HTML elements
// We grab these once here so we don't have to search for them every time
const timerEl  = document.getElementById('timer');
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const stopBtn  = document.getElementById('stopBtn');

// formatTime
// Converts a number of seconds into "MM:SS" format for display
// e.g. 65 seconds becomes "01:05"
// padStart(2, '0') adds a leading zero if the number is less than 10
function formatTime(s) {
  const mins = String(Math.floor(s / 60)).padStart(2, '0');
  const secs = String(s % 60).padStart(2, '0');
  return `${mins}:${secs}`;
}

// updateDisplay
// Updates the timer text on screen and handles the colour change at 15 seconds
// Called every second while the timer is running
function updateDisplay() {
  // Update the visible countdown text
  timerEl.textContent = formatTime(secondsLeft);

  // When under 15 seconds, add the "warning" CSS class which turns the text
  // red and adds a dark background — required by Task 2 (Apple 15%)
  if (secondsLeft < 15) {
    timerEl.classList.add('warning');
  } else {
    timerEl.classList.remove('warning');
  }
}

// startTimer
// Starts the countdown when the Start button is clicked — Task 3 (Timer 15%)
// Also handles the button disable/enable states — Task 3 (Disable button 10%)
function startTimer() {
  // If the timer is already running, do nothing (prevents double-starting)
  if (intervalId) return;

  // Disable Start, enable Pause and Stop as required by Task 3
  startBtn.disabled = true;
  pauseBtn.disabled = false;
  stopBtn.disabled  = false;
  isPaused = false;

  // setInterval runs the function inside every 1000ms (1 second)
  intervalId = setInterval(() => {
    secondsLeft--;       // count down by one second
    updateDisplay();     // refresh what's shown on screen

    // When the timer hits zero, stop everything and alert the user
    // Required by Task 3 (Timer 15%)
    if (secondsLeft <= 0) {
      clearInterval(intervalId);
      intervalId = null;
      alert('Time is up! Take a short break.');
      resetState(); // put buttons back to their initial state
    }
  }, 1000);
}

// pauseTimer
// Pauses or resumes the timer when the Pause button is clicked
// The button text switches between "Pause" and "Resume" — Task 3 (Pause 15%)
function pauseTimer() {
  if (!isPaused) {
    // Pausing
    // Stop the interval so the countdown freezes (but doesn't reset)
    clearInterval(intervalId);
    intervalId = null;
    isPaused = true;
    pauseBtn.textContent = 'Resume'; // change button label as required

  } else {
    // Resuming
    isPaused = false;
    pauseBtn.textContent = 'Pause'; // switch label back

    // Restart the countdown from where it left off
    intervalId = setInterval(() => {
      secondsLeft--;
      updateDisplay();

      if (secondsLeft <= 0) {
        clearInterval(intervalId);
        intervalId = null;
        alert('Time is up! Take a short break.');
        resetState();
      }
    }, 1000);
  }
}

// stopTimer
// Stops the timer and resets everything back to the beginning — Task 3 (Timer 15%)
// The timer only starts again when Start is clicked
function stopTimer() {
  clearInterval(intervalId); // stop the countdown
  intervalId = null;
  secondsLeft = TOTAL_SECONDS; // reset back to 60 seconds
  updateDisplay();             // show "01:00" again
  resetState();                // put buttons back to initial state
}

// resetState
// Returns all buttons to their initial state after Stop or when time runs out
// Start enabled, Pause and Stop disabled — required by Task 3 (Disable button 10%)
function resetState() {
  isPaused = false;
  pauseBtn.textContent = 'Pause'; // make sure the label isn't stuck on "Resume"
  startBtn.disabled = false;      // re-enable Start
  pauseBtn.disabled = true;       // disable Pause
  stopBtn.disabled  = true;       // disable Stop
  timerEl.classList.remove('warning'); // remove the red warning style
}
