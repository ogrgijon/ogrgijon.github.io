// Pruebas del motor del asistente web. Uso, tras compilar el sitio:
//   node scripts/test-web-wizard.js [carpeta compilada, por defecto «production»]
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const createEngine = require('../assets/js/web-wizard.js');

const site = process.argv[2] || 'production';
const html = fs.readFileSync(path.join(site, 'tools/web-wizard/index.html'), 'utf8');
const data = JSON.parse(html.match(/data-wizard-data>([\s\S]*?)<\/script>/)[1]);
const es = createEngine(data, 'es');

// Convierte { type: 'shop', … } en el estado interno, siguiendo el árbol pregunta a pregunta.
function stateFor(answers, engine = es) {
  const state = engine.emptyState();
  if (answers.pages) state.pagesTouched = true;
  let before;
  do {
    before = JSON.stringify(state.answers);
    for (const item of engine.resolve(state).fields) if (item.id in answers) state.answers[item.key] = answers[item.id];
  } while (JSON.stringify(state.answers) !== before);
  const visible = new Set(engine.resolve(state).fields.map(f => f.id));
  for (const id of Object.keys(answers)) assert(visible.has(id), `«${id}» no es visible con ${JSON.stringify(answers)}`);
  return state;
}
const plan = answers => { const s = stateFor(answers); return es.recommend(es.resolve(s), s); };

let count = 0;
const test = (name, fn) => { fn(); count++; console.log('✓ ' + name); };

// 1. Coherencia de los datos
test('el árbol solo apunta a cosas que existen, en los dos idiomas', () => {
  const ids = new Set(data.fields.map(f => f.id));
  const features = data.fields.find(f => f.id === 'features').options.map(o => o.id);
  const groups = { pages: Object.keys(data.pages), features, ideas: features, care: Object.keys(data.care), legal: Object.keys(data.legal), missing: Object.keys(data.missing) };
  const both = (x, where) => assert(x && x.es && x.en, 'falta un idioma en ' + where);
  for (const f of data.fields) {
    both(f.label, f.id);
    assert(data.steps.some(s => s.id === f.step), f.id);
    if (f.missing) assert(data.missing[f.missing], f.missing);
    for (const [id, values] of [...Object.entries(f.when || {}), ...Object.entries(f.unless || {})]) {
      if (id === 'active_features') { values.forEach(v => assert(features.includes(v))); continue; }
      const dep = data.fields.find(x => x.id === id);
      assert(dep, `${f.id} depende de ${id}`);
      const options = dep.options || Object.values(dep.option_sets).flat();
      assert(data.fields.indexOf(dep) < data.fields.indexOf(f), `${f.id} depende de ${id}, que va después`);
      if (f.groups) f.options.forEach(o => both(f.groups[o.group], o.id));
      values.forEach(v => assert(v === null || options.some(o => o.id === v), `${f.id}: ${id}=${v}`));
    }
    for (const o of (f.options || []).concat(...Object.values(f.option_sets || {}))) {
      both(o, f.id + '.' + o.id);
      assert.strictEqual(typeof o.id, 'string', f.id);
      for (const [g, list] of Object.entries(o.adds || {})) list.forEach(v => assert(groups[g].includes(v), `${f.id}.${o.id}: ${g} ${v}`));
    }
  }
  assert(ids.size);
  assert.deepStrictEqual(Object.keys(data.ui.es), Object.keys(data.ui.en));
  for (const [id, p] of Object.entries(data.pages)) { both(p, id); p.blocks.forEach(b => assert(data.blocks[b], b)); }
  for (const g of ['blocks', 'care', 'legal', 'missing', 'sections', 'approaches']) for (const [id, x] of Object.entries(data[g])) both(x, id);
  for (const list of Object.values(data.proposals)) list.forEach(p => assert(data.pages[p], p));
});

