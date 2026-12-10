const form = document.querySelector('#ticket-form');
const list = document.querySelector('#tickets');
const search = document.querySelector('#search');
const filter = document.querySelector('#filter');
const message = document.querySelector('#message');
const priorityFilter = document.createElement('select');
priorityFilter.setAttribute('aria-label', 'Filtrar prioridad');
priorityFilter.add(new Option('Todas prioridades', ''));
for (const priority of ['Baja', 'Media', 'Alta']) priorityFilter.add(new Option(priority, priority));
filter.after(priorityFilter);
filter.parentElement.style.flexWrap = 'wrap';
for (const control of [search, filter, priorityFilter]) control.style.flex = '1 1 150px';
priorityFilter.addEventListener('change', render);
const sortBy = document.createElement('select');
sortBy.setAttribute('aria-label', 'Ordenar incidencias');
sortBy.add(new Option('Sin ordenar', ''));
sortBy.add(new Option('Prioridad (alta primero)', 'priority'));
sortBy.add(new Option('Título (A-Z)', 'title'));
priorityFilter.after(sortBy);
sortBy.style.flex = '1 1 150px';
sortBy.addEventListener('change', render);
const clearButton = element('button', 'Limpiar');
clearButton.type = 'button';
clearButton.onclick = () => { search.value = ''; filter.value = ''; priorityFilter.value = ''; sortBy.value = ''; render(); };
sortBy.after(clearButton);
const exportButton = element('button', 'Exportar CSV');
exportButton.type = 'button';
exportButton.onclick = () => { location.href = '/api/tickets/export'; };
clearButton.after(exportButton);
const PRIORITY_ORDER = {Alta: 0, Media: 1, Baja: 2};
let tickets = [];
const PRIORITY_COLORS = {Baja: ['#166534', '#dcfce7'], Media: ['#854d0e', '#fef9c3'], Alta: ['#991b1b', '#fee2e2']};
async function request(path = '', method = 'GET', data) {
    const options = {method};
    if (data) options.body = new URLSearchParams(data);
    const response = await fetch('/api/tickets' + path, options);
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || 'Error del servidor');
    return result;
}
function element(tag, text, className) {
    const node = document.createElement(tag);
    node.textContent = text;
    if (className) node.className = className;
    return node;
}
function render() {
    const stats = document.querySelector('#stats');
    stats.replaceChildren();
    for (const status of ['Abierta', 'En curso', 'Resuelta']) {
        const card = element('div', '', 'stat');
        card.append(element('strong', tickets.filter(t => t.status === status).length), element('span', status));
        stats.append(card);
    }
    for (const priority of ['Alta', 'Media', 'Baja']) {
        const card = element('div', '', 'stat');
        card.append(element('strong', tickets.filter(t => t.priority === priority).length), element('span', 'Prioridad ' + priority));
        stats.append(card);
    }
    list.replaceChildren();
    const query = search.value.toLowerCase();
    const visible = tickets.filter(t => (!filter.value || t.status === filter.value) && (!priorityFilter.value || t.priority === priorityFilter.value) && (t.title + ' ' + t.description).toLowerCase().includes(query));
    if (sortBy.value === 'priority') visible.sort((a, b) => PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority]);
    else if (sortBy.value === 'title') visible.sort((a, b) => a.title.localeCompare(b.title, 'es'));
    if (!visible.length) list.append(element('p', 'No hay incidencias que mostrar.'));
    for (const t of visible) {
        const card = element('article', '', 'ticket');
        const badge = element('span', 'Prioridad: ' + t.priority, 'priority');
        const colors = PRIORITY_COLORS[t.priority];
        if (colors) Object.assign(badge.style, {color: colors[0], background: colors[1], padding: '2px 10px', borderRadius: '999px'});
        const dates = element('small', 'Creada: ' + formatDate(t.createdAt) + ' · Modificada: ' + formatDate(t.updatedAt));
        Object.assign(dates.style, {display: 'block', margin: '6px 0', color: '#475569', fontSize: '13px'});
        card.append(element('h3', t.title), badge, element('p', t.description), dates);
        const actions = element('div', '', 'actions');
        const select = document.createElement('select');
        select.setAttribute('aria-label', 'Estado de ' + t.title);
        for (const status of ['Abierta', 'En curso', 'Resuelta']) select.add(new Option(status, status));
        select.value = t.status;
        select.onchange = () => perform(async () => { await request('/' + t.id, 'PATCH', {status: select.value}); });
        const del = element('button', 'Eliminar', 'delete');
        del.onclick = () => { if (confirm('¿Eliminar esta incidencia?')) perform(() => request('/' + t.id, 'DELETE')); };
        const edit = element('button', 'Editar');
        edit.type = 'button';
        edit.onclick = () => openEditor(card, t);
        actions.append(select, edit, del); card.append(actions); list.append(card);
    }
}
function formatDate(iso) {
    return iso ? new Date(iso).toLocaleString('es-ES', {dateStyle: 'short', timeStyle: 'short'}) : 'sin fecha';
}
function openEditor(card, t) {
    const editor = document.createElement('form');
    editor.style.cssText = 'display:grid;gap:8px';
    const title = document.createElement('input');
    title.value = t.title; title.maxLength = 100; title.required = true; title.setAttribute('aria-label', 'Título');
    const description = document.createElement('textarea');
    description.value = t.description; description.maxLength = 1000; description.required = true; description.rows = 4; description.setAttribute('aria-label', 'Descripción');
    const row = element('div', '');
    row.style.cssText = 'display:flex;gap:8px';
    const cancel = element('button', 'Cancelar');
    cancel.type = 'button'; cancel.onclick = render;
    row.append(element('button', 'Guardar'), cancel);
    editor.onsubmit = event => { event.preventDefault(); perform(() => request('/' + t.id, 'PATCH', {title: title.value, description: description.value})); };
    editor.append(title, description, row);
    card.replaceChildren(editor);
    title.focus();
}
async function refresh() { tickets = await request(); render(); }
let messageTimer;
function showMessage(text, ok) {
    message.textContent = text;
    Object.assign(message.style, {padding: '10px 14px', borderRadius: '6px', border: '1px solid', color: ok ? '#166534' : '#991b1b', background: ok ? '#dcfce7' : '#fee2e2', borderColor: ok ? '#86efac' : '#fca5a5'});
    clearTimeout(messageTimer);
    messageTimer = setTimeout(() => { message.textContent = ''; message.removeAttribute('style'); }, 4000);
}
async function perform(action) {
    try { await action(); await refresh(); showMessage('Cambios guardados.', true); }
    catch (error) { showMessage(error.message, false); render(); }
}
form.addEventListener('submit', async event => {
    event.preventDefault();
    const button = form.querySelector('button'); button.disabled = true;
    await perform(async () => { await request('', 'POST', new FormData(form)); form.reset(); });
    button.disabled = false;
});
function addCounter(field) {
    const counter = element('small', '');
    Object.assign(counter.style, {display: 'block', textAlign: 'right', fontWeight: '400', fontSize: '13px', color: '#475569'});
    field.after(counter);
    const update = () => {
        const near = field.value.length >= field.maxLength * 0.9;
        counter.textContent = field.value.length + '/' + field.maxLength;
        counter.style.color = near ? '#a12636' : '#475569';
        counter.style.fontWeight = near ? '700' : '400';
    };
    field.addEventListener('input', update);
    form.addEventListener('reset', () => setTimeout(update));
    update();
}
addCounter(form.elements.title); addCounter(form.elements.description);
search.addEventListener('input', render); filter.addEventListener('change', render);
refresh().catch(error => showMessage(error.message, false));
const darkStyle = document.createElement('style');
darkStyle.textContent = 'body.dark{background:#0f172a;color:#e2e8f0}body.dark p,body.dark small{color:#cbd5e1!important}body.dark .stat,body.dark .panel{background:#1e293b;border-color:#334155}body.dark .stat strong{color:#7cc4f5}body.dark .ticket{border-top-color:#334155}body.dark input,body.dark textarea,body.dark select{background:#0f172a;color:#e2e8f0;border-color:#64748b}';
document.head.append(darkStyle);
const themeButton = element('button', '');
themeButton.type = 'button';
function applyTheme(dark) {
    document.body.classList.toggle('dark', dark);
    themeButton.textContent = dark ? 'Modo claro' : 'Modo oscuro';
}
let savedTheme = null;
try { savedTheme = localStorage.getItem('theme'); } catch (error) { /* sin almacenamiento */ }
applyTheme(savedTheme === 'dark');
themeButton.onclick = () => {
    const dark = !document.body.classList.contains('dark');
    applyTheme(dark);
    try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch (error) { /* sin almacenamiento */ }
};
document.querySelector('header').append(themeButton);
