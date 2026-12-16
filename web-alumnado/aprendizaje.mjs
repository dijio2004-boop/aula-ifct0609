import { lessons, exercises, quiz as generalQuiz } from './aprendizaje-data.mjs';

const practiceKey = 'ifct0609-practicas';
const quizKey = 'ifct0609-autoevaluacion';
const statuses = ['Pendiente', 'Con ayuda', 'Sin ayuda'];

function stored(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
  } catch {
    return {};
  }
}

function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // The form remains available when storage is disabled.
  }
}

function heading(title, description = '', eyebrow = '') {
  return '<header class="catalog-header">' +
    (eyebrow ? '<p class="eyebrow">' + eyebrow + '</p>' : '') +
    '<h1>' + title + '</h1>' + (description ? '<p>' + description + '</p>' : '') + '</header>';
}

function lessonLink(id) {
  return '#lecciones?tema=' + encodeURIComponent(id);
}

function showLessons(root, topic, escape) {
  const lesson = lessons.find(item => item.id === topic);
  if (!lesson) {
    root.innerHTML = heading('Lecciones de fundamentos', 'Lee el ejemplo, anticipa el resultado y compruébalo en tu equipo.', 'UF1286') +
      '<section class="lesson-list" aria-label="Lecciones">' + lessons.map(item =>
        '<article class="learning-card"><h2><a href="' + lessonLink(item.id) + '">' + escape(item.title) + '</a></h2>' +
        '<p>' + escape(item.intro) + '</p></article>'
      ).join('') + '</section>' +
      '<details class="learning-card learning-extra"><summary>Refuerzo para la primera sesión</summary>' +
      '<p>Calcula en papel el importe para un precio de 25 y una cantidad de 4. Escribe el pseudocódigo, ejecútalo y prueba la cantidad 1.</p>' +
      '<p>Si aparece un error, revisa la línea indicada y la anterior. Comprueba comillas, paréntesis, nombres y sangría. Al pedir ayuda, indica el código, la entrada y el resultado que esperabas.</p>' +
      '<dl class="learning-glossary"><div><dt>Variable</dt><dd>Nombre que permite guardar o referirse a un dato.</dd></div>' +
      '<div><dt>Entrada y salida</dt><dd>Datos que recibe el programa y resultados que comunica.</dd></div>' +
      '<div><dt>Condición</dt><dd>Expresión cuyo valor es verdadero o falso.</dd></div>' +
      '<div><dt>Bucle</dt><dd>Estructura que repite instrucciones según una condición o recorrido.</dd></div>' +
      '<div><dt>Función</dt><dd>Tarea con nombre que puede recibir datos y devolver un resultado.</dd></div>' +
      '<div><dt>Prueba</dt><dd>Caso que compara un resultado esperado con el obtenido.</dd></div></dl>' +
      '<a class="button secondary" href="' + lessonLink(lessons[0].id) + '">Abrir la primera lección</a></details>';
    return;
  }
  const next = lessons[lessons.indexOf(lesson) + 1];
  root.innerHTML = heading(escape(lesson.title), escape(lesson.intro), 'UF1286 · Lección') +
    '<article class="learning-card lesson-content"><h2>Pasos</h2><ol>' +
    lesson.steps.map(step => '<li>' + escape(step) + '</li>').join('') +
    '</ol><h2>Ejemplo</h2><pre><code>' + escape(lesson.code) + '</code></pre>' +
    '<p class="lesson-note">' + escape(lesson.note) + '</p></article>' +
    '<nav class="learning-actions" aria-label="Navegación de la lección"><a class="button secondary" href="#lecciones">Todas las lecciones</a>' +
    (next ? '<a class="button primary" href="' + lessonLink(next.id) + '">Siguiente lección</a>' :
      '<a class="button primary" href="#practicas">Ir a las prácticas</a>') + '</nav>';
}