test('cada opción con icono tiene el suyo y ninguno se repite', () => {
  const svg = fs.readFileSync(path.join(__dirname, '../assets/images/wizard/icons.svg'), 'utf8');
  const symbols = new Map([...svg.matchAll(/<symbol id="([^"]+)"[^>]*>(.*?)<\/symbol>/g)].map(m => [m[1], m[2]]));
  for (const s of data.steps) assert(s.stop.es && s.stop.en, s.id);
  data.thumbs.forEach(id => assert(data.icons.includes(id), id));
  const wanted = data.icons.flatMap(id => (id === 'pages' ? Object.keys(data.pages) : data.fields.find(f => f.id === id).options.map(o => o.id)).map(o => id + '-' + o)).concat(data.hand_icons.map(id => 'hand-' + id));
  assert.deepStrictEqual([...symbols.keys()].sort(), wanted.sort());
  assert.strictEqual(new Set(symbols.values()).size, symbols.size, 'hay dibujos repetidos');
});

test('cada paso tiene capítulo y dibujos', () => {
  const svg = fs.readFileSync(path.join(__dirname, '../assets/images/wizard/icons.svg'), 'utf8');
  for (const s of data.steps) assert(data.chapters[s.chapter].es && data.chapters[s.chapter].en, s.id);
  // El progreso numera los tramos por capítulos: los pasos de cada uno van seguidos y en el mismo orden.
  assert.deepStrictEqual(Object.keys(data.chapters).flatMap(id => data.steps.filter(s => s.chapter === id)), data.steps);
  for (const s of data.steps) for (const id of s.art.concat(s.mark || [])) assert(svg.includes(`<symbol id="${id}"`), id);
});

// 2. Casos del README
const cases = [
  [{ type: 'presentation', sector: 'other' }, [], 'builder', 1],
  [{ type: 'blog', sector: 'technology', how: 'code', updates: 'weekly' }, ['blog'], 'static', 1],
  [{ type: 'shop', subtype: 'physical', buy_how: ['own'], sector: 'food' }, ['shop'], 'shop', 3],
  [{ type: 'other', subtype: 'tool', sector: 'technology' }, ['app'], 'custom', 3],
  [{ type: 'other', subtype: 'landing', sector: 'marketing', how: 'delegate', updates: 'rarely' }, [], 'static', 1],
  [{ type: 'other', subtype: 'directory', sector: 'sales', how: 'self' }, [], 'cms', 1],
  [{ type: 'presentation', subtype: 'local', sector: 'hospitality', how: 'self', updates: 'monthly' }, [], 'builder', 1],
  [{ type: 'presentation', subtype: 'association', sector: 'nonprofit', features: ['members', 'languages', 'booking'] }, [], 'cms', 3],
  [{ type: 'portfolio', subtype: 'creative', sector: 'arts', how: 'self' }, [], 'builder', 1],
  [{ type: 'presentation', sector: 'engineering', how: 'delegate', updates: 'monthly' }, [], 'cms', 1]
];
cases.forEach(([answers, features, approach, level], i) => test('caso ' + (i + 1), () => {
  const p = plan(answers);
  assert.deepStrictEqual([p.features, p.approach, p.score.level], [features, approach, level]);
}));

// Marcador
const points = answers => plan(answers).score.points;
test('las reglas del marcador apuntan a preguntas y respuestas que existen', () => {
  const values = id => data.fields.filter(f => f.id === id).flatMap(f => (f.options || []).concat(...Object.values(f.option_sets || {}))).map(o => o.id);
  for (const rule of data.scoring.rules) {
    assert(rule.es && rule.en && rule.points.length === 4 && (rule.when || rule.min), JSON.stringify(rule));
    for (const [id, list] of [...Object.entries(rule.when || {}), ...Object.entries(rule.unless || {})]) list.forEach(v => assert(values(id === 'active_features' ? 'features' : id).includes(v), `${rule.es}: ${id}=${v}`));
  }
});
test('recoger datos personales sube lo legal, y más si son de salud', () => {
  const base = points({ type: 'presentation', sector: 'sales' }).legal;
  const form = points({ type: 'presentation', sector: 'sales', features: ['form'] }).legal;
  assert.strictEqual(form - base, 3);
  const asking = data_kind => points({ type: 'presentation', sector: 'psychology', features: ['form'], data_kind }).legal;
  assert.strictEqual(asking([]), form, 'el sector no debe suponer datos de salud');
  assert.strictEqual(asking(['basic']), form - 1);
  assert.strictEqual(asking(['health']), form + 4);
  assert.strictEqual(asking(['basic', 'health']), form + 4);
});
test('ningún sector ni especialidad activa funciones, avisos de datos ni preguntas sobre ellas', () => {
  const base = plan({ type: 'presentation', sector: 'other' });
  for (const sector of data.fields.find(f => f.id === 'sector').options.map(o => o.id)) {
    const p = plan({ type: 'presentation', sector });
    assert.deepStrictEqual([p.features, p.score.points], [[], base.score.points], sector);
    ['privacy', 'health', 'minors', 'regulated', 'copyright', 'tourism'].forEach(id => assert(!p.legal.includes(id), sector + ': ' + id));
  }
  const r = es.resolve(stateFor({ type: 'presentation', sector: 'psychology', specialty: 'children' }));
  const booking = r.byId.features.options.find(o => o.id === 'booking');
  assert(booking.idea && !booking.implied);
  assert(!r.byId.data_kind && !r.byId.booking_what);
});
test('reservar no obliga a tener agenda: cada forma pesa distinto', () => {
  const total = booking_how => plan({ type: 'presentation', sector: 'psychology', action: 'book', booking_how });
  const [none, direct, external, own, both] = [[], ['direct'], ['external'], ['own'], ['own', 'external']].map(total);
  assert.deepStrictEqual([none, direct, external, own, both].map(p => p.features), [[], [], [], ['booking'], ['booking']]);
  assert(direct.score.total < none.score.total && external.score.total < none.score.total);
  assert(none.score.total < own.score.total && own.score.total < both.score.total);
});
test('vender en Amazon no monta una tienda propia', () => {
  const shop = a => plan({ type: 'shop', subtype: 'physical', sector: 'sales', pages_mode: 'inspire', ...a });
  const amazon = shop({ buy_how: ['external'], sell_where: ['amazon'] });
  assert.deepStrictEqual(amazon.features, []);
  assert.notStrictEqual(amazon.approach, 'shop');
  assert(!amazon.pages.includes('checkout') && !amazon.legal.includes('shop') && !amazon.legal.includes('privacy'));
  assert(amazon.missing.includes('links') && amazon.care.includes('channels'));
  const own = shop({ buy_how: ['own'] });
  assert(own.pages.includes('checkout') && own.approach === 'shop');
  assert(amazon.score.total < own.score.total && own.score.total < shop({ buy_how: ['own', 'external'] }).score.total);
  assert.deepStrictEqual(shop({}).features, [], 'una tienda no presupone cobrar en la web');
});
test('una casa rural elige Booking o Airbnb sin tener que marcar «Reservar»', () => {
  const base = { type: 'presentation', sector: 'tourism', specialty: 'rural' };
  const p = plan({ ...base, booking_how: ['external'], booking_where: ['booking', 'airbnb'] });
  assert.deepStrictEqual(p.features, []);
  assert(p.legal.includes('tourism') && !p.legal.includes('privacy'));
  const ids = es.resolve(stateFor({ ...base, action: 'book' })).fields.map(f => f.id).filter(id => id === 'booking_how');
  assert.strictEqual(ids.length, 1, 'no se pregunta dos veces');
});
test('entradas, pedidos, donaciones y clases solo activan funciones si van en la web', () => {
  for (const [base, id, own, ext, feature] of [
    [{ sector: 'music', specialty: 'venue' }, 'tickets', 'own', 'external', 'shop'],
    [{ sector: 'hospitality', specialty: 'takeaway' }, 'orders_how', 'own', 'external', 'shop'],
    [{ sector: 'nonprofit' }, 'donations', 'own', 'external', 'shop'],
    [{ sector: 'education' }, 'classes_where', ['own'], ['external'], 'members']
  ]) {
    const p = v => plan({ type: 'presentation', ...base, [id]: v });
    assert.deepStrictEqual([p(own).features, p(ext).features], [[feature], []], id);
    assert(p(ext).missing.includes('links'), id);
  }
});
test('ninguna pregunta aparece dos veces a la vez', () => {
  const values = id => data.fields.filter(f => f.id === id).flatMap(f => (f.options || []).map(o => o.id));
  for (const type of values('type')) for (const subtype of data.fields.find(f => f.id === 'subtype').option_sets[type].map(o => o.id))
    for (const [sector, list] of Object.entries(data.fields.find(f => f.id === 'specialty').option_sets)) for (const { id: specialty } of list) {
      const s = es.emptyState();
      Object.assign(s.answers, { 'type.type': type, ['type.subtype.' + type]: subtype, 'sector.sector': sector, ['sector.specialty.' + sector]: specialty, 'details.formats': ['video'], 'details.buy_how': ['external'], 'details.booking_how': ['external'], 'audience.buy_how': ['external'], 'audience.booking_how': ['external'], 'features.gallery_media': 'videos', 'features.features': ['gallery', 'shop'] });
      for (const action of [['buy'], ['book'], ['book', 'buy', 'contact']]) {
        s.answers['audience.action'] = action;
        const ids = es.resolve(s).fields.map(f => f.id);
        assert.strictEqual(new Set(ids).size, ids.length, [type, subtype, sector, specialty, ids].join());
      }
    }
});
test('las restas por simplificar no cuentan si luego se marca la función', () => {
  const rules = a => plan({ type: 'presentation', sector: 'sales', action: 'contact', contact_how: 'direct', ...a }).score.rules.map(x => x.es);
  const direct = 'El contacto es directo, sin formulario';
  assert(rules({}).includes(direct));
  assert(!rules({ features: ['form'] }).includes(direct));
});
test('solo Inicio viene marcada; las habituales se ofrecen', () => {
  const s = stateFor({ type: 'shop', subtype: 'physical', sector: 'sales', pages_mode: 'choose' });
  const pages = es.resolve(s).byId.pages;
  assert.deepStrictEqual(pages.value, ['home']);
  assert(pages.options.some(o => o.id === 'checkout'));
  assert(es.recommend(es.resolve(s), s).pages.includes('checkout'));
});
test('las restas no esconden que se recogen datos o se mide con detalle', () => {
  const info = { type: 'presentation', sector: 'psychology', practice: 'no', activity: 'no', action: 'contact', contact_how: 'direct' };
  assert.strictEqual(points(info).legal, 0);
  assert.strictEqual(points({ ...info, features: ['form'] }).legal, 3);
  assert.strictEqual(points({ ...info, analytics: 'detailed' }).legal, 2);
});
test('actividad, mapa y medición solo pesan cuando se contestan', () => {
  const p = a => plan({ type: 'presentation', sector: 'sales', ...a });
  assert.strictEqual(p({}).score.points.legal, 0);
  assert.strictEqual(p({ activity: 'yes' }).score.points.legal, 1);
  assert(!p({ activity: 'no' }).legal.includes('notice'));
  assert(p({ activity: 'no', features: ['shop'] }).legal.includes('notice'));
  assert(p({ features: ['map'], map_kind: 'link' }).score.total < p({ features: ['map'], map_kind: 'interactive' }).score.total);
  assert.strictEqual(p({ analytics: 'detailed' }).score.points.legal, 2);
});
test('la interacción sube lo legal', () => {
  const p = v => points({ type: 'blog', sector: 'sales', comments: v }).legal;
  assert.strictEqual(p('yes') - p('no'), 2);
});
test('tener material y ayuda resta puntos, nunca por debajo de cero', () => {
  const p = points({ type: 'portfolio', sector: 'sales', ready: ['logo', 'texts', 'photos', 'hosting'], how: 'self', style: 'sober' });
  assert.strictEqual(p.cost, 0);
  assert(Object.values(p).every(n => n >= 0));
});

// 3. Ramas y validación
test('al cambiar de rama, sus respuestas no llegan al archivo y vuelven al regresar', () => {
  const s = stateFor({ type: 'shop', subtype: 'physical', buy_how: ['own'], shipping: 'eu', sector: 'other', sector_other: 'Quesos' });
  s.answers['type.type'] = 'blog';
  assert(!es.toMarkdown(es.toDocument(s, '2026-12-30')).includes('shipping'));
  s.answers['type.type'] = 'shop';
  assert.strictEqual(es.toDocument(s, '2026-12-30').meta.details.shipping, 'eu');
});
test('«Otro» exige texto', () => {
  const failing = a => es.resolve(stateFor(a)).fields.filter(f => es.validate(f)).map(f => f.id);
  assert.deepStrictEqual(failing({}), ['type', 'sector']);
  assert.deepStrictEqual(failing({ type: 'other', sector: 'other' }), ['type_other', 'sector_other']);
  assert.deepStrictEqual(failing({ type: 'other', subtype: 'tool', sector: 'arts' }), []);
});
test('dominios', () => {
  const check = v => { const f = es.resolve(stateFor({ domain_status: 'owned', domain: v })).fields.find(x => x.id === 'domain'); return es.validate(f) ? null : f.value; };
  assert.strictEqual(check('https://www.Ejemplo.es/hola?a=1'), 'ejemplo.es');
  assert.strictEqual(check('piñata-año.com'), 'piñata-año.com');
  assert.strictEqual(check(''), '');
  ['hola', 'con espacio.es', '-malo.es', 'a..es'].forEach(v => assert.strictEqual(check(v), null, v));
});
test('en las preguntas por importancia manda el orden en que se marca', () => {
  const s = stateFor({ type: 'presentation', sector: 'sales', action: ['read', 'buy', 'contact'], lead: ['place', 'offer'] });
  const r = es.resolve(s);
  assert.deepStrictEqual(r.active.action, ['read', 'buy', 'contact']);
  assert(r.byId.buy_how && r.byId.contact_how, 'las secundarias también abren sus preguntas');
  assert.strictEqual(es.describe(r.byId.lead), '1. El lugar, 2. Lo que ofreces');
  const doc = es.toDocument(s, '2026-12-30');
  assert.deepStrictEqual([doc.meta.action, doc.meta.details.lead], [['read', 'buy', 'contact'], ['place', 'offer']]);
  assert(es.toMarkdown(doc).includes('1. Leer; 2. Comprar; 3. Escribirme o llamarme'));
  assert.deepStrictEqual(es.toDocument(stateFor({ type: 'blog', sector: 'arts' }), '').meta.action, []);
});
test('una función deducida que se descarta no vuelve', () => {
  const s = stateFor({ type: 'blog', sector: 'arts' });
  s.dismissed = ['blog'];
  assert.deepStrictEqual(es.recommend(es.resolve(s), s).features, []);
});
test('«Lo dejo a tu inspiración» queda abierto, no pendiente', () => {
  const doc = es.toDocument(stateFor({ type: 'blog', sector: 'arts', pages_mode: 'inspire', nav_mode: 'inspire', footer_mode: 'inspire', style: 'inspire' }), '2026-12-30');
  const open = doc.sections.find(s => s.title === data.ui.es.inspire_title).items[1].items;
  assert.deepStrictEqual(open, ['Elección de páginas', 'Menú', 'Pie', 'Sensación']);
  const todo = doc.sections.find(s => s.title === data.ui.es.missing_title).items[0].items;
  ['pages', 'nav', 'footer', 'style'].forEach(id => assert(!todo.includes(data.missing[id].es), id));
  assert.deepStrictEqual(doc.meta.suggested.pages, ['home', 'articles', 'topics', 'about']);
});

// 4. Archivo: lo escribe y lo vuelve a leer
const nasty = 'Bar "El Muelle": tapas & más\n# Esto no es un título\n---\n<script>alert(1)</script>\nAño nuevo 🎉 en Gijón';
test('los textos difíciles no rompen el archivo', () => {
  const s = stateFor({ type: 'blog', sector: 'other', sector_other: nasty, name: nasty, dream: nasty, pages_mode: 'choose', content_mode: 'define', content: { home: { sections: ['hero'], notes: nasty } } });
  const text = es.toMarkdown(es.toDocument(s, '2026-12-30'));
  const [, head, body] = text.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  assert.strictEqual(JSON.parse(head.match(/^dream: (.*)$/m)[1]), nasty);
  assert.strictEqual(body.split('\n').filter(l => l.startsWith('# ')).length, 1);
  assert(!/^(# Esto|---)/m.test(body) && !/(^|[^\\])<script/.test(body));
});
test('nombre del archivo', () => {
  const name = n => es.toDocument(stateFor({ type: 'blog', sector: 'arts', name: n }), '').filename;
  assert.strictEqual(name('Peña Añoranza, S. L.'), 'pena-anoranza-s-l.mwd');
  assert.strictEqual(name('🎉!!'), 'mi-web.mwd');
});

// 5. Lo pendiente del cliente
const tasksFor = (answers, engine = es) => engine.toText(engine.toTasks(stateFor(answers, engine)));
test('lo pendiente consulta cosas que existen y no olvida nada que dependa del cliente', () => {
  const values = id => data.fields.filter(f => f.id === id).flatMap(f => (f.options || []).concat(...Object.values(f.option_sets || {}))).map(o => o.id);
  const facts = { missing: Object.keys(data.missing), legal: Object.keys(data.legal), blocks: Object.keys(data.blocks), pages: Object.keys(data.pages), active_features: values('features'), page_names: [] };
  // Lo que puede proponer o resolver quien construye la web, y los textos, que se piden siempre.
  const others = { missing: ['reach', 'content', 'nav', 'footer', 'style', 'references', 'updates', 'deadline', 'texts'], legal: ['cookies'] };
  const used = { missing: new Set(others.missing), legal: new Set(others.legal) };
  for (const [name, group] of Object.entries(data.tasks)) {
    assert(group.es && group.en, name);
    for (const task of group.items) {
      assert(task.es && task.en, JSON.stringify(task));
      assert(task.es.length <= 210 && !task.items, 'debe ser una frase breve: ' + task.es);
      const fields = text => (text.match(/\{\w+\}/g) || []).join();
      assert.strictEqual(fields(task.es), fields(task.en));
      for (const [id, list] of [].concat(task.when || {}, task.unless || {}).flatMap(Object.entries)) list.forEach(v => {
        assert(v === null ? facts[id] || data.fields.some(f => f.id === id) : (facts[id] || values(id)).includes(v), `${task.es}: ${id}=${v}`);
        if (used[id]) used[id].add(v);
      });
    }
  }
  for (const id of ['missing', 'legal']) assert.deepStrictEqual([...used[id]].sort(), [...facts[id]].sort(), id);
});
test('lo pendiente es un texto breve, sin casillas, y depende de las respuestas', () => {
  const check = (answers, yes, no) => {
    const text = tasksFor(answers);
    yes.forEach(x => assert(text.includes(x), 'falta: ' + x));
    no.concat('[ ]', '#', '{', 'undefined', 'null').forEach(x => assert(!text.includes(x), 'sobra: ' + x));
  };
  const example = require('./web-wizard-example.json');
  assert(tasksFor(example).startsWith('Las cosas que dependen de ti: Consulta Alba\n'));
  check(example, ['El logotipo, en su archivo original.', 'Los textos de estas páginas: Inicio, ', 'El dominio consultaalba.es, registrado', 'La dirección y el horario.', 'Para el aviso legal:'], ['POR DECIDIR', 'cookies', 'prueba', 'El logotipo o,', 'Los textos de la web']);
  check({ type: 'blog', sector: 'arts' }, ['POR DECIDIR', 'El nombre de la web.', 'Los textos de la web.', 'El logotipo o,', 'Si la web forma parte'], ['Los textos de estas páginas', 'Para el aviso legal']);
  check({ type: 'blog', sector: 'arts', domain_status: 'wanted' }, ['El dominio que prefieras'], []);
  check({ type: 'blog', sector: 'arts', how: 'delegate', help: ['content'] }, ['La información para escribir los textos'], ['Los textos de', 'Las fotografías.']);
  check({ type: 'shop', subtype: 'custom', sector: 'sales', buy_how: ['own'] }, ['La ficha de cada producto', 'Una cuenta para recibir los pagos', 'no admiten devolución'], ['Si la web forma parte']);
  const en = createEngine(data, 'en');
  assert(tasksFor(example, en).startsWith('The things that depend on you: Consulta Alba\n'));
  for (const engine of [es, en]) assert.strictEqual(engine.toTasks(stateFor(example, engine)).filename, 'TODO.txt');
});
test('los textos difíciles no rompen lo pendiente', () => {
  const text = tasksFor({ type: 'blog', sector: 'arts', name: nasty, pages_mode: 'choose', pages_other: nasty });
  assert(text.split('\n')[0].startsWith('Las cosas que dependen de ti: ') && text.split('\n')[2] === data.ui.es.tasks_intro);
});

// 6. Ejemplo del README
test('caso 11: el ejemplo del README coincide con lo que genera el asistente', () => {
  const s = stateFor(require('./web-wizard-example.json'));
  const text = es.toMarkdown(es.toDocument(s, '2026-12-30'));
  if (process.argv.includes('--print-example')) fs.writeFileSync(process.argv[process.argv.length - 1], text);
  else assert(fs.readFileSync(path.join(__dirname, '../tools/web-wizard/README.md'), 'utf8').replace(/\r/g, '').includes(text), 'actualiza el ejemplo del README');
});
console.log(count + ' pruebas correctas');
