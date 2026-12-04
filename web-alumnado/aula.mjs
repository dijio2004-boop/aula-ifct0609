import { modules, scopes, organization, types } from './course.mjs';
import { resources } from './materials.mjs?v=navegacion-materiales';
import { renderLearning } from './aprendizaje.mjs?v=d2ac29e';

const icons = {
  terminal: '<path d="m5 7 5 5-5 5m8 0h6"/>',
  home: '<path d="m3 10 9-7 9 7v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zm6 11v-7h6v7"/>',
  books: '<path d="M4 5h4v15H4zm4 0h4v15H8zm5.5 2 3.5-1 4 13-3.5 1z"/>',
  book: '<path d="M5 4h13v16H6a2 2 0 0 1 0-4h12M5 4v13m3-8h6"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  divider: '<path d="m9 5 7 7-7 7"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M20.9 13.6A9 9 0 0 1 10.4 3.1a9 9 0 1 0 10.5 10.5Z"/>',
  server: '<rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 7.5h.01M7 16.5h.01M12 7.5h5m-5 9h5"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5zm-9 9 9 5 9-5m-18 4 9 5 9-5"/>',
  image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8" cy="9" r="1.5"/><path d="m3 17 6-5 4 4 4-5 4 4"/>',
  clipboard: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1m-6 7h6m-6 4h6"/>',
  code: '<path d="m8 6-5 6 5 6m8-12 5 6-5 6m-3-15-2 18"/>',
  play: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m10 8 6 4-6 4z"/>',
  list: '<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/>',
};

const view = document.querySelector('#view');
const breadcrumbs = document.querySelector('#breadcrumbs');
const moduleNav = document.querySelector('#module-nav');
const sidebar = document.querySelector('#sidebar');
const mobileToggle = document.querySelector('#mobile-toggle');
const theme = document.querySelector('#theme');
const dialog = document.querySelector('#resource-dialog');
const dialogPreview = document.querySelector('#dialog-preview');
const labels = {
  inicio: 'Inicio',
  alumnado: 'Materiales',
  lecciones: 'Lecciones',
  practicas: 'Prácticas guiadas',
  autoevaluacion: 'Autoevaluación',
};
const pageSize = 18;
const currentUnit = { module: 'MF0964_3', unit: 'UF1287' };

let route = readRoute();
let visibleLimit = pageSize;
let previousFocus;

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character]);
}

function icon(name, classes = '') {
  return '<span class="' + classes + '" data-icon="' + name + '"></span>';
}

function injectIcons(root) {
  root.querySelectorAll('[data-icon]:empty').forEach(element => {
    const path = icons[element.dataset.icon];
    if (path) {
      element.innerHTML = '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + path + '</svg>';
    }
  });
}

function readRoute() {
  const [page, query] = location.hash.slice(1).split('?');
  const params = new URLSearchParams(query);
  const scope = page === 'alumnado' ? scopes.find(item => item.id === params.get('modulo')) : undefined;
  const unit = scope?.units.find(item => item.id === params.get('unidad'));
  const kind = params.get('tipo');
  return {
    page: Object.hasOwn(labels, page) ? page : 'inicio',
    module: scope?.id ?? '',
    unit: unit?.id ?? '',
    kind: Object.hasOwn(types, kind) ? kind : '',
    search: (params.get('q') ?? '').slice(0, 150),
    topic: params.get('tema') ?? '',
  };
}

function href(state) {
  const params = new URLSearchParams();
  if (state.module) params.set('modulo', state.module);
  if (state.unit) params.set('unidad', state.unit);
  if (state.kind) params.set('tipo', state.kind);
  if (state.search) params.set('q', state.search);
  return '#' + state.page + (params.size ? '?' + params.toString() : '');
}

function scopeLink(module, unit = '') {
  return href({ page: 'alumnado', module, unit });
}

function option(value, label) {
  return '<option value="' + escapeHtml(value) + '">' + escapeHtml(label) + '</option>';
}

function filteredUnits() {
  return scopes.find(scope => scope.id === route.module)?.units ?? [];
}

function closeMobileMenu() {
  sidebar.classList.remove('menu-open');
  mobileToggle.setAttribute('aria-expanded', 'false');
}

function renderNavigation() {
  document.querySelectorAll('[data-nav]').forEach(link => {
    if (link.dataset.nav === route.page) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  const expanded = new Set([...moduleNav.querySelectorAll('details[open]')].map(element => element.dataset.module));
  moduleNav.innerHTML = modules.map(module => {
    const selected = route.page !== 'inicio' && module.id === route.module;
    const current = selected && !route.unit ? ' aria-current="page"' : '';
    const units = module.units.map(unit => {
      const currentUnit = selected && unit.id === route.unit ? ' aria-current="page"' : '';
      return '<a class="nav-unit"' + currentUnit + ' href="' + scopeLink(module.id, unit.id) + '"><span class="unit-code">' + unit.id + '</span><small>' + escapeHtml(unit.short) + '</small></a>';
    }).join('');
    const summary = icon(module.icon, 'module-mark') + module.id + icon('chevron', 'chevron');
    const moduleLink = '<a class="nav-unit current-module"' + current + ' href="' + scopeLink(module.id, '') + '">Ver módulo completo</a>';
    const open = selected || expanded.has(module.id) ? ' open' : '';
    return '<details class="nav-module ' + module.style + '" data-module="' + module.id + '"' + open + '><summary>' + summary + '</summary>' + moduleLink + units + '</details>';
  }).join('');

  const crumbs = [{ title: 'Inicio', link: '#inicio' }];
  if (route.page !== 'inicio') crumbs.push({ title: labels[route.page], link: '#' + route.page });
  if (route.page !== 'inicio' && route.module) {
    crumbs.push({ title: route.module === organization.id ? organization.title : route.module, link: scopeLink(route.module, '') });
  }
  if (route.page !== 'inicio' && route.unit) crumbs.push({ title: route.unit });
  breadcrumbs.innerHTML = crumbs.map((crumb, index) => {
    const title = escapeHtml(crumb.title);
    if (index === crumbs.length - 1) return '<span aria-current="page">' + title + '</span>';
    return '<a href="' + crumb.link + '">' + title + '</a>';
  }).join(icon('divider'));
  injectIcons(moduleNav);
  injectIcons(breadcrumbs);
}

function moduleCard(module) {
  const link = scopeLink(module.id);
  const units = module.units.map(unit =>
    '<li><a href="' + scopeLink(module.id, unit.id) + '"><strong>' + unit.id + '</strong> ' + escapeHtml(unit.short) + '</a></li>'
  ).join('');
  return '<article class="module-card ' + module.style + '">' +
    '<div class="module-heading">' + icon(module.icon, 'module-mark') + '<span class="hours">' + module.hours + ' h</span></div>' +
    '<p class="module-code">' + module.id + '</p><h3><a href="' + link + '">' + escapeHtml(module.title) + '</a></h3>' +
    (units ? '<ul>' + units + '</ul>' : '<p class="module-description">' + escapeHtml(module.summary) + '</p>') +
    '<div class="module-button"><a href="' + link + '" aria-label="Ver materiales de ' + module.id + '">Ver materiales del módulo</a></div></article>';
}

function quickLink(kind, caption, detail) {
  const destination = href({ page: 'alumnado', module: organization.id, kind });
  return quickCard(destination, types[kind].icon, caption, detail);
}

function quickCard(destination, glyph, caption, detail) {
  return '<a class="quick-card" href="' + destination + '">' + icon(glyph, 'module-mark') +
    '<span><strong>' + caption + '</strong><small>' + detail + '</small></span></a>';
}

function reviewTestsSection(unit = '') {
  const tests = resources.filter(resource =>
    resource.kind === 'evaluaciones' && /^test\b/i.test(resource.title) && (!unit || resource.unit === unit)
  );
  if (!tests.length) return '';

  const cards = tests.map(test =>
    quickCard(escapeHtml(test.url), 'clipboard', escapeHtml(test.title),
      escapeHtml([test.module, test.unit, test.format].filter(Boolean).join(' · ')))
  ).join('');
  return '<section class="home-section" aria-labelledby="review-tests-title">' +
    '<div class="section-head"><h2 id="review-tests-title">Test de repaso en PDF</h2></div>' +
    '<div class="home-links">' + cards + '</div></section>';
}

function renderHome() {
  view.innerHTML = '<section class="hero" aria-labelledby="course-title">' +
    '<div class="hero-copy"><p class="eyebrow">Certificado profesional · IFCT0609</p>' +
    '<h1 id="course-title">Programación de Sistemas Informáticos</h1>' +
    '<p>Consulta materiales y prácticas por módulo y unidad formativa.</p>' +
    '<div class="hero-actions"><a class="button primary" href="' + scopeLink(currentUnit.module, currentUnit.unit) +
    '">Unidad en curso · ' + currentUnit.unit + '</a><a class="button secondary" href="#alumnado">' +
    icon('search') + 'Buscar materiales</a></div></div>' +
    '<div class="hero-art" aria-hidden="true"><div class="trace"></div><div class="trace"></div><div class="trace"></div>' +
    '<div class="terminal-card"><div class="window-line"><i></i><i></i><i></i></div><div class="command">' + icon('terminal') + '</div></div></div></section>' +
    '<section class="home-section" aria-labelledby="module-title"><div class="section-head"><h2 id="module-title">Módulos formativos</h2><span class="section-detail">510 h de formación</span></div>' +
    '<div class="module-grid">' + modules.map(moduleCard).join('') + '</div></section>' +
    '<section class="home-section" aria-labelledby="start-title"><div class="section-head"><h2 id="start-title">Inicio del curso</h2></div><div class="home-links">' +
    quickLink('organizacion', 'Organización', 'Ficha oficial y mapa didáctico') +
    quickLink('ejercicios', 'Prácticas', 'Actividades del primer día') +
    quickLink('infografias', 'Infografías', 'Láminas del primer día') +
    '</div></section><section class="home-section" aria-labelledby="learning-title"><div class="section-head"><h2 id="learning-title">Aprendizaje y repaso</h2></div><div class="home-links">' +
    quickCard('#lecciones', 'book', 'Lecciones', 'Pseudocódigo, C y Python') +
    quickCard('#practicas', 'code', 'Prácticas guiadas', '12 ejercicios con comprobaciones') +
    quickCard('#autoevaluacion', 'clipboard', 'Autoevaluación', 'Test en PDF y cuestionario interactivo') +
    '</div></section><p class="practice-note"><strong>MP0274</strong> · 80 h de prácticas profesionales no laborales. Duración total del certificado: 590 h.</p>';
}

function filterField(id, label, options) {
  return '<div class="field"><label for="' + id + '">' + label + '</label><div class="input-wrap select-wrap"><select id="' + id + '">' +
    options + '</select>' + icon('chevron') + '</div></div>';
}

function renderCatalog() {
  const scope = scopes.find(item => item.id === route.module);
  const units = filteredUnits();
  const unit = units.find(item => item.id === route.unit);
  const heading = unit?.title ?? scope?.title ?? 'Materiales del alumnado';
  const pretitle = unit ? unit.id + ' · ' + unit.hours + ' h' : (scope?.hours ? scope.id + ' · ' + scope.hours + ' h' : '');
  const notes = scope?.summary ?? (scope === organization ? 'Ficha del certificado, mapa didáctico y recursos de las primeras sesiones.' : '');
  const description = unit ? '' : notes;
  const unitLinks = units.length ? '<nav class="unit-jumps" aria-label="Unidades del módulo">' +
    [{ id: '', short: 'Módulo completo' }, ...units].map(item =>
      '<a href="' + scopeLink(route.module, item.id) + '"' + (item.id === route.unit ? ' aria-current="page"' : '') + '>' +
      escapeHtml(item.id || item.short) + '</a>').join('') + '</nav>' : '';
  const learningLinks = route.unit === 'UF1286' ? '<nav class="unit-jumps" aria-label="Repaso de la UF1286">' +
    '<a href="#lecciones">Lecciones</a><a href="#practicas">Prácticas guiadas</a><a href="#autoevaluacion">Autoevaluación</a></nav>' : '';
  const modulePractice = !unit && scope?.practice ? '<details class="learning-card module-practice">' +
    '<summary>Caso práctico del módulo</summary><p>' + escapeHtml(scope.practice) + '</p></details>' : '';

  const counts = {};
  for (const resource of scopedResources) {
    if ((!route.module || resource.module === route.module) && (!route.unit || resource.unit === route.unit)) {
      counts[resource.kind] = (counts[resource.kind] || 0) + 1;
    }
  }
  const shortcuts = Object.entries(types).filter(([id]) => counts[id]).map(([id, type]) =>
    '<button type="button" data-kind="' + id + '" aria-pressed="false">' +
    escapeHtml(type.plural) + ' (' + counts[id] + ')</button>'
  ).join('');
  const typeLinks = shortcuts ? '<nav class="material-types" aria-label="Tipos de material">' +
    '<button type="button" data-kind="" aria-pressed="false">Todos</button>' + shortcuts + '</nav>' : '';

  view.innerHTML = '<header class="catalog-header">' + (pretitle ? '<p class="eyebrow">' + escapeHtml(pretitle) + '</p>' : '') +
    '<h1>' + escapeHtml(heading) + '</h1>' + (description ? '<p>' + escapeHtml(description) + '</p>' : '') + '</header>' +
    unitLinks + learningLinks + modulePractice + typeLinks +
    '<section class="filters" aria-label="Buscar y filtrar materiales">' +
    '<div class="field"><label for="search">Buscar</label><div class="input-wrap search-wrap">' + icon('search') +
    '<input type="search" id="search" placeholder="Título, tema o código" autocomplete="off" maxlength="150"></div></div>' +
    filterField('module-filter', 'Módulo', option('', 'Todos los módulos') + scopes.map(item => option(item.id, item.id === organization.id ? item.title : item.id)).join('')) +
    filterField('unit-filter', 'Unidad formativa', option('', units.length ? 'Todas las unidades' : 'Sin unidades en este filtro') + units.map(item => option(item.id, item.id + ' · ' + item.short)).join('')) +
    filterField('kind-filter', 'Tipo de recurso', option('', 'Todos los tipos') + Object.entries(types).map(([id, type]) => option(id, type.plural)).join('')) +
    '</section><div class="results-tools"><p class="result-count" id="result-count" role="status" aria-atomic="true"></p><button class="clear" id="clear" type="button">Limpiar búsqueda y tipo</button></div>' +
    '<section class="results" id="results" aria-label="Resultados"></section>' +
    '<button class="button secondary more-results" id="more" type="button" hidden>Mostrar más materiales</button>' +
    (unit ? '<div id="unit-review-tests">' + reviewTestsSection(unit.id) + '</div>' : '');

  const search = document.querySelector('#search');
  const moduleFilter = document.querySelector('#module-filter');
  const unitFilter = document.querySelector('#unit-filter');
  const kindFilter = document.querySelector('#kind-filter');

  search.value = route.search;
  moduleFilter.value = route.module;
  unitFilter.value = route.unit;
  unitFilter.disabled = units.length === 0;
  kindFilter.value = route.kind;

  search.addEventListener('input', () => updateFilters({ search: search.value }));
  moduleFilter.addEventListener('change', () => updateFilters({ module: moduleFilter.value, unit: '' }, moduleFilter.id));
  unitFilter.addEventListener('change', () => updateFilters({ unit: unitFilter.value }, unitFilter.id));
  kindFilter.addEventListener('change', () => updateFilters({ kind: kindFilter.value }));
  document.querySelector('#clear').addEventListener('click', clearFilters);
  document.querySelector('#more').addEventListener('click', () => {
    const next = visibleLimit;
    visibleLimit += pageSize;
    renderResults();
    document.querySelectorAll('.resource h2 a')[next]?.focus();
  });
  renderResults();
}

function normalized(text) {
  return text.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '').replaceAll('_', ' ');
}

const scopedResources = resources.map(resource => {
  const scope = scopes.find(item => item.id === resource.module);
  const unit = scope.units.find(item => item.id === resource.unit);
  const searchable = normalized([
    resource.title, resource.description, resource.original, resource.format, scope.id, scope.title,
    unit?.id, unit?.title, types[resource.kind].plural,
    resource.wordUrl ? 'Word DOCX editable ' + resource.wordOriginal : '',
  ].filter(Boolean).join(' '));
  return { ...resource, searchable };
});

function resourceCard(resource) {
  const type = types[resource.kind];
  const format = resource.wordUrl ? 'PDF · DOCX' : escapeHtml(resource.format);
  const destination = ' href="' + escapeHtml(resource.url) + '"';
  const open = resource.preview
    ? ' data-preview="' + resource.id + '"'
    : ' target="_blank" rel="noopener noreferrer"';
  const scope = escapeHtml(resource.unit || (resource.module === organization.id ? organization.title : resource.module));
  const title = escapeHtml(resource.title);
  const action = resource.preview ? 'Ver' : (resource.format === 'ZIP' ? 'Abrir archivos' : 'Abrir');
  const links = resource.wordUrl
    ? '<div class="resource-formats"><a class="action"' + destination + open +
      ' aria-label="Ver PDF: ' + title + '">PDF</a><a class="action" href="' + escapeHtml(resource.wordUrl) +
      '" download aria-label="Descargar Word: ' + title + '">Word editable</a></div>'
    : '<a class="action"' + destination + open + ' aria-label="' + action + ': ' + title + '">' + action + '</a>';
  return '<article class="resource"><div class="resource-head"><span class="kind ' + resource.kind + '">' + icon(type.icon) + type.label +
    '</span><span class="format">' + format + '</span></div><h2><a' + destination + open + '>' + title + '</a></h2>' +
    (resource.description ? '<p>' + escapeHtml(resource.description) + '</p>' : '') +
    '<div class="resource-foot"><span class="scope">' + scope + '</span>' + links + '</div></article>';
}

function renderResults() {
  const section = document.querySelector('#results');
  const terms = normalized(route.search.trim()).split(/\s+/).filter(Boolean);
  const available = scopedResources.filter(resource =>
    (!route.module || resource.module === route.module) &&
    (!route.unit || resource.unit === route.unit)
  );
  const matches = available.filter(resource =>
    (!route.kind || resource.kind === route.kind) && terms.every(term => resource.searchable.includes(term))
  );
  const count = matches.length === 1 ? '1 material' : matches.length + ' materiales';
  const displayed = Math.min(matches.length, visibleLimit);
  document.querySelector('#result-count').textContent = displayed < matches.length ? displayed + ' de ' + count : count;
  document.querySelector('#clear').hidden = !(route.kind || route.search);
  view.querySelectorAll('[data-kind]').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.kind === route.kind));
  });
  const review = document.querySelector('#unit-review-tests');
  if (review) review.hidden = Boolean(route.search || route.kind);
  document.querySelector('#more').hidden = displayed >= matches.length;

  if (matches.length) {
    section.innerHTML = matches.slice(0, visibleLimit).map(resourceCard).join('');
  } else {
    const title = available.length ? 'No hay resultados para estos filtros' : 'Aún no hay materiales disponibles aquí';
    const message = available.length ? 'Prueba con otros términos o borra la búsqueda y el tipo de recurso.' : 'Puedes consultar el resto de los materiales del aula.';
    section.innerHTML = '<div class="empty"><h2>' + title + '</h2><p>' + message + '</p>' +
      (available.length ? '<button class="button secondary" type="button" data-reset>Quitar búsqueda y tipo</button>' :
        '<a class="button secondary" href="#' + route.page + '">Ver todos los materiales</a>') + '</div>';
  }
  injectIcons(section);
}

