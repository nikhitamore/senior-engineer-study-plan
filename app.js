import { topics as originalTopics } from './topics.js';
import { curriculum } from './curriculum.js';
import { interviewPaths, prepareTasks, topicGuidance } from './practice-guidance.js';
import { roadmaps } from './roadmaps.js';

const groups = ['Frontend', 'Node.js', 'Python', 'Databases', 'AI, MCP and Skills', 'Backstage', 'System Design', 'Software Factories', 'Coding', 'Backend', 'Production', 'Interview'];
const updatedCategories = {
  'typescript-node': 'Node.js',
  sql: 'Databases',
  'system-design': 'System Design',
  'software-factories': 'Software Factories',
  'factory-patterns': 'System Design',
};
// Keep original topic IDs and checkbox keys even when a bundle is split.
const allTopics = [...curriculum, ...originalTopics.map(topic => ({
  ...topic,
  category: updatedCategories[topic.id] ?? topic.category,
}))];
const topics = groups.flatMap(group => allTopics.filter(topic => topic.category === group)).map(topic => {
  const [firstPass, question, answer] = topicGuidance[topic.id];
  return { ...topic, firstPass, question, answer, tasks: prepareTasks(topic.tasks) };
});
const topicById = new Map(topics.map(topic => [topic.id, topic]));
const roadmapById = new Map(roadmaps.map(roadmap => [roadmap.id, roadmap]));
const main = document.querySelector('main');
const navigation = document.querySelector('nav');
const menu = document.querySelector('#topic-menu');
const storageKey = 'senior-interview-practice-v1';
const roleKey = 'senior-interview-role-v1';
const exerciseKeys = new Set(topics.flatMap(topic => topic.tasks.map(task => exerciseKey(topic, task))));
const completed = readProgress();
let role = readRole();
const mobile = window.matchMedia('(max-width: 800px)');
menu.open = !mobile.matches;
mobile.addEventListener('change', event => { menu.open = !event.matches; });

function exerciseKey(topic, task) {
  return `${topic.id}:${task.key}`;
}

function readRole() {
  try {
    const saved = localStorage.getItem(roleKey);
    if (Object.hasOwn(interviewPaths, saved)) return saved;
  } catch {
    // Use the default path if storage is unavailable.
  }
  return 'fullstack';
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
  return topic.tasks.filter(task => completed.has(exerciseKey(topic, task))).length;
}

function isFirstPass(topic, task) {
  return topic.firstPass.includes(Number(task.key.split('-')[0]));
}

function answerDetails(text, label = 'Show expected result') {
  const details = element('details', 'answer');
  details.append(element('summary', '', label), element('p', '', text));
  return details;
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
  const overview = anchor('Study roadmaps', '#overview', 'nav-link nav-start');
  if (!active) overview.setAttribute('aria-current', 'page');
  navigation.append(overview);
  for (const group of groups) {
    const section = element('details', 'nav-section');
    section.dataset.group = group;
    section.open = group === (active?.category ?? active?.group ?? 'Frontend') || previouslyOpen.has(group);
    section.append(element('summary', 'nav-group', group));
    for (const roadmap of roadmaps.filter(item => item.group === group)) {
      const link = anchor(roadmap.title, `#${roadmap.id}`, 'nav-link roadmap-link');
      if (active?.id === roadmap.id) link.setAttribute('aria-current', 'page');
      section.append(link);
    }
    const exercises = element('details', 'nav-exercises');
    exercises.open = active?.category === group;
    exercises.append(element('summary', '', 'Exercises'));
    for (const topic of topics.filter(item => item.category === group)) {
      const link = anchor(topic.title, `#${topic.id}`, 'nav-link');
      if (active?.id === topic.id) link.setAttribute('aria-current', 'page');
      link.append(element('span', 'nav-count', `${countDone(topic)}/${topic.tasks.length}`));
      exercises.append(link);
    }
    section.append(exercises);
    navigation.append(section);
  }
}

