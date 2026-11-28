import { topics as originalTopics } from './topics.js';
import { curriculum } from './curriculum.js';

const groups = ['Frontend', 'Node.js', 'Python', 'Databases', 'AI, MCP and Skills', 'Backstage', 'System Design', 'Software Factories', 'Coding', 'Backend', 'Production', 'Interview'];
const updatedCategories = {
  'typescript-node': 'Node.js',
  sql: 'Databases',
  'system-design': 'System Design',
  'software-factories': 'Software Factories',
  'factory-patterns': 'System Design',
};
// Keep the original topic IDs and exercise order so saved checkboxes carry over.
const allTopics = [...curriculum, ...originalTopics.map(topic => ({
  ...topic,
  category: updatedCategories[topic.id] ?? topic.category,
}))];
const topics = groups.flatMap(group => allTopics.filter(topic => topic.category === group));
const sessions = [
  ['JavaScript', 'Predict what closures capture, then transform and group a list of orders.', 'javascript-fundamentals'],
  ['React', 'Build a filterable list and form. Explain keys, state ownership, and batching.', 'react-fundamentals'],
  ['Node.js and SQL', 'Create a validated endpoint and test what happens when two requests compete for the last item.', 'node-api'],
  ['System design', 'Run a 40-minute mock interview on notification delivery.', 'system-design'],
  ['Project stories', 'Rehearse a decision, a production problem, and a mentoring story.', 'project-stories'],
];
const main = document.querySelector('main');
const navigation = document.querySelector('nav');
const menu = document.querySelector('#topic-menu');
const storageKey = 'senior-interview-practice-v1';
const exerciseKeys = new Set(topics.flatMap(topic => topic.tasks.map((_, index) => exerciseKey(topic, index))));
const completed = readProgress();
const mobile = window.matchMedia('(max-width: 800px)');
menu.open = !mobile.matches;
mobile.addEventListener('change', event => { menu.open = !event.matches; });

function exerciseKey(topic, index) {
  return `${topic.id}:${index}`;
}

function readProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
    return new Set(Array.isArray(saved) ? saved.filter(key => exerciseKeys.has(key)) : []);
  } catch {
    return new Set();
  }
}

function saveProgress() {
  try {
    localStorage.setItem(storageKey, JSON.stringify([...completed]));
  } catch {
    const note = document.querySelector('#save-status');
    if (note) note.textContent = 'Progress is available for this visit. Browser storage is unavailable.';
  }
}

function element(tag, className, content) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (content) node.textContent = content;
  return node;
}

function anchor(text, href, className) {
  const node = element('a', className, text);
  node.href = href;
  return node;
}

function countDone(topic) {
  return topic.tasks.filter((_, index) => completed.has(exerciseKey(topic, index))).length;
}

function updateOverall() {
  const progress = document.querySelector('#overall-progress');
  progress.replaceChildren();
  const label = element('span', '', `${completed.size} of ${exerciseKeys.size} exercises complete`);
  const meter = element('progress');
  meter.max = exerciseKeys.size;
  meter.value = completed.size;
  meter.setAttribute('aria-label', 'Total exercise progress');
  progress.append(label, meter);
}

function showNavigation(active) {
  const previouslyOpen = new Set(
    [...navigation.querySelectorAll('details[open]')].map(section => section.dataset.group),
  );
  navigation.replaceChildren();
  const overview = anchor('Start here', '#overview', 'nav-link nav-start');
  if (!active) overview.setAttribute('aria-current', 'page');
  navigation.append(overview);
  for (const group of groups) {
    const section = element('details', 'nav-section');
    section.dataset.group = group;
    section.open = group === (active?.category ?? 'Frontend') || previouslyOpen.has(group);
    section.append(element('summary', 'nav-group', group));
    for (const topic of topics.filter(item => item.category === group)) {
      const link = anchor(topic.title, `#${topic.id}`, 'nav-link');
      if (active?.id === topic.id) link.setAttribute('aria-current', 'page');
      link.append(element('span', 'nav-count', `${countDone(topic)}/${topic.tasks.length}`));
      section.append(link);
    }
    navigation.append(section);
  }
}