function updateFilters(values, focusId) {
  route = { ...route, ...values };
  visibleLimit = pageSize;
  history.replaceState(null, '', href(route));

  if (focusId) {
    renderNavigation();
    renderCatalog();
    injectIcons(view);
    document.getElementById(focusId).focus({ preventScroll: true });
  } else {
    document.querySelector('#search').value = route.search;
    document.querySelector('#kind-filter').value = route.kind;
    renderResults();
  }
}

function clearFilters() {
  updateFilters({ kind: '', search: '' });
  document.querySelector('#search').focus();
}

function render() {
  visibleLimit = pageSize;
  document.title = (route.page === 'inicio' ? 'Aula IFCT0609' : labels[route.page] + ' · Aula IFCT0609') + ' · Programación de Sistemas Informáticos';
  renderNavigation();
  if (route.page === 'inicio') renderHome();
  else if (route.page === 'alumnado') renderCatalog();
  else {
    renderLearning(view, route, escapeHtml);
    if (route.page === 'autoevaluacion') view.insertAdjacentHTML('afterbegin', reviewTestsSection());
  }
  injectIcons(view);
}

function savedTheme() {
  try {
    return localStorage.getItem('ifct0609-theme') === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

function applyTheme(mode) {
  const dark = mode === 'dark';
  document.documentElement.dataset.theme = mode;
  theme.innerHTML = icon(dark ? 'sun' : 'moon') + (dark ? 'Modo claro' : 'Modo oscuro');
  injectIcons(theme);
}

function openPreview(resource, trigger) {
  previousFocus = trigger;
  document.querySelector('#dialog-label').textContent = types[resource.kind].label + ' · ' + resource.format;
  document.querySelector('#dialog-title').textContent = resource.title;
  document.querySelector('#dialog-original').href = resource.url;
  const media = document.createElement(resource.format === 'PDF' ? 'iframe' : 'img');
  if (media.tagName === 'IFRAME') media.title = resource.title;
  else media.alt = resource.title;
  dialogPreview.replaceChildren(media);
  dialog.showModal();
  media.src = resource.url;
}

theme.addEventListener('click', () => {
  const mode = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  try {
    localStorage.setItem('ifct0609-theme', mode);
  } catch {
    // The theme can still change if the browser blocks storage.
  }
  applyTheme(mode);
});

mobileToggle.addEventListener('click', () => {
  const open = sidebar.classList.toggle('menu-open');
  mobileToggle.setAttribute('aria-expanded', String(open));
});
sidebar.addEventListener('click', event => {
  if (event.target.closest('a')) closeMobileMenu();
});
document.querySelector('.skip').addEventListener('click', event => {
  event.preventDefault();
  document.querySelector('#contenido').focus();
});

view.addEventListener('click', event => {
  const typeButton = event.target.closest('[data-kind]');
  if (typeButton) {
    updateFilters({ kind: typeButton.dataset.kind });
    return;
  }
  if (event.target.closest('[data-reset]')) {
    clearFilters();
    return;
  }
  const link = event.target.closest('[data-preview]');
  if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !dialog.showModal) return;
  const resource = resources.find(item => item.id === link.dataset.preview);
  if (!resource) return;
  event.preventDefault();
  openPreview(resource, link);
});

dialog.addEventListener('close', () => {
  dialogPreview.replaceChildren();
  previousFocus?.focus();
});
window.addEventListener('hashchange', () => {
  if (dialog.open) dialog.close();
  route = readRoute();
  closeMobileMenu();
  render();
  document.querySelector('#contenido').focus({ preventScroll: true });
  window.scrollTo(0, 0);
});

applyTheme(savedTheme());
injectIcons(document);
render();
