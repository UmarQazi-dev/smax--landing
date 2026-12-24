// Sample ideas for the demo at the top of the page.
// rows: [left, middle, status, highlighted?]   options: [label, value]
const IDEAS = {
  salon: {
    prompt: 'I need a booking app for my salon, so clients stop calling to ask for a time.',
    name: 'Glow Salon', heading: 'Today’s bookings',
    rows: [['10:00', 'Sara, cut and style', 'Confirmed'], ['11:30', 'Hina, colour', 'Waiting', true], ['13:00', 'Maya, treatment', 'Confirmed'], ['15:15', 'Zoe, trim', 'Confirmed']],
    chart: 'Bookings this week', bars: [30, 42, 36, 54, 68, 72, 24], hotBar: 5,
    phone: 'Pick a time for your cut', options: [['10:30', 'Free'], ['12:00', 'Free'], ['14:15', 'Free'], ['16:00', 'Free']], hotOption: 1, cta: 'Book 12:00',
  },
  food: {
    prompt: 'Build an ordering app for my burger place, with live updates from the kitchen.',
    name: 'Stack Burgers', heading: 'Kitchen orders',
    rows: [['#41', 'Double stack, fries', 'Cooking', true], ['#42', 'Chicken burger, cola', 'Cooking', true], ['#43', 'Veggie stack', 'Ready'], ['#44', 'Kids box, juice', 'Ready']],
    chart: 'Orders by hour', bars: [18, 34, 66, 52, 28, 60, 72], hotBar: 6,
    phone: 'What are you hungry for?', options: [['Double stack', 'Add'], ['Chicken', 'Add'], ['Veggie stack', 'Add'], ['Fries', 'Add']], hotOption: 0, cta: 'View order',
  },
  fitness: {
    prompt: 'Make an app where my gym clients see their plan and I can see who trained.',
    name: 'Coachline', heading: 'Clients this week',
    rows: [['Mon', 'Ali, upper body', 'Done'], ['Tue', 'Noor, intervals', 'Done'], ['Wed', 'Sam, leg day', 'Missed', true], ['Thu', 'Iqra, full body', 'Done']],
    chart: 'Workouts completed', bars: [40, 58, 34, 62, 72, 48, 20], hotBar: 4,
    phone: 'Leg day, let’s go', options: [['Squats', '4 × 8'], ['Lunges', '3 × 12'], ['Leg press', '3 × 10'], ['Calf raises', '3 × 15']], hotOption: 0, cta: 'Start workout',
  },
};

const $ = (selector) => document.querySelector(selector);

function el(tag, text, hot, children = []) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (hot) node.className = 'hot';
  node.append(...children);
  return node;
}

let typing;
function typePrompt(text) {
  clearInterval(typing);
  const target = $('#demo-prompt');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    target.textContent = text;
    return;
  }
  let shown = 0;
  typing = setInterval(() => {
    shown += 2;
    target.textContent = text.slice(0, shown);
    if (shown >= text.length) clearInterval(typing);
  }, 24);
}

function showIdea(key) {
  const idea = IDEAS[key];
  document.querySelectorAll('[data-idea]').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.idea === key));
  });
  document.querySelectorAll('[data-demo]').forEach((node) => {
    node.textContent = idea[node.dataset.demo];
  });
  $('#demo-rows').replaceChildren(...idea.rows.map(([left, middle, status, hot]) =>
    el('li', '', false, [el('b', left), el('span', middle), el('em', status, hot)])));
  $('#demo-options').replaceChildren(...idea.options.map(([label, value], i) =>
    el('li', '', i === idea.hotOption, [el('b', label), el('span', value)])));
  $('#demo-bars').replaceChildren(...idea.bars.map((height, i) => {
    const bar = el('i', '', i === idea.hotBar);
    bar.style.height = `${height / 0.72}%`;
    return bar;
  }));
  typePrompt(idea.prompt);
}

showIdea('salon');

document.querySelectorAll('[data-idea]').forEach((button) => {
  button.addEventListener('click', () => showIdea(button.dataset.idea));
});

// The form opens the visitor's email app with the message written.
// It sends to the address in the #email-link link in index.html.
$('#contact-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const form = Object.fromEntries(new FormData(event.target));
  const subject = `App idea from ${form.name}`;
  const body = `${form.idea}\n\nType: ${form.kind}\nName: ${form.name}\nEmail: ${form.email}`;
  $('#form-status').textContent = 'Your email app should open with the message written. Press send there and it reaches me.';
  location.href = `${$('#email-link').href}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

// Phone menu
const menuButton = $('#menu-button');
function setMenu(open) {
  $('#menu').classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', String(open));
}
menuButton.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
$('#menu').addEventListener('click', (event) => { if (event.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (event) => { if (event.key === 'Escape') setMenu(false); });

// Dark and light theme, remembered for the next visit
$('#theme').addEventListener('click', () => {
  const root = document.documentElement;
  root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
  try { localStorage.theme = root.dataset.theme; } catch {}
});

// Highlight the menu link of the section on screen
const menuLinks = [...document.querySelectorAll('#menu a')];
const sections = menuLinks.map((link) => $(link.hash));
function markSection() {
  const atBottom = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
  let current = 0;
  sections.forEach((section, i) => {
    if (section.getBoundingClientRect().top < innerHeight * 0.4) current = i;
  });
  if (atBottom && scrollY > 0) current = sections.length - 1;
  menuLinks.forEach((link, i) => {
    if (i === current) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  });
}
addEventListener('scroll', markSection, { passive: true });
markSection();