function showRolePlan() {
  const start = element('section', 'start-section');
  start.append(element('h2', '', 'What to study first'));
  const label = element('label', 'role-label', 'Interview focus');
  label.htmlFor = 'interview-role';
  const select = element('select', 'role-select');
  select.id = 'interview-role';
  for (const [id, path] of Object.entries(interviewPaths)) {
    const option = element('option', '', path.name);
    option.value = id;
    select.append(option);
  }
  select.value = role;
  start.append(label, select);
  start.append(element('p', 'section-description', 'Start with the first-pass exercises and try the interview question aloud before opening the sample answer.'));
  const list = element('ol', 'session-list');
  const status = element('p', 'sr-only');
  status.setAttribute('role', 'status');
  function updatePath() {
    const path = interviewPaths[role];
    list.replaceChildren();
    for (const id of path.topics) {
      const topic = topicById.get(id);
      const item = element('li', 'session');
      const link = anchor('', `#${id}`, 'session-link');
      const text = element('div');
      text.append(
        element('strong', '', topic.title),
        element('span', '', topic.question),
      );
      const arrow = element('span', 'arrow', '→');
      arrow.setAttribute('aria-hidden', 'true');
      link.append(text, arrow);
      item.append(link);
      list.append(item);
    }
    status.textContent = `${path.name} path selected. ${path.topics.length} priority topics.`;
  }
  select.addEventListener('change', () => {
    role = select.value;
    try {
      localStorage.setItem(roleKey, role);
    } catch {
      // The selected path still works for this visit.
    }
    updatePath();
  });
  updatePath();
  start.append(list, status);
  return start;
}

function showOverview() {
  const hero = element('section', 'hero');
  hero.append(element('p', 'eyebrow', 'Senior software engineer interviews'));
  hero.append(element('h1', '', 'Interview Study Plan'));
  hero.append(element('p', 'hero-description', 'Follow the topics in study order. Use the interview readiness check at the end of each roadmap, and open the practice exercises when you want to test yourself.'));
  const actions = element('div', 'hero-actions');
  actions.append(
    anchor('Start with JavaScript', '#javascript-roadmap', 'button'),
    anchor('Open the React roadmap', '#react-roadmap', 'secondary-link'),
  );
  hero.append(actions);

  const guide = element('section', 'browse-section');
  guide.append(element('h2', '', 'Study roadmaps'));
  const roadmapGrid = element('div', 'topic-grid');
  for (const roadmap of roadmaps) {
    const card = element('article', 'group-card roadmap-card');
    const heading = element('h3');
    heading.append(anchor(roadmap.title, `#${roadmap.id}`));
    card.append(heading, element('p', '', roadmap.overview));
    roadmapGrid.append(card);
  }
  guide.append(roadmapGrid);
  main.append(hero, guide);

  const extra = element('details', 'practice-library');
  extra.append(element('summary', '', 'Optional interview practice by role'), showRolePlan());
  main.append(extra);

  const browse = element('section', 'browse-section');
  browse.append(element('h2', '', 'Exercise library'));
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
  main.append(browse);
}

function showRoadmap(roadmap) {
  const intro = element('header', 'topic-header');
  intro.append(
    anchor('← Study roadmaps', '#overview', 'back-link'),
    element('p', 'eyebrow', roadmap.group),
    element('h1', '', roadmap.title),
    element('p', 'topic-intro', roadmap.overview),
  );
  const order = element('nav', 'roadmap-order');
  order.setAttribute('aria-label', 'Study order');
  order.append(element('h2', '', 'Study order'));
  const links = element('ol');
  const stages = element('div', 'roadmap-stages');
  roadmap.stages.forEach((stage, index) => {
    const id = `stage-${index + 1}`;
    const item = element('li');
    item.append(anchor(stage.title, `#${roadmap.id}/${id}`));
    links.append(item);

    const section = element('section', 'roadmap-stage');
    section.id = id;
    section.tabIndex = -1;
    section.append(element('h2', '', `${index + 1}. ${stage.title}`));
    if (stage.level !== 'Core') section.append(element('p', 'roadmap-level', stage.level));
    const concepts = element('ul', 'concept-list');
    for (const [name, description] of stage.entries) {
      const concept = element('li');
      concept.append(element('strong', '', name), element('span', '', description));
      concepts.append(concept);
    }
    section.append(concepts);
    stages.append(section);
  });
  order.append(links);
  const ready = element('section', 'readiness');
  ready.append(element('h2', '', 'Ready for the interview when you can'), element('p', '', roadmap.ready));

  const next = element('section', 'roadmap-resources');
  next.append(element('h2', '', 'References and optional exercises'));
  const references = element('ul');
  for (const [label, url] of roadmap.references) {
    const item = element('li');
    item.append(anchor(label, url));
    references.append(item);
  }
  next.append(element('h3', '', 'References'), references);
  const practice = element('ul');
  for (const id of roadmap.practice) {
    const item = element('li');
    item.append(anchor(topicById.get(id).title, `#${id}`));
    practice.append(item);
  }
  next.append(element('h3', '', 'Practice exercises'), practice);
  main.append(intro, order, stages, ready, next);
}

