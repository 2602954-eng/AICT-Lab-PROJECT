// script.js - the only JavaScript file. It is linked on every page.
// Each feature is a small function. A function first checks that its part
// exists on the page, so the same file works on all pages.
//
// Features:
//   1. Current year in the footer
//   2. Greeting by time of day (Home)
//   3. Dark / light mode button
//   4. Back to top button
//   5. Donation pledge calculator (Services)
//   6. Contact form validation + character counter (Contact)
//   7. Relief request form validation (Request Relief)


// Helper: shows a red error under a field. Pass '' to clear it.
// The error box has the id of the field plus "Error" (example: cNameError).
function setError(fieldId, text) {
  document.getElementById(fieldId + 'Error').textContent = text;
  document.getElementById(fieldId).classList.toggle('is-invalid', text !== '');
}

// Helper: shows a Bootstrap alert box. type = 'success', 'danger', ...
function showAlert(boxId, text, type) {
  const box = document.getElementById(boxId);
  box.className = 'alert alert-' + type;
  box.textContent = text;
  box.hidden = false;
}


// ---------- 1. Current year in the footer ----------
function showYear() {
  const year = document.querySelector('.year');
  year.textContent = new Date().getFullYear();
}


// ---------- 2. Greeting by time of day ----------
function showGreeting() {
  const box = document.getElementById('greeting');
  if (box === null) return;      // this page has no greeting

  const hour = new Date().getHours();   // 0 to 23
  let greeting = 'Good evening';
  if (hour < 12) {
    greeting = 'Good morning';
  } else if (hour < 18) {
    greeting = 'Good afternoon';
  }
  box.textContent = greeting + '! Welcome to Rahat. If your area needs help, use Request Relief in the menu.';
}


// ---------- 3. Dark / light mode ----------
// Bootstrap 5.3 has a dark theme built in. We only change data-bs-theme on <html>.
function setupDarkMode() {
  const button = document.getElementById('themeToggle');

  button.addEventListener('click', function () {
    const page = document.documentElement;
    if (page.getAttribute('data-bs-theme') === 'dark') {
      page.setAttribute('data-bs-theme', 'light');
      button.textContent = 'Dark mode';
    } else {
      page.setAttribute('data-bs-theme', 'dark');
      button.textContent = 'Light mode';
    }
  });
}


// ---------- 4. Back to top button ----------
function setupBackToTop() {
  const button = document.getElementById('backToTop');

  // show the button only after scrolling down 300 pixels
  window.addEventListener('scroll', function () {
    if (window.scrollY > 300) {
      button.classList.add('show-top');
    } else {
      button.classList.remove('show-top');
    }
  });

  button.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}


// ---------- 5. Donation pledge calculator ----------
function setupPledgeCalculator() {
  const inputs = document.querySelectorAll('.pledge-qty');
  if (inputs.length === 0) return;

  // adds up quantity x price for every service
  function calculate() {
    let total = 0;
    for (let i = 0; i < inputs.length; i++) {
      const quantity = Number(inputs[i].value);
      const price = Number(inputs[i].dataset.price);   // the price is written in data-price in the HTML
      if (quantity > 0) {
        total = total + quantity * price;
      }
    }
    document.getElementById('pledgeTotal').textContent = 'PKR ' + total.toLocaleString('en-US');
  }

  for (let i = 0; i < inputs.length; i++) {
    inputs[i].addEventListener('input', calculate);
  }

  document.getElementById('pledgeReset').addEventListener('click', function () {
    for (let i = 0; i < inputs.length; i++) {
      inputs[i].value = 0;
    }
    calculate();
  });
}


// ---------- 6. Contact form ----------
function setupContactForm() {
  const form = document.getElementById('contactForm');
  if (form === null) return;

  // live character counter under the message box
  const messageBox = document.getElementById('cMessage');
  messageBox.addEventListener('input', function () {
    document.getElementById('charCount').textContent = messageBox.value.length;
  });

  form.addEventListener('submit', function (event) {
    event.preventDefault();   // stop the page from reloading

    const name = document.getElementById('cName').value.trim();
    const email = document.getElementById('cEmail').value.trim();
    const phone = document.getElementById('cPhone').value.trim();
    const subject = document.getElementById('cSubject').value;
    const message = messageBox.value.trim();
    let allGood = true;

    // name must not be empty
    if (name === '') {
      setError('cName', 'Please enter your name.');
      allGood = false;
    } else {
      setError('cName', '');
    }

    // email must look like something@something.something
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      setError('cEmail', 'Please enter a valid email address.');
      allGood = false;
    } else {
      setError('cEmail', '');
    }

    // phone is optional, but if it is written it must look like a phone number
    if (phone !== '' && !/^[0-9+\-\s]{7,15}$/.test(phone)) {
      setError('cPhone', 'Please enter a valid phone number.');
      allGood = false;
    } else {
      setError('cPhone', '');
    }

    // a subject must be chosen
    if (subject === '') {
      setError('cSubject', 'Please choose a subject.');
      allGood = false;
    } else {
      setError('cSubject', '');
    }

    // message must have at least 10 characters
    if (message.length < 10) {
      setError('cMessage', 'Please write at least 10 characters.');
      allGood = false;
    } else {
      setError('cMessage', '');
    }

    if (allGood === false) {
      showAlert('contactAlert', 'Please fix the fields marked in red.', 'danger');
      return;
    }

    showAlert('contactAlert', 'Thank you, ' + name + '! Your message was sent. We will reply soon.', 'success');
    form.reset();
    document.getElementById('charCount').textContent = 0;
  });
}


// ---------- 7. Relief request form ----------
function setupRequestForm() {
  const form = document.getElementById('requestForm');
  if (form === null) return;

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    const name = document.getElementById('rName').value.trim();
    const phone = document.getElementById('rPhone').value.trim();
    const area = document.getElementById('rArea').value.trim();
    const people = Number(document.getElementById('rPeople').value);
    const need = document.getElementById('rNeed').value;
    let allGood = true;

    if (name === '') {
      setError('rName', 'Please enter your name.');
      allGood = false;
    } else {
      setError('rName', '');
    }

    if (!/^[0-9+\-\s]{7,15}$/.test(phone)) {
      setError('rPhone', 'Please enter a valid phone number.');
      allGood = false;
    } else {
      setError('rPhone', '');
    }

    if (area === '') {
      setError('rArea', 'Please enter the area or town.');
      allGood = false;
    } else {
      setError('rArea', '');
    }

    if (people < 1) {
      setError('rPeople', 'Enter how many people are affected (1 or more).');
      allGood = false;
    } else {
      setError('rPeople', '');
    }

    if (need === '') {
      setError('rNeed', 'Please choose what is needed most.');
      allGood = false;
    } else {
      setError('rNeed', '');
    }

    if (allGood === false) {
      showAlert('requestAlert', 'Please fix the fields marked in red.', 'danger');
      return;
    }

    showAlert('requestAlert', 'Request received for ' + area + ' (' + people + ' people, ' + need + '). Our team will contact you on ' + phone + '.', 'success');
    form.reset();
  });
}


// ---------- Start everything ----------
showYear();
showGreeting();
setupDarkMode();
setupBackToTop();
setupPledgeCalculator();
setupContactForm();
setupRequestForm();
