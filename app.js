import { filterElements, CATEGORIES } from './src/elements.js';
import { createQuiz, isCorrect } from './src/quiz.js';

const $ = (id) => document.getElementById(id);
let lang = 'hi';
let elements = [];
let questions = [];

const CAT_LABEL = {
  'alkali-metal': 'Alkali metal · क्षार धातु',
  'alkaline-earth-metal': 'Alkaline earth metal · क्षारीय मृदा धातु',
  'transition-metal': 'Transition metal · संक्रमण धातु',
  'post-transition-metal': 'Post-transition metal · उत्तर-संक्रमण धातु',
  metalloid: 'Metalloid · उपधातु',
  nonmetal: 'Nonmetal · अधातु',
  halogen: 'Halogen · हैलोजन',
  'noble-gas': 'Noble gas · उत्कृष्ट गैस',
  lanthanide: 'Lanthanide · लैंथेनाइड',
  actinide: 'Actinide · एक्टिनाइड',
};

async function load() {
  [elements, questions] = await Promise.all([
    fetch('data/elements.json').then((r) => r.json()),
    fetch('data/quiz.json').then((r) => r.json()),
  ]);
  const sel = $('category');
  sel.innerHTML = '<option value="all">All categories · सभी श्रेणियाँ</option>' +
    CATEGORIES.map((c) => `<option value="${c}">${CAT_LABEL[c]}</option>`).join('');
  renderGrid();
}

function renderGrid() {
  const visible = new Set(filterElements(elements, {
    query: $('search').value, category: $('category').value,
  }).map((e) => e.atomicNumber));
  $('grid').innerHTML = elements.map((e) => `
    <button type="button" class="cell ${e.category}${visible.has(e.atomicNumber) ? '' : ' dim'}"
      style="grid-column:${e.x};grid-row:${e.y}" data-z="${e.atomicNumber}"
      aria-label="${e.nameEn} ${e.nameHi}">
      <span class="z">${e.atomicNumber}</span>
      <span class="sym">${e.symbol}</span>
      <span class="nm">${lang === 'hi' ? e.nameHi : e.nameEn}</span>
    </button>`).join('');
  document.querySelectorAll('.cell').forEach((c) =>
    c.addEventListener('click', () => showDetail(Number(c.dataset.z))));
}

function showDetail(z) {
  const e = elements.find((x) => x.atomicNumber === z);
  if (!e) return;
  const d = $('detail');
  d.hidden = false;
  d.innerHTML = `
    <h2>${e.symbol} — ${e.nameEn} · <span class="hi">${e.nameHi}</span></h2>
    <table>
      <tr><td>Atomic number · परमाणु संख्या</td><td>${e.atomicNumber}</td></tr>
      <tr><td>Atomic mass · परमाणु द्रव्यमान</td><td>${e.atomicMass} u</td></tr>
      <tr><td>Category · श्रेणी</td><td>${CAT_LABEL[e.category]}</td></tr>
      <tr><td>Group · समूह</td><td>${e.group}</td></tr>
      <tr><td>Period · आवर्त</td><td>${e.period}</td></tr>
    </table>`;
  d.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Quiz
let quiz = [], qi = 0, score = 0, answered = false;
function startQuiz() {
  quiz = createQuiz(questions, { category: $('quizCategory').value, count: 10 });
  qi = 0; score = 0;
  renderQuestion();
}
function renderQuestion() {
  answered = false;
  $('score').textContent = quiz.length ? `Score: ${score} / ${qi}` : '';
  if (qi >= quiz.length) {
    $('quizBox').innerHTML = `<h2>🎉 ${score} / ${quiz.length}</h2>
      <p>${lang === 'hi' ? 'बहुत बढ़िया! फिर से खेलने के लिए Start दबाएँ।' : 'Well done! Press Start to play again.'}</p>`;
    $('score').textContent = `Final score: ${score} / ${quiz.length}`;
    return;
  }
  const q = quiz[qi];
  $('quizBox').innerHTML = `
    <p><strong>${qi + 1} / ${quiz.length}</strong> · ${q.category}</p>
    <h2>${lang === 'hi' ? q.questionHi : q.questionEn}</h2>
    <p class="explain">${lang === 'hi' ? q.questionEn : q.questionHi}</p>
    <div class="opts">${q.options.map((o, i) => `<button type="button" data-i="${i}">${o}</button>`).join('')}</div>
    <div id="explain"></div>`;
  document.querySelectorAll('.opts button').forEach((b) =>
    b.addEventListener('click', () => answer(Number(b.dataset.i), b)));
}
function answer(i, btn) {
  if (answered) return;
  answered = true;
  const q = quiz[qi];
  const ok = isCorrect(q, i);
  if (ok) score++;
  document.querySelectorAll('.opts button').forEach((b) => {
    if (Number(b.dataset.i) === q.answerIndex) b.classList.add('correct');
  });
  if (!ok) btn.classList.add('wrong');
  $('explain').innerHTML = `<p class="explain">${ok ? '✅' : '❌'} ${lang === 'hi' ? q.explanationHi : q.explanationEn}</p>
    <button type="button" id="nextQ">${qi + 1 === quiz.length ? 'Result · परिणाम' : 'Next · अगला'} →</button>`;
  $('nextQ').addEventListener('click', () => { qi++; renderQuestion(); });
}

// Wiring
document.querySelectorAll('.tab').forEach((t) => t.addEventListener('click', () => {
  document.querySelectorAll('.tab').forEach((x) => x.classList.toggle('active', x === t));
  $('tab-table').hidden = t.dataset.tab !== 'table';
  $('tab-quiz').hidden = t.dataset.tab !== 'quiz';
}));
$('search').addEventListener('input', renderGrid);
$('category').addEventListener('change', renderGrid);
$('startQuiz').addEventListener('click', startQuiz);
$('langToggle').addEventListener('click', () => {
  lang = lang === 'hi' ? 'en' : 'hi';
  document.documentElement.lang = lang;
  renderGrid();
  if (quiz.length) renderQuestion();
});

load().catch(() => {
  $('grid').innerHTML = '<p>Data load failed. If you opened this file directly, run a local server instead: <code>npx serve .</code></p>';
});
