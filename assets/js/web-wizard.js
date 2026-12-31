/* Asistente «La web de tus sueños».
   Textos, preguntas y árbol: _data/web_wizard.yml. Diseño: tools/web-wizard/README.md.
   Primera parte, el motor: de las respuestas al documento, sin tocar la página.
   Segunda parte, la interfaz. */
(function () {
  'use strict';

  function createEngine(data, lang) {
    var ui = data.ui[lang];
    var fieldKey = function (f, set) { return f.step + '.' + f.id + (set ? '.' + set : ''); };
    var isEmpty = function (v) {
      return v == null || v === '' || (Array.isArray(v) ? !v.length : typeof v === 'object' && !Object.keys(v).length);
    };
    var union = function () { return Array.from(new Set([].concat.apply([], arguments))); };
    var t = function (item) { return item[lang]; };

    function emptyState() {
      return { answers: {}, dismissed: [], dismissedPages: [], pagesTouched: false };
    }

    function pageName(id, type) {
      var page = data.pages[id];
      return t(page.by_type && page.by_type[type] || page);
    }

    function matches(when, r) {
      return Object.keys(when || {}).every(function (id) {
        var given = id === 'active_features' ? r.features : r.active[id];
        return when[id].some(function (v) { return Array.isArray(given) ? given.indexOf(v) !== -1 : (given == null ? v === null : given === v); });
      });
    }

    // «unless» se lee como «o»: basta una condición para anular la pregunta o la regla.
    function voided(unless, r) {
      return Object.keys(unless || {}).some(function (id) { var one = {}; one[id] = unless[id]; return matches(one, r); });
    }

    // Marcador: qué reglas se cumplen y cuánto suman. Solo cuenta lo contestado y lo que se deduce de ello, nunca las ideas.
    function score(r) {
      var axes = Object.keys(data.scoring.axes);
      var rules = data.scoring.rules.filter(function (rule) {
        return matches(rule.when, r) && !voided(rule.unless, r) && Object.keys(rule.min || {}).every(function (id) { return (r.active[id] || []).length >= rule.min[id]; });
      });
      var last = function (list, n) { return list.reduce(function (found, x, i) { return n >= x.from ? i : found; }, 0); };
      var points = {};
      var bands = {};
      var total = 0;
      axes.forEach(function (axis, i) {
        points[axis] = Math.max(0, rules.reduce(function (sum, rule) { return sum + rule.points[i]; }, 0));
        bands[axis] = t(data.scoring.bands[last(data.scoring.bands, points[axis])]);
        total += points[axis];
      });
      var level = last(data.scoring.levels, total);
      return { rules: rules, points: points, bands: bands, total: total, level: level + 1, name: t(data.scoring.levels[level]).name, text: t(data.scoring.levels[level]).text };
    }

    var weight = function (rule) { return rule.points.reduce(function (a, b) { return a + b; }, 0); };

    // «+3 Legal · −1 Tiempo»
    function pointsText(points) {
      return Object.keys(data.scoring.axes).map(function (axis, i) {
        return points[i] ? (points[i] > 0 ? '+' : '−') + Math.abs(points[i]) + ' ' + t(data.scoring.axes[axis]) : '';
      }).filter(Boolean).join(' · ');
    }

    // Recorre las preguntas en orden: cada una puede depender de las anteriores, nunca de las siguientes.
    function resolve(state) {
      var r = { fields: [], byId: {}, active: {}, inferred: [], ideas: [], features: [], adds: { pages: [], care: [], legal: [], missing: [] } };
      var featureOptions = {};

      function collect(adds) {
        if (!adds) return;
        Object.keys(r.adds).forEach(function (k) { r.adds[k] = union(r.adds[k], adds[k] || []); });
        r.inferred = union(r.inferred, adds.features || []);
        r.ideas = union(r.ideas, adds.ideas || []);
      }

      data.fields.forEach(function (f) {
        var visible = matches(f.when, r) && !voided(f.unless, r);
        var set = f.options_by && r.active[f.options_by];
        var options = f.options_by ? f.option_sets[set] || f.option_sets.default : f.options;
        if (!visible || (f.options_by && !options)) return;

        var item = { def: f, id: f.id, key: fieldKey(f, set), type: f.type, options: options || [] };
        var value = state.answers[item.key];

        if (f.type === 'pages') {
          // Las habituales se ofrecen sin marcar: solo Inicio se da por hecha.
          item.proposed = proposal(r.active);
          var chosen = state.pagesTouched && value ? value : ['home'];
          var extra = r.active.subtype === 'landing' ? [] : r.adds.pages;
          item.options = union(item.proposed, extra, chosen).map(function (id) {
            return { id: id, name: pageName(id, r.active.type), idea: item.proposed.indexOf(id) === -1 && extra.indexOf(id) !== -1 };
          });
          value = item.options.map(function (o) { return o.id; }).filter(function (id) { return chosen.indexOf(id) !== -1; });
        } else if (f.type === 'content') {
          item.pages = r.active.pages || [];
          var content = {};
          item.pages.forEach(function (id) {
            var c = (value || {})[id] || {};
            var notes = (c.notes || '').trim();
            if (!isEmpty(c.sections) || notes) content[id] = { sections: c.sections || [], notes: notes || null };
          });
          value = content;
        } else if (f.type === 'nav_items') {
          var pages = r.active.pages || [];
          item.options = pages.map(function (id) { return { id: id, name: pageName(id, r.active.type) }; });
          value = value ? pages.filter(function (id) { return value.indexOf(id) !== -1; }) : pages;
        } else if (f.type === 'features') {
          value = value || [];
          r.inferred = r.inferred.filter(function (id) { return state.dismissed.indexOf(id) === -1; });
          item.options = options.map(function (o) {
            featureOptions[o.id] = o;
            var own = value.indexOf(o.id) !== -1;
            var implied = !own && r.inferred.indexOf(o.id) !== -1;
            return { id: o.id, es: o.es, en: o.en, implied: implied, idea: !own && !implied && r.ideas.indexOf(o.id) !== -1 };
          });
          r.features = options.map(function (o) { return o.id; }).filter(function (id) { return value.indexOf(id) !== -1 || r.inferred.indexOf(id) !== -1; });
          r.features.forEach(function (id) { collect({ care: (featureOptions[id].adds || {}).care, legal: (featureOptions[id].adds || {}).legal }); });
        } else if (f.type === 'domain') {
          value = cleanDomain(value);
        } else if (typeof value === 'string' && f.type !== 'single') {
          value = value.trim();
        }

        if (['single', 'multi', 'rank'].indexOf(f.type) !== -1) {
          var picked = [].concat(value || []);
          item.options.forEach(function (o) { if (picked.indexOf(o.id) !== -1) collect(o.adds); });
          if (f.type === 'multi') value = item.options.map(function (o) { return o.id; }).filter(function (id) { return picked.indexOf(id) !== -1; });
          // Aquí manda el orden en que se marcó, no el de la lista.
          if (f.type === 'rank') value = picked.filter(function (id) { return item.options.some(function (o) { return o.id === id; }); });
        }

        item.value = value;
        r.fields.push(item);
        r.byId[f.id] = item;
        if (!isEmpty(value)) r.active[f.id] = value;
      });
      return r;
    }

    function proposal(active) {
      if (active.subtype === 'landing') return ['home'];
      var pages = data.proposals[active.type] || data.proposals.other;
      var ships = ['digital', 'vouchers'].indexOf(active.subtype) === -1;
      var sells = function (how) { return !active.buy_how || active.buy_how.indexOf(how) !== -1; };
      return pages.filter(function (id) {
        return id === 'checkout' ? sells('own') : id === 'shipping' ? ships && (sells('own') || sells('message')) : true;
      });
    }

    function cleanDomain(value) {
      return (value || '').trim().toLowerCase().replace(/^[a-z]+:\/\//, '').replace(/^www\./, '').replace(/[\/?#].*$/, '').replace(/\.$/, '');
    }

    function validate(item) {
      var required = item.def.required;
      if (required && isEmpty(item.value)) return ui[required];
      if (item.type === 'domain' && item.value && !/^([\p{L}\p{N}]([\p{L}\p{N}-]*[\p{L}\p{N}])?\.)+\p{L}[\p{L}\p{N}-]+$/u.test(item.value)) return ui.invalid_domain;
      return '';
    }

    function recommend(r, state) {
      var a = r.active;
      var has = function (f) { return r.features.indexOf(f) !== -1; };
      var ready = a.ready || [];

      var approach =
        has('app') ? 'custom' :
        has('shop') || (a.type === 'shop' && !a.buy_how) ? 'shop' :
        has('members') || (a.type === 'other' && a.subtype === 'directory') ? 'cms' :
        a.how === 'code' ? 'static' :
        a.updates === 'weekly' || has('blog') ? 'cms' :
        !a.how || a.how === 'self' || a.how === 'unsure' ? 'builder' :
        a.updates === 'rarely' ? 'static' : 'cms';

      var missing = r.adds.missing.slice();
      r.fields.forEach(function (item) { if (item.def.missing && isEmpty(item.value)) missing.push(item.def.missing); });
      ['texts', 'photos', 'logo', 'hosting'].forEach(function (id) {
        if (ready.indexOf(id) === -1 && !(id === 'hosting' && approach === 'builder')) missing.push(id);
      });

      var legal = union(r.adds.legal, ['notice', 'cookies']).filter(function (id) { return (id !== 'allergens' || has('shop')) && (id !== 'notice' || a.activity !== 'no' || has('shop')); });
      var inOrder = function (group, ids) { return Object.keys(data[group]).filter(function (id) { return ids.indexOf(id) !== -1; }); };

      var chosenPages = a.pages || [];
      var candidates = a.type === 'other' && a.subtype === 'landing' ? [] : r.adds.pages;
      if (a.pages_mode !== 'choose' || !state.pagesTouched) candidates = union(proposal(a), candidates);
      return {
        approach: approach,
        score: score(r),
        features: r.features.filter(function (id) { return (a.features || []).indexOf(id) === -1; }),
        pages: candidates.filter(function (id) { return chosenPages.indexOf(id) === -1 && state.dismissedPages.indexOf(id) === -1; }),
        missing: inOrder('missing', missing),
        care: inOrder('care', r.adds.care.concat('mobile')),
        legal: inOrder('legal', legal)
      };
    }

    // «1. Reservar», «2. Comprar»: con una sola respuesta no hace falta número.
    function numbered(item, names) {
      return item.type === 'rank' && names.length > 1 ? names.map(function (name, i) { return (i + 1) + '. ' + name; }) : names;
    }

    function blockNames(ids) { return ids.map(function (id) { return t(data.blocks[id]); }); }

    // Nombres para el documento: algunas opciones se redactan de otra forma o no se escriben.
    function documentNames(item) {
      return numbered(item, [].concat(item.value || []).map(function (id) {
        var o = item.options.find(function (x) { return x.id === id; });
        return o.doc === false ? '' : o.doc ? t(o.doc) : o.name || t(o);
      }).filter(Boolean)).join('; ');
    }

    function optionNames(item) {
      return [].concat(item.value || []).map(function (id) {
        var o = item.options.find(function (x) { return x.id === id; });
        return o ? o.name || t(o) : id;
      });
    }

    function shortLabel(item) { return t(item.def.short || item.def.label); }

    // Texto de una respuesta para el repaso.
    function describe(item, type) {
      if (item.type === 'content') return Object.keys(item.value).map(function (id) { return pageName(id, type); }).join(', ');
      return item.options.length ? numbered(item, optionNames(item)).join(', ') : item.value || '';
    }

    // Descripción única del resultado: de aquí salen la vista previa y el archivo.
    function toDocument(state, created) {
      var r = resolve(state);
      var a = r.active;
      var plan = recommend(r, state);
      var sections = [];
      var open = [];
      var emptyPages = [];

      Object.keys(data.sections).forEach(function (id) {
        var items = [];
        r.fields.forEach(function (item) {
          var step = data.steps.find(function (s) { return s.id === item.def.step; });
          if (step.section !== id || isEmpty(item.value) && item.type !== 'content' || item.id === 'name' || item.id === 'tagline') return;
          if (item.value === 'inspire') open.push(shortLabel(item));
          if (item.type === 'content') {
            item.pages.forEach(function (page) {
              var c = item.value[page];
              if (!c) { emptyPages.push(pageName(page, a.type)); return; }
              items.push({ kind: 'heading', text: pageName(page, a.type) });
              if (c.sections.length) items.push({ kind: 'line', label: ui.content_label, text: blockNames(c.sections).join('; ') });
              if (c.notes) items.push({ kind: 'quote', text: c.notes });
            });
          } else if (item.type === 'longtext') {
            items.push({ kind: 'quote', label: shortLabel(item), text: item.value });
          } else {
            var text = item.options.length ? documentNames(item) : item.value;
            if (text) items.push({ kind: 'line', label: shortLabel(item), text: text, free: !item.options.length });
          }
        });
        if (items.length) sections.push({ title: t(data.sections[id]), items: items });
      });

      if (open.length) {
        sections.push({ title: ui.inspire_title, items: [{ kind: 'text', text: ui.inspire_text }, { kind: 'list', items: open }] });
      }

      var pick = function (group, ids) { return ids.map(function (id) { return t(data[group][id]); }); };
      var todo = pick('missing', plan.missing).concat(emptyPages.map(function (p) { return ui.missing_content.replace('{page}', p); }));
      sections.push({ title: ui.missing_title, items: [todo.length ? { kind: 'list', check: true, items: todo } : { kind: 'text', text: ui.missing_none }] });

      var approach = t(data.approaches[plan.approach]);
      var advice = [
        { kind: 'text', text: ui.suggested_text },
        { kind: 'line', label: ui.approach, text: approach.title },
        { kind: 'line', label: ui.examples, text: approach.examples }
      ];
      if (plan.features.length) advice.push({ kind: 'line', label: ui.suggested_features, text: optionNames({ value: plan.features, options: r.byId.features.options }).join('; ') });
      if (plan.pages.length) advice.push({ kind: 'line', label: ui.suggested_pages, text: plan.pages.map(function (id) { return pageName(id, a.type); }).join('; ') });
      advice.push({ kind: 'text', text: approach.why });
      var s = plan.score;
      advice.push({ kind: 'heading', text: ui.score_section },
        { kind: 'text', text: s.name + ' (' + ui.score_level.replace('{n}', s.level).replace('{total}', data.scoring.levels.length).toLowerCase() + '). ' + s.text });
      Object.keys(s.points).forEach(function (axis) {
        advice.push({ kind: 'line', label: t(data.scoring.axes[axis]), text: ui.score_points.replace('{n}', s.points[axis]).replace('{band}', s.bands[axis]) });
      });
      var heavy = s.rules.filter(function (rule) { return weight(rule) > 0; }).sort(function (x, y) { return weight(y) - weight(x); }).slice(0, 5);
      if (heavy.length) advice.push({ kind: 'text', text: ui.score_heavy + ':' }, { kind: 'list', items: heavy.map(function (rule) { return t(rule) + ' (' + pointsText(rule.points) + ')'; }) });
      advice.push({ kind: 'text', text: ui.score_note });
      advice.push({ kind: 'heading', text: ui.care }, { kind: 'list', items: pick('care', plan.care) });
      advice.push({ kind: 'heading', text: ui.legal }, { kind: 'list', items: pick('legal', plan.legal) }, { kind: 'text', text: ui.legal_note });
      sections.push({ title: ui.suggested_title, items: advice });

      return {
        meta: toMeta(r, plan, created),
        title: a.name || ui.untitled,
        tagline: a.tagline || '',
        filename: fileName(a.name),
        sections: sections
      };
    }

    // Lo que queda pendiente del lado del cliente: grupos de frases breves.
    function toTasks(state) {
      var r = resolve(state);
      var a = r.active;
      var plan = recommend(r, state);
      var content = a.content || {};
      // Estas páginas las resuelve la plataforma: no hay textos que preparar.
      var pages = (a.pages || []).filter(function (id) { return ['checkout', 'access', 'search'].indexOf(id) === -1; })
        .map(function (id) { return pageName(id, a.type); }).concat(a.pages_other || []);
      var facts = {
        features: r.features,
        active: Object.assign({}, a, {
          missing: plan.missing, legal: plan.legal, page_names: pages.join(', ') || null,
          blocks: union.apply(null, Object.keys(content).map(function (id) { return content[id].sections; }))
        })
      };
      var groups = Object.keys(data.tasks).map(function (id) {
        var items = data.tasks[id].items.filter(function (task) {
          return [].concat(task.when || {}).some(function (when) { return matches(when, facts); }) && !voided(task.unless, facts) &&
            (t(task).match(/\{\w+\}/g) || []).every(function (field) { return facts.active[field.slice(1, -1)]; });
        }).map(function (task) {
          return t(task).replace(/\{(\w+)\}/g, function (_, field) { return facts.active[field]; }).replace(/\s+/g, ' ');
        });
        return { title: t(data.tasks[id]), items: items };
      }).filter(function (group) { return group.items.length; });
      return {
        title: ui.tasks_title + (a.name ? ': ' + a.name.replace(/\s+/g, ' ') : ''),
        intro: ui.tasks_intro,
        filename: 'TODO.txt',
        groups: groups
      };
    }

    // Texto sin formato: se lee igual en cualquier programa.
    function toText(tasks) {
      return [tasks.title, tasks.intro].concat(tasks.groups.map(function (group) {
        return group.title.toUpperCase() + '\n\n' + group.items.join('\n');
      })).join('\n\n') + '\n';
    }

    function toMeta(r, plan, created) {
      var meta = { mwd: 1, lang: lang, created: created };
      var details = {};
      data.fields.forEach(function (f) {
        var item = r.byId[f.id];
        var value = item && item.def.step === f.step && !isEmpty(item.value) ? item.value : null;
        if (f.top === true) {
          var list = ['pages', 'features', 'multi', 'rank'].indexOf(f.type) !== -1;
          meta[f.id] = value || (list ? [] : f.type === 'content' ? {} : null);
        } else if (value && f.top === 'optional') {
          meta[f.id] = value;
        } else if (value) {
          details[f.id] = value;
        }
      });
      meta.details = details;
      meta.suggested = { approach: plan.approach, level: plan.score.level, points: plan.score.points, features: plan.features, pages: plan.pages };
      return meta;
    }

    function fileName(name) {
      var slug = (name || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
        .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60).replace(/-+$/, '');
      return (slug || ui.filename) + '.mwd';
    }

    function yaml(value, indent) {
      if (Array.isArray(value)) return '[' + value.map(function (v) { return JSON.stringify(v); }).join(', ') + ']';
      if (value && typeof value === 'object') {
        var keys = Object.keys(value);
        if (!keys.length) return '{}';
        return keys.map(function (k) { return '\n' + indent + k + ': ' + yaml(value[k], indent + '  '); }).join('').replace(/: \n/g, ':\n');
      }
      return JSON.stringify(value);
    }

    // Lo que escribe la persona no debe poder alterar la estructura del archivo.
    function inline(text) { return text.replace(/\s+/g, ' ').replace(/[\\`*_[\]<>#|]/g, '\\$&'); }
    function quote(text) {
      return text.split(/\r?\n/).map(function (l) { return ('> ' + l.replace(/</g, '\\<')).trimEnd(); }).join('\n');
    }

    function markdownList(item) {
      return item.items.map(function (x) { return (item.check ? '- [ ] ' : '- ') + x; }).join('\n');
    }

    function toMarkdown(doc) {
      var head = Object.keys(doc.meta || {}).map(function (k) {
        var v = yaml(doc.meta[k], '  ');
        return k + ':' + (v.charAt(0) === '\n' ? v : ' ' + v);
      }).join('\n');
      var out = (doc.meta ? ['---\n' + head + '\n---'] : []).concat('# ' + inline(doc.title));
      if (doc.tagline) out.push('> ' + inline(doc.tagline));
      doc.sections.forEach(function (s) {
        out.push('## ' + s.title);
        s.items.forEach(function (item, i) {
          if (item.kind === 'heading') out.push('### ' + item.text);
          if (item.kind === 'text') out.push(item.text);
          if (item.kind === 'list') out.push(markdownList(item));
          if (item.kind === 'quote') out.push((item.label ? '**' + item.label + '**\n\n' : '') + quote(item.text));
          if (item.kind === 'line') {
            var line = '- **' + item.label + ':** ' + (item.free ? inline(item.text) : item.text);
            if (i && s.items[i - 1].kind === 'line') out[out.length - 1] += '\n' + line; else out.push(line);
          }
        });
      });
      return out.join('\n\n') + '\n';
    }

    return { score: score, weight: weight, pointsText: pointsText, emptyState: emptyState, resolve: resolve, validate: validate, recommend: recommend, describe: describe, shortLabel: shortLabel, pageName: pageName, isEmpty: isEmpty, toDocument: toDocument, toTasks: toTasks, toText: toText, toMarkdown: toMarkdown };
  }

  if (typeof module !== 'undefined' && module.exports) { module.exports = createEngine; return; }

  /* ---------- Interfaz ---------- */

  var root = document.querySelector('[data-wizard]');
  if (!root) return;
  var lang = root.dataset.lang;
  var data = JSON.parse(root.querySelector('[data-wizard-data]').textContent);
  var ui = data.ui[lang];
  var engine = createEngine(data, lang);
  var app = root.querySelector('[data-app]');
  var board = root.querySelector('[data-score]');
  var routeNav = root.querySelector('[data-route]');
  var images = root.dataset.images;
  var sketchBox = h('div');
  var sketchSeen = null;
  var reached = 0; // parada más lejana; la última es el repaso
  var meters = {};
  var lastScore = null;

  var state = engine.emptyState();
  var stepIndex = 0;
  var fromReview = false;
  var seen = new Set();
  var dirty = false;
  var uid = 0;
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');

  function h(tag, props) {
    var node = document.createElement(tag);
    Object.keys(props || {}).forEach(function (k) {
      if (k === 'text') node.textContent = props[k];
      else if (k === 'on') Object.keys(props.on).forEach(function (e) { node.addEventListener(e, props.on[e]); });
      else if (props[k] === true) node.setAttribute(k, '');
      else if (props[k] !== false && props[k] != null) node.setAttribute(k, props[k]);
    });
    for (var i = 2; i < arguments.length; i++) if (arguments[i]) node.append(arguments[i]);
    return node;
  }

  function button(text, onClick, plain) {
    return h('button', { type: 'button', class: 'wizard__button' + (plain ? ' wizard__button--plain' : ''), text: text, on: { click: onClick } });
  }
  function textButton(text, onClick) { return h('button', { type: 'button', class: 'wizard__link', text: text, on: { click: onClick } }); }
  function privacy() {
    return h('div', { class: 'wizard__privacy' },
      h('span', { class: 'wizard__privacy-mark', 'aria-hidden': 'true', text: '!' }),
      h('p', { text: ui.privacy }));
  }

  function present(nodes) {
    app.replaceChildren.apply(app, nodes);
    if (app.animate && !calm.matches) app.animate([{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }], { duration: 200, easing: 'ease-out' });
    var title = app.querySelector('[data-title]');
    if (title) title.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }

  function heading(text) { return h('h2', { class: 'wizard__question', tabindex: '-1', 'data-title': true, text: text }); }

  /* Iconos. Todos son decorativos: lo que cuentan está también escrito. */
  function icon(name, className) {
    var ns = 'http://www.w3.org/2000/svg';
    var node = document.createElementNS(ns, 'svg');
    var use = document.createElementNS(ns, 'use');
    node.setAttribute('class', className || 'wizard-icon');
    node.setAttribute('aria-hidden', 'true');
    use.setAttribute('href', images + '/wizard/icons.svg#' + name);
    node.append(use);
    return node;
  }

  // Cuatro barras, tantas llenas como indica el nivel.
  function levelBars(level) {
    return h('span', { class: 'wizard-level', 'data-level': level, 'aria-hidden': 'true' }, h('i'), h('i'), h('i'), h('i'));
  }

  // Cabecera de cada pantalla: texto a un lado y dibujos al otro. El fondo cambia con el capítulo.
  function band(art, tone) {
    var text = h('div', { class: 'wizard-band__text' });
    for (var i = 2; i < arguments.length; i++) if (arguments[i]) text.append(arguments[i]);
    var drawings = h('div', { class: 'wizard-band__art', 'aria-hidden': 'true' });
    art.forEach(function (name) { drawings.append(icon(name, data.thumbs.indexOf(name.split('-')[0]) !== -1 ? 'wizard-thumb' : '')); });
    return h('div', { class: 'wizard-band', 'data-tone': tone }, text, drawings);
  }

  /* Progreso: un tramo por paso, agrupados por capítulos, y al final el repaso. */
  function buildRoute() {
    var list = h('ol', { class: 'wizard-route__chapters' });
    routeNav.stops = [];
    routeNav.chapters = {};
    function chapter(id, name, steps) {
      var stops = h('ol', { class: 'wizard-route__stops' });
      steps.forEach(function (name) {
        var i = routeNav.stops.length;
        var stop = h('button', { type: 'button', class: 'wizard-route__stop', title: name, on: { click: function () { travel(i); } } });
        routeNav.stops.push(stop);
        stops.append(h('li', {}, stop));
      });
      var node = routeNav.chapters[id] = h('li', { class: 'wizard-route__chapter', style: 'flex-grow:' + steps.length }, h('span', { class: 'wizard-route__name', text: name }), stops);
      list.append(node);
    }
    Object.keys(data.chapters).forEach(function (id) {
      chapter(id, data.chapters[id][lang], data.steps.filter(function (s) { return s.chapter === id; }).map(function (s) { return s.stop[lang]; }));
    });
    chapter('review', ui.route_end, [ui.route_end]);
    routeNav.replaceChildren(list);
  }

  function updateRoute(at, r) {
    reached = Math.max(reached, at);
    routeNav.hidden = false;
    // Mientras se contesta, la página enseña solo el asistente: así cada paso cabe sin desplazarse.
    document.documentElement.classList.add('wizard-focus');
    updateFiles(r);
    var here = data.steps[at] ? data.steps[at].chapter : 'review';
    Object.keys(routeNav.chapters).forEach(function (id) { routeNav.chapters[id].classList.toggle('is-current', id === here); });
    routeNav.stops.forEach(function (stop, i) {
      var step = data.steps[i];
      var done = step && r.fields.some(function (item) { return item.def.step === step.id && !engine.isEmpty(item.value); });
      var status = i > reached ? 'ahead' : done ? 'done' : 'skipped';
      stop.disabled = i > reached;
      stop.dataset.status = status;
      if (i === at) stop.setAttribute('aria-current', 'step'); else stop.removeAttribute('aria-current');
      stop.setAttribute('aria-label', step ? (i + 1) + '. ' + step.stop[lang] + ' (' + ui['route_' + status] + ')' : ui.route_end);
    });
  }

  // Ir a otra parada. Hacia delante no se puede saltar una respuesta obligatoria.
  function travel(index) {
    var place = function (item) { return data.steps.findIndex(function (s) { return s.id === item.def.step; }); };
    var failed = engine.resolve(state).fields.filter(function (item) { return place(item) < index && engine.validate(item); })[0];
    if (failed) { showStep(place(failed), fromReview, true); return; }
    if (index === data.steps.length) showReview(); else showStep(index, fromReview);
  }

  /* Boceto: un esquema de la web que crece con las respuestas. Lo nuevo entra con un pequeño salto. */
  function sketch(r, before) {
    var a = r.active;
    var now = new Set();
    function part(key, className, text) {
      now.add(key);
      return h('span', { class: className + (before && !before.has(key) ? ' is-new' : ''), text: text });
    }
    var gap = function (className) { return h('span', { class: className + ' is-empty' }); };
    var pages = r.byId.nav_items ? r.byId.nav_items.value : a.pages || [];
    var names = pages.map(function (id) { return part('page-' + id, 'wizard-sketch__link', engine.pageName(id, a.type)); });
    var links = h('span', { class: 'wizard-sketch__links' });
    links.append.apply(links, names.length ? names : [gap('wizard-sketch__link'), gap('wizard-sketch__link'), gap('wizard-sketch__link')]);
    if ((a.nav_extras || []).indexOf('button') !== -1) links.append(part('button', 'wizard-sketch__button', a.nav_button || '···'));

    var hero = h('div', { class: 'wizard-sketch__hero' },
      h('div', {}, a.tagline ? part('tagline', 'wizard-sketch__tagline') : gap('wizard-sketch__tagline'), a.action ? part('action-' + a.action[0], 'wizard-sketch__cta', r.byId.action.options.find(function (o) { return o.id === a.action[0]; })[lang]) : gap('wizard-sketch__cta')));
    if (a.tagline) hero.querySelector('.wizard-sketch__tagline').textContent = a.tagline;
    var emblem = a.sector ? 'sector-' + a.sector : a.type ? 'type-' + a.type : '';
    if (emblem) { var badge = part('emblem-' + emblem, 'wizard-sketch__emblem'); badge.append(icon(emblem)); hero.append(badge); }

    var blocks = h('div', { class: 'wizard-sketch__blocks' });
    r.features.forEach(function (id) { var block = part('feature-' + id, 'wizard-sketch__block'); block.append(icon('features-' + id)); blocks.append(block); });
    for (var i = r.features.length; i < 3; i++) blocks.append(gap('wizard-sketch__block'));

    var foot = h('div', { class: 'wizard-sketch__foot' });
    if (a.footer_style === 'closing') foot.append(part('foot-closing', '', a.footer_text || a.name || '···'));
    else for (var j = 0; j < (a.footer_style === 'columns' ? 3 : 1); j++) foot.append(a.footer_style ? part('foot-' + a.footer_style, 'wizard-sketch__line') : gap('wizard-sketch__line'));

    var node = h('div', { class: 'wizard-sketch', 'aria-hidden': 'true', 'data-style': a.style || '', 'data-nav': a.nav_style || 'classic', 'data-foot': a.footer_style || '' },
      h('div', { class: 'wizard-sketch__bar' }, h('i'), h('i'), h('i'), a.domain ? part('domain', 'wizard-sketch__address', a.domain) : h('span', { class: 'wizard-sketch__address', text: ui.sketch_address })),
      h('div', { class: 'wizard-sketch__page' },
        h('div', { class: 'wizard-sketch__nav' }, a.name ? part('name', 'wizard-sketch__name', a.name) : gap('wizard-sketch__name'), links),
        h('div', { class: 'wizard-sketch__body' }, hero, blocks), foot));
    node.keys = now;
    return node;
  }

  // En pantallas estrechas el boceto no cabe junto a las preguntas: se enseña en el repaso y el resultado.
  function narrowSketch(r) {
    return h('figure', { class: 'wizard__sketch' }, sketch(r), h('figcaption', { text: ui.sketch_title + '. ' + ui.sketch_note }));
  }

  /* Marcador: siempre a la vista mientras se contesta. */
  function buildBoard() {
    board.bars = levelBars(1);
    board.level = h('p', { class: 'wizard-score__level' });
    board.step = h('p', { class: 'wizard-score__step' });
    board.news = h('div', { class: 'wizard-score__news', role: 'status' });
    board.why = h('ul');
    var list = h('dl', { class: 'wizard-score__meters' });
    Object.keys(data.scoring.axes).forEach(function (axis) {
      var m = meters[axis] = { value: h('dd', { class: 'wizard-score__value' }), bar: h('span', { class: 'wizard-score__fill' }) };
      list.append(h('div', {}, h('dt', { text: data.scoring.axes[axis][lang] }), m.value, h('dd', { class: 'wizard-score__bar', 'aria-hidden': 'true' }, m.bar)));
    });
    board.replaceChildren(
      h('figure', { class: 'wizard-score__sketch' }, h('figcaption', { class: 'eyebrow', text: ui.sketch_title }), sketchBox),
      h('div', { class: 'wizard-score__head' }, h('h2', { class: 'eyebrow', text: ui.score_title }), board.level, board.step, board.bars),
      list, board.news,
      h('details', { class: 'wizard-score__why' }, h('summary', { text: ui.score_why }), board.why, h('p', { text: ui.score_note })),
      buildFiles());
  }

  // Los dos archivos, siempre a mano: las tareas desde el principio; el .mwd, al llegar al repaso.
  function buildFiles() {
    var status = h('p', { class: 'wizard-files__status', role: 'status' });
    board.mwd = button(ui.download.replace('{file}', '.mwd'), function () { saveDocument(status); });
    board.mwd.setAttribute('aria-describedby', 'wizard-mwd-about');
    board.locked = h('strong', { text: ui.mwd_locked });
    var todo = button(ui.download.replace('{file}', 'TODO.txt'), function () { saveTasks(status); }, true);
    todo.setAttribute('aria-describedby', 'wizard-todo-about');
    return h('section', { class: 'wizard-files', 'aria-labelledby': 'wizard-files' },
      h('h2', { class: 'eyebrow', id: 'wizard-files', text: ui.files_title }),
      todo, h('p', { id: 'wizard-todo-about', class: 'wizard-files__about', text: ui.todo_about }),
      board.mwd, h('p', { id: 'wizard-mwd-about' }, h('span', { class: 'wizard-files__about', text: ui.mwd_about + ' ' }), board.locked),
      status);
  }

  function updateFiles(r) {
    var locked = reached < data.steps.length || r.fields.some(engine.validate);
    board.mwd.disabled = locked;
    board.locked.hidden = !locked;
  }

  function save(filename, text, status) {
    // Tipo genérico: con text/markdown algunos navegadores cambian la extensión.
    var url = URL.createObjectURL(new Blob([text], { type: 'application/octet-stream' }));
    var link = h('a', { href: url, download: filename });
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 10000);
    status.textContent = ui.downloaded;
  }
  function saveDocument(status) {
    var doc = engine.toDocument(state, today());
    save(doc.filename, engine.toMarkdown(doc), status);
    dirty = false;
  }
  // Lo pendiente no recoge las respuestas: al salir, se sigue avisando si falta el documento.
  function saveTasks(status) {
    var tasks = engine.toTasks(state);
    save(tasks.filename, engine.toText(tasks), status);
  }

  function updateBoard(r) {
    var now = engine.score(r);
    var before = lastScore;
    lastScore = now;
    board.hidden = false;
    var drawing = sketch(r, sketchSeen);
    sketchSeen = drawing.keys;
    sketchBox.replaceChildren(drawing);
    board.bars.dataset.level = now.level;
    board.level.textContent = now.name;
    board.step.textContent = ui.score_level.replace('{n}', now.level).replace('{total}', data.scoring.levels.length);
    Object.keys(meters).forEach(function (axis) {
      var gain = before ? now.points[axis] - before.points[axis] : 0;
      meters[axis].value.textContent = now.points[axis];
      if (gain) meters[axis].value.prepend(h('span', { class: 'wizard-score__gain', 'aria-hidden': 'true', text: (gain > 0 ? '+' : '−') + Math.abs(gain) }));
      meters[axis].bar.style.transform = 'scaleX(' + Math.min(1, now.points[axis] / data.scoring.full) + ')';
    });
    board.why.replaceChildren.apply(board.why, now.rules.length ? now.rules.map(function (rule) {
      return h('li', {}, h('span', { text: rule[lang] }), h('small', { text: engine.pointsText(rule.points) }));
    }) : [h('li', { text: ui.score_empty })]);

    if (!before) { board.news.replaceChildren(h('p', { text: ui.score_start })); return; }
    var added = now.rules.filter(function (x) { return before.rules.indexOf(x) === -1; });
    var removed = before.rules.filter(function (x) { return now.rules.indexOf(x) === -1; });
    if (!added.length && !removed.length) return;
    // La diferencia real de los marcadores, que nunca bajan de cero.
    var diff = Object.keys(now.points).map(function (axis) { return now.points[axis] - before.points[axis]; });
    // Si el conjunto baja, el motivo es lo que se ha quitado; si no, lo que se ha añadido.
    var names = function (list) { return list.map(function (x) { return x[lang]; }).join('; '); };
    var lost = removed.filter(function (x) { return engine.weight(x) > 0; });
    var falling = diff.reduce(function (a, b) { return a + b; }, 0) < 0;
    var reason = lost.length && (falling || !added.length) ? ui.score_removed.replace('{reason}', names(lost)) : added.length ? names(added) : ui.score_removed.replace('{reason}', names(removed));
    var text = engine.pointsText(diff);
    board.news.replaceChildren(
      text ? h('p', { class: 'wizard-score__delta', text: text }) : '',
      h('p', { text: reason + '.' }),
      now.level !== before.level ? h('p', { class: 'wizard-score__jump', text: (now.level > before.level ? ui.score_up : ui.score_down).replace('{level}', now.name) }) : '');
  }

  // La portada enseña una web de ejemplo que se monta una sola vez, respuesta a respuesta.
  function demo() {
    var box = h('div', { class: 'wizard__demo' });
    var sample = engine.emptyState();
    sample.pagesTouched = true;
    var keys = null;
    var parts = [
      {},
      { 'type.type': 'presentation', 'sector.sector': 'food' },
      { 'identity.name': ui.demo_name, 'identity.tagline': ui.demo_tagline },
      { 'pages.pages_mode': 'choose', 'pages.pages': ['home', 'services', 'about', 'contact'], 'audience.action': ['contact'] },
      { 'style.style': 'warm' },
      { 'features.features': ['gallery', 'map', 'newsletter'], 'frame.footer_mode': 'define', 'frame.footer_style': 'columns' }
    ];
    function draw() {
      var drawing = sketch(engine.resolve(sample), keys);
      keys = drawing.keys;
      box.replaceChildren(drawing);
    }
    function build(i) {
      Object.assign(sample.answers, parts[i]);
      draw();
      if (i + 1 < parts.length) setTimeout(function () { if (box.isConnected) build(i + 1); }, 650);
    }
    if (calm.matches) { Object.assign.apply(Object, [sample.answers].concat(parts)); draw(); } else build(0);
    return box;
  }

  function showIntro() {
    document.documentElement.classList.remove('wizard-focus');
    board.hidden = true;
    routeNav.hidden = true;
    var levels = h('ol', { class: 'wizard__levels' });
    data.scoring.levels.forEach(function (level, i) {
      levels.append(h('li', {}, levelBars(i + 1), h('strong', { text: level[lang].name }), h('span', { text: level[lang].hint })));
    });
    app.replaceChildren(
      h('div', { class: 'wizard__welcome' },
        h('div', {},
          h('p', { class: 'wizard__intro', text: ui.intro }),
          h('div', { class: 'wizard__actions' }, button(ui.start, function () { showStep(0); })),
          privacy()),
        demo()),
      h('h2', { class: 'wizard__levels-title', text: ui.levels_title }),
      h('p', { class: 'wizard__hint', text: ui.intro_score }),
      levels
    );
  }

  function summary(item, r) {
    if (item.type !== 'features') return engine.describe(item, r.active.type);
    return item.options.filter(function (o) { return r.features.indexOf(o.id) !== -1; }).map(function (o) { return o[lang] + (o.implied ? ' (' + ui.implied.toLowerCase() + ')' : ''); }).join(', ');
  }

  // Lleva el foco al primer control a la vista: puede haber opciones guardadas en un área cerrada.
  function focusInside(node) {
    var target = Array.from(node.querySelectorAll('input, textarea, button')).filter(function (n) { return n.offsetParent; })[0];
    if (target) target.focus();
  }

  // Cada pregunta es una tarjeta y solo hay una abierta. «key» es la que se quiere ver primero.
  function showStep(index, review, check, key) {
    stepIndex = index;
    fromReview = !!review;
    var step = data.steps[index];
    var body = h('div', { class: 'wizard__fields' });
    var next = h('button', { type: 'submit', class: 'wizard__button' });
    var nodes = new Map();
    var openKey = key || null;
    var visited = new Set();

    function stepItems() {
      return engine.resolve(state).fields.filter(function (item) { return item.def.step === step.id; });
    }
    function pending(item) { return engine.isEmpty(state.answers[item.key]) && !visited.has(item.key); }

    function openCard(key) {
      openKey = key;
      if (key) visited.add(key);
      nodes.forEach(function (n, k) {
        var open = k === key || nodes.size === 1;
        n.panel.hidden = !open;
        n.card.classList.toggle('is-open', open);
        n.toggle.setAttribute('aria-expanded', String(open));
      });
    }

    // Terminada una pregunta, se pliega y se abre la siguiente sin contestar.
    function advance(key, typing) {
      if (openKey !== key && nodes.size > 1) return;
      var items = stepItems();
      var at = items.findIndex(function (item) { return item.key === key; });
      var target = items.slice(at + 1).concat(items.slice(0, at)).filter(pending)[0];
      if (nodes.size === 1) { next.focus(); return; }
      openCard(target ? target.key : null);
      var focus = target ? nodes.get(target.key).toggle : next;
      // Quien viene de escribir sigue escribiendo; si no, el foco va al título de la pregunta.
      var field = typing && target && nodes.get(target.key).node.querySelector('input[type="text"], textarea');
      (field || focus).focus({ preventScroll: true });
      var place = focus.getBoundingClientRect();
      if (place.top < 100 || place.bottom > window.innerHeight * .6) focus.scrollIntoView({ block: target ? 'start' : 'center', behavior: calm.matches ? 'auto' : 'smooth' });
    }

    function makeCard(item) {
      var id = 'wizard-' + (++uid);
      var n = { answer: h('span', { class: 'wizard-card__answer' }), panel: h('div', { class: 'wizard-card__panel', id: id }) };
      n.toggle = h('button', { type: 'button', class: 'wizard-card__toggle', 'aria-controls': id, on: { click: function () { openCard(openKey === item.key ? null : item.key); } } },
        h('span', { class: 'wizard-card__mark', 'aria-hidden': 'true' }),
        h('span', { class: 'wizard-card__text' }, h('span', { class: 'wizard-card__title', text: item.def.label[lang] }), n.answer));
      n.card = h('section', { class: 'wizard-card' }, h('h3', { class: 'wizard-card__head' }, n.toggle), n.panel);
      if (item.type !== 'single') n.done = h('button', { type: 'button', class: 'wizard__button wizard__button--plain wizard-card__done', text: ui.done, on: { click: function () { finish(item.key); } } });
      return n;
    }

    // «Listo» y la tecla Intro: antes de plegar, se comprueba la respuesta.
    function finish(key) {
      var item = stepItems().filter(function (x) { return x.key === key; })[0];
      var message = engine.validate(item);
      setError(nodes.get(key).node, message);
      if (message) focusInside(nodes.get(key).node); else advance(key, true);
    }

    function change(key, value) {
      state.answers[key] = value;
      dirty = true;
      sync();
    }

    // Añade y quita preguntas sin rehacer las que siguen, para no perder el foco.
    function sync() {
      var r = engine.resolve(state);
      updateBoard(r);
      updateRoute(index, r);
      var items = r.fields.filter(function (item) { return item.def.step === step.id; });
      var keys = items.map(function (item) { return item.key; });
      nodes.forEach(function (n, key) { if (keys.indexOf(key) === -1) { n.card.remove(); nodes.delete(key); } });
      var size = nodes.size;
      items.forEach(function (item, i) {
        seen.add(item.key);
        var n = nodes.get(item.key);
        // El contenido depende de las páginas marcadas en este mismo paso.
        var signature = item.type === 'content' ? item.pages.join() : '';
        if (!n || n.signature !== signature) {
          var node = renderField(item, change, r.active.type, advance);
          if (!n) nodes.set(item.key, n = makeCard(item));
          n.panel.replaceChildren(node, n.done || '');
          n.node = node;
          n.signature = signature;
        }
        if (body.children[i] !== n.card) body.insertBefore(n.card, body.children[i] || null);
        var text = summary(item, r);
        n.answer.textContent = text;
        n.card.classList.toggle('is-answered', !!text);
        if (n.node.clearButton) n.node.clearButton.hidden = engine.isEmpty(item.value);
        if (n.shown !== JSON.stringify(item.value)) {
          setError(n.node, '');
          n.shown = JSON.stringify(item.value);
        }
      });
      body.classList.toggle('is-solo', items.length === 1);
      if (openKey && !nodes.has(openKey)) openKey = null;
      if (!size && !openKey) openKey = (items.filter(pending)[0] || {}).key || null;
      // Al quedarse sola o dejar de estarlo, la pregunta que se estaba contestando sigue abierta.
      if (size === 1 && nodes.size > 1 && !openKey) openKey = items[0].key;
      openCard(openKey);
      var answered = items.some(function (item) { return !engine.isEmpty(item.value) || item.def.required; });
      next.textContent = fromReview ? ui.back_to_review : index === data.steps.length - 1 ? ui.to_review : answered ? ui.next : ui.skip;
    }

    // Muestra los errores del paso y lleva el foco al primero.
    function hasErrors() {
      var failed = engine.resolve(state).fields.filter(function (item) {
        if (item.def.step !== step.id) return false;
        var message = engine.validate(item);
        setError(nodes.get(item.key).node, message);
        return message;
      })[0];
      if (failed) { openCard(failed.key); focusInside(nodes.get(failed.key).node); return true; }
      return false;
    }
    function submit(event) {
      event.preventDefault();
      // Intro en un cuadro de texto pasa a la pregunta siguiente, no al paso siguiente.
      if (event.submitter === next && document.activeElement.matches('.wizard-card input[type="text"]') && nodes.size > 1) { finish(openKey); return; }
      if (hasErrors()) return;
      if (fromReview || index === data.steps.length - 1) showReview(fromReview && step.id); else showStep(index + 1);
    }

    var back = fromReview ? null : button(ui.back, function () { if (index) showStep(index - 1); else showIntro(); }, true);
    sync();
    present([
      h('form', { class: 'wizard__form', novalidate: true, on: { submit: submit } },
        band(step.art, Object.keys(data.chapters).indexOf(step.chapter) % 2 ? 'sand' : 'calm',
          h('p', { class: 'eyebrow', text: data.chapters[step.chapter][lang] + ' · ' + ui.step.replace('{n}', index + 1).replace('{total}', data.steps.length) }),
          heading(step[lang].title),
          h('p', { class: 'wizard__hint', text: step[lang].hint })),
        step.id === 'type' ? helper(function (type) { openCard('type.type'); change('type.type', type); body.querySelector('input[value="' + type + '"]').checked = true; advance('type.type'); }) : null,
        body,
        h('div', { class: 'wizard__actions' }, back, next))
    ]);
    if (check) hasErrors();
  }

  function setError(node, message) {
    node.errorNode.textContent = message;
    node.querySelectorAll('input, textarea').forEach(function (i) {
      if (message) i.setAttribute('aria-invalid', 'true'); else i.removeAttribute('aria-invalid');
    });
  }

  function renderField(item, change, type, advance) {
    var id = 'wizard-' + (++uid);
    var f = item.def;
    var isText = ['text', 'longtext', 'domain'].indexOf(item.type) !== -1;
    var multiple = ['multi', 'rank', 'pages', 'features', 'nav_items'].indexOf(item.type) !== -1;
    var ranked = item.type === 'rank';
    var hint = f.hint ? f.hint[lang] : ranked ? ui.rank : multiple ? ui.multi : '';
    var described = (hint ? id + '-hint ' : '') + id + '-error';
    var error = h('p', { class: 'wizard__error', id: id + '-error', role: 'alert' });
    var hintNode = hint ? h('p', { class: 'wizard__field-hint', id: id + '-hint', text: hint }) : null;
    var node;

    if (isText) {
      var input = h(item.type === 'longtext' ? 'textarea' : 'input', {
        id: id, 'aria-describedby': described, maxlength: f.max || (item.type === 'longtext' ? 1000 : 300), autocomplete: 'off',
        rows: item.type === 'longtext' && 4, type: item.type !== 'longtext' && 'text',
        inputmode: item.type === 'domain' && 'url', autocapitalize: item.type === 'domain' && 'none', spellcheck: item.type === 'domain' && 'false',
        on: { input: function () { change(item.key, input.value); } }
      });
      input.value = state.answers[item.key] || '';
      node = h('div', { class: 'wizard__field' }, h('label', { class: 'wizard__label', for: id, text: f.label[lang] }), hintNode, input, error);
    } else if (item.type === 'content') {
      node = h('div', { class: 'wizard__field' }, h('p', { class: 'wizard__label', text: f.label[lang] }), hintNode);
      if (!item.pages.length) node.append(h('p', { text: ui.content_empty }));
      item.pages.forEach(function (page) { node.append(pageEditor(item, page, type, change)); });
      node.append(error);
    } else {
      var thumbs = data.thumbs.indexOf(item.id) !== -1;
      var icons = data.icons.indexOf(item.id) !== -1;
      var grid = 'wizard__options' + (thumbs ? ' wizard__options--thumbs' : icons ? ' wizard__options--icons' : '') + (ranked ? ' wizard__options--rank' : '');
      var group = h('div', { class: f.groups ? 'wizard-areas' : grid });
      var made = [];
      // Con ratón o dedo, elegir pasa a lo siguiente. Con las flechas del teclado no: van marcando al recorrer.
      var pointed = false;
      group.addEventListener('pointerdown', function () { pointed = true; });
      group.addEventListener('keydown', function () { pointed = false; });
      item.options.forEach(function (o) {
        var box = h('input', { type: multiple ? 'checkbox' : 'radio', name: id, value: o.id });
        box.checked = item.type === 'features' ? o.implied || item.value.indexOf(o.id) !== -1 : multiple ? item.value.indexOf(o.id) !== -1 : item.value === o.id;
        var label = h('label', { class: 'wizard__option' + (o.id === 'inspire' ? ' wizard__option--inspire' : '') }, box, icons ? icon(item.id + '-' + o.id, thumbs ? 'wizard-thumb' : '') : null, h('span', { text: o.name || o[lang] }));
        if (o.implied || o.idea) label.append(h('small', { class: 'wizard__tag', text: o.implied ? ui.implied : ui.idea }));
        box.addEventListener('change', function () {
          choose(o, box);
          if (!multiple && pointed) setTimeout(function () { if (box.checked && box.isConnected) advance(item.key); }, calm.matches ? 0 : 280);
        });
        made.push({ option: o, box: box, label: label });
        if (!f.groups) group.append(label);
      });
      if (f.groups) buildAreas(group, grid, f.groups, item.id, made);
      node = h('fieldset', { class: 'wizard__field', 'aria-describedby': described }, h('legend', { class: 'wizard__label', text: f.label[lang] }), hintNode, group, error);
      if (ranked) {
        node.rankStatus = h('p', { class: 'wizard__rank-status', role: 'status' });
        node.append(node.rankStatus);
        showRank(item.value);
      }
      if (!multiple && !f.required) {
        node.clearButton = textButton(ui.clear, function () {
          group.querySelectorAll('input').forEach(function (i) { i.checked = false; });
          change(item.key, null);
          group.querySelector('input').focus();
        });
        node.append(node.clearButton);
      }
    }
    node.errorNode = error;
    return node;

    // Cada casilla marcada enseña su puesto; el orden completo se anuncia a quien usa lector de pantalla.
    function showRank(order) {
      node.querySelectorAll('.wizard__option input').forEach(function (i) {
        var place = order.indexOf(i.value);
        if (place === -1) i.removeAttribute('data-rank'); else i.setAttribute('data-rank', place + 1);
      });
      var names = order.map(function (id, i) { return (i + 1) + '. ' + item.options.find(function (o) { return o.id === id; })[lang]; });
      node.rankStatus.textContent = names.length ? ui.rank_status.replace('{list}', names.join(', ')) : '';
    }

    function choose(o, box) {
      if (!multiple) { change(item.key, o.id); return; }
      var checked = Array.from(node.querySelectorAll('input:checked')).map(function (i) { return i.value; });
      if (item.type === 'pages') {
        state.pagesTouched = true;
        state.dismissedPages = state.dismissedPages.filter(function (p) { return p !== o.id; }).concat(box.checked ? [] : o.id);
      }
      if (item.type === 'features') {
        // Una función deducida no pasa a ser respuesta de la persona hasta que la marca ella.
        var own = (state.answers[item.key] || []).filter(function (x) { return x !== o.id; });
        state.dismissed = state.dismissed.filter(function (x) { return x !== o.id; }).concat(box.checked ? [] : o.id);
        checked = box.checked ? own.concat(o.id) : own;
        var tag = box.parentNode.querySelector('.wizard__tag');
        if (tag) tag.remove();
      }
      if (ranked) {
        // Lo nuevo va al final; al desmarcar, los siguientes suben un puesto.
        checked = [].concat(state.answers[item.key] || []).filter(function (x) { return x !== o.id; }).concat(box.checked ? o.id : []);
        showRank(checked);
      }
      change(item.key, checked);
    }
  }

  // Opciones repartidas en áreas: primero se ven las áreas y, al tocar una, lo que hay dentro.
  function buildAreas(box, grid, groups, id, made) {
    var tiles = h('div', { class: 'wizard-areas__tiles' });
    var areas = [];
    function open(current, focus) {
      tiles.hidden = !!current;
      areas.forEach(function (area) {
        var picked = area.members.filter(function (m) { return m.box.checked; })[0];
        area.panel.hidden = area !== current;
        area.tile.classList.toggle('is-picked', !!picked);
        area.note.textContent = picked ? '✓ ' + picked.option[lang] : ui.area_count.replace('{n}', area.members.length);
      });
      if (focus) focus.focus({ preventScroll: true });
      if (focus && box.getBoundingClientRect().top < 100) box.scrollIntoView({ block: 'start' });
    }
    box.append(tiles);
    Object.keys(groups).forEach(function (key) {
      var members = made.filter(function (m) { return m.option.group === key; });
      // Un área con una sola opción no necesita puerta.
      if (members.length === 1) { tiles.append(h('div', { class: 'wizard-areas__single ' + grid }, h('p', { class: 'wizard__group', text: groups[key][lang] }), members[0].label)); return; }
      var area = { members: members, note: h('span', { class: 'wizard-areas__note' }) };
      var cluster = h('span', { class: 'wizard-areas__icons', 'aria-hidden': 'true' });
      members.slice(0, 3).forEach(function (m) { cluster.append(icon(id + '-' + m.option.id)); });
      var title = h('p', { class: 'wizard-areas__title', tabindex: '-1', text: groups[key][lang] });
      var options = h('div', { class: grid });
      members.forEach(function (m) { options.append(m.label); });
      area.tile = h('button', { type: 'button', class: 'wizard-areas__tile', on: { click: function () { open(area, title); } } }, cluster, h('strong', { text: groups[key][lang] }), area.note);
      area.panel = h('div', { class: 'wizard-areas__panel' }, textButton('← ' + ui.area_back, function () { open(null, area.tile); }), title, options);
      areas.push(area);
      tiles.append(area.tile);
      box.append(area.panel);
    });
    open(areas.filter(function (area) { return area.members.some(function (m) { return m.box.checked; }); })[0]);
  }

  function pageEditor(item, page, type, change) {
    var stored = function () { return (state.answers[item.key] || {})[page] || { sections: [], notes: '' }; };
    var save = function (patch) {
      var all = Object.assign({}, state.answers[item.key]);
      all[page] = Object.assign({}, stored(), patch);
      change(item.key, all);
      mark();
    };
    var name = engine.pageName(page, type);
    var count = h('span', { class: 'wizard__count' });
    var mark = function () { var s = stored(); count.textContent = s.sections.length || s.notes.trim() ? '✓' : ''; };
    var options = h('div', { class: 'wizard__options wizard__options--compact' });
    data.pages[page].blocks.forEach(function (b) {
      var box = h('input', { type: 'checkbox', value: b });
      box.checked = stored().sections.indexOf(b) !== -1;
      box.addEventListener('change', function () {
        save({ sections: Array.from(options.querySelectorAll('input:checked')).map(function (i) { return i.value; }) });
      });
      options.append(h('label', { class: 'wizard__option' }, box, h('span', { text: data.blocks[b][lang] })));
    });
    var id = 'wizard-' + (++uid);
    var notes = h('textarea', { id: id, rows: 3, maxlength: 1000, on: { input: function () { save({ notes: notes.value }); } } });
    notes.value = stored().notes;
    mark();
    return h('details', { class: 'wizard__page' },
      h('summary', {}, icon('pages-' + page), h('span', { text: name }), count),
      h('fieldset', { class: 'wizard__field' }, h('legend', { class: 'wizard__sublabel', text: ui.content_sections }), options),
      h('label', { class: 'wizard__sublabel', for: id, text: ui.content_notes }), notes);
  }

  function helper(onType) {
    var box = h('div', { class: 'wizard__helper-body', 'aria-live': 'polite' });
    var details = h('details', { class: 'wizard__helper' }, h('summary', { text: ui.helper }), box);
    function ask(id) {
      var q = data.helper[id];
      var actions = h('div', { class: 'wizard__actions' });
      q.answers.forEach(function (a) {
        actions.append(button(a[lang], function () {
          if (a.next) { ask(a.next); actions = box.querySelector('button'); actions.focus(); return; }
          var type = data.fields[0].options.find(function (o) { return o.id === a.type; });
          box.replaceChildren(h('p', { text: ui.helper_result.replace('{type}', type[lang]) }));
          onType(a.type);
        }, true));
      });
      box.replaceChildren(h('p', { class: 'wizard__sublabel', text: q[lang] }), actions);
    }
    ask('charge');
    return details;
  }

  // El repaso, plegado por pasos. «opened» es el paso que se acaba de corregir.
  function showReview(opened) {
    var r = engine.resolve(state);
    fromReview = false;
    updateRoute(data.steps.length, r);
    var groups = h('div', { class: 'wizard__groups' });
    var lists = {};
    data.steps.forEach(function (step) {
      var items = r.fields.filter(function (item) { return item.def.step === step.id; });
      if (!items.length) return;
      var texts = items.map(function (item) {
        var text = summary(item, r);
        // Un «Sí» suelto no dice nada: lleva delante su pregunta.
        return item.value === 'yes' || item.value === 'no' ? engine.shortLabel(item) + ': ' + text : text;
      }).filter(Boolean);
      var fresh = items.some(function (item) { return !seen.has(item.key) && !summary(item, r); });
      lists[step.id] = h('dl', { class: 'wizard__review' });
      groups.append(h('details', { class: 'wizard-group', open: step.id === opened },
        h('summary', {}, icon(step.mark || step.art[0], 'wizard-group__icon'), h('span', { class: 'wizard-group__title', text: step.stop[lang] }),
          h('span', { class: 'wizard-group__answers', text: texts.join(' · ') || ui.unanswered }),
          fresh ? h('span', { class: 'wizard__tag', text: ui.new_question }) : null),
        lists[step.id]));
    });
    r.fields.forEach(function (item) {
      var text = summary(item, r);
      var label = engine.shortLabel(item);
      var edit = textButton(text ? ui.change : ui.add, function () {
        showStep(data.steps.findIndex(function (s) { return s.id === item.def.step; }), true, false, item.key);
      });
      edit.setAttribute('aria-label', edit.textContent + ': ' + label);
      lists[item.def.step].append(h('div', {},
        h('dt', { text: label }),
        h('dd', { class: text ? '' : 'wizard__empty', text: text || (seen.has(item.key) ? ui.unanswered : ui.new_question) }),
        h('dd', {}, edit)));
    });
    present([
      band(['pages-orders', 'pages-search'], 'calm', heading(ui.review_title), h('p', { class: 'wizard__hint', text: ui.review_hint })),
      narrowSketch(r),
      groups,
      h('div', { class: 'wizard__actions' },
        button(ui.back, function () { showStep(data.steps.length - 1); }, true),
        button(ui.create, showResult)),
      privacy()
    ]);
  }

  function today() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function showResult() {
    var doc = engine.toDocument(state, today());
    var mwd = engine.toMarkdown(doc);
    var tasks = engine.toTasks(state);
    var status = h('p', { class: 'wizard__status', role: 'status' });

    function copy() {
      Promise.resolve().then(function () { return navigator.clipboard.writeText(mwd); })
        .then(function () { status.textContent = ui.copied; }, function () { status.textContent = ui.copy_failed; });
    }
    function restart() {
      if (!window.confirm(ui.restart_confirm)) return;
      state = engine.emptyState();
      seen.clear();
      lastScore = null;
      sketchSeen = null;
      reached = 0;
      dirty = false;
      showStep(0);
    }

    function block(s, open) {
      var content = h('div');
      s.items.forEach(function (item) {
        if (item.kind === 'heading') content.append(h('h4', { text: item.text }));
        if (item.kind === 'text') content.append(h('p', { text: item.text }));
        if (item.kind === 'line') content.append(h('p', {}, h('strong', { text: item.label + ': ' }), item.text));
        if (item.kind === 'quote') content.append(item.label ? h('p', {}, h('strong', { text: item.label })) : '', h('blockquote', { text: item.text }));
        if (item.kind === 'list') content.append(h('ul', { class: item.check ? 'wizard__todo' : '' }, ...item.items.map(function (x) { return h('li', { text: x }); })));
      });
      return h('details', { class: 'wizard__block', open: open }, h('summary', {}, h('h3', { text: s.title })), content);
    }

    // Una tarjeta por archivo: tres dibujos cuentan qué hacer con él y un botón lo descarga.
    function handoff(id, n, kind, art, filename, save) {
      var status = h('p', { class: 'wizard-hand__status', role: 'status' });
      var card = h('section', { class: 'wizard-hand', 'aria-labelledby': 'wizard-hand-' + id });
      var path = h('ol', { class: 'wizard-hand__path' });
      art.forEach(function (name, i) {
        path.append(h('li', {}, h('span', { class: 'wizard-hand__drawing' }, icon('hand-' + name), i ? null : h('b', { 'aria-hidden': 'true', text: kind })), ui[id + '_path'][i]));
      });
      card.append(
        h('div', { class: 'wizard-hand__head' }, h('span', { class: 'wizard-hand__number', 'aria-hidden': 'true', text: n }),
          h('div', {}, h('h3', { id: 'wizard-hand-' + id, text: ui[id + '_title'] }), h('p', { text: ui[id + '_text'] }))),
        path,
        button(ui.download.replace('{file}', filename), function () {
          save(status);
          status.textContent = ui[id + '_done'];
          card.classList.add('is-done');
        }),
        status);
      return card;
    }
    function fold(title) {
      var content = h('div', { class: 'wizard-fold__body' });
      for (var i = 1; i < arguments.length; i++) if (arguments[i]) content.append(arguments[i]);
      return h('details', { class: 'wizard-fold' }, h('summary', { text: title }), content);
    }

    var preview = h('div', { class: 'wizard__preview' });
    doc.sections.forEach(function (s, i) { preview.append(block(s, !i)); });
    var pending = h('div', { class: 'wizard__tasks' });
    tasks.groups.forEach(function (group) {
      pending.append(h('h3', { text: group.title }));
      group.items.forEach(function (text) { pending.append(h('p', { text: text })); });
    });

    present([
      band(['hand-send', 'hand-folder'], 'calm',
        h('p', { class: 'eyebrow', text: doc.title }),
        heading(ui.result_title)),
      h('div', { class: 'wizard__hands' },
        handoff('send', 1, '.mwd', ['document', 'send', 'builder'], doc.filename, saveDocument),
        handoff('keep', 2, '.txt', ['list', 'folder', 'ready'], tasks.filename, saveTasks)),
      fold(ui.see_document, preview),
      fold(ui.see_tasks, pending),
      fold(ui.more,
        h('div', { class: 'wizard__actions' },
          button(ui.edit, function () { showReview(); }, true), button(ui.copy, copy, true),
          button(ui.print, function () { window.print(); }, true), button(ui.restart, restart, true)),
        status)
    ]);
  }

  window.addEventListener('beforeunload', function (event) { if (dirty) { event.preventDefault(); event.returnValue = ''; } });
  // En papel se imprime todo, también lo plegado.
  var folded = [];
  window.addEventListener('beforeprint', function () {
    folded = Array.from(root.querySelectorAll(':is(.wizard__block, .wizard-fold):not([open])'));
    folded.forEach(function (n) { n.open = true; });
  });
  window.addEventListener('afterprint', function () { folded.forEach(function (n) { n.open = false; }); });
  buildRoute();
  buildBoard();
  showIntro();
})();