function showPractices(root, escape) {
  const state = stored(practiceKey);
  root.innerHTML = heading('Prácticas guiadas', 'Resuelve los ejercicios, comprueba los resultados y anota tus pruebas. El progreso se guarda en este navegador.', 'UF1286') +
    '<section class="learning-card progress-card" aria-label="Progreso de las prácticas">' +
    '<div><p id="practice-progress-text" role="status"></p><progress id="practice-progress" max="' + exercises.length + '" aria-label="Prácticas resueltas sin ayuda"></progress></div>' +
    '<button class="button secondary" id="export-practices" type="button">Exportar progreso</button></section>' +
    '<section class="practice-list" aria-label="Ejercicios guiados">' + exercises.map((exercise, index) => {
      const current = state[index] ?? {};
      const title = escape(exercise.title);
      return '<article class="learning-card"><div class="practice-head"><h2>' + (index + 1) + '. ' + title + '</h2>' +
        '<select class="learning-input" aria-label="Estado de ' + title + '" data-practice-status="' + index + '">' +
        statuses.map(status => '<option' + (status === current.status ? ' selected' : '') + '>' + status + '</option>').join('') + '</select></div>' +
        '<p>' + escape(exercise.task) + '</p><details class="practice-hint"><summary>Pista y comprobaciones</summary><p>' + escape(exercise.hint) + '</p></details>' +
        '<label class="practice-label" for="practice-note-' + index + '">Tus pruebas, dudas y errores corregidos</label>' +
        '<textarea class="learning-input" id="practice-note-' + index + '" data-practice-note="' + index + '" rows="2" maxlength="3000"' +
        ' placeholder="Entrada, resultado esperado y resultado obtenido">' + escape(current.note ?? '') + '</textarea></article>';
    }).join('') + '</section>';

  const progress = root.querySelector('#practice-progress');
  const progressText = root.querySelector('#practice-progress-text');
  function showProgress() {
    const completed = exercises.filter((_, index) => state[index]?.status === 'Sin ayuda').length;
    progress.value = completed;
    progressText.textContent = completed + ' de ' + exercises.length + ' resueltas sin ayuda';
  }
  root.querySelectorAll('[data-practice-status]').forEach(field => field.addEventListener('change', () => {
    const key = field.dataset.practiceStatus;
    state[key] = { ...state[key], status: field.value };
    save(practiceKey, state);
    showProgress();
  }));
  root.querySelectorAll('[data-practice-note]').forEach(field => field.addEventListener('input', () => {
    const key = field.dataset.practiceNote;
    state[key] = { ...state[key], note: field.value };
    save(practiceKey, state);
  }));
  root.querySelector('#export-practices').addEventListener('click', () => {
    const lines = exercises.map((exercise, index) => {
      const item = state[index] ?? {};
      return (index + 1) + '. ' + exercise.title + ' — ' + (item.status ?? 'Pendiente') + '\n' + (item.note ?? '');
    });
    const blob = new Blob(['IFCT0609 · UF1286 · Prácticas guiadas\n\n' + lines.join('\n\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'IFCT0609_UF1286_progreso.txt';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
  showProgress();
}

const quizUnits = ['UF1286', 'UF1287', 'UF1288'];

function quizNavigation(unit) {
  return '<nav class="unit-jumps" aria-label="Elegir autoevaluación">' +
    ['', ...quizUnits].map(code => '<a href="#autoevaluacion' +
      (code ? '?tema=' + code : '') + '"' + (code === unit ? ' aria-current="page"' : '') + '>' +
      (code || 'Repaso general') + '</a>').join('') + '</nav>';
}

function shuffle(items) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[other]] = [shuffled[other], shuffled[index]];
  }
  return shuffled;
}

function freshAttempt(bank) {
  return shuffle(bank.map((_, index) => index)).slice(0, 30)
    .map(index => ({ index, order: shuffle([0, 1, 2, 3]) }));
}

function validAttempt(attempt, bank) {
  return Array.isArray(attempt) && attempt.length === 30 &&
    attempt.every(item => Number.isInteger(item?.index) && Boolean(bank[item.index]) &&
      Array.isArray(item.order) && [...item.order].sort().join(',') === '0,1,2,3') &&
    new Set(attempt.map(item => item.index)).size === 30;
}

function showQuizForm(root, escape, quiz, key, attempt, onNewQuiz) {
  const state = stored(key);
  const answers = state.answers ?? {};
  const validAnswer = index => Number.isInteger(answers[index]) && answers[index] >= 0 && answers[index] < 4;
  root.innerHTML = '<form id="self-check" class="practice-list">' + quiz.map((item, index) =>
      '<div class="learning-card quiz-card"><fieldset class="quiz-question"><legend>' + (index + 1) + '. ' + escape(item.question) + '</legend>' +
      item.options.map((option, optionIndex) =>
        '<label class="quiz-option"><input type="radio" name="q' + index + '" value="' + optionIndex + '"' +
        (validAnswer(index) && answers[index] === optionIndex ? ' checked' : '') + '><span>' +
        'ABCD'[optionIndex] + '. ' + escape(option) + '</span></label>'
      ).join('') + '</fieldset></div>'
    ).join('') +
    '<div class="learning-actions"><button type="submit" class="button primary">Corregir autoevaluación</button>' +
    '<button type="button" class="button secondary" id="reset-quiz">Reiniciar respuestas</button>' +
    (onNewQuiz ? '<button type="button" class="button secondary" id="new-quiz">Generar otro test</button>' : '') + '</div></form>' +
    '<section id="quiz-review" class="quiz-review" aria-label="Resultado y comentarios">' +
    '<p id="quiz-result" class="learning-card" role="status" tabindex="-1" hidden></p>' +
    '<div id="quiz-feedback" class="practice-list"></div></section>';

  const form = root.querySelector('#self-check');
  const result = root.querySelector('#quiz-result');
  const feedback = root.querySelector('#quiz-feedback');
  function showResult(focus = false) {
    const missing = quiz.filter((_, index) => !validAnswer(index)).length;
    result.hidden = false;
    if (missing) {
      result.textContent = missing === 1 ? 'Queda 1 pregunta por responder.' : 'Quedan ' + missing + ' preguntas por responder.';
    } else {
      const score = quiz.filter((item, index) => answers[index] === item.correct).length;
      result.textContent = 'Has acertado ' + score + ' de ' + quiz.length + ' preguntas.';
      feedback.innerHTML = quiz.map((item, index) => '<details class="learning-card quiz-comment"><summary>' + (index + 1) +
        '. ' + (answers[index] === item.correct ? 'Correcta' : 'Por revisar') + ' · ' + escape(item.question) + '</summary>' +
        '<p><strong>Respuesta esperada.</strong> ' + escape(item.options[item.correct]) + '</p><p>' + escape(item.feedback) + '</p></details>'
      ).join('');
      save(key, { attempt, answers, graded: true });
    }
    if (focus) result.focus();
  }
  form.addEventListener('change', event => {
    answers[event.target.name.slice(1)] = Number(event.target.value);
    result.hidden = true;
    feedback.replaceChildren();
    save(key, { attempt, answers, graded: false });
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    showResult(true);
  });
  root.querySelector('#reset-quiz').addEventListener('click', () => {
    for (const key of Object.keys(answers)) delete answers[key];
    form.querySelectorAll('input:checked').forEach(input => { input.checked = false; });
    feedback.replaceChildren();
    result.textContent = 'Respuestas reiniciadas.';
    result.hidden = false;
    result.focus();
    save(key, { attempt });
  });
  root.querySelector('#new-quiz')?.addEventListener('click', () => {
    onNewQuiz();
    root.querySelector('input[type="radio"]')?.focus();
  });
  if (state.graded && quiz.every((_, index) => validAnswer(index))) showResult();
}

function showQuiz(root, topic, escape) {
  const unit = quizUnits.includes(topic) ? topic : '';
  const description = unit
    ? 'Elige una opción por pregunta. Puedes volver a esta página para continuar en el mismo navegador o generar otro test.'
    : 'Repaso de fundamentos, servicios y componentes. Tus respuestas se guardan en este navegador.';
  root.innerHTML = heading(unit ? 'Autoevaluación de 30 preguntas · ' + unit : 'Autoevaluación de 30 preguntas', description) +
    quizNavigation(unit) +
    '<p class="practice-note">Bit_Test y bancos de preguntas aportados por <strong>Jorge Cuenca Sánchez</strong>.</p>' +
    '<div id="quiz-content"></div>';
  const content = root.querySelector('#quiz-content');
  if (!unit) {
    showQuizForm(content, escape, generalQuiz, quizKey);
    return;
  }
  const key = quizKey + '-bit-test-v1-' + unit;
  content.innerHTML = '<p role="status">Cargando las preguntas…</p>';
  fetch('./quiz-' + unit.toLowerCase() + '.json')
    .then(response => {
      if (!response.ok) throw new Error('Banco no disponible');
      return response.json();
    })
    .then(bank => {
      if (!content.isConnected) return;
      if (!Array.isArray(bank) || bank.length < 30) throw new Error('Banco incompleto');
      function renderAttempt(attempt) {
        const questions = attempt.map(({ index, order }) => {
          const question = bank[index];
          return { ...question, options: order.map(option => question.options[option]), correct: order.indexOf(question.correct) };
        });
        showQuizForm(content, escape, questions, key, attempt, newQuiz);
      }
      function newQuiz() {
        const attempt = freshAttempt(bank);
        save(key, { attempt });
        renderAttempt(attempt);
      }
      const { attempt } = stored(key);
      if (validAttempt(attempt, bank)) renderAttempt(attempt);
      else newQuiz();
    })
    .catch(() => {
      if (content.isConnected) content.innerHTML = '<p class="learning-card" role="alert">No se han podido cargar las preguntas de esta unidad. <a href="#autoevaluacion">Volver a la autoevaluación general</a>.</p>';
    });
}

export function renderLearning(root, route, escape) {
  if (route.page === 'lecciones') showLessons(root, route.topic, escape);
  else if (route.page === 'practicas') showPractices(root, escape);
  else showQuiz(root, route.topic, escape);
}
