const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');

menuBtn.addEventListener('click', function () {
  navLinks.classList.toggle('open');
});

const filterButtons = document.querySelectorAll('.filters button');
const cards = document.querySelectorAll('.card');

filterButtons.forEach(function (button) {
  button.addEventListener('click', function () {
    const filter = button.dataset.filter;
    cards.forEach(function (card) {
      card.hidden = filter !== 'all' && card.dataset.category !== filter;
    });
  });
});

const questions = document.querySelectorAll('.question');

questions.forEach(function (question) {
  question.addEventListener('click', function () {
    const answer = question.nextElementSibling;
    answer.hidden = !answer.hidden;
  });
});

const form = document.getElementById('bookingForm');

if (form) {
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    let valid = true;

    function check(id, isCorrect, message) {
      const error = document.getElementById(id + 'Error');
      if (isCorrect) {
        error.textContent = '';
      } else {
        error.textContent = message;
        valid = false;
      }
    }

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const date = document.getElementById('date').value;
    const guests = Number(document.getElementById('guests').value);

    const now = new Date();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const today = now.getFullYear() + '-' + month + '-' + day;

    check('name', name.length >= 3, 'Enter at least 3 letters.');
    check('email', /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email), 'Enter a correct email.');
    check('phone', /^01[0-9]{9}$/.test(phone), 'Enter 11 digits starting with 01.');
    check('date', date >= today, 'Choose today or a later date.');
    check('guests', Number.isInteger(guests) && guests >= 1 && guests <= 12, 'Enter a number from 1 to 12.');

    const success = document.getElementById('success');
    if (valid) {
      success.textContent = 'Thank you, ' + name + '! Your details are correct (demo only).';
      form.reset();
    } else {
      success.textContent = '';
    }
  });
}