const currentDay = document.querySelector(".current-day");
const currentTime = document.querySelector(".current-time");

function displayUTCDay() {
    const presentTime = new Date();
    presentDay = presentTime.getUTCDay();
    const day = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    currentDay.innerHTML = day[presentDay];
}

function displayUTCTime(){
    const presentTime = new Date();
    let hour = presentTime.getUTCHours();
    let min = presentTime.getUTCMinutes();
    let sec = presentTime.getUTCSeconds();
    let UTCtime = `${(String(hour).padStart(2,'0'))}:${(String(min).padStart(2,'0'))}:${(String(sec).padStart(2,'0'))}`;
    currentTime.innerHTML = UTCtime;
}

setInterval(displayUTCDay, 1000);
setInterval(displayUTCTime,1000);

document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();

  let valid = true;

  const name = document.getElementById('name');
  const email = document.getElementById('email');
  const subject = document.getElementById('subject');
  const message = document.getElementById('message');
  const successMsg = document.getElementById('success');

  // Reset previous errors
  document.querySelectorAll('[data-testid^="test-contact-error"]').forEach(el => el.textContent = '');

  // Name
  if (!name.value.trim()) {
    document.getElementById('error-name').textContent = 'Full name is required.';
    valid = false;
  }

  // Email
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email.value.trim()) {
    document.getElementById('error-email').textContent = 'Email is required.';
    valid = false;
  } else if (!emailPattern.test(email.value)) {
    document.getElementById('error-email').textContent = 'Invalid email format.';
    valid = false;
  }

  // Subject
  if (!subject.value.trim()) {
    document.getElementById('error-subject').textContent = 'Subject is required.';
    valid = false;
  }

  // Message
  if (message.value.trim().length < 10) {
    document.getElementById('error-message').textContent = 'Message must be at least 10 characters.';
    valid = false;
  }

  if (valid) {
    successMsg.hidden = false;
    this.reset();
  } else {
    successMsg.hidden = true;
  }
});