function showOverview() {
  const hero = element('section', 'hero');
  hero.append(element('p', 'eyebrow', 'Senior software engineer interviews'));
  hero.append(element('h1', '', 'Interview Study Plan'));
  hero.append(element('p', 'hero-description', 'Practice one concrete task at a time, from writing a solution in a blank editor to defending a system design out loud.'));
  hero.append(anchor('Start with JavaScript fundamentals', '#javascript-fundamentals', 'button'));
  main.append(hero);

  const start = element('section', 'start-section');
  start.append(element('h2', '', 'Your first five sessions'));
  start.append(element('p', 'section-description', 'Spend 5 minutes reviewing, 20 minutes doing the exercise, and 10 minutes testing and explaining it.'));
  const list = element('ol', 'session-list');
  for (const [title, description, id] of sessions) {
    const item = element('li', 'session');
    const link = anchor('', `#${id}`, 'session-link');
    const text = element('div');
    text.append(element('strong', '', title), element('span', '', description));
    link.append(text, element('span', 'arrow', '→'));
    item.append(link);
    list.append(item);
  }
  start.append(list);
  const browse = element('section', 'browse-section');
  browse.append(element('h2', '', 'Study areas'));
  const grid = element('div', 'topic-grid');
  for (const group of groups) {
    const card = element('section', 'group-card');
    card.append(element('h3', '', group));
    const list = element('ul');
    for (const topic of topics.filter(item => item.category === group)) {
      const item = element('li');
      item.append(anchor(topic.title, `#${topic.id}`));
      list.append(item);
    }
    card.append(list);
    grid.append(card);
  }
  browse.append(grid);
  main.append(start, browse);
}

function showTopic(topic) {
  const intro = element('header', 'topic-header');
  intro.append(anchor('← Study plan', '#overview', 'back-link'));
  intro.append(element('p', 'eyebrow', topic.category));
  intro.append(element('h1', '', topic.title));
  if (topic.priority) intro.append(element('p', 'section-description', topic.priority));
  if (topic.intro) intro.append(element('p', 'topic-intro', topic.intro));
  main.append(intro);

  const exercises = element('section', 'exercises');
  const header = element('div', 'exercise-header');
  const count = element('span', 'exercise-count');
  const saveStatus = element('p', 'save-status');
  saveStatus.id = 'save-status';
  saveStatus.setAttribute('role', 'status');
  const updateCount = () => {
    count.textContent = `${countDone(topic)} of ${topic.tasks.length} done`;
  };
  updateCount();
  header.append(element('h2', '', 'Practice tasks'), count);
  exercises.append(header, saveStatus);
  topic.tasks.forEach((task, index) => {
    const card = element('article', 'exercise-card');
    const controls = element('label', 'exercise-title');
    const checkbox = element('input');
    const key = exerciseKey(topic, index);
    checkbox.type = 'checkbox';
    checkbox.checked = completed.has(key);
    controls.append(checkbox, element('span', '', task.title));
    card.append(controls, element('p', '', task.body));
    checkbox.addEventListener('change', () => {
      if (checkbox.checked) completed.add(key);
      else completed.delete(key);
      saveProgress();
      updateCount();
      updateOverall();
      showNavigation(topic);
    });
    exercises.append(card);
  });
  main.append(exercises);

  const ready = element('section', 'readiness');
  ready.append(element('h2', '', 'Ready when you can'));
  ready.append(element('p', '', topic.ready));
  if (topic.reference) ready.append(anchor(topic.reference.name, topic.reference.url, 'reference'));
  main.append(ready);

  const adjacent = element('nav', 'adjacent');
  adjacent.setAttribute('aria-label', 'Previous and next topics');
  const index = topics.indexOf(topic);
  if (index > 0) adjacent.append(anchor(`← ${topics[index - 1].title}`, `#${topics[index - 1].id}`));
  if (index + 1 < topics.length) adjacent.append(anchor(`${topics[index + 1].title} →`, `#${topics[index + 1].id}`, 'next'));
  main.append(adjacent);
}

function render(moveFocus = false) {
  const hash = window.location.hash.slice(1);
  const topic = topics.find(item => item.id === hash);
  document.title = topic ? `${topic.title} | Interview Study Plan` : 'Senior Engineer Study Plan';
  main.replaceChildren();
  showNavigation(topic);
  updateOverall();
  if (topic) showTopic(topic);
  else showOverview();
  if (moveFocus) {
    if (mobile.matches) menu.open = false;
    window.scrollTo(0, 0);
    main.focus({ preventScroll: true });
  }
}

window.addEventListener('hashchange', () => render(true));
document.querySelector('.skip-link').addEventListener('click', event => {
  event.preventDefault();
  main.focus();
});
render();