function showTopic(topic) {
  const intro = element('header', 'topic-header');
  const roadmap = roadmaps.find(item => item.practice.includes(topic.id));
  intro.append(anchor(roadmap ? `← ${roadmap.title}` : '← Study roadmaps', `#${roadmap?.id ?? 'overview'}`, 'back-link'));
  intro.append(element('p', 'eyebrow', topic.category));
  intro.append(element('h1', '', topic.title));
  const path = interviewPaths[role];
  const priority = path.topics.indexOf(topic.id);
  const roleStatus = priority === -1
    ? `Extra for ${path.name}`
    : `Priority ${priority + 1} of ${path.topics.length} for ${path.name}`;
  intro.append(element('p', 'section-description', roleStatus));
  if (topic.intro) intro.append(element('p', 'topic-intro', topic.intro));
  const interview = element('section', 'interview-check');
  interview.append(element('h2', '', 'Interview self-check'), element('p', '', topic.question));
  interview.append(answerDetails(topic.answer, 'Show a strong answer'));
  main.append(intro, interview);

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
  exercises.append(header);
  if (topic.tasks.some(task => !isFirstPass(topic, task))) {
    const filter = element('label', 'exercise-filter');
    const toggle = element('input');
    toggle.type = 'checkbox';
    filter.append(toggle, element('span', '', 'Show first-pass exercises only'));
    toggle.addEventListener('change', () => {
      for (const card of exercises.querySelectorAll('[data-extra]')) card.hidden = toggle.checked;
    });
    exercises.append(filter);
  }
  exercises.append(saveStatus);
  topic.tasks.forEach(task => {
    const card = element('article', 'exercise-card');
    const firstPass = isFirstPass(topic, task);
    if (!firstPass) card.dataset.extra = '';
    const controls = element('label', 'exercise-title');
    const checkbox = element('input');
    const key = exerciseKey(topic, task);
    checkbox.type = 'checkbox';
    checkbox.checked = completed.has(key);
    controls.append(checkbox, element('span', '', task.title));
    const heading = element('div', 'exercise-card-heading');
    heading.append(controls, element('span', firstPass ? 'task-priority first-pass' : 'task-priority', firstPass ? 'First pass' : 'Extra'));
    card.append(heading, element('p', '', task.body));
    if (task.answer) card.append(answerDetails(task.answer));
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
  const [hash, stageId] = window.location.hash.slice(1).split('/');
  const topic = topicById.get(hash);
  const roadmap = roadmapById.get(hash);
  const active = roadmap ?? topic;
  document.title = active ? `${active.title} | Interview Study Plan` : 'Senior Engineer Study Plan';
  main.replaceChildren();
  showNavigation(active);
  document.querySelector('#overall-progress').hidden = !topic;
  updateOverall();
  if (roadmap) showRoadmap(roadmap);
  else if (topic) showTopic(topic);
  else showOverview();
  const stage = roadmap && stageId ? document.getElementById(stageId) : null;
  if (stage?.classList.contains('roadmap-stage')) {
    stage.focus();
    stage.scrollIntoView();
    return;
  }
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
