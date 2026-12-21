/* ============================================================
   MODE SOLUTION : documentation générée directement depuis
   l'export d'une solution Power Platform (sans PowerDocu)
   ============================================================ */
var SOLMODE = false, SOL = null;
var YAML_SRC = "__YAML_SRC__";
function L(fr, en) { return LANG === 'en' ? en : fr; }

/* ---------- 1. Lecture ---------- */
function xmlDoc(text) {
  var d = new DOMParser().parseFromString(text.replace(/^\uFEFF/, ''), 'application/xml');
  if (d.getElementsByTagName('parsererror').length) throw new Error(L('Fichier XML illisible dans la solution.', 'Unreadable XML file in the solution.'));
  return d;
}
function kids(el, tag) { return el ? Array.prototype.filter.call(el.children, function (c) { return !tag || c.tagName === tag; }) : []; }
function kid(el, tag) { return kids(el, tag)[0] || null; }
function at(el, p) { p.split('/').forEach(function (t) { el = el && kid(el, t); }); return el; }
function tx(el, p) { var k = p ? at(el, p) : el; return k ? (k.textContent || '').trim() : ''; }
function isNil(el) { return el && el.getAttribute('xsi:nil') === 'true'; }
/** Libellé localisé : <LocalizedName description languagecode>, <displayname …>, <label …>. */
function loc(container) {
  if (!container) return '';
  var items = Array.prototype.slice.call(container.children).filter(function (c) { return c.hasAttribute('description'); });
  if (!items.length) return container.getAttribute && container.getAttribute('default') || '';
  var want = LANG === 'en' ? '1033' : '1036';
  var hit = items.filter(function (c) { return c.getAttribute('languagecode') === want; })[0] || items[0];
  return hit.getAttribute('description') || '';
}
function apiName(s) { var m = /(shared_[a-z0-9_]+)/i.exec(s || ''); return m ? m[1].toLowerCase() : (s || '').split('/').pop().toLowerCase(); }
function parseJson(s, fallback) { try { return JSON.parse(String(s || '').replace(/^\uFEFF/, '')); } catch (e) { return fallback; } }
function norm(p) { return p.replace(/\\/g, '/'); }

var COMPONENT_TYPES = {
  1: ['Table', 'Table'], 2: ['Colonne', 'Column'], 3: ['Relation', 'Relationship'], 9: ['Choix (global)', 'Choice (global)'], 10: ['Relation', 'Relationship'],
  14: ['Clé', 'Key'], 20: ['Rôle de sécurité', 'Security role'], 26: ['Vue', 'View'], 29: ['Processus (flux, workflow)', 'Process (flow, workflow)'],
  31: ['Icône', 'Icon'], 59: ['Graphique', 'Chart'], 60: ['Formulaire', 'Form'], 61: ['Ressource web', 'Web resource'], 62: ['Plan de site', 'Site map'],
  70: ['Profil de sécurité de colonne', 'Field security profile'], 80: ['Application pilotée par modèle', 'Model-driven app'], 90: ['Type de plug-in', 'Plug-in type'],
  91: ['Assembly de plug-in', 'Plug-in assembly'], 92: ['Étape de plug-in', 'Plug-in step'], 300: ['Application canvas', 'Canvas app'],
  371: ['Connecteur', 'Connector'], 372: ['Référence de connexion', 'Connection reference'], 380: ['Variable d’environnement', 'Environment variable'],
  381: ['Valeur de variable d’environnement', 'Environment variable value'], 400: ['Modèle IA', 'AI model'], 401: ['Configuration IA', 'AI configuration'],
  402: ['Fichier de modèle IA', 'AI model file']
};
var WF_CATEGORY = { 0: ['Workflow classique', 'Classic workflow'], 1: ['Boîte de dialogue', 'Dialog'], 2: ['Règle métier', 'Business rule'], 3: ['Action', 'Action'],
  4: ['Flux de processus métier', 'Business process flow'], 5: ['Flux cloud', 'Cloud flow'], 6: ['Flux de bureau', 'Desktop flow'], 9: ['Flux d’agent', 'Agent flow'] };
var ENV_TYPES = { '100000000': ['Texte', 'Text'], '100000001': ['Nombre', 'Number'], '100000002': ['Booléen (oui/non)', 'Boolean (yes/no)'], '100000003': ['JSON', 'JSON'],
  '100000004': ['Source de données', 'Data source'], '100000005': ['Secret', 'Secret'] };
function pick(pair) { return pair ? (LANG === 'en' ? pair[1] : pair[0]) : ''; }

function isSolutionZip(all) {
  var roots = all.filter(function (k) { return /(^|\/)solution\.xml$/i.test(k); }).map(function (k) { return k.replace(/solution\.xml$/i, ''); });
  return roots.filter(function (r) { return all.indexOf(r + 'customizations.xml') !== -1 || all.some(function (k) { return k.toLowerCase() === (r + 'customizations.xml').toLowerCase(); }); })
    .sort(function (a, b) { return a.length - b.length; })[0];
}

function readSolution(zip, root, onProgress) {
  var files = {};
  Object.keys(zip.files).forEach(function (k) { if (!zip.files[k].dir && k.indexOf(root) === 0) files[norm(k.slice(root.length))] = zip.files[k]; });
  function get(name) { var key = Object.keys(files).filter(function (k) { return k.toLowerCase() === name.toLowerCase(); })[0]; return key ? files[key] : null; }
  function str(name) { var f = get(name); return f ? f.async('string') : Promise.resolve(''); }
  var sol = { kind: 'solution', version: 1, generatedAt: new Date().toISOString(), info: {}, components: [], tables: [], choices: [], roles: [], flows: [], apps: [],
    mdas: [], connrefs: [], envvars: [], aimodels: [], webresources: [], others: [] };
  return Promise.all([str('solution.xml'), str('customizations.xml')]).then(function (r) {
    onProgress(0.1, L('Lecture de la solution…', 'Reading the solution…'));
    parseManifest(sol, xmlDoc(r[0]));
    parseCustomizations(sol, xmlDoc(r[1]));
    return readEnvVars(sol, files);
  }).then(function () {
    onProgress(0.25, L('Lecture des flux…', 'Reading flows…'));
    return Promise.all(sol.flows.map(function (f) {
      var file = f.jsonFile && get(f.jsonFile.replace(/^\//, ''));
      if (!file) return null;
      return file.async('string').then(function (t) { parseFlow(f, parseJson(t, null)); });
    }));
  }).then(function () {
    onProgress(0.45, L('Lecture des applications…', 'Reading apps…'));
    return loadScript(YAML_SRC, 'jsyaml').then(function () {
      return sol.apps.reduce(function (p, a, i) {
        return p.then(function () {
          var f = a.documentUri && get(a.documentUri.replace(/^\//, ''));
          if (!f) return null;
          onProgress(0.45 + 0.45 * i / Math.max(1, sol.apps.length), L('Lecture de l’application ', 'Reading app ') + a.name + '…');
          return f.async('uint8array').then(function (bytes) { return JSZip.loadAsync(bytes); }).then(function (msapp) { return parseMsapp(a, msapp); });
        });
      }, Promise.resolve());
    });
  }).then(function () {
    Object.keys(files).forEach(function (k) {
      var m = /^(WebResources|botcomponents|bots|msdyn_plans|aiskillconfigs|dataflows|Formulas)\/([^/]+)/i.exec(k);
      if (m && m[1].toLowerCase() === 'webresources' && sol.webresources.indexOf(m[2]) === -1) sol.webresources.push(m[2]);
    });
    linkAll(sol);
    onProgress(1, L('Analyse terminée.', 'Analysis complete.'));
    return sol;
  });
}

function parseManifest(sol, d) {
  var m = at(d.documentElement, 'SolutionManifest');
  if (!m || !tx(m, 'UniqueName')) throw new Error(L('Le fichier solution.xml de ce ZIP est incomplet : exportez à nouveau la solution depuis Power Apps.', 'The solution.xml file in this ZIP is incomplete: export the solution again from Power Apps.'));
  var pub = kid(m, 'Publisher');
  sol.info = {
    uniqueName: tx(m, 'UniqueName'), name: loc(kid(m, 'LocalizedNames')) || tx(m, 'UniqueName'), description: loc(kid(m, 'Descriptions')),
    version: tx(m, 'Version'), managed: tx(m, 'Managed') === '1',
    publisher: { uniqueName: tx(pub, 'UniqueName'), name: loc(kid(pub, 'LocalizedNames')), prefix: tx(pub, 'CustomizationPrefix'),
      optionPrefix: tx(pub, 'CustomizationOptionValuePrefix'), email: isNil(kid(pub, 'EMailAddress')) ? '' : tx(pub, 'EMailAddress'),
      website: isNil(kid(pub, 'SupportingWebsiteUrl')) ? '' : tx(pub, 'SupportingWebsiteUrl') },
    platformVersion: d.documentElement.getAttribute('version') || ''
  };
  kids(kid(m, 'RootComponents'), 'RootComponent').forEach(function (c) {
    sol.components.push({ type: +c.getAttribute('type'), name: c.getAttribute('schemaName') || c.getAttribute('id') || '', behavior: c.getAttribute('behavior') || '' });
  });
  var seen = {};
  kids(kid(m, 'MissingDependencies'), 'MissingDependency').forEach(function (md) {
    var req = kid(md, 'Required'), dep = kid(md, 'Dependent'); if (!req) return;
    var key = req.getAttribute('type') + '|' + (req.getAttribute('schemaName') || req.getAttribute('displayName'));
    var solName = req.getAttribute('solution') || '';
    var o = seen[key];
    if (!o) {
      o = seen[key] = { type: +req.getAttribute('type'), name: req.getAttribute('displayName') || '', schema: req.getAttribute('schemaName') || '', solution: solName, by: [],
        platform: /^(EnvironmentVariables|System|Active|Basic|msdyn|msft|Microsoft|PowerPlatform|AIBuilder|mspp|msdynce|FlowSolution|msflow|CanvasApps|PowerAppsChecker|AppModule|Cds|Crm|CatalogServiceCore|PowerApps|ConnectionReference|msft_)/i.test(solName) };
      (sol.missing = sol.missing || []).push(o);
    }
    var dn = dep && (dep.getAttribute('displayName') || dep.getAttribute('schemaName'));
    if (dn && o.by.indexOf(dn) === -1) o.by.push(dn);
  });
}

function parseOptions(optionsEl) {
  return kids(optionsEl, 'option').map(function (o) { return { value: o.getAttribute('value'), label: loc(kid(o, 'labels')), color: o.getAttribute('Color') || '' }; });
}

function parseCustomizations(sol, d) {
  var r = d.documentElement;
  var prefix = (sol.info.publisher.prefix || '').toLowerCase();
  // Tables
  kids(kid(r, 'Entities'), 'Entity').forEach(function (e) {
    var ei = at(e, 'EntityInfo/entity'); if (!ei) return;
    var logical = tx(e, 'Name').toLowerCase() || (ei.getAttribute('Name') || '').toLowerCase();
    var t = { logical: logical, schema: ei.getAttribute('Name') || logical, name: loc(kid(ei, 'LocalizedNames')) || logical, plural: loc(kid(ei, 'LocalizedCollectionNames')),
      description: loc(kid(ei, 'Descriptions')), entitySet: tx(ei, 'EntitySetName'), ownership: tx(ei, 'OwnershipTypeMask'), audit: tx(ei, 'IsAuditEnabled') === '1',
      activity: tx(ei, 'IsActivity') === '1', custom: /_/.test(logical) && !/^(msdyn|msdyncrm|adx|mspp|msfp)_/.test(logical), columns: [], forms: [], views: [], relationships: [] };
    kids(kid(ei, 'attributes'), 'attribute').forEach(function (a) {
      var c = { schema: a.getAttribute('PhysicalName') || tx(a, 'Name'), logical: tx(a, 'LogicalName') || tx(a, 'Name'), type: tx(a, 'Type'),
        name: loc(kid(a, 'displaynames')), description: loc(kid(a, 'Descriptions')), required: tx(a, 'RequiredLevel'), custom: tx(a, 'IsCustomField') === '1',
        maxLength: tx(a, 'MaxLength') || tx(a, 'Length'), format: tx(a, 'Format') || tx(a, 'FormatName'), optionSet: tx(a, 'OptionSetName'),
        min: tx(a, 'MinValue'), max: tx(a, 'MaxValue'), precision: tx(a, 'Accuracy') || tx(a, 'Precision'), autoNumber: tx(a, 'AutoNumberFormat'),
        audit: tx(a, 'IsAuditEnabled') === '1', secured: tx(a, 'IsSecured') === '1', formula: tx(a, 'FormulaDefinition') };
      var os = kid(a, 'optionset');
      if (os) { c.options = parseOptions(kid(os, 'options')); if (!c.options.length && kid(os, 'TrueOption')) c.options = [kid(os, 'TrueOption'), kid(os, 'FalseOption')].filter(Boolean).map(function (o) { return { value: o.getAttribute('value'), label: loc(kid(o, 'labels')) }; }); if (tx(os, 'IsGlobal') === '1') c.globalOptionSet = os.getAttribute('Name') || c.optionSet; }
      t.columns.push(c);
    });
    var fx = kid(e, 'FormXml');
    kids(fx, 'forms').forEach(function (fg) {
      var ftype = fg.getAttribute('type');
      kids(fg, 'systemform').forEach(function (sf) {
        var form = { type: ftype, name: loc(kid(sf, 'LocalizedNames')) || tx(sf, 'formid'), isDefault: tx(sf, 'IsDefault') === '1', tabs: [] };
        kids(at(sf, 'form/tabs'), 'tab').forEach(function (tab) {
          var tb = { name: loc(kid(tab, 'labels')) || tab.getAttribute('name') || '', sections: [] };
          Array.prototype.forEach.call(tab.getElementsByTagName('section'), function (sec) {
            var fields = [];
            Array.prototype.forEach.call(sec.getElementsByTagName('control'), function (ctl) { var f = ctl.getAttribute('datafieldname'); if (f) fields.push(f); });
            tb.sections.push({ name: loc(kid(sec, 'labels')) || sec.getAttribute('name') || '', fields: fields });
          });
          form.tabs.push(tb);
        });
        t.forms.push(form);
      });
    });
    kids(at(e, 'SavedQueries/savedqueries'), 'savedquery').forEach(function (q) {
      var cols = [];
      var lx = kid(q, 'layoutxml'); if (lx) Array.prototype.forEach.call(lx.getElementsByTagName('cell'), function (c) { cols.push(c.getAttribute('name')); });
      var fx2 = kid(q, 'fetchxml'), filters = [];
      if (fx2) Array.prototype.forEach.call(fx2.getElementsByTagName('condition'), function (c) { filters.push(c.getAttribute('attribute') + ' ' + c.getAttribute('operator') + (c.getAttribute('value') ? ' ' + c.getAttribute('value') : '')); });
      t.views.push({ name: loc(kid(q, 'LocalizedNames')), type: tx(q, 'querytype'), isDefault: tx(q, 'isdefault') === '1', columns: cols, filters: filters });
    });
    sol.tables.push(t);
  });
  // Relations
  var tableIdx = {}; sol.tables.forEach(function (t) { tableIdx[t.logical] = t; });
  kids(kid(r, 'EntityRelationships'), 'EntityRelationship').forEach(function (rel) {
    var o = { name: rel.getAttribute('Name'), type: tx(rel, 'EntityRelationshipType'), referencing: tx(rel, 'ReferencingEntityName').toLowerCase(),
      referenced: tx(rel, 'ReferencedEntityName').toLowerCase(), attribute: tx(rel, 'ReferencingAttributeName'), cascadeDelete: tx(rel, 'CascadeDelete'),
      first: tx(rel, 'FirstEntityName').toLowerCase(), second: tx(rel, 'SecondEntityName').toLowerCase(), intersect: tx(rel, 'IntersectEntityName') };
    o.custom = /_/.test(o.attribute || o.intersect || '') && !/^(owninguser|owningteam|owningbusinessunit|createdby|modifiedby|createdonbehalfby|modifiedonbehalfby|ownerid|transactioncurrencyid)$/i.test(o.attribute);
    [o.referencing, o.referenced, o.first, o.second].forEach(function (n, i, arr) { if (n && tableIdx[n] && arr.indexOf(n) === i) tableIdx[n].relationships.push(o); });
  });
  // Choix globaux
  kids(kid(r, 'optionsets'), 'optionset').forEach(function (os) {
    sol.choices.push({ name: os.getAttribute('Name'), label: loc(kid(os, 'displaynames')) || os.getAttribute('localizedName') || os.getAttribute('Name'),
      description: loc(kid(os, 'Descriptions')), options: parseOptions(kid(os, 'options')) });
  });
  // Rôles
  kids(kid(r, 'Roles'), 'Role').forEach(function (role) {
    var privs = {};
    Array.prototype.forEach.call(role.getElementsByTagName('RolePrivilege'), function (p) { privs[(p.getAttribute('name') || '').toLowerCase()] = p.getAttribute('level') || ''; });
    sol.roles.push({ name: role.getAttribute('name'), description: tx(role, 'Description'), privileges: privs, count: Object.keys(privs).length });
  });
  // Processus
  kids(kid(r, 'Workflows'), 'Workflow').forEach(function (w) {
    sol.flows.push({ id: (w.getAttribute('WorkflowId') || '').replace(/[{}]/g, '').toLowerCase(), name: w.getAttribute('Name') || '', category: +tx(w, 'Category'),
      jsonFile: tx(w, 'JsonFileName'), xamlFile: tx(w, 'XamlFileName'), state: tx(w, 'StateCode') === '1' ? 'on' : 'off', description: loc(kid(w, 'Descriptions')) || tx(w, 'Description'),
      primaryEntity: tx(w, 'PrimaryEntity'), runAs: tx(w, 'RunAs'), introduced: tx(w, 'IntroducedVersion') });
  });
  // Applications canvas
  kids(kid(r, 'CanvasApps'), 'CanvasApp').forEach(function (c) {
    var tags = parseJson(tx(c, 'Tags'), {});
    sol.apps.push({ id: tx(c, 'Name'), name: tx(c, 'DisplayName') || tx(c, 'Name'), description: tx(c, 'Description'), appVersion: tx(c, 'AppVersion'),
      clientVersion: tx(c, 'CreatedByClientVersion'), color: tx(c, 'BackgroundColor'), documentUri: tx(c, 'DocumentUri'),
      width: tags.primaryDeviceWidth || '', height: tags.primaryDeviceHeight || '', type: tx(c, 'CanvasAppType') === '1' ? 'component-library' : 'app',
      connRefs: parseJson(tx(c, 'ConnectionReferences'), {}), screens: [], dataSources: [], formulas: [], components: [], checker: null });
  });
  // Applications pilotées par modèle
  kids(kid(r, 'AppModules'), 'AppModule').forEach(function (m) {
    var comps = [];
    Array.prototype.forEach.call(m.getElementsByTagName('AppModuleComponent'), function (c) { comps.push({ type: +c.getAttribute('type'), name: c.getAttribute('schemaName') || c.getAttribute('id') || '' }); });
    sol.mdas.push({ id: tx(m, 'UniqueName'), name: loc(kid(m, 'LocalizedNames')) || tx(m, 'UniqueName'), description: loc(kid(m, 'Descriptions')), components: comps });
  });
  // Références de connexion
  kids(kid(r, 'connectionreferences'), 'connectionreference').forEach(function (c) {
    sol.connrefs.push({ logical: c.getAttribute('connectionreferencelogicalname'), name: tx(c, 'connectionreferencedisplayname'), api: apiName(tx(c, 'connectorid')),
      description: tx(c, 'description'), usedBy: [] });
  });
  // Modèles IA
  kids(kid(r, 'AIModels'), 'AIModel').forEach(function (m) {
    sol.aimodels.push({ name: tx(m, 'msdyn_name'), template: tx(m, 'msdyn_templateid').replace(/[{}]/g, '').toLowerCase(), active: tx(m, 'statecode') === '1' });
  });
}

function readEnvVars(sol, files) {
  var defs = Object.keys(files).filter(function (k) { return /^environmentvariabledefinitions\/[^/]+\/environmentvariabledefinition\.xml$/i.test(k); });
  return Promise.all(defs.map(function (k) {
    var dir = k.replace(/environmentvariabledefinition\.xml$/i, '');
    var valKey = Object.keys(files).filter(function (x) { return x.indexOf(dir) === 0 && /environmentvariablevalues\.json$/i.test(x); })[0];
    return Promise.all([files[k].async('string'), valKey ? files[valKey].async('string') : Promise.resolve('')]).then(function (r) {
      var e = xmlDoc(r[0]).documentElement;
      var v = parseJson(r[1], null), current = '';
      if (v) { var list = v.environmentvariablevalues && v.environmentvariablevalues.environmentvariablevalue; list = [].concat(list || []); if (list[0]) current = list[0].value || ''; }
      sol.envvars.push({ schema: e.getAttribute('schemaname'), name: loc(kid(e, 'displayname')) || e.getAttribute('schemaname'), description: loc(kid(e, 'description')),
        type: tx(e, 'type'), defaultValue: tx(e, 'defaultvalue'), currentValue: current, required: tx(e, 'isrequired') === '1', api: tx(e, 'apiid') ? apiName(tx(e, 'apiid')) : '',
        parameterKey: tx(e, 'parameterkey'), parent: tx(e, 'parentdefinitionid/schemaname'), usedBy: [] });
    });
  }));
}

/* ---------- Flux cloud ---------- */
var STATUS_LABELS = { Succeeded: ['réussie', 'succeeded'], Failed: ['en échec', 'failed'], Skipped: ['ignorée', 'skipped'], TimedOut: ['expirée', 'timed out'] };
function exprText(e) {
  if (e == null) return '';
  if (typeof e !== 'object') return String(e);
  if (Array.isArray(e)) return e.map(exprText).join(', ');
  var k = Object.keys(e)[0], v = e[k];
  var ops = { equals: '=', not: 'NON', greater: '>', greaterOrEquals: '≥', less: '<', lessOrEquals: '≤', contains: L('contient', 'contains'), startsWith: L('commence par', 'starts with'), endsWith: L('se termine par', 'ends with') };
  if (k === 'and' || k === 'or') return '(' + [].concat(v).map(exprText).join(k === 'and' ? L(' ET ', ' AND ') : L(' OU ', ' OR ')) + ')';
  if (k === 'not') return L('NON ', 'NOT ') + exprText(v);
  if (ops[k] && Array.isArray(v) && v.length === 2) return exprText(v[0]) + ' ' + ops[k] + ' ' + exprText(v[1]);
  return k + '(' + exprText(v) + ')';
}
function orderActions(actions) {
  var names = Object.keys(actions || {}), placed = [], done = {};
  var guard = 0;
  while (placed.length < names.length && guard++ < names.length + 5) {
    names.forEach(function (n) {
      if (done[n]) return;
      var deps = Object.keys((actions[n] && actions[n].runAfter) || {});
      if (deps.every(function (d) { return done[d] || names.indexOf(d) === -1; })) { done[n] = 1; placed.push(n); }
    });
  }
  names.forEach(function (n) { if (!done[n]) placed.push(n); });
  return placed;
}
function shortJson(v, max) {
  var s = typeof v === 'string' ? v : JSON.stringify(v, null, 2);
  if (s === undefined) return '';
  if (max && s.length > max) { var cut = s.slice(0, max); if (/[\uD800-\uDBFF]$/.test(cut)) cut = cut.slice(0, -1); return cut + '\n…'; }
  return s;
}
function walkActions(actions, depth, out, branch) {
  orderActions(actions).forEach(function (key) {
    var a = actions[key] || {}, inputs = (a.inputs && typeof a.inputs === 'object' && !Array.isArray(a.inputs)) ? a.inputs : {}, host = inputs.host || {};
    var ra = a.runAfter || {}, raTxt = Object.keys(ra).map(function (n) { var st = [].concat(ra[n] || []); return n.replace(/_/g, ' ') + (st.length === 1 && st[0] === 'Succeeded' ? '' : ' (' + st.map(function (s) { return pick(STATUS_LABELS[s]) || s; }).join(', ') + ')'); }).join(' · ');
    var step = { key: key, name: key.replace(/_/g, ' '), type: a.type || '', kind: a.kind || '', depth: depth, branch: branch || '', description: a.description || '',
      runAfter: raTxt, errorHandling: Object.keys(ra).some(function (n) { return [].concat(ra[n]).some(function (s) { return s !== 'Succeeded'; }); }),
      connector: host.apiId ? apiName(host.apiId) : (host.connectionName ? apiName(host.connectionName) : ''), connectionKey: host.connectionName || '', operation: host.operationId || '',
      details: [] };
    var d = step.details;
    if (inputs.parameters) Object.keys(inputs.parameters).forEach(function (p) { d.push([p, shortJson(inputs.parameters[p], 4000)]); });
    if (a.type === 'If') d.push([L('Condition', 'Condition'), exprText(a.expression)]);
    if (a.type === 'Switch') d.push([L('Valeur testée', 'Switch on'), shortJson(a.expression)]);
    if (a.type === 'Foreach') d.push([L('Pour chaque élément de', 'For each item in'), shortJson(a.foreach)]);
    if (a.type === 'Until') { d.push([L('Jusqu’à', 'Until'), exprText(a.expression)]); if (a.limit) d.push([L('Limite', 'Limit'), shortJson(a.limit)]); }
    if (/^(InitializeVariable|SetVariable|IncrementVariable|DecrementVariable|AppendToArrayVariable|AppendToStringVariable)$/.test(a.type)) {
      [].concat(inputs.variables || [inputs]).forEach(function (v) { if (v && v.name) d.push([v.name + (v.type ? ' (' + v.type + ')' : ''), v.value === undefined ? '' : shortJson(v.value, 4000)]); });
    }
    if (a.type === 'Compose' || a.type === 'Response' || a.type === 'Query' || a.type === 'Select' || a.type === 'Table' || a.type === 'ParseJson' || a.type === 'Join') {
      if (a.inputs !== null && typeof a.inputs === 'object' && !Array.isArray(a.inputs)) Object.keys(a.inputs).forEach(function (k) { if (k !== 'host') d.push([k, shortJson(a.inputs[k], 4000)]); });
      else if (a.inputs !== undefined) d.push([L('Entrée', 'Input'), shortJson(a.inputs, 4000)]);
    }
    if (a.type === 'Http') ['method', 'uri', 'headers', 'body', 'authentication'].forEach(function (k) { if (inputs[k] !== undefined) d.push([k, k === 'authentication' ? L('(paramètres masqués)', '(settings hidden)') : shortJson(inputs[k], 4000)]); });
    if (a.type === 'Workflow' && host.workflowReferenceName) { step.childFlow = host.workflowReferenceName.toLowerCase(); if (inputs.body) d.push([L('Paramètres envoyés', 'Parameters sent'), shortJson(inputs.body, 4000)]); }
    if (a.type === 'Wait' && inputs.interval) d.push([L('Attendre', 'Wait'), (inputs.interval.count || '') + ' ' + (inputs.interval.unit || '')]);
    if (a.type === 'Terminate' && inputs.runStatus) d.push([L('Statut', 'Status'), inputs.runStatus + (inputs.runError ? ' — ' + shortJson(inputs.runError) : '')]);
    if (!d.length && a.inputs !== undefined && a.type !== 'Scope' && a.type !== 'Foreach' && a.type !== 'If' && a.type !== 'Switch' && a.type !== 'Until') d.push([L('Entrées', 'Inputs'), shortJson(a.inputs, 4000)]);
    var rc = a.runtimeConfiguration || {}, cfg = [];
    if (rc.concurrency) cfg.push(L('parallélisme ', 'concurrency ') + (rc.concurrency.repetitions || rc.concurrency.runs || ''));
    if (rc.paginationPolicy) cfg.push(L('pagination ', 'pagination ') + (rc.paginationPolicy.minimumItemCount || ''));
    if (rc.secureData) cfg.push(L('entrées/sorties sécurisées', 'secure inputs/outputs'));
    if (rc.staticResult) cfg.push(L('résultat statique (test)', 'static result (testing)'));
    if (inputs.retryPolicy) cfg.push(L('nouvelles tentatives : ', 'retry: ') + (inputs.retryPolicy.type || ''));
    if (a.limit && a.limit.timeout) cfg.push(L('délai ', 'timeout ') + a.limit.timeout);
    step.settings = cfg.join(', ');
    step.text = JSON.stringify(a).slice(0, 20000);
    out.push(step);
    if (a.actions) walkActions(a.actions, depth + 1, out, a.type === 'If' ? L('Si oui', 'If yes') : '');
    if (a.else && a.else.actions) walkActions(a.else.actions, depth + 1, out, L('Si non', 'If no'));
    if (a.cases) Object.keys(a.cases).forEach(function (c) { walkActions(a.cases[c].actions || {}, depth + 1, out, L('Cas ', 'Case ') + (a.cases[c].case !== undefined ? JSON.stringify(a.cases[c].case) : c)); });
    if (a.default && a.default.actions) walkActions(a.default.actions, depth + 1, out, L('Par défaut', 'Default'));
  });
}
function parseFlow(f, json) {
  if (!json) return;
  var p = json.properties || json, def = p.definition || {};
  f.connections = Object.keys(p.connectionReferences || {}).map(function (k) {
    var c = p.connectionReferences[k] || {};
    return { key: k, api: apiName((c.api && (c.api.name || c.api.id)) || k), refLogical: (c.connection && c.connection.connectionReferenceLogicalName) || '', runtime: c.runtimeSource || '' };
  });
  f.parameters = Object.keys(def.parameters || {}).filter(function (k) { return k !== '$connections' && k !== '$authentication'; });
  var tk = Object.keys(def.triggers || {})[0];
  if (tk) {
    var t = def.triggers[tk] || {}, ti = (t.inputs && typeof t.inputs === 'object') ? t.inputs : {}, th = ti.host || {};
    f.trigger = { key: tk, name: tk.replace(/_/g, ' '), type: t.type || '', kind: t.kind || '', connector: th.apiId ? apiName(th.apiId) : (th.connectionName ? apiName(th.connectionName) : ''),
      operation: th.operationId || '', details: [] };
    var td = f.trigger.details;
    if (t.recurrence) { var rr = t.recurrence; td.push([L('Récurrence', 'Recurrence'), L('toutes les ', 'every ') + (rr.interval || 1) + ' ' + (rr.frequency || '') + (rr.startTime ? L(', à partir du ', ', starting ') + rr.startTime : '') + (rr.timeZone ? ' (' + rr.timeZone + ')' : '') + (rr.schedule ? ' — ' + JSON.stringify(rr.schedule) : '')]); }
    if (ti.schema && ti.schema.properties) Object.keys(ti.schema.properties).forEach(function (k) { var pr = ti.schema.properties[k]; td.push([L('Entrée : ', 'Input: ') + (pr.title || k), (pr['x-ms-content-hint'] || pr.type || '') + ((ti.schema.required || []).indexOf(k) !== -1 ? L(' (obligatoire)', ' (required)') : '')]); });
    if (ti.parameters) Object.keys(ti.parameters).forEach(function (k) { td.push([k, shortJson(ti.parameters[k], 2000)]); });
    if (t.conditions) t.conditions.forEach(function (c) { td.push([L('Condition de déclenchement', 'Trigger condition'), c.expression || shortJson(c)]); });
    if (t.splitOn) td.push(['splitOn', t.splitOn]);
  }
  f.steps = [];
  walkActions(def.actions || {}, 0, f.steps, '');
  f.raw = JSON.stringify(def);
}

/* ---------- Applications canvas ---------- */
function flattenControl(entry, parent, depth, out) {
  var name = Object.keys(entry || {})[0]; if (!name) return;
  var c = entry[name] || {};
  var props = c.Properties || {};
  out.push({ name: name, type: String(c.Control || '').replace(/@.*$/, ''), version: (String(c.Control || '').split('@')[1] || ''), variant: c.Variant || '',
    parent: parent, depth: depth, props: Object.keys(props).map(function (k) { return [k, String(props[k]).replace(/^=/, '')]; }), component: c.ComponentName || '' });
  (c.Children || []).forEach(function (ch) { flattenControl(ch, name, depth + 1, out); });
}
function legacyControl(node, parent, depth, out) {
  if (!node) return;
  out.push({ name: node.Name, type: (node.Template && node.Template.Name) || '', version: '', variant: node.VariantName || '', parent: parent, depth: depth,
    props: (node.Rules || []).map(function (r) { return [r.Property, r.InvariantScript]; }) });
  (node.Children || []).forEach(function (ch) { legacyControl(ch, node.Name, depth + 1, out); });
}
function parseMsapp(app, z) {
  var files = {}; Object.keys(z.files).forEach(function (k) { if (!z.files[k].dir) files[norm(k)] = z.files[k]; });
  function s(name) { return files[name] ? files[name].async('string').then(function (t) { return t.replace(/^\uFEFF/, ''); }) : Promise.resolve(''); }
  var yamlFiles = Object.keys(files).filter(function (k) { return /^Src\/.+\.pa\.ya?ml$/i.test(k) && !/_EditorState/i.test(k); });
  return Promise.all([s('Properties.json'), s('References/DataSources.json'), s('AppCheckerResult.sarif'), s('Src/_EditorState.pa.yaml')]).then(function (r) {
    var props = parseJson(r[0], {});
    app.author = props.Author || ''; app.layout = props.DocumentLayoutOrientation || ''; if (!app.width) app.width = props.DocumentLayoutWidth || ''; if (!app.height) app.height = props.DocumentLayoutHeight || '';
    if (!app.description && props.AppDescription) app.description = props.AppDescription;
    app.dataSources = ((parseJson(r[1], {}).DataSources) || []).map(function (d) {
      return { name: d.Name, type: d.Type, api: d.ApiId ? apiName(d.ApiId) : '', table: d.LogicalName || d.TableName || '', dataset: d.DatasetName || '', entitySet: d.EntitySetName || '',
        related: d.RelatedEntityName || '', display: d.DisplayName || '', cds: d.Type === 'NativeCDSDataSourceInfo' };
    });
    var sarif = parseJson(r[2], null);
    if (sarif && sarif.runs && sarif.runs[0]) {
      var run = sarif.runs[0], rules = {};
      ((run.tool && run.tool.driver && run.tool.driver.rules) || []).forEach(function (ru, i) { rules[ru.id] = ru; rules[i] = ru; });
      var groups = {};
      (run.results || []).forEach(function (res) {
        var ru = rules[res.ruleId] || rules[res.ruleIndex] || {}, g = groups[res.ruleId] = groups[res.ruleId] || { id: res.ruleId, level: (res.properties && res.properties.level) || res.level || '', count: 0, where: [], text: '', fix: '' };
        g.count++;
        var loc0 = res.locations && res.locations[0], fq = loc0 && ((loc0.logicalLocations && loc0.logicalLocations[0] && loc0.logicalLocations[0].fullyQualifiedName) || (loc0.physicalLocation && loc0.physicalLocation.address && loc0.physicalLocation.address.fullyQualifiedName));
        if (fq && g.where.length < 30 && g.where.indexOf(fq) === -1) g.where.push(fq);
        var ms = ru.messageStrings && ru.messageStrings[(res.message && res.message.id) || 'issue'];
        if (ms && !g.text) g.text = ms.text.replace(/\{0\}/g, (res.message && res.message.arguments && res.message.arguments[0]) || '…');
        if (!g.fix && ru.properties && ru.properties.howToFix) g.fix = [].concat(ru.properties.howToFix).join(' ');
      });
      app.checker = Object.keys(groups).map(function (k) { return groups[k]; }).sort(function (a, b) { return b.count - a.count; });
    }
    var order = [];
    try { var es = jsyaml.load(r[3]) || {}; order = ((es.EditorState && es.EditorState.ScreensOrder) || []); } catch (e) {}
    return Promise.all(yamlFiles.map(function (k) { return s(k).then(function (t) { return [k, t]; }); })).then(function (list) {
      list.forEach(function (it) {
        var doc; try { doc = jsyaml.load(it[1]) || {}; } catch (e) { app.parseErrors = (app.parseErrors || 0) + 1; return; }
        if (doc.App) { var ap = doc.App.Properties || {}; app.formulas = Object.keys(ap).map(function (k) { return [k, String(ap[k]).replace(/^=/, '')]; }); }
        if (doc.Screens) Object.keys(doc.Screens).forEach(function (sn) {
          var sc = doc.Screens[sn] || {}, ctrls = [];
          (sc.Children || []).forEach(function (ch) { flattenControl(ch, sn, 1, ctrls); });
          app.screens.push({ name: sn, props: Object.keys(sc.Properties || {}).map(function (k) { return [k, String(sc.Properties[k]).replace(/^=/, '')]; }), controls: ctrls });
        });
        if (doc.ComponentDefinitions) Object.keys(doc.ComponentDefinitions).forEach(function (cn) {
          var cd = doc.ComponentDefinitions[cn] || {}, ctrls = [];
          (cd.Children || []).forEach(function (ch) { flattenControl(ch, cn, 1, ctrls); });
          var custom = cd.CustomProperties || {};
          app.components.push({ name: cn, description: cd.Description || '', props: Object.keys(cd.Properties || {}).map(function (k) { return [k, String(cd.Properties[k]).replace(/^=/, '')]; }),
            custom: Object.keys(custom).map(function (k) { var cp = custom[k] || {}; return [k, [cp.PropertyKind, cp.DataType, cp.Description].filter(Boolean).join(' · ') + (cp.Default ? ' = ' + String(cp.Default).replace(/^=/, '') : '')]; }),
            controls: ctrls });
        });
      });
      if (!yamlFiles.length) return legacyScreens(app, files);
    }).then(function () {
      var start = ((app.formulas.filter(function (f) { return f[0] === 'StartScreen'; })[0] || [])[1] || '').trim();
      app.screens.sort(function (a, b) {
        var ia = order.indexOf(a.name), ib = order.indexOf(b.name);
        if (a.name === start) return -1; if (b.name === start) return 1;
        return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib) || natural(a.name, b.name);
      });
      app.controlCount = app.screens.reduce(function (n, sc) { return n + sc.controls.length; }, 0);
    });
  });
}
function legacyScreens(app, files) {
  var ctl = Object.keys(files).filter(function (k) { return /^Controls\/.+\.json$/i.test(k); });
  return Promise.all(ctl.map(function (k) { return files[k].async('string'); })).then(function (list) {
    list.forEach(function (t) {
      var j = parseJson(t, {}), top = j.TopParent; if (!top) return;
      var ctrls = []; (top.Children || []).forEach(function (ch) { legacyControl(ch, top.Name, 1, ctrls); });
      var props = (top.Rules || []).map(function (r) { return [r.Property, r.InvariantScript]; });
      if (top.Template && /appinfo/i.test(top.Template.Name)) app.formulas = props;
      else app.screens.push({ name: top.Name, props: props, controls: ctrls });
    });
  });
}

/* ---------- Liens entre composants ---------- */
function linkAll(sol) {
  var flowsById = {}, flowsByName = {};
  sol.flows.forEach(function (f) { flowsById[f.id] = f; flowsByName[f.name.toLowerCase()] = f; f.usedByApps = []; f.calledBy = []; f.tables = []; f.envvars = []; f.childFlows = []; });
  var tables = {}; sol.tables.forEach(function (t) { tables[t.logical] = t; tables[(t.entitySet || '').toLowerCase()] = t; t.usedByApps = []; t.usedByFlows = []; });
  var envBySchema = {}; sol.envvars.forEach(function (e) { envBySchema[e.schema.toLowerCase()] = e; });
  var refs = {}; sol.connrefs.forEach(function (c) { refs[(c.logical || '').toLowerCase()] = c; });
  function addU(list, v) { if (v && list.indexOf(v) === -1) list.push(v); }
  sol.flows.forEach(function (f) {
    var raw = (f.raw || '').toLowerCase();
    (f.steps || []).forEach(function (st) {
      if (st.childFlow) { var cf = flowsById[st.childFlow]; if (cf) { addU(f.childFlows, cf.id); addU(cf.calledBy, f.id); } }
      st.details.forEach(function (d) {
        if (d[0] === 'entityName' || d[0] === 'entitySetName') { var tb = tables[String(d[1]).replace(/"/g, '').toLowerCase()]; if (tb) { addU(f.tables, tb.logical); addU(tb.usedByFlows, f.id); } }
      });
    });
    var re = /parameters\(\s*'([^']+)'\s*\)/g, m;
    while ((m = re.exec(raw))) {
      var key = m[1], par = /\(([^()]+)\)\s*$/.exec(key), schema = (par ? par[1] : key).trim();
      var ev = envBySchema[schema] || sol.envvars.filter(function (e) { return e.name.toLowerCase() === key.trim(); })[0];
      if (ev) { addU(f.envvars, ev.schema); addU(ev.usedBy, 'flow:' + f.id); }
    }
    (f.connections || []).forEach(function (c) { var cr = refs[(c.refLogical || '').toLowerCase()]; if (cr) addU(cr.usedBy, 'flow:' + f.id); });
  });
  sol.apps.forEach(function (a) {
    a.flows = []; a.tables = [];
    a.dataSources.forEach(function (d) {
      if (d.api === 'shared_logicflows') { var fl = flowsByName[(d.name || '').toLowerCase()] || sol.flows.filter(function (f) { return f.name.replace(/[^a-z0-9]/gi, '').toLowerCase() === (d.name || '').replace(/[^a-z0-9]/gi, '').toLowerCase(); })[0]; if (fl) { addU(a.flows, fl.id); addU(fl.usedByApps, a.id); } }
      if (d.cds && d.table) { var tb = tables[d.table.toLowerCase()]; if (tb) { addU(a.tables, tb.logical); addU(tb.usedByApps, a.id); } }
    });
    Object.keys(a.connRefs || {}).forEach(function (k) { var c = a.connRefs[k] || {}; var cr = sol.connrefs.filter(function (x) { return x.api === apiName(c.id || ''); })[0]; if (cr) addU(cr.usedBy, 'app:' + a.id); });
  });
}

/* ---------- 2. Contenu : blocs communs (page, PDF, Word) ---------- */
// Bloc : {t:'h', l, x, id} {t:'p', x} {t:'note', x, kind} {t:'kv', rows} {t:'table', head, rows, w, code} {t:'code', x} {t:'list', items}
// Cellule : texte, ou {x, href} pour un lien vers une autre page.
function lnk(x, href) { return { x: x, href: href }; }
function cellText(c) { return c && typeof c === 'object' ? String(c.x) : String(c == null ? '' : c); }
var ACTION_TYPES = {
  OpenApiConnection: ['Action de connecteur', 'Connector action'], ApiConnection: ['Action de connecteur', 'Connector action'], OpenApiConnectionWebhook: ['Déclencheur de connecteur', 'Connector trigger'],
  If: ['Condition', 'Condition'], Foreach: ['Appliquer à chacun', 'Apply to each'], Scope: ['Étendue', 'Scope'], Switch: ['Selon (switch)', 'Switch'], Until: ['Faire jusqu’à', 'Do until'],
  InitializeVariable: ['Initialiser une variable', 'Initialize variable'], SetVariable: ['Définir une variable', 'Set variable'], IncrementVariable: ['Incrémenter une variable', 'Increment variable'],
  DecrementVariable: ['Décrémenter une variable', 'Decrement variable'], AppendToArrayVariable: ['Ajouter à une variable tableau', 'Append to array variable'], AppendToStringVariable: ['Ajouter à une variable texte', 'Append to string variable'],
  Compose: ['Composer', 'Compose'], Response: ['Réponse à Power Apps / HTTP', 'Response to Power Apps / HTTP'], Http: ['Requête HTTP', 'HTTP request'], Workflow: ['Exécuter un flux enfant', 'Run a child flow'],
  Terminate: ['Terminer', 'Terminate'], Query: ['Filtrer un tableau', 'Filter array'], Select: ['Sélectionner', 'Select'], Table: ['Créer un tableau', 'Create table'], ParseJson: ['Analyser un JSON', 'Parse JSON'],
  Join: ['Joindre', 'Join'], Wait: ['Attendre', 'Delay'], Request: ['Déclencheur manuel / Power Apps / HTTP', 'Manual / Power Apps / HTTP trigger'], Recurrence: ['Récurrence (planifié)', 'Recurrence (scheduled)'],
  Expression: ['Expression', 'Expression'], JavaScriptCode: ['Code JavaScript', 'JavaScript code']
};
function actionType(t, kind) { var p = ACTION_TYPES[t]; return (p ? pick(p) : t) + (kind && t === 'Request' ? ' · ' + kind : ''); }
function triggerType(tr) { if (!tr) return '—'; if (/^(OpenApiConnection|ApiConnection)$/.test(tr.type)) return L('Déclencheur de connecteur (interrogation)', 'Connector trigger (polling)'); if (/Webhook$/.test(tr.type)) return L('Déclencheur de connecteur (événement)', 'Connector trigger (event)'); return actionType(tr.type, tr.kind); }
function connLabel(api) { return api ? prettyApi(api) : ''; }
var PRIV_LEVELS = { Basic: ['Utilisateur', 'User'], Local: ['Division', 'Business unit'], Deep: ['Division et sous-divisions', 'Parent: child BU'], Global: ['Organisation', 'Organization'] };
var OWNERSHIP = { UserOwned: ['Utilisateur ou équipe', 'User or team'], OrganizationOwned: ['Organisation', 'Organization'] };
var REQ = { none: ['Facultatif', 'Optional'], recommended: ['Recommandé', 'Recommended'], required: ['Obligatoire', 'Required'], systemrequired: ['Obligatoire (système)', 'System required'], applicationrequired: ['Obligatoire', 'Required'] };
var COL_TYPES = { nvarchar: ['Texte', 'Text'], ntext: ['Texte multiligne', 'Multiline text'], memo: ['Texte multiligne', 'Multiline text'], int: ['Nombre entier', 'Whole number'], bigint: ['Grand nombre entier', 'Big integer'],
  decimal: ['Nombre décimal', 'Decimal'], float: ['Nombre à virgule flottante', 'Float'], money: ['Devise', 'Currency'], bit: ['Oui/Non', 'Yes/No'], datetime: ['Date et heure', 'Date and time'],
  lookup: ['Recherche', 'Lookup'], customer: ['Client', 'Customer'], owner: ['Propriétaire', 'Owner'], picklist: ['Choix', 'Choice'], multiselectpicklist: ['Choix multiples', 'Choices'],
  state: ['État', 'Status'], status: ['Raison du statut', 'Status reason'], primarykey: ['Identifiant unique', 'Unique identifier'], uniqueidentifier: ['Identifiant unique', 'Unique identifier'],
  file: ['Fichier', 'File'], image: ['Image', 'Image'], virtual: ['Virtuel', 'Virtual'], partylist: ['Liste de participants', 'Party list'] };
var FORM_TYPES = { main: ['Principal', 'Main'], quick: ['Création rapide', 'Quick create'], quickCreate: ['Création rapide', 'Quick create'], card: ['Carte', 'Card'], mobile: ['Mobile', 'Mobile'] };
var DEFAULT_NAME = /^(Button|Label|TextInput|Text|Gallery|Icon|Image|Rectangle|Circle|Container|Form|DataCard|DataCardKey|DataCardValue|ErrorMessage|StarVisible|Dropdown|ComboBox|DatePicker|Toggle|Checkbox|Radio|Slider|HtmlText|Timer|Video|Audio|Camera|PenInput|Rating|Separator|Shape|GroupContainer|ButtonCanvas|TextCanvas|Table|Header|Badge|Spinner|Tab|Avatar)\d+$/i;

function solFlow(id) { return SOL.flows.filter(function (f) { return f.id === id; })[0]; }
function solApp(id) { return SOL.apps.filter(function (a) { return a.id === id; })[0]; }
function solTable(n) { return SOL.tables.filter(function (t) { return t.logical === n; })[0]; }
function flowLink(id) { var f = solFlow(id); return f ? lnk(f.name, 'flow:' + f.id) : id; }
function appLink(id) { var a = solApp(id); return a ? lnk(a.name, 'app:' + a.id) : id; }
function tableLink(n) { var t = solTable(n); return t ? lnk(t.name + ' (' + t.logical + ')', 'table:' + t.logical) : n; }
function usedByCell(list) { return list.map(function (u) { var p = u.split(':'); return p[0] === 'flow' ? flowLink(p.slice(1).join(':')) : appLink(p.slice(1).join(':')); }); }
function multi(cells) { return cells.length ? { multi: cells } : '—'; }
function flowsInScope() { return SOL.flows.filter(function (f) { return f.category === 5 || f.steps; }); }
function otherProcesses() { return SOL.flows.filter(function (f) { return !(f.category === 5 || f.steps); }); }
function customTables() { return SOL.tables.filter(function (t) { return t.custom; }); }

function docOverview() {
  var i = SOL.info, b = [];
  if (i.description) b.push({ t: 'p', x: i.description });
  b.push({ t: 'kv', rows: [
    [L('Nom', 'Name'), i.name], [L('Nom unique', 'Unique name'), i.uniqueName], [L('Version', 'Version'), i.version],
    [L('Type', 'Type'), i.managed ? L('Gérée', 'Managed') : L('Non gérée', 'Unmanaged')],
    [L('Éditeur', 'Publisher'), (i.publisher.name || i.publisher.uniqueName) + (i.publisher.prefix ? ' · ' + L('préfixe ', 'prefix ') + i.publisher.prefix : '')],
    [L('Généré le', 'Generated on'), new Date(SOL.generatedAt).toLocaleDateString(LANG === 'en' ? 'en-GB' : 'fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })]
  ] });
  var arch = architectureDiagram();
  if (arch) { b.push({ t: 'h', l: 2, x: L('Architecture de la solution', 'Solution architecture'), id: 'architecture' }); b.push(arch); }
  b.push({ t: 'h', l: 2, x: L('Contenu de la solution', 'Solution content'), id: 'content' });
  var counts = {}; SOL.components.forEach(function (c) { counts[c.type] = (counts[c.type] || 0) + 1; });
  b.push({ t: 'table', head: [L('Type de composant', 'Component type'), L('Nombre', 'Count')], w: [4, 1],
    rows: Object.keys(counts).sort(function (a, c) { return counts[c] - counts[a]; }).map(function (k) { return [pick(COMPONENT_TYPES[k]) || L('Type ', 'Type ') + k, String(counts[k])]; }) });
  if (SOL.apps.length) {
    b.push({ t: 'h', l: 2, x: L('Applications canvas', 'Canvas apps'), id: 'apps' });
    b.push({ t: 'table', head: [L('Application', 'App'), L('Écrans', 'Screens'), L('Contrôles', 'Controls'), L('Sources de données', 'Data sources'), L('Flux appelés', 'Flows called')], w: [4, 1, 1, 1, 1],
      rows: SOL.apps.map(function (a) { return [lnk(a.name, 'app:' + a.id), String(a.screens.length), String(a.controlCount || 0), String(appSources(a).length), String((a.flows || []).length)]; }) });
  }
  var fl = flowsInScope();
  if (fl.length) {
    b.push({ t: 'h', l: 2, x: L('Flux cloud', 'Cloud flows'), id: 'flows' });
    b.push({ t: 'table', head: [L('Flux', 'Flow'), L('État', 'State'), L('Déclencheur', 'Trigger'), L('Étapes', 'Steps'), L('Connecteurs', 'Connectors')], w: [4, 1, 2.5, 1, 3],
      rows: fl.map(function (f) { return [lnk(f.name, 'flow:' + f.id), f.state === 'on' ? L('Activé', 'On') : L('Désactivé', 'Off'), f.trigger ? triggerType(f.trigger) : '—', String((f.steps || []).length), flowConnectors(f).map(connLabel).join(', ') || '—']; }) });
  }
  var op = otherProcesses();
  if (op.length) {
    b.push({ t: 'h', l: 2, x: L('Autres processus', 'Other processes'), id: 'processes' });
    b.push({ t: 'table', head: [L('Nom', 'Name'), L('Type', 'Type'), L('État', 'State')], w: [4, 3, 1], rows: op.map(function (f) { return [f.name, pick(WF_CATEGORY[f.category]) || String(f.category), f.state === 'on' ? L('Activé', 'On') : L('Désactivé', 'Off')]; }) });
  }
  var ct = customTables();
  if (ct.length) {
    b.push({ t: 'h', l: 2, x: L('Tables Dataverse', 'Dataverse tables'), id: 'tables' });
    b.push({ t: 'table', head: [L('Table', 'Table'), L('Nom logique', 'Logical name'), L('Colonnes personnalisées', 'Custom columns'), L('Utilisée par', 'Used by')], w: [3, 3, 1.5, 3],
      rows: ct.map(function (t) { return [lnk(t.name, 'table:' + t.logical), t.logical, String(t.columns.filter(function (c) { return c.custom; }).length), multi(t.usedByApps.map(appLink).concat(t.usedByFlows.map(flowLink)))]; }) });
  }
  var cats = dataSourceCategories();
  if (cats.length) {
    b.push({ t: 'h', l: 2, x: L('Sources de données et connecteurs', 'Data sources and connectors'), id: 'sources' });
    b.push({ t: 'table', head: [L('Catégorie', 'Category'), L('Utilisée par', 'Used by')], w: [2, 5],
      rows: cats.map(function (c) { return [T(c.cat), multi(uniqLinks(c.items.map(function (it) { return lnk(it.owner, it.href); })))]; }) });
  }
  if (SOL.webresources.length) { b.push({ t: 'h', l: 2, x: L('Ressources web', 'Web resources'), id: 'webresources' }); b.push({ t: 'list', items: SOL.webresources }); }
  if (SOL.missing && SOL.missing.length) {
    b.push({ t: 'h', l: 2, x: L('Dépendances manquantes', 'Missing dependencies'), id: 'missing' });
    b.push({ t: 'note', kind: 'warn', x: L('Ces composants doivent exister dans l’environnement cible avant l’import. Ceux de la plateforme Microsoft y sont normalement déjà présents.', 'These components must exist in the target environment before import. Microsoft platform ones are normally already there.') });
    b.push({ t: 'table', head: [L('Composant', 'Component'), L('Type', 'Type'), L('Solution d’origine', 'Source solution'), L('Requis par', 'Required by')], w: [3, 1.6, 2.4, 3], small: true,
      rows: SOL.missing.map(function (m) { return [(m.name || m.schema) + (m.schema && m.name && m.schema !== m.name ? ' (' + m.schema + ')' : ''), pick(COMPONENT_TYPES[m.type]) || String(m.type), m.solution + (m.platform ? L(' — plateforme', ' — platform') : ''), m.by.join(', ') || '—']; }) });
  }
  return { title: L('Vue d’ensemble de la solution', 'Solution overview'), blocks: b };
}
function uniqLinks(list) { var seen = {}; return list.filter(function (l) { var k = cellText(l); if (seen[k]) return false; seen[k] = 1; return true; }); }
function flowConnectors(f) {
  var s = []; (f.connections || []).forEach(function (c) { if (s.indexOf(c.api) === -1) s.push(c.api); });
  if (f.trigger && f.trigger.connector && s.indexOf(f.trigger.connector) === -1) s.push(f.trigger.connector);
  (f.steps || []).forEach(function (st) { if (st.connector && s.indexOf(st.connector) === -1) s.push(st.connector); });
  return s;
}
function appSources(a) { return a.dataSources.filter(function (d) { return d.type !== 'OptionSetInfo' && d.type !== 'ViewInfo'; }); }
function dsCategory(d) { return classifyDataSource({ type: d.type, apis: d.api ? [d.api] : [], cds: d.cds }); }
function dataSourceCategories() {
  var cats = {};
  function add(cat, owner, href, what) { (cats[cat] = cats[cat] || []).push({ owner: owner, href: href, what: what }); }
  SOL.apps.forEach(function (a) { appSources(a).forEach(function (d) { add(dsCategory(d), a.name, 'app:' + a.id + '#sources', d.display || d.name); }); });
  flowsInScope().forEach(function (f) { flowConnectors(f).forEach(function (api) { add(prettyApi(api), f.name, 'flow:' + f.id, api); }); });
  return Object.keys(cats).map(function (c) { return { cat: c, items: cats[c] }; }).sort(function (a, b) { return b.items.length - a.items.length || natural(a.cat, b.cat); });
}

function docEnvVars() {
  return { title: L('Variables d’environnement', 'Environment variables'), blocks: SOL.envvars.length ? [{ t: 'table',
    head: [L('Nom', 'Name'), L('Nom de schéma', 'Schema name'), L('Type', 'Type'), L('Valeur par défaut', 'Default value'), L('Valeur actuelle', 'Current value'), L('Utilisée par', 'Used by')], w: [2.5, 3, 1.5, 2.5, 2, 2.5], code: [3, 4],
    rows: SOL.envvars.slice().sort(function (a, c) { return natural(a.name, c.name); }).map(function (e) {
      var type = pick(ENV_TYPES[e.type]) || e.type; if (e.api) type += ' · ' + connLabel(e.api) + (e.parameterKey ? ' (' + e.parameterKey + ')' : '');
      return [e.name + (e.required ? ' *' : ''), e.schema, type, e.type === '100000005' ? L('(secret)', '(secret)') : (e.defaultValue || '—'), e.currentValue || '—', multi(usedByCell(e.usedBy))];
    }) }, { t: 'p', x: L('* obligatoire. La valeur actuelle n’est présente que si elle a été incluse dans l’export.', '* required. The current value is only present if it was included in the export.') }] : [{ t: 'p', x: L('Aucune variable d’environnement.', 'No environment variables.') }] };
}
function docConnRefs() {
  return { title: L('Références de connexion', 'Connection references'), blocks: SOL.connrefs.length ? [{ t: 'table', head: [L('Nom', 'Name'), L('Nom logique', 'Logical name'), L('Connecteur', 'Connector'), L('Utilisée par', 'Used by')], w: [2.5, 3, 2, 3],
    rows: SOL.connrefs.slice().sort(function (a, c) { return natural(a.name, c.name); }).map(function (c) { return [c.name, c.logical, connLabel(c.api), multi(usedByCell(c.usedBy))]; }) }] : [{ t: 'p', x: L('Aucune référence de connexion.', 'No connection references.') }] };
}
function docRoles() {
  var b = [], tabs = customTables();
  var ops = [['create', L('Créer', 'Create')], ['read', L('Lire', 'Read')], ['write', L('Écrire', 'Write')], ['delete', L('Supprimer', 'Delete')], ['append', L('Ajouter', 'Append')], ['appendto', L('Ajouter à', 'Append to')], ['assign', L('Attribuer', 'Assign')], ['share', L('Partager', 'Share')]];
  SOL.roles.forEach(function (r, i) {
    b.push({ t: 'h', l: 2, x: r.name, id: 'role-' + i });
    if (r.description) b.push({ t: 'p', x: r.description });
    b.push({ t: 'p', x: r.count + L(' privilèges au total.', ' privileges in total.') });
    var rows = tabs.map(function (t) {
      return [t.name].concat(ops.map(function (o) { var lv = r.privileges['prv' + o[0] + t.schema.toLowerCase()] || r.privileges['prv' + o[0] + t.logical]; return lv ? pick(PRIV_LEVELS[lv]) || lv : '—'; }));
    }).filter(function (row) { return row.slice(1).some(function (c) { return c !== '—'; }); });
    if (rows.length) b.push({ t: 'table', head: [L('Table', 'Table')].concat(ops.map(function (o) { return o[1]; })), w: [3, 1, 1, 1, 1, 1, 1, 1, 1], rows: rows, small: true });
  });
  if (!SOL.roles.length) b.push({ t: 'p', x: L('Aucun rôle de sécurité.', 'No security roles.') });
  return { title: L('Rôles de sécurité', 'Security roles'), blocks: b };
}
function docChoices() {
  var b = [];
  SOL.choices.forEach(function (c, i) {
    b.push({ t: 'h', l: 2, x: c.label + ' (' + c.name + ')', id: 'choice-' + i });
    if (c.description) b.push({ t: 'p', x: c.description });
    b.push({ t: 'table', head: [L('Valeur', 'Value'), L('Libellé', 'Label')], w: [1, 4], rows: c.options.map(function (o) { return [o.value, o.label]; }) });
  });
  if (!SOL.choices.length) b.push({ t: 'p', x: L('Aucun choix global.', 'No global choices.') });
  return { title: L('Choix (option sets globaux)', 'Choices (global option sets)'), blocks: b };
}
function docAI() {
  return { title: L('Modèles IA et autres composants', 'AI models and other components'), blocks: [
    { t: 'table', head: [L('Nom', 'Name'), L('État', 'State')], w: [4, 1], rows: SOL.aimodels.map(function (m) { return [m.name, m.active ? L('Actif', 'Active') : L('Inactif', 'Inactive')]; }) }
  ].concat(SOL.mdas.length ? [{ t: 'h', l: 2, x: L('Applications pilotées par modèle', 'Model-driven apps'), id: 'mda' }, { t: 'table', head: [L('Nom', 'Name'), L('Nom unique', 'Unique name'), L('Composants', 'Components')], w: [3, 3, 1], rows: SOL.mdas.map(function (m) { return [m.name, m.id, String(m.components.length)]; }) }] : []) };
}

function docFlow(f, opt) {
  opt = opt || {};
  var b = [], steps = f.steps || [];
  if (f.description) b.push({ t: 'p', x: f.description });
  b.push({ t: 'kv', rows: [
    [L('Nom', 'Name'), f.name], [L('Type', 'Type'), pick(WF_CATEGORY[f.category]) || ''], [L('État', 'State'), f.state === 'on' ? L('Activé', 'On') : L('Désactivé', 'Off')],
    [L('Déclencheur', 'Trigger'), f.trigger ? triggerType(f.trigger) + (f.trigger.connector ? ' · ' + connLabel(f.trigger.connector) : '') : '—'],
    [L('Nombre d’étapes', 'Number of steps'), String(steps.length)],
    [L('Connecteurs', 'Connectors'), flowConnectors(f).map(connLabel).join(', ') || '—'],
    [L('Appelé par', 'Called by'), multi((f.usedByApps || []).map(appLink).concat((f.calledBy || []).map(flowLink)))],
    [L('Flux enfants appelés', 'Child flows called'), multi((f.childFlows || []).map(flowLink))],
    [L('Tables Dataverse', 'Dataverse tables'), multi((f.tables || []).map(tableLink))],
    [L('Variables d’environnement', 'Environment variables'), (f.envvars || []).join(', ') || '—']
  ] });
  if (f.connections && f.connections.length) {
    b.push({ t: 'h', l: 2, x: L('Connexions', 'Connections'), id: 'connections' });
    b.push({ t: 'table', head: [L('Connecteur', 'Connector'), L('Référence de connexion', 'Connection reference'), L('Exécution', 'Runs as')], w: [2, 3, 1.5],
      rows: f.connections.map(function (c) { return [connLabel(c.api), c.refLogical || L('(connexion directe, pas de référence)', '(direct connection, no reference)'), c.runtime === 'invoker' ? L('Utilisateur qui lance', 'Invoking user') : (c.runtime === 'embedded' ? L('Propriétaire du flux', 'Flow owner') : (c.runtime || '—'))]; }) });
  }
  if (f.trigger) {
    b.push({ t: 'h', l: 2, x: L('Déclencheur', 'Trigger'), id: 'trigger' });
    b.push({ t: 'kv', rows: [[L('Nom', 'Name'), f.trigger.name], [L('Type', 'Type'), triggerType(f.trigger)]].concat(f.trigger.connector ? [[L('Connecteur', 'Connector'), connLabel(f.trigger.connector) + (f.trigger.operation ? ' · ' + f.trigger.operation : '')]] : []).concat(f.trigger.details.map(function (d) { return [d[0], { code: d[1] }]; })) });
  }
  if (steps.length) {
    b.push({ t: 'h', l: 2, x: L('Schéma du flux', 'Flow diagram'), id: 'diagram' });
    b.push(flowDiagram(f));
    b.push({ t: 'h', l: 2, x: L('Enchaînement des étapes', 'Step sequence'), id: 'steps' });
    b.push({ t: 'table', head: ['#', L('Étape', 'Step'), L('Type', 'Type'), L('Connecteur · opération', 'Connector · operation'), L('Exécutée après', 'Runs after')], w: [0.5, 4, 2, 3, 2.5], small: true,
      rows: steps.map(function (s, i) { return [{ x: String(i + 1), num: true }, { x: s.name, indent: s.depth, branch: s.branch }, actionType(s.type, s.kind), s.connector ? connLabel(s.connector) + (s.operation ? ' · ' + s.operation : '') : '—', s.runAfter ? (s.errorHandling ? '⚠ ' : '') + s.runAfter : L('début du bloc', 'start of block')]; }) });
    if (steps.some(function (s) { return s.errorHandling; })) b.push({ t: 'p', x: L('⚠ : étape exécutée selon un autre résultat que « réussie » (gestion des erreurs).', '⚠: step runs on a result other than “succeeded” (error handling).') });
    if (opt.detail !== false) {
      b.push({ t: 'h', l: 2, x: L('Détail des étapes', 'Step details'), id: 'details' });
      steps.forEach(function (s, i) {
        b.push({ t: 'h', l: 3, x: (i + 1) + '. ' + s.name, id: 'step-' + (i + 1) });
        if (s.description) b.push({ t: 'p', x: s.description });
        var rows = [[L('Type', 'Type'), actionType(s.type, s.kind)]];
        if (s.branch) rows.push([L('Branche', 'Branch'), s.branch]);
        if (s.connector) rows.push([L('Connecteur', 'Connector'), connLabel(s.connector) + (s.operation ? ' · ' + s.operation : '')]);
        if (s.runAfter) rows.push([L('Exécutée après', 'Runs after'), s.runAfter]);
        if (s.settings) rows.push([L('Paramètres d’exécution', 'Run settings'), s.settings]);
        s.details.forEach(function (d) { rows.push([d[0], { code: d[1] }]); });
        b.push({ t: 'kv', rows: rows });
      });
    }
  }
  return { title: f.name, blocks: b };
}

function docApp(a) {
  var b = [];
  if (a.description) b.push({ t: 'p', x: a.description });
  b.push({ t: 'kv', rows: [
    [L('Nom', 'Name'), a.name], [L('Nom technique', 'Technical name'), a.id], [L('Format', 'Format'), (a.width && a.height ? a.width + ' × ' + a.height : '—') + (a.layout ? ' · ' + a.layout : '')],
    [L('Écrans', 'Screens'), String(a.screens.length)], [L('Contrôles', 'Controls'), String(a.controlCount || 0)], [L('Composants', 'Components'), String(a.components.length)],
    [L('Version de Power Apps', 'Power Apps version'), a.clientVersion || '—'], [L('Dernière publication', 'Last published'), a.appVersion ? a.appVersion.replace('T', ' ').replace('Z', ' UTC') : '—'],
    [L('Flux appelés', 'Flows called'), multi((a.flows || []).map(flowLink))], [L('Tables Dataverse', 'Dataverse tables'), multi((a.tables || []).map(tableLink))]
  ] });
  var src = appSources(a);
  b.push({ t: 'h', l: 2, x: L('Sources de données', 'Data sources'), id: 'sources' });
  b.push({ t: 'table', head: [L('Catégorie', 'Category'), L('Nom', 'Name'), L('Table / liste / API', 'Table / list / API')], w: [2, 3, 3],
    rows: src.map(function (d) { var cat = dsCategory(d); var tb = d.cds && solTable((d.table || '').toLowerCase()); return [T(cat), d.display || d.name, tb ? tableLink(tb.logical) : (d.table || d.dataset || d.api || '—')]; }).sort(function (x, y) { return natural(x[0] + x[1], y[0] + y[1]); }) });
  var choices = a.dataSources.filter(function (d) { return d.type === 'OptionSetInfo' || d.type === 'ViewInfo'; }).length;
  if (choices) b.push({ t: 'p', x: choices + L(' choix et vues Dataverse utilisés en plus (non détaillés).', ' additional Dataverse choices and views used (not detailed).') });
  if (a.formulas.length) {
    b.push({ t: 'h', l: 2, x: L('Propriétés et formules de l’application', 'App properties and formulas'), id: 'formulas' });
    b.push({ t: 'table', head: [L('Propriété', 'Property'), L('Formule', 'Formula')], w: [1.3, 5], code: [1], rows: a.formulas.map(function (p) { return [p[0], p[1]]; }) });
  }
  b.push({ t: 'h', l: 2, x: L('Écrans', 'Screens'), id: 'screens' });
  b.push({ t: 'table', head: [L('Écran', 'Screen'), L('Contrôles', 'Controls'), L('Formules', 'Formulas')], w: [4, 1, 1],
    rows: a.screens.map(function (s) { return [lnk(s.name, 'screen:' + a.id + ':' + s.name), String(s.controls.length), String(s.props.length + s.controls.reduce(function (n, c) { return n + c.props.length; }, 0))]; }) });
  var nav = screenNavigation(a);
  if (nav) { b.push({ t: 'h', l: 2, x: L('Navigation entre écrans', 'Screen navigation'), id: 'navigation' }); b.push(nav); }
  if (a.components.length) {
    b.push({ t: 'h', l: 2, x: L('Composants', 'Components'), id: 'components' });
    a.components.forEach(function (c, i) {
      b.push({ t: 'h', l: 3, x: c.name, id: 'comp-' + i });
      if (c.description) b.push({ t: 'p', x: c.description });
      if (c.custom.length) b.push({ t: 'table', head: [L('Propriété personnalisée', 'Custom property'), L('Définition', 'Definition')], w: [2, 5], code: [1], rows: c.custom });
      if (c.controls.length) b.push({ t: 'p', x: c.controls.length + L(' contrôles : ', ' controls: ') + c.controls.map(function (x) { return x.name; }).join(', ') });
    });
  }
  if (a.checker && a.checker.length) {
    b.push({ t: 'h', l: 2, x: L('Vérificateur d’application (App Checker)', 'App Checker'), id: 'checker' });
    b.push({ t: 'p', x: L('Résultats enregistrés par Power Apps Studio lors de la dernière publication.', 'Results saved by Power Apps Studio at the last publish.') });
    b.push({ t: 'table', head: [L('Règle', 'Rule'), L('Niveau', 'Level'), L('Nb', 'Count'), L('Description', 'Description'), L('Exemples d’emplacements', 'Example locations')], w: [2.2, 1, 0.7, 4, 3], small: true,
      rows: a.checker.map(function (g) { return [g.id, g.level || '—', String(g.count), g.text + (g.fix ? ' — ' + g.fix : ''), g.where.slice(0, 5).join(', ') + (g.where.length > 5 ? '…' : '')]; }) });
  }
  return { title: a.name, blocks: b };
}
function docScreen(a, s) {
  var b = [];
  b.push({ t: 'p', x: L('Écran de l’application ', 'Screen of app ') + a.name + ' · ' + s.controls.length + L(' contrôles.', ' controls.') });
  if (s.props.length) {
    b.push({ t: 'h', l: 2, x: L('Propriétés de l’écran', 'Screen properties'), id: 'props' });
    b.push({ t: 'table', head: [L('Propriété', 'Property'), L('Formule', 'Formula')], w: [1.3, 5], code: [1], rows: s.props });
  }
  if (s.controls.length) {
    b.push({ t: 'h', l: 2, x: L('Arborescence des contrôles', 'Control tree'), id: 'tree' });
    b.push({ t: 'table', head: [L('Contrôle', 'Control'), L('Type', 'Type'), L('Variante', 'Variant'), L('Formules', 'Formulas')], w: [4, 2.5, 1.5, 1], small: true,
      rows: s.controls.map(function (c) { return [{ x: c.name, indent: c.depth - 1 }, c.type + (c.component ? ' · ' + c.component : ''), c.variant || '', String(c.props.length)]; }) });
    b.push({ t: 'h', l: 2, x: L('Formules des contrôles', 'Control formulas'), id: 'formulas' });
    b.push({ t: 'p', x: L('Seules les propriétés modifiées par rapport aux valeurs par défaut sont enregistrées par Power Apps et donc listées.', 'Only properties changed from their default values are saved by Power Apps, so only those are listed.') });
    s.controls.filter(function (c) { return c.props.length; }).forEach(function (c) {
      b.push({ t: 'h', l: 3, x: c.name + ' (' + c.type + ')', id: 'ctl-' + c.name });
      b.push({ t: 'table', head: [L('Propriété', 'Property'), L('Formule', 'Formula')], w: [1.3, 5], code: [1], rows: c.props });
    });
  }
  return { title: s.name, blocks: b };
}
function docTable(t, opt) {
  opt = opt || {};
  var b = [];
  if (t.description) b.push({ t: 'p', x: t.description });
  b.push({ t: 'kv', rows: [
    [L('Nom affiché', 'Display name'), t.name + (t.plural ? ' / ' + t.plural : '')], [L('Nom logique', 'Logical name'), t.logical], [L('Nom de schéma', 'Schema name'), t.schema],
    [L('Nom du jeu d’entités (API)', 'Entity set name (API)'), t.entitySet || '—'], [L('Propriété des lignes', 'Record ownership'), pick(OWNERSHIP[t.ownership]) || t.ownership || '—'],
    [L('Audit', 'Auditing'), t.audit ? L('Activé', 'On') : L('Désactivé', 'Off')], [L('Utilisée par', 'Used by'), multi((t.usedByApps || []).map(appLink).concat((t.usedByFlows || []).map(flowLink)))]
  ] });
  var nb = tableNeighborhood(t);
  if (nb) { b.push({ t: 'h', l: 2, x: L('Schéma des relations', 'Relationship diagram'), id: 'diagram' }); b.push(nb); }
  var cols = t.columns.filter(function (c) { return opt.system || c.custom || /^(statecode|statuscode)$/.test(c.logical) || c.logical === t.logical + 'id' || c.logical === (t.logical.split('_')[0] + '_name'); });
  cols.sort(function (x, y) { return (y.custom - x.custom) || natural(x.name || x.logical, y.name || y.logical); });
  b.push({ t: 'h', l: 2, x: L('Colonnes', 'Columns'), id: 'columns' });
  b.push({ t: 'table', head: [L('Nom affiché', 'Display name'), L('Nom logique', 'Logical name'), L('Type', 'Type'), L('Obligatoire', 'Requirement'), L('Détails', 'Details')], w: [2.5, 2.5, 1.6, 1.4, 4], small: true,
    rows: cols.map(function (c) {
      var det = [];
      if (c.maxLength) det.push(L('longueur max. ', 'max length ') + c.maxLength);
      if (c.format && c.format !== 'text') det.push(c.format);
      if (c.min || c.max) det.push((c.min || '…') + ' → ' + (c.max || '…'));
      if (c.autoNumber) det.push(L('numérotation auto ', 'autonumber ') + c.autoNumber);
      if (c.formula) det.push(L('colonne calculée (Power Fx)', 'formula column (Power Fx)'));
      if (c.globalOptionSet) det.push(L('choix global ', 'global choice ') + c.globalOptionSet);
      else if (c.options && c.options.length && !/^(state|status)$/.test(c.type)) det.push(c.options.map(function (o) { return o.value + ' = ' + o.label; }).join(' ; '));
      if (c.secured) det.push(L('sécurité au niveau colonne', 'column-level security'));
      if (c.description) det.push(c.description);
      return [c.name || c.logical, c.logical, pick(COL_TYPES[c.type]) || c.type, pick(REQ[c.required]) || c.required, det.join(' · ')];
    }) });
  if (!opt.system) b.push({ t: 'p', x: (t.columns.length - cols.length) + L(' colonnes système non listées.', ' system columns not listed.') });
  var rels = t.relationships.filter(function (r) { return opt.system || r.custom; });
  if (rels.length) {
    b.push({ t: 'h', l: 2, x: L('Relations', 'Relationships'), id: 'relationships' });
    b.push({ t: 'table', head: [L('Relation', 'Relationship'), L('Type', 'Type'), L('Table liée', 'Related table'), L('Colonne de recherche', 'Lookup column'), L('Suppression', 'Delete')], w: [3, 1.5, 2.5, 2.5, 1.5], small: true,
      rows: rels.map(function (r) {
        var other = r.type === 'ManyToMany' ? (r.first === t.logical ? r.second : r.first) : (r.referencing === t.logical ? r.referenced : r.referencing);
        var dir = r.type === 'ManyToMany' ? 'N:N' : (r.referencing === t.logical ? 'N:1' : '1:N');
        return [r.name, dir, solTable(other) ? tableLink(other) : other, r.attribute || r.intersect || '—', r.cascadeDelete || '—'];
      }) });
  }
  if (t.forms.length) {
    b.push({ t: 'h', l: 2, x: L('Formulaires', 'Forms'), id: 'forms' });
    t.forms.forEach(function (fm, i) {
      b.push({ t: 'h', l: 3, x: fm.name + ' (' + (pick(FORM_TYPES[fm.type]) || fm.type) + ')' + (fm.isDefault ? L(' — par défaut', ' — default') : ''), id: 'form-' + i });
      var rows = [];
      fm.tabs.forEach(function (tb) { tb.sections.forEach(function (sec) { if (sec.fields.length) rows.push([tb.name || '—', sec.name || '—', sec.fields.join(', ')]); }); });
      if (rows.length) b.push({ t: 'table', head: [L('Onglet', 'Tab'), L('Section', 'Section'), L('Champs', 'Fields')], w: [1.5, 1.5, 5], small: true, rows: rows });
    });
  }
  var views = t.views.filter(function (v) { return v.name; });
  if (views.length) {
    b.push({ t: 'h', l: 2, x: L('Vues', 'Views'), id: 'views' });
    b.push({ t: 'table', head: [L('Vue', 'View'), L('Colonnes', 'Columns'), L('Filtres', 'Filters')], w: [2.5, 4, 3], small: true,
      rows: views.map(function (v) { return [v.name + (v.isDefault ? L(' (par défaut)', ' (default)') : ''), v.columns.join(', ') || '—', v.filters.join(' ; ') || '—']; }) });
  }
  return { title: t.name + ' (' + t.logical + ')', blocks: b };
}

function docModel() {
  var tabs = customTables(), b = [];
  b.push({ t: 'p', x: tabs.length + L(' tables personnalisées. Chaque boîte montre la colonne principale et les colonnes de recherche ; les flèches vont vers la table référencée.', ' custom tables. Each box shows the primary column and lookup columns; arrows point to the referenced table.') });
  var d = modelDiagram(tabs); if (d) b.push(d);
  var rels = tableRels(tabs);
  if (rels.length) b.push({ t: 'table', head: [L('Table', 'Table'), L('Colonne de recherche', 'Lookup column'), L('Table référencée', 'Referenced table')], w: [3, 2.5, 3], small: true,
    rows: rels.map(function (r) { return [tableLink(r.from), r.nn ? 'N:N' : r.attr, tableLink(r.to)]; }) });
  return { title: L('Modèle de données Dataverse', 'Dataverse data model'), blocks: b };
}

/* ---------- Contrôle qualité ---------- */
function qualityItems() {
  var out = [];
  function add(level, subject, href, text, fix) { out.push({ level: level, subject: subject, href: href, text: text, fix: fix }); }
  var H = L('Élevé', 'High'), M = L('Moyen', 'Medium'), I = L('Info', 'Info');
  flowsInScope().forEach(function (f) {
    var h = 'flow:' + f.id;
    if (f.state !== 'on') add(I, f.name, h, L('Flux désactivé dans l’export.', 'Flow is turned off in the export.'), L('Vérifier s’il est encore utile ou le retirer de la solution.', 'Check whether it is still needed, or remove it from the solution.'));
    if (/^(copie de|copy of)|\bcopie\b|\[test\]|\btest\b|sauvegarde|backup/i.test(f.name)) add(M, f.name, h, L('Nom évoquant une copie, une sauvegarde ou un test.', 'Name suggests a copy, backup or test.'), L('Supprimer les copies de travail avant le déploiement.', 'Remove working copies before deployment.'));
    if (!f.description) add(I, f.name, h, L('Aucune description.', 'No description.'), L('Ajouter une description fonctionnelle dans les détails du flux.', 'Add a functional description in the flow details.'));
    (f.connections || []).forEach(function (c) { if (!c.refLogical) add(H, f.name, h, L('Connexion ', 'Connection ') + connLabel(c.api) + L(' sans référence de connexion.', ' without a connection reference.'), L('Utiliser une référence de connexion pour faciliter le déploiement entre environnements.', 'Use a connection reference to ease deployment across environments.')); });
    var steps = f.steps || [];
    if (steps.length >= 8 && !steps.some(function (s) { return s.errorHandling; })) add(M, f.name, h, steps.length + L(' étapes sans gestion des erreurs (aucune étape « en cas d’échec »).', ' steps with no error handling (no “run after failure” step).'), L('Regrouper les actions dans une étendue Try / Catch et notifier en cas d’échec.', 'Group actions in a Try / Catch scope and notify on failure.'));
    if (steps.some(function (s) { return /résultat statique|static result/.test(s.settings || ''); })) add(H, f.name, h, L('Résultat statique activé sur une étape (mode test).', 'Static result enabled on a step (testing mode).'), L('Désactiver les résultats statiques avant la mise en production.', 'Turn off static results before going live.'));
    var hard = steps.filter(function (s) { return /https:\/\/[a-z0-9-]+\.sharepoint\.com/i.test(s.text || ''); });
    if (hard.length) add(M, f.name, h, hard.length + L(' étape(s) avec une adresse SharePoint écrite en dur.', ' step(s) with a hard-coded SharePoint address.'), L('Remplacer par une variable d’environnement.', 'Use an environment variable instead.'));
    if (steps.some(function (s) { return s.type === 'Http'; })) add(I, f.name, h, L('Appel HTTP direct.', 'Direct HTTP call.'), L('Vérifier l’authentification et la gestion des secrets.', 'Check authentication and secret handling.'));
  });
  SOL.envvars.forEach(function (e) { if (!e.defaultValue && !e.currentValue) add(M, e.name, 'envvars', L('Variable sans valeur par défaut ni valeur actuelle.', 'Variable with no default or current value.'), L('Prévoir une valeur dans chaque environnement cible.', 'Provide a value in each target environment.')); });
  SOL.connrefs.forEach(function (c) { if (!c.usedBy.length) add(I, c.name, 'connrefs', L('Référence de connexion non utilisée par les flux et applications analysés.', 'Connection reference not used by the analysed flows and apps.'), L('La retirer si elle n’est plus utile.', 'Remove it if it is no longer needed.')); });
  SOL.apps.forEach(function (a) {
    var h = 'app:' + a.id;
    var def = 0; a.screens.forEach(function (s) { s.controls.forEach(function (c) { if (DEFAULT_NAME.test(c.name)) def++; }); });
    if (def) add(I, a.name, h, def + L(' contrôles ont encore leur nom par défaut (Button1, Label3…).', ' controls still have their default name (Button1, Label3…).'), L('Renommer les contrôles pour faciliter la maintenance.', 'Rename controls to ease maintenance.'));
    var dele = (a.checker || []).filter(function (g) { return /delegation|RemoteExecution/i.test(g.id); }).reduce(function (n, g) { return n + g.count; }, 0);
    if (dele) add(H, a.name, h + '#checker', dele + L(' avertissement(s) de délégation.', ' delegation warning(s).'), L('Revoir ces formules pour qu’elles fonctionnent au-delà de 500 / 2 000 lignes.', 'Review these formulas so they work beyond 500 / 2,000 rows.'));
    var errs = (a.checker || []).filter(function (g) { return /^(error|critical|high)$/i.test(g.level) && !/delegation|RemoteExecution|^acc-/i.test(g.id); }).reduce(function (n, g) { return n + g.count; }, 0);
    if (errs) add(H, a.name, h + '#checker', errs + L(' erreur(s) signalée(s) par le vérificateur.', ' error(s) reported by App Checker.'), L('Corriger ces erreurs dans Power Apps Studio.', 'Fix these errors in Power Apps Studio.'));
    var acc = (a.checker || []).filter(function (g) { return /^acc-/.test(g.id); }).reduce(function (n, g) { return n + g.count; }, 0);
    if (acc) add(I, a.name, h + '#checker', acc + L(' remarques d’accessibilité.', ' accessibility remarks.'), L('Voir le détail du vérificateur d’application.', 'See the App Checker details.'));
    a.screens.forEach(function (s) { if (s.controls.length > 300) add(M, a.name + ' › ' + s.name, 'screen:' + a.id + ':' + s.name, s.controls.length + L(' contrôles sur l’écran.', ' controls on the screen.'), L('Alléger l’écran (composants, galeries) pour améliorer les performances.', 'Simplify the screen (components, galleries) for performance.')); });
  });
  customTables().forEach(function (t) {
    var nodesc = t.columns.filter(function (c) { return c.custom && !c.description; }).length;
    if (nodesc) add(I, t.name, 'table:' + t.logical, nodesc + L(' colonne(s) personnalisée(s) sans description.', ' custom column(s) with no description.'), L('Documenter les colonnes dans Dataverse.', 'Document the columns in Dataverse.'));
  });
  (SOL.missing || []).forEach(function (m) { if (!m.platform) add(H, (m.name || m.schema) + ' (' + m.solution + ')', 'overview#missing', L('Dépendance manquante, requise par ', 'Missing dependency, required by ') + (m.by.join(', ') || '—') + '.', L('Installer cette solution dans l’environnement cible avant l’import.', 'Install this solution in the target environment before import.')); });
  var order = {}; order[H] = 0; order[M] = 1; order[I] = 2;
  return out.sort(function (x, y) { return order[x.level] - order[y.level] || natural(x.subject, y.subject); });
}
function docQuality() {
  var items = qualityItems(), b = [];
  var H = L('Élevé', 'High'), M = L('Moyen', 'Medium');
  b.push({ t: 'p', x: L('Points relevés automatiquement à partir de l’export. Ils ne remplacent pas une revue, mais aident à la préparer.', 'Points found automatically in the export. They do not replace a review, but help prepare one.') });
  b.push({ t: 'kv', rows: [[L('Priorité élevée', 'High priority'), String(items.filter(function (i) { return i.level === H; }).length)], [L('Priorité moyenne', 'Medium priority'), String(items.filter(function (i) { return i.level === M; }).length)], [L('Pour information', 'For information'), String(items.filter(function (i) { return i.level !== H && i.level !== M; }).length)]] });
  if (items.length) b.push({ t: 'table', head: [L('Priorité', 'Priority'), L('Élément', 'Item'), L('Constat', 'Finding'), L('Recommandation', 'Recommendation')], w: [1, 2.5, 3.5, 3.5], small: true,
    rows: items.map(function (i) { return [i.level, lnk(i.subject, i.href), i.text, i.fix]; }) });
  else b.push({ t: 'p', x: L('Aucun point relevé.', 'Nothing found.') });
  return { title: L('Contrôle qualité', 'Quality check'), blocks: b };
}

/* ---------- Pages (affichage et export) ---------- */
function unitDoc(id, opt) {
  var p = id.split(':'), k = p[0], rest = p.slice(1).join(':');
  if (k === 'overview') return docOverview();
  if (k === 'envvars') return docEnvVars();
  if (k === 'connrefs') return docConnRefs();
  if (k === 'roles') return docRoles();
  if (k === 'choices') return docChoices();
  if (k === 'ai') return docAI();
  if (k === 'quality') return docQuality();
  if (k === 'model') return docModel();
  if (k === 'flow') { var f = solFlow(rest); return f ? (f.steps ? docFlow(f, opt) : { title: f.name, blocks: [{ t: 'kv', rows: [[L('Type', 'Type'), pick(WF_CATEGORY[f.category]) || ''], [L('État', 'State'), f.state === 'on' ? L('Activé', 'On') : L('Désactivé', 'Off')]] }, { t: 'p', x: L('Le détail de ce type de processus n’est pas encore documenté.', 'Details for this process type are not documented yet.') }] }) : null; }
  if (k === 'app') { var a = solApp(rest); return a ? docApp(a) : null; }
  if (k === 'screen') { var ap = solApp(p[1]), sc = ap && ap.screens.filter(function (s) { return s.name === p.slice(2).join(':'); })[0]; return sc ? docScreen(ap, sc) : null; }
  if (k === 'table') { var t = solTable(rest); return t ? docTable(t, opt) : null; }
  return null;
}
function unitTitle(id) { var d = unitDoc(id); return d ? d.title : id; }

/* ---------- 3. Rendus : page web, PDF (impression), Word ---------- */
var GEN_CSS = [
  'html table.pdv-kv, html table.pdv-fixed { table-layout: fixed; width: 100%; }',
  'html .pdv-kv td:first-child { font-weight: 600; color: var(--pdv-ink); overflow-wrap: break-word; word-break: normal; hyphens: auto; }',
  'html th { overflow-wrap: normal; word-break: normal; }',
  'html td pre, html td code, html td pre code { overflow-wrap: anywhere; white-space: pre-wrap; }',
  'html .pdv-fig { margin: 12px 0 22px; padding: 14px; background: #fff; border: 1px solid var(--pdv-line); border-radius: 12px; overflow: auto; text-align: center; }',
  'html .pdv-fig img { max-width: 100%; height: auto; cursor: zoom-in; display: inline-block; }',
  'html .pdv-fig figcaption { margin-top: 8px; font-size: 12.5px; color: #5d667a; }',
  'html .pdv-fig.tall img { max-width: none; }',
  'html .pdv-kv td { vertical-align: top; }',
  'html td pre, html .pdv-kv pre { margin: 0; white-space: pre-wrap; word-break: break-word; max-height: 420px; overflow: auto; font-size: 12.5px; }',
  'html .pdv-small td, html .pdv-small th { font-size: 13px; padding: 7px 10px; }',
  'html .pdv-num { white-space: nowrap; width: 1%; color: var(--pdv-subtle); }',
  'html .pdv-branch { display: inline-block; font-size: 11px; font-weight: 600; padding: 1px 7px; margin-right: 6px; border-radius: 999px; background: var(--pdv-accent-soft); color: var(--pdv-accent-ink); }',
  'html .pdv-note { border-left: 3px solid var(--pdv-accent); background: var(--pdv-accent-soft); padding: 10px 14px; border-radius: 8px; color: var(--pdv-ink); }',
  'html .pdv-note.warn { border-color: #b45309; background: #fef3c7; color: #78350f; }',
  'html.pdv-dark .pdv-note.warn { background: #3b2a0a; color: #fde68a; }',
  'html .pdv-sub { color: var(--pdv-subtle); margin-top: -6px; }',
  'html .pdv-export { float: right; margin: 6px 0 0 12px; font: 600 13px var(--pdv-font); color: var(--pdv-accent); background: var(--pdv-surface); border: 1px solid var(--pdv-line); border-radius: 10px; padding: 7px 12px; cursor: pointer; }',
  'html .pdv-export:hover { border-color: var(--pdv-accent); }',
  'html a[data-pdv-target] { cursor: pointer; }'
].join('\n');
function cellHtml(c, code) {
  if (c == null) return '';
  if (typeof c === 'object') {
    if (c.multi) return c.multi.map(function (x) { return cellHtml(x); }).join(', ');
    if (c.href) return '<a href="#" data-pdv-target="' + esc(c.href) + '">' + esc(c.x) + '</a>';
    if (c.code !== undefined) return c.code === '' ? '' : '<pre><code>' + esc(c.code) + '</code></pre>';
    if (c.num) return '<span class="pdv-num">' + esc(c.x) + '</span>';
    if (c.indent !== undefined) return '<span style="display:inline-block;padding-left:' + (c.indent * 18) + 'px">' + (c.branch ? '<span class="pdv-branch">' + esc(c.branch) + '</span>' : '') + esc(c.x) + '</span>';
    return esc(c.x);
  }
  return code ? (String(c) === '' ? '' : '<pre><code>' + esc(c) + '</code></pre>') : esc(c);
}
function blocksHtml(blocks, shift, print) {
  shift = shift || 0;
  return blocks.map(function (b) {
    if (b.t === 'h') { var l = Math.min(6, b.l + shift); return '<h' + l + (b.id ? ' id="' + esc(b.id) + '"' : '') + '>' + esc(b.x) + '</h' + l + '>'; }
    if (b.t === 'p') return '<p>' + esc(b.x) + '</p>';
    if (b.t === 'note') return '<p class="pdv-note' + (b.kind === 'warn' ? ' warn' : '') + '">' + esc(b.x) + '</p>';
    if (b.t === 'code') return '<pre><code>' + esc(b.x) + '</code></pre>';
    if (b.t === 'svg') return figHtml(b, !!print);
    if (b.t === 'list') return '<ul>' + b.items.map(function (i) { return '<li>' + cellHtml(i) + '</li>'; }).join('') + '</ul>';
    if (b.t === 'kv') return '<table class="pdv-kv"><colgroup><col style="width:28%"><col style="width:72%"></colgroup><tbody>' + b.rows.map(function (r) { return '<tr><td>' + esc(r[0]) + '</td><td>' + cellHtml(r[1]) + '</td></tr>'; }).join('') + '</tbody></table>';
    if (b.t === 'table') {
      var code = b.code || [];
      var cg = '';
      if (b.w && b.w.length === b.head.length) { var sum = b.w.reduce(function (x, y) { return x + y; }, 0); cg = '<colgroup>' + b.w.map(function (w) { return '<col style="width:' + (100 * w / sum).toFixed(1) + '%">'; }).join('') + '</colgroup>'; }
      return '<table class="' + (b.small ? 'pdv-small ' : '') + (cg ? 'pdv-fixed' : '') + '">' + cg + '<thead><tr>' + b.head.map(function (h) { return '<th>' + esc(h) + '</th>'; }).join('') + '</tr></thead><tbody>' +
        b.rows.map(function (r) { return '<tr>' + r.map(function (c, i) { return '<td>' + cellHtml(c, code.indexOf(i) !== -1) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table>';
    }
    return '';
  }).join('\n');
}
function pageHtml(id) {
  var d = unitDoc(id, { detail: true });
  if (!d) return '<!DOCTYPE html><html><body><p>' + esc(L('Page introuvable.', 'Page not found.')) + '</p></body></html>';
  var crumbs = SOL.info.name;
  return '<!DOCTYPE html><html lang="' + LANG + '"' + (isDark() ? ' class="pdv-dark embed"' : ' class="embed"') + '><head><meta charset="utf-8"><title>' + esc(d.title) + '</title><style>' + (THEME_CSS || '') + '\n' + GEN_CSS + '</style>' +
    (PAGE_JS ? '<script>' + PAGE_JS.replace(/<\/script/gi, '<\\/script') + '<\/script>' : '') + '</head><body><div class="page-wrapper"><main class="content">' +
    '<button class="pdv-export" type="button" data-pdv-export="' + esc(id) + '">' + esc(L('Exporter cette page', 'Export this page')) + '</button>' +
    '<h1>' + esc(d.title) + '</h1><p class="pdv-sub">' + esc(crumbs) + '</p>' + blocksHtml(d.blocks) + '</main></div></body></html>';
}
function pageIndex(id) {
  var d = unitDoc(id, { detail: true }); if (!d) return { t: id, h: [], x: '' };
  var h = [[1, '', d.title]], x = [];
  d.blocks.forEach(function (b) {
    if (b.t === 'h') h.push([b.l, b.id || '', b.x]);
    else if (b.t === 'p' || b.t === 'note' || b.t === 'code') x.push(b.x);
    else if (b.t === 'kv') b.rows.forEach(function (r) { x.push(r[0] + ' ' + cellText(r[1] && r[1].code !== undefined ? r[1].code : (r[1] && r[1].multi ? r[1].multi.map(cellText).join(' ') : r[1]))); });
    else if (b.t === 'table') b.rows.forEach(function (r) { x.push(r.map(function (c) { return c && c.multi ? c.multi.map(cellText).join(' ') : cellText(c); }).join(' ')); });
    else if (b.t === 'list') x.push(b.items.join(' '));
  });
  return { t: d.title, h: h, x: x.join('\n') };
}

/* Document d'export : sections dans l'ordre, avec page de garde. */
function exportSections(ids, opt) {
  var out = [];
  ids.forEach(function (id) {
    var d = unitDoc(id, opt); if (!d) return;
    out.push({ id: id, title: d.title, blocks: d.blocks, level: 1 });
    if (id.indexOf('app:') === 0 && opt.screens) {
      var a = solApp(id.slice(4));
      a.screens.forEach(function (s) { var sd = docScreen(a, s); out.push({ id: 'screen:' + a.id + ':' + s.name, title: L('Écran ', 'Screen ') + s.name, blocks: sd.blocks, level: 2 }); });
    }
  });
  return out;
}
function exportMeta(scopeLabel) {
  var i = SOL.info;
  return { title: i.name, subtitle: L('Documentation technique', 'Technical documentation'), scope: scopeLabel,
    rows: [[L('Solution', 'Solution'), i.name + ' (' + i.uniqueName + ')'], [L('Version', 'Version'), i.version], [L('Éditeur', 'Publisher'), i.publisher.name || i.publisher.uniqueName],
      [L('Contenu', 'Content'), scopeLabel], [L('Date', 'Date'), new Date().toLocaleDateString(LANG === 'en' ? 'en-GB' : 'fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })]] };
}

/* PDF : document imprimable, puis « Enregistrer au format PDF » du navigateur. */
var PRINT_CSS = [
  '@page { size: A4; margin: 16mm 14mm 16mm 14mm; }',
  'html, body { background: #fff !important; }',
  'body { font: 10.5pt/1.5 "Segoe UI", Inter, Arial, sans-serif; color: #0c111d; margin: 0; }',
  'html .content, html main { max-width: none !important; padding: 0 !important; margin: 0 !important; }',
  'html h1 { font-size: 20pt; break-before: page; margin: 0 0 6pt; border-bottom: 2px solid #3b4fd8; padding-bottom: 6pt; }',
  'html h1.lvl2 { font-size: 15pt; border-bottom: 1px solid #e1e5ee; }',
  'html h2 { font-size: 13.5pt; margin-top: 16pt; break-after: avoid; }', 'html h3 { font-size: 11.5pt; margin-top: 12pt; break-after: avoid; }', 'html h4 { font-size: 10.5pt; break-after: avoid; }',
  'html table { width: 100% !important; table-layout: fixed; border-collapse: collapse; font-size: 9pt; margin: 6pt 0 10pt; break-inside: auto; display: table !important; overflow: visible !important; }',
  'html td, html th, html td * { overflow-wrap: anywhere; word-break: break-word; }',
  'html th { white-space: normal !important; letter-spacing: 0 !important; font-size: 8pt !important; }',
  'html .pdv-table-wrap { overflow: visible !important; border: 0 !important; }',
  'html td pre, html td code, html td pre code { white-space: pre-wrap !important; overflow-wrap: anywhere !important; word-break: break-all !important; max-width: 100% !important; display: block; }',
  'html .pdv-num { width: auto; }',
  'html thead { display: table-header-group; } html tr { break-inside: avoid; }',
  'html th { background: #eef1f7 !important; text-align: left; } html th, html td { border: 1px solid #dfe3ec; padding: 4pt 6pt; vertical-align: top; }',
  'html .pdv-small td, html .pdv-small th { font-size: 8.5pt; padding: 3pt 5pt; }',
  'html pre, html td pre, html .pdv-kv pre { white-space: pre-wrap; word-break: break-word; max-height: none !important; overflow: visible !important; font: 8.5pt/1.4 Consolas, "Cascadia Code", monospace; background: #f4f6fa; border: none; padding: 3pt 5pt; margin: 0; }',
  'html .pdv-export { display: none; }',
  'html .pdv-fig { break-inside: avoid; border: 1px solid #e1e5ee; padding: 6pt; margin: 6pt 0 10pt; text-align: center; overflow: visible !important; }',
  'html .pdv-fig img { max-width: 100% !important; max-height: 235mm; width: auto !important; height: auto !important; }',
  'html .pdv-fig figcaption { font-size: 8pt; color: #5d667a; }',
  '.cover { height: 250mm; display: flex; flex-direction: column; justify-content: center; }',
  '.cover .kicker { color: #3b4fd8; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; font-size: 10pt; }',
  '.cover h1.title { break-before: avoid; border: 0; font-size: 30pt; margin: 6pt 0 4pt; }',
  '.cover .sub { font-size: 13pt; color: #475066; margin: 0 0 24pt; }',
  '.toc { break-before: page; } .toc h2 { margin-top: 0; } .toc ol { padding-left: 18pt; } .toc li { margin: 2pt 0; } .toc li.l2 { margin-left: 14pt; list-style: circle; color: #475066; }',
  '.toc a { color: inherit; text-decoration: none; }',
  '* { -webkit-print-color-adjust: exact; print-color-adjust: exact; }'
].join('\n');
function printHtml(sections, meta) {
  var toc = '<div class="toc"><h2>' + esc(L('Sommaire', 'Contents')) + '</h2><ol>' + sections.map(function (s, i) { return '<li class="l' + s.level + '"><a href="#s' + i + '">' + esc(s.title) + '</a></li>'; }).join('') + '</ol></div>';
  var body = sections.map(function (s, i) {
    var blocks = s.blocks.map(function (b) { if (b.t !== 'table' && b.t !== 'kv') return b; var c = {}; for (var k in b) c[k] = b[k]; c.rows = b.rows.map(function (r) { return r.map(function (x) { return x && x.href ? x.x : (x && x.multi ? x.multi.map(cellText).join(', ') : x); }); }); return c; });
    return '<h1 id="s' + i + '" class="lvl' + s.level + '">' + esc(s.title) + '</h1>' + blocksHtml(blocks, s.level - 1, true);
  }).join('\n');
  var cover = '<div class="cover"><div class="kicker">' + esc(meta.subtitle) + '</div><h1 class="title">' + esc(meta.title) + '</h1><p class="sub">' + esc(meta.scope) + '</p>' +
    '<table class="pdv-kv"><tbody>' + meta.rows.map(function (r) { return '<tr><td>' + esc(r[0]) + '</td><td>' + esc(r[1]) + '</td></tr>'; }).join('') + '</tbody></table></div>';
  return '<!DOCTYPE html><html lang="' + LANG + '"><head><meta charset="utf-8"><title>' + esc(meta.title + ' — ' + meta.subtitle) + '</title><style>' + (THEME_CSS || '') + '\n' + GEN_CSS + '\n' + PRINT_CSS + '</style></head><body><main class="content">' + cover + toc + body + '</main></body></html>';
}
function printDoc(html) {
  var f = document.createElement('iframe');
  f.setAttribute('aria-hidden', 'true');
  f.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden';
  document.body.appendChild(f);
  f.onload = function () { setTimeout(function () { try { f.contentWindow.focus(); f.contentWindow.print(); } catch (e) { alert(e.message); } setTimeout(function () { f.remove(); }, 60000); }, 300); };
  f.srcdoc = html;
}

/* Word : fichier .docx écrit directement (Office Open XML). */
function xe(s) { return String(s == null ? '' : s).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g, '').replace(/[\uD800-\uDBFF](?![\uDC00-\uDFFF])/g, '').replace(/(^|[^\uD800-\uDBFF])[\uDC00-\uDFFF]/g, '$1').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function wRuns(text, rpr) {
  var lines = String(text == null ? '' : text).split('\n');
  return lines.map(function (l, i) { return (i ? '<w:r>' + (rpr || '') + '<w:br/></w:r>' : '') + '<w:r>' + (rpr || '') + '<w:t xml:space="preserve">' + xe(l) + '</w:t></w:r>'; }).join('');
}
function wP(text, style, extra) { return '<w:p><w:pPr>' + (style ? '<w:pStyle w:val="' + style + '"/>' : '') + (extra || '') + '</w:pPr>' + wRuns(text) + '</w:p>'; }
var bmId = 0;
function wH(level, text, anchor) {
  var id = bmId++;
  return '<w:p><w:pPr><w:pStyle w:val="Heading' + level + '"/></w:pPr>' + (anchor ? '<w:bookmarkStart w:id="' + id + '" w:name="' + xe(anchor) + '"/>' : '') + wRuns(text) + (anchor ? '<w:bookmarkEnd w:id="' + id + '"/>' : '') + '</w:p>';
}
function wCell(c, code, width, header) {
  var shade = header ? '<w:shd w:val="clear" w:color="auto" w:fill="E9EDF7"/>' : '';
  var tcPr = '<w:tcPr><w:tcW w:w="' + width + '" w:type="pct"/>' + shade + '</w:tcPr>';
  var content;
  if (c && typeof c === 'object' && c.code !== undefined) { code = true; c = c.code; }
  if (c && typeof c === 'object' && c.multi) c = c.multi.map(cellText).join(', ');
  if (c && typeof c === 'object' && c.indent !== undefined) { content = '<w:p><w:pPr><w:pStyle w:val="TableText"/><w:ind w:left="' + (c.indent * 240) + '"/></w:pPr>' + (c.branch ? wRuns('[' + c.branch + '] ', '<w:rPr><w:color w:val="2A379A"/><w:b/></w:rPr>') : '') + wRuns(c.x) + '</w:p>'; }
  else if (code && String(cellText(c)) !== '') content = wP(cellText(c), 'TableCode');
  else content = '<w:p><w:pPr><w:pStyle w:val="' + (header ? 'TableHead' : 'TableText') + '"/></w:pPr>' + wRuns(cellText(c)) + '</w:p>';
  return '<w:tc>' + tcPr + content + '</w:tc>';
}
function wTable(head, rows, weights, codeCols, kv) {
  var n = (head || rows[0] || []).length;
  weights = weights && weights.length === n ? weights : (kv ? [1.4, 3.6] : head.map(function () { return 1; }));
  var sum = weights.reduce(function (a, b) { return a + b; }, 0);
  var pct = weights.map(function (w) { return Math.round(5000 * w / sum); });
  var grid = '<w:tblGrid>' + pct.map(function (p) { return '<w:gridCol w:w="' + Math.round(p * 9638 / 5000) + '"/>'; }).join('') + '</w:tblGrid>';
  var out = '<w:tbl><w:tblPr><w:tblStyle w:val="PdvTable"/><w:tblW w:w="5000" w:type="pct"/><w:tblLayout w:type="fixed"/><w:tblLook w:val="04A0" w:firstRow="' + (head ? 1 : 0) + '" w:lastRow="0" w:firstColumn="' + (kv ? 1 : 0) + '" w:lastColumn="0" w:noHBand="0" w:noVBand="1"/></w:tblPr>' + grid;
  if (head) out += '<w:tr><w:trPr><w:tblHeader/><w:cantSplit/></w:trPr>' + head.map(function (h, i) { return wCell(h, false, pct[i], true); }).join('') + '</w:tr>';
  rows.forEach(function (r) { out += '<w:tr><w:trPr><w:cantSplit/></w:trPr>' + r.map(function (c, i) { return kv && i === 0 ? '<w:tc><w:tcPr><w:tcW w:w="' + pct[0] + '" w:type="pct"/><w:shd w:val="clear" w:color="auto" w:fill="F4F6FA"/></w:tcPr>' + wP(cellText(c), 'TableHead') + '</w:tc>' : wCell(c, (codeCols || []).indexOf(i) !== -1, pct[i], false); }).join('') + '</w:tr>'; });
  return out + '</w:tbl>' + wP('', 'Spacer');
}
function blocksDocx(blocks, shift) {
  return blocks.map(function (b) {
    if (b.t === 'h') return wH(Math.min(4, b.l + shift), b.x);
    if (b.t === 'p') return wP(b.x);
    if (b.t === 'note') return wP(b.x, 'Note');
    if (b.t === 'code') return wP(b.x, 'Code');
    if (b.t === 'svg') return (b.parts || [b]).map(function (p) { return wImage(p) ; }).join('') + (b.caption ? wP(b.caption, 'Caption') : '');
    if (b.t === 'list') return b.items.map(function (i) { return wP('•  ' + cellText(i), 'ListText'); }).join('');
    if (b.t === 'kv') return wTable(null, b.rows, [1.4, 3.6], [], true);
    if (b.t === 'table') return wTable(b.head, b.rows, b.w, b.code);
    return '';
  }).join('');
}
var WIMG = [];
function wImage(p) {
  var id = WIMG.length + 1, rid = 'rIdImg' + id;
  var maxW = 6120000, maxH = 8100000, emu = 9525;
  var cx = p.w * emu, cy = p.h * emu, k = Math.min(1, maxW / cx, maxH / cy);
  cx = Math.round(cx * k); cy = Math.round(cy * k);
  WIMG.push({ id: id, rid: rid, svg: p.svg, w: p.w, h: p.h });
  return '<w:p><w:pPr><w:jc w:val="center"/><w:spacing w:before="80" w:after="80"/></w:pPr><w:r><w:drawing><wp:inline distT="0" distB="0" distL="0" distR="0"><wp:extent cx="' + cx + '" cy="' + cy + '"/><wp:docPr id="' + id + '" name="' + xe(L('Diagramme ', 'Diagram ') + id) + '"/>' +
    '<a:graphic xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture">' +
    '<pic:nvPicPr><pic:cNvPr id="' + id + '" name="diagram' + id + '.png"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="' + rid + '"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill>' +
    '<pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="' + cx + '" cy="' + cy + '"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r></w:p>';
}
function docxBlob(sections, meta) {
  bmId = 0; WIMG = [];
  var body = '';
  body += wP(meta.subtitle.toUpperCase(), 'Kicker') + wP(meta.title, 'Title') + wP(meta.scope, 'Subtitle') + wTable(null, meta.rows, [1.4, 3.6], [], true);
  body += '<w:p><w:r><w:br w:type="page"/></w:r></w:p>' + wP(L('Sommaire', 'Contents'), 'TOCHeading');
  // Sommaire : champ Word pré-rempli (liens vers chaque section), les numéros de page s'ajoutent à la mise à jour.
  body += '<w:p><w:pPr><w:pStyle w:val="TOC1"/></w:pPr><w:r><w:fldChar w:fldCharType="begin" w:dirty="true"/></w:r><w:r><w:instrText xml:space="preserve"> TOC \\o "1-2" \\h \\z \\u </w:instrText></w:r><w:r><w:fldChar w:fldCharType="separate"/></w:r></w:p>';
  sections.forEach(function (s, i) { body += '<w:p><w:pPr><w:pStyle w:val="TOC' + (s.level === 1 ? 1 : 2) + '"/></w:pPr><w:hyperlink w:anchor="_Toc_s' + i + '" w:history="1">' + wRuns(s.title) + '</w:hyperlink></w:p>'; });
  body += '<w:p><w:r><w:fldChar w:fldCharType="end"/></w:r></w:p>';
  sections.forEach(function (s, i) { body += wH(s.level === 1 ? 1 : 2, s.title, '_Toc_s' + i) + blocksDocx(s.blocks, s.level); });
  var W = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing"';
  var sect = '<w:sectPr><w:headerReference w:type="default" r:id="rIdH"/><w:footerReference w:type="default" r:id="rIdF"/><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134" w:header="567" w:footer="567" w:gutter="0"/><w:titlePg/></w:sectPr>';
  var doc = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document ' + W + '><w:body>' + body + sect + '</w:body></w:document>';
  var font = '<w:rFonts w:ascii="Segoe UI" w:hAnsi="Segoe UI" w:cs="Segoe UI" w:eastAsia="Segoe UI"/>';
  var mono = '<w:rFonts w:ascii="Consolas" w:hAnsi="Consolas" w:cs="Consolas"/>';
  function st(id, name, ppr, rpr, extra) { return '<w:style w:type="paragraph" w:styleId="' + id + '"><w:name w:val="' + name + '"/><w:basedOn w:val="Normal"/>' + (extra || '') + '<w:qFormat/><w:pPr>' + (ppr || '') + '</w:pPr><w:rPr>' + (rpr || '') + '</w:rPr></w:style>'; }
  var styles = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:styles ' + W + '>' +
    '<w:docDefaults><w:rPrDefault><w:rPr>' + font + '<w:sz w:val="20"/><w:szCs w:val="20"/><w:color w:val="1F2433"/><w:lang w:val="' + (LANG === 'en' ? 'en-GB' : 'fr-FR') + '"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="100" w:line="276" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults>' +
    '<w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:qFormat/></w:style>' +
    st('Heading1', 'heading 1', '<w:keepNext/><w:pageBreakBefore/><w:spacing w:before="0" w:after="160"/><w:pBdr><w:bottom w:val="single" w:sz="12" w:space="4" w:color="3B4FD8"/></w:pBdr><w:outlineLvl w:val="0"/>', '<w:b/><w:sz w:val="36"/><w:color w:val="0C111D"/>') +
    st('Heading2', 'heading 2', '<w:keepNext/><w:spacing w:before="280" w:after="100"/><w:outlineLvl w:val="1"/>', '<w:b/><w:sz w:val="28"/><w:color w:val="2A379A"/>') +
    st('Heading3', 'heading 3', '<w:keepNext/><w:spacing w:before="200" w:after="80"/><w:outlineLvl w:val="2"/>', '<w:b/><w:sz w:val="23"/><w:color w:val="0C111D"/>') +
    st('Heading4', 'heading 4', '<w:keepNext/><w:spacing w:before="160" w:after="60"/><w:outlineLvl w:val="3"/>', '<w:b/><w:sz w:val="21"/><w:color w:val="475066"/>') +
    st('Title', 'Title', '<w:spacing w:before="2400" w:after="120"/>', '<w:b/><w:sz w:val="60"/><w:color w:val="0C111D"/>') +
    st('Kicker', 'Kicker', '<w:spacing w:after="0"/>', '<w:b/><w:sz w:val="20"/><w:color w:val="3B4FD8"/><w:spacing w:val="20"/>') +
    st('Subtitle', 'Subtitle', '<w:spacing w:after="480"/>', '<w:sz w:val="28"/><w:color w:val="475066"/>') +
    st('TOCHeading', 'TOC Heading', '<w:spacing w:after="200"/>', '<w:b/><w:sz w:val="32"/>') +
    st('TOC1', 'toc 1', '<w:tabs><w:tab w:val="right" w:leader="dot" w:pos="9638"/></w:tabs><w:spacing w:before="80" w:after="40"/>', '<w:b/>') +
    st('TOC2', 'toc 2', '<w:tabs><w:tab w:val="right" w:leader="dot" w:pos="9638"/></w:tabs><w:ind w:left="300"/><w:spacing w:after="20"/>', '') +
    st('TableText', 'Table Text', '<w:spacing w:before="20" w:after="20" w:line="240" w:lineRule="auto"/>', '<w:sz w:val="17"/>') +
    st('TableHead', 'Table Head', '<w:spacing w:before="20" w:after="20" w:line="240" w:lineRule="auto"/>', '<w:b/><w:sz w:val="17"/><w:color w:val="0C111D"/>') +
    st('TableCode', 'Table Code', '<w:spacing w:before="20" w:after="20" w:line="240" w:lineRule="auto"/>', mono + '<w:sz w:val="15"/><w:color w:val="1F2433"/>') +
    st('Code', 'Code', '<w:shd w:val="clear" w:color="auto" w:fill="F1F3F8"/><w:spacing w:after="120" w:line="240" w:lineRule="auto"/>', mono + '<w:sz w:val="16"/>') +
    st('Note', 'Note', '<w:pBdr><w:left w:val="single" w:sz="18" w:space="8" w:color="B45309"/></w:pBdr><w:shd w:val="clear" w:color="auto" w:fill="FEF3C7"/><w:ind w:left="160"/>', '') +
    st('ListText', 'List Text', '<w:ind w:left="300" w:hanging="200"/><w:spacing w:after="40"/>', '') +
    st('Spacer', 'Spacer', '<w:spacing w:after="80" w:line="120" w:lineRule="exact"/>', '<w:sz w:val="8"/>') +
    st('HeaderText', 'Header Text', '', '<w:sz w:val="16"/><w:color w:val="5D667A"/>') +
    st('Caption', 'caption', '<w:jc w:val="center"/><w:spacing w:after="200"/>', '<w:i/><w:sz w:val="16"/><w:color w:val="5D667A"/>') +
    '<w:style w:type="table" w:styleId="PdvTable"><w:name w:val="PdvTable"/><w:tblPr><w:tblBorders><w:top w:val="single" w:sz="4" w:color="DFE3EC"/><w:left w:val="single" w:sz="4" w:color="DFE3EC"/><w:bottom w:val="single" w:sz="4" w:color="DFE3EC"/><w:right w:val="single" w:sz="4" w:color="DFE3EC"/><w:insideH w:val="single" w:sz="4" w:color="DFE3EC"/><w:insideV w:val="single" w:sz="4" w:color="DFE3EC"/></w:tblBorders><w:tblCellMar><w:top w:w="50" w:type="dxa"/><w:left w:w="90" w:type="dxa"/><w:bottom w:w="50" w:type="dxa"/><w:right w:w="90" w:type="dxa"/></w:tblCellMar></w:tblPr></w:style>' +
    '</w:styles>';
  var header = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:hdr ' + W + '>' + wP(meta.title + ' — ' + meta.subtitle, 'HeaderText', '<w:pBdr><w:bottom w:val="single" w:sz="4" w:space="4" w:color="E1E5EE"/></w:pBdr>') + '</w:hdr>';
  var footer = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:ftr ' + W + '><w:p><w:pPr><w:pStyle w:val="HeaderText"/><w:jc w:val="right"/></w:pPr><w:r><w:t xml:space="preserve">' + xe(L('Page ', 'Page ')) + '</w:t></w:r><w:r><w:fldChar w:fldCharType="begin"/></w:r><w:r><w:instrText xml:space="preserve"> PAGE </w:instrText></w:r><w:r><w:fldChar w:fldCharType="separate"/></w:r><w:r><w:t>1</w:t></w:r><w:r><w:fldChar w:fldCharType="end"/></w:r><w:r><w:t xml:space="preserve"> / </w:t></w:r><w:r><w:fldChar w:fldCharType="begin"/></w:r><w:r><w:instrText xml:space="preserve"> NUMPAGES </w:instrText></w:r><w:r><w:fldChar w:fldCharType="separate"/></w:r><w:r><w:t>1</w:t></w:r><w:r><w:fldChar w:fldCharType="end"/></w:r></w:p></w:ftr>';
  var z = new JSZip();
  z.file('[Content_Types].xml', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="png" ContentType="image/png"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/><Override PartName="/word/settings.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.settings+xml"/><Override PartName="/word/header1.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.header+xml"/><Override PartName="/word/footer1.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.footer+xml"/><Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/></Types>');
  z.file('_rels/.rels', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/></Relationships>');
  z.file('word/_rels/document.xml.rels', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rIdS" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/><Relationship Id="rIdT" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/settings" Target="settings.xml"/><Relationship Id="rIdH" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/header" Target="header1.xml"/><Relationship Id="rIdF" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/footer" Target="footer1.xml"/>' + WIMG.map(function (im) { return '<Relationship Id="' + im.rid + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/diagram' + im.id + '.png"/>'; }).join('') + '</Relationships>');
  z.file('word/document.xml', doc);
  z.file('word/styles.xml', styles);
  z.file('word/settings.xml', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:settings ' + W + '><w:updateFields w:val="true"/><w:defaultTabStop w:val="708"/><w:compat><w:compatSetting w:name="compatibilityMode" w:uri="http://schemas.microsoft.com/office/word" w:val="15"/></w:compat></w:settings>');
  z.file('word/header1.xml', header);
  z.file('word/footer1.xml', footer);
  var now = new Date().toISOString().replace(/\.\d+Z$/, 'Z');
  z.file('docProps/core.xml', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><dc:title>' + xe(meta.title + ' — ' + meta.subtitle) + '</dc:title><dc:creator>PowerDocu Viewer</dc:creator><dcterms:created xsi:type="dcterms:W3CDTF">' + now + '</dcterms:created><dcterms:modified xsi:type="dcterms:W3CDTF">' + now + '</dcterms:modified></cp:coreProperties>');
  return WIMG.reduce(function (pr, im) { return pr.then(function () { return svgToPng(im.svg, im.w, im.h).then(function (png) { z.file('word/media/diagram' + im.id + '.png', png); }); }); }, Promise.resolve())
    .then(function () { return z.generateAsync({ type: 'blob', mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', compression: 'DEFLATE' }); });
}
function saveBlob(blob, name) {
  var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name.replace(/[\\/:*?"<>|]+/g, '_');
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 60000);
}

/* ---------- 4. Intégration au viewer ---------- */
function solUnits() {
  var u = SOL.units ? function (id) { return SOL.units.indexOf(id) !== -1; } : function () { return true; };
  var g = [];
  var general = [['overview', L('Vue d’ensemble de la solution', 'Solution overview')]];
  if (SOL.envvars.length) general.push(['envvars', L('Variables d’environnement', 'Environment variables') + ' (' + SOL.envvars.length + ')']);
  if (SOL.connrefs.length) general.push(['connrefs', L('Références de connexion', 'Connection references') + ' (' + SOL.connrefs.length + ')']);
  if (SOL.roles.length) general.push(['roles', L('Rôles de sécurité', 'Security roles') + ' (' + SOL.roles.length + ')']);
  if (SOL.choices.length) general.push(['choices', L('Choix globaux', 'Global choices') + ' (' + SOL.choices.length + ')']);
  if (SOL.aimodels.length || SOL.mdas.length) general.push(['ai', L('Modèles IA et autres composants', 'AI models and other components')]);
  if (customTables().length) general.push(['model', L('Modèle de données Dataverse', 'Dataverse data model')]);
  general.push(['quality', L('Contrôle qualité', 'Quality check')]);
  g.push({ key: 'general', label: L('Solution', 'Solution'), items: general.filter(function (x) { return u(x[0]); }) });
  g.push({ key: 'apps', label: L('Applications canvas', 'Canvas apps'), items: SOL.apps.map(function (a) { return ['app:' + a.id, a.name]; }).filter(function (x) { return u(x[0]); }) });
  g.push({ key: 'flows', label: L('Flux et processus', 'Flows and processes'), items: SOL.flows.slice().sort(function (a, b) { return natural(a.name, b.name); }).map(function (f) { return ['flow:' + f.id, f.name]; }).filter(function (x) { return u(x[0]); }) });
  g.push({ key: 'tables', label: L('Tables Dataverse', 'Dataverse tables'), items: SOL.tables.slice().sort(function (a, b) { return (b.custom - a.custom) || natural(a.name, b.name); }).map(function (t) { return ['table:' + t.logical, t.name + ' (' + t.logical + ')']; }).filter(function (x) { return u(x[0]); }) });
  return g.filter(function (x) { return x.items.length; });
}
function buildSolutionModel() {
  var sections = [], has = SOL.units ? function (id) { return SOL.units.indexOf(id) !== -1; } : function () { return true; };
  function leaf(label, file, extra) { var n = { label: label, file: file }; for (var k in extra || {}) n[k] = extra[k]; return n; }
  function group(label, children, extra) { var n = { label: label, children: children, count: children.length }; for (var k in extra || {}) n[k] = extra[k]; return n; }
  var gen = [];
  if (has('overview')) { var ov = unitDoc('overview'); gen.push(leaf(L('Vue d’ensemble', 'Overview'), 'overview', { icon: 'home' })); ov.blocks.filter(function (b) { return b.t === 'h' && b.l === 2; }).forEach(function (b) { gen.push(leaf(b.x, 'overview#' + b.id)); }); }
  [['envvars', L('Variables d’environnement', 'Environment variables'), SOL.envvars.length], ['connrefs', L('Références de connexion', 'Connection references'), SOL.connrefs.length],
   ['roles', L('Rôles de sécurité', 'Security roles'), SOL.roles.length], ['choices', L('Choix globaux', 'Global choices'), SOL.choices.length],
   ['ai', L('Modèles IA et autres composants', 'AI models and other components'), SOL.aimodels.length + SOL.mdas.length]].forEach(function (x) { if (x[2] && has(x[0])) gen.push(leaf(x[1], x[0], { count: x[2] })); });
  if (has('quality')) { var q = qualityItems(); gen.push(leaf(L('Contrôle qualité', 'Quality check'), 'quality', { count: q.length })); }
  if (gen.length) sections.push({ label: L('Solution', 'Solution'), nodes: [group(SOL.info.name, gen, { open: true, dot: ['#3b4fd8', 'S'] })] });
  var apps = SOL.apps.filter(function (a) { return has('app:' + a.id); }), flows = SOL.flows.filter(function (f) { return has('flow:' + f.id); });
  var cats = {};
  apps.forEach(function (a) { appSources(a).forEach(function (d) { var c = dsCategory(d); (cats[c] = cats[c] || []).push(leaf((d.display || d.name) + ' · ' + a.name, 'app:' + a.id + '#sources', { search: d.table || d.dataset || '' })); }); });
  flows.forEach(function (f) { if (f.steps) flowConnectors(f).forEach(function (api) { var c = prettyApi(api); (cats[c] = cats[c] || []).push(leaf(f.name, 'flow:' + f.id + '#connections', { search: api })); }); });
  var catNames = Object.keys(cats).sort(function (a, b) { return cats[b].length - cats[a].length || natural(a, b); });
  if (catNames.length) sections.push({ id: 'ds', label: T('Sources de données & connecteurs'), nodes: catNames.map(function (c) { var n = group(T(c), cats[c].sort(function (x, y) { return natural(x.label, y.label); })); n.dot = [CAT_COLORS[c] || color(c), initials(c)]; n.cat = c; return n; }) });
  if (apps.length) sections.push({ id: 'app', label: T('Applications canvas'), nodes: apps.map(function (a) {
    var ch = [leaf(L('Vue d’ensemble', 'Overview'), 'app:' + a.id), leaf(L('Sources de données', 'Data sources'), 'app:' + a.id + '#sources', { count: appSources(a).length })];
    if (a.formulas.length) ch.push(leaf(L('Formules de l’application', 'App formulas'), 'app:' + a.id + '#formulas'));
    ch.push(group(L('Écrans', 'Screens'), a.screens.map(function (s) { return leaf(s.name, 'screen:' + a.id + ':' + s.name, { count: s.controls.length }); })));
    if (a.components.length) ch.push(leaf(L('Composants', 'Components'), 'app:' + a.id + '#components', { count: a.components.length }));
    if (a.checker && a.checker.length) ch.push(leaf(L('Vérificateur d’application', 'App Checker'), 'app:' + a.id + '#checker', { count: a.checker.reduce(function (n, g) { return n + g.count; }, 0) }));
    return group(a.name, ch, { dot: ['#7b2a8f', 'CA'], count: undefined });
  }) });
  var cloud = flows.filter(function (f) { return f.steps; }), other = flows.filter(function (f) { return !f.steps; });
  if (cloud.length) sections.push({ id: 'flow', label: T('Flux cloud (Power Automate)'), nodes: cloud.sort(function (a, b) { return natural(a.name, b.name); }).map(function (f) {
    return leaf(f.name, 'flow:' + f.id, { dot: [f.state === 'on' ? '#1f5fd6' : '#94a3b8', 'FL'], count: (f.steps || []).length, search: f.description || '' });
  }) });
  if (other.length) sections.push({ id: 'proc', label: L('Autres processus', 'Other processes'), nodes: other.map(function (f) { return leaf(f.name, 'flow:' + f.id, { dot: ['#475569', 'WF'] }); }) });
  var tables = SOL.tables.filter(function (t) { return has('table:' + t.logical); }).sort(function (a, b) { return (b.custom - a.custom) || natural(a.name, b.name); });
  if (tables.length || has('model')) sections.push({ id: 'dataverse', label: 'Dataverse', nodes: (has('model') && customTables().length ? [leaf(L('Modèle de données', 'Data model'), 'model', { dot: ['#047857', 'MD'] })] : []).concat(tables.length ? [group(L('Tables', 'Tables'), tables.map(function (t) { return leaf(t.name + ' (' + t.logical + ')', 'table:' + t.logical, { search: t.logical }); }), { open: tables.length <= 12 })] : []) });
  return { title: SOL.info.name, sections: sections, stats: { pages: 0 }, sol: has('overview') ? 'overview' : null };
}
function solutionPages() {
  var ids = [];
  solUnits().forEach(function (g) { g.items.forEach(function (x) { ids.push(x[0]); }); });
  SOL.apps.forEach(function (a) { if (ids.indexOf('app:' + a.id) !== -1) a.screens.forEach(function (s) { ids.push('screen:' + a.id + ':' + s.name); }); });
  return ids;
}
function solutionRaw() {
  var pages = {}, ids = solutionPages();
  ids.forEach(function (id) { pages[id] = pageIndex(id); });
  return { title: SOL.info.name, files: ids, pages: pages };
}
function startSolution(sol) {
  SOLMODE = true; SOL = sol;
  RAW = solutionRaw();
  MODEL = buildSolutionModel();
  MODEL.stats.pages = RAW.files.length;
  $('brand-name').textContent = MODEL.title || 'Documentation';
  $('brand-mark').textContent = initials(MODEL.title || 'PD');
  $('foot-info').textContent = RAW.files.length + L(' pages', ' pages') + ' · v__VERSION__';
  renderTree();
  var dl = $('dl-btn'); dl.hidden = false; dl.title = L('Exporter (Word, PDF, HTML)', 'Export (Word, PDF, HTML)'); dl.setAttribute('aria-label', dl.title);
  var h = location.hash.replace(/^#\/?/, '');
  if (h) { var p = decodeSafe(h); if (RAW.pages[p.split('#')[0]]) { go(p); return; } }
  showHome(true);
}
function refreshSolution() {
  RAW = solutionRaw(); MODEL = buildSolutionModel(); MODEL.stats.pages = RAW.files.length;
  renderTree();
  var dl = $('dl-btn'); dl.title = L('Exporter (Word, PDF, HTML)', 'Export (Word, PDF, HTML)'); dl.setAttribute('aria-label', dl.title);
}
var pendingHash = '';
function solGo(file, hash) {
  pendingHash = hash ? hash.slice(1) : '';
  frame.removeAttribute('src');
  frame.srcdoc = pageHtml(file);
}
function solFrameLoaded(d) {
  if (pendingHash) { var el = d.getElementById(pendingHash); if (el) el.scrollIntoView(); pendingHash = ''; }
  d.addEventListener('click', function (e) {
    var ex = e.target.closest && e.target.closest('[data-pdv-export]');
    if (ex) { e.preventDefault(); openExport(ex.getAttribute('data-pdv-export')); return; }
    var a = e.target.closest && e.target.closest('a');
    if (!a) return;
    var t = a.getAttribute('data-pdv-target');
    if (t) {
      e.preventDefault();
      var file = t.split('#')[0];
      if (file === (current || '').split('#')[0] && t.indexOf('#') !== -1) { var el2 = d.getElementById(t.split('#')[1]); if (el2) el2.scrollIntoView(); sync(t, true); return; }
      if (RAW.pages[file]) go(t);
      return;
    }
    var href = a.getAttribute('href') || '';
    if (href.charAt(0) === '#') { e.preventDefault(); var el3 = d.getElementById(href.slice(1)); if (el3) el3.scrollIntoView(); }
  });
}
function showSolutionHome() {
  var s = SOL, q = qualityItems(), H = L('Élevé', 'High');
  var html = '<div class="panel-inner"><h1>' + esc(s.info.name) + '</h1>';
  html += '<p class="lead">' + esc(L('Documentation générée directement depuis l’export de la solution (version ', 'Documentation generated directly from the solution export (version ') + s.info.version + ')' + L(', sans PowerDocu. ', ', without PowerDocu. ')) +
    RAW.files.length + esc(L(' pages : utilisez l’arborescence, la recherche dans les formules et les étapes (touche ', ' pages: use the tree, or search formulas and steps (')) + '<b>/</b>' + esc(L('), ou exportez en Word ou PDF.', ' key), or export to Word or PDF.')) + '</p>';
  html += '<p class="actions">' + (MODEL.sol ? '<button class="btn" id="open-sol" type="button">' + esc(L('Vue d’ensemble de la solution', 'Solution overview')) + '</button>' : '') +
    '<button class="btn ghost" id="ex-home" type="button">' + esc(L('Exporter en Word, PDF ou HTML…', 'Export to Word, PDF or HTML…')) + '</button></p>';
  html += '<h2>' + esc(T('Composants')) + '</h2><div class="cards">';
  function card(n, label, target) { return '<button type="button" class="card" data-go="' + esc(target) + '"><b>' + n + '</b><span>' + esc(label) + '</span></button>'; }
  var apps = s.apps.filter(function (a) { return RAW.pages['app:' + a.id]; }), flows = s.flows.filter(function (f) { return RAW.pages['flow:' + f.id]; }), tabs = s.tables.filter(function (t) { return RAW.pages['table:' + t.logical]; });
  if (apps.length) html += card(apps.length, T('Applications canvas'), 'sec:app');
  if (flows.length) html += card(flows.length, L('Flux et processus', 'Flows and processes'), 'sec:flow');
  if (tabs.length) html += card(tabs.length, T('Tables Dataverse'), 'sec:dataverse');
  if (s.envvars.length && RAW.pages.envvars) html += card(s.envvars.length, T("Variables d'environnement"), 'envvars');
  if (s.connrefs.length && RAW.pages.connrefs) html += card(s.connrefs.length, T('Références de connexion'), 'connrefs');
  if (RAW.pages.quality) html += card(q.filter(function (i) { return i.level === H; }).length + ' / ' + q.length, L('Points qualité (élevés / total)', 'Quality points (high / total)'), 'quality');
  html += '</div>';
  var cats = MODEL.sections.filter(function (x) { return x.id === 'ds'; })[0];
  if (cats) {
    html += '<h2>' + esc(T('Sources de données et connecteurs')) + '</h2><div class="chips">';
    cats.nodes.forEach(function (n) { html += '<button type="button" class="chip" data-cat="' + esc(n.cat) + '"><span class="dot" style="background:' + n.dot[0] + '">' + esc(n.dot[1]) + '</span>' + esc(n.label) + ' <em>' + n.count + '</em></button>'; });
    html += '</div>';
  }
  html += '<div class="note"><span aria-hidden="true">🔒</span><span>' + esc(L('La solution est analysée uniquement dans votre navigateur : rien n’est envoyé sur internet.', 'The solution is analysed only in your browser: nothing is uploaded.')) + '</span></div></div>';
  panel.innerHTML = html;
  var ob = $('open-sol'); if (ob) ob.onclick = function () { go(MODEL.sol); };
  $('ex-home').onclick = function () { openExport(null); };
  panel.querySelectorAll('[data-go]').forEach(function (b) { b.onclick = function () { var t = b.getAttribute('data-go'); if (t.indexOf('sec:') === 0) focusSection(t.slice(4)); else go(t); }; });
  panel.querySelectorAll('[data-cat]').forEach(function (b) { b.onclick = function () { focusCat(b.getAttribute('data-cat')); }; });
}

/* ---------- Fenêtre d'export ---------- */
function unitOf(path) {
  if (!path) return null;
  var f = path.split('#')[0];
  if (f.indexOf('screen:') === 0) return 'app:' + f.split(':')[1];
  return RAW.pages[f] ? f : null;
}
function openExport(preselect) {
  var old = $('ex-modal'); if (old) old.remove();
  var unit = unitOf(preselect || current);
  var groups = solUnits();
  var box = document.createElement('div'); box.className = 'modal-back'; box.id = 'ex-modal';
  var presets = [['all', L('Toute la solution', 'The whole solution')]];
  if (unit) presets.push(['current', L('Élément affiché : ', 'Current item: ') + unitTitle(unit)]);
  groups.forEach(function (g) { if (g.key !== 'general') presets.push([g.key, L('Toutes les ', 'All ') + g.label.toLowerCase()]); });
  presets.push(['general', L('Vue d’ensemble et paramètres seulement', 'Overview and settings only')], ['custom', L('Sélection personnalisée', 'Custom selection')]);
  var html = '<div class="modal" role="dialog" aria-modal="true" aria-labelledby="ex-title"><div class="modal-head"><h2 id="ex-title">' + esc(L('Exporter la documentation', 'Export the documentation')) + '</h2><button type="button" class="icon-btn" id="ex-x" aria-label="' + esc(L('Fermer', 'Close')) + '">✕</button></div>' +
    '<div class="ex-row"><label>' + esc(L('Format', 'Format')) + '<select id="ex-format"><option value="docx">Word (.docx)</option><option value="pdf">PDF</option><option value="html">' + esc(L('Site HTML hors ligne (.html)', 'Offline HTML site (.html)')) + '</option></select></label>' +
    '<label>' + esc(L('Contenu', 'Content')) + '<select id="ex-preset">' + presets.map(function (p) { return '<option value="' + p[0] + '">' + esc(p[1]) + '</option>'; }).join('') + '</select></label></div>' +
    '<input type="text" class="ex-filter" id="ex-filter" placeholder="' + esc(L('Filtrer la liste…', 'Filter the list…')) + '" autocomplete="off">' +
    '<div class="ex-tree" id="ex-tree">' + groups.map(function (g) {
      return '<div class="ex-group" data-g="' + g.key + '"><label class="ex-gh"><input type="checkbox" data-group="' + g.key + '"> ' + esc(g.label) + ' <em>' + g.items.length + '</em></label>' +
        g.items.map(function (it) { return '<label class="ex-item"><input type="checkbox" data-id="' + esc(it[0]) + '" data-g="' + g.key + '"> <span>' + esc(it[1]) + '</span></label>'; }).join('') + '</div>';
    }).join('') + '</div>' +
    '<div class="ex-opts"><label><input type="checkbox" id="ex-screens" checked> ' + esc(L('Détail des écrans et des formules (applications)', 'Screen and formula details (apps)')) + '</label>' +
    '<label><input type="checkbox" id="ex-steps" checked> ' + esc(L('Détail de chaque étape (flux)', 'Details of every step (flows)')) + '</label>' +
    '<label><input type="checkbox" id="ex-system"> ' + esc(L('Colonnes et relations système (tables)', 'System columns and relationships (tables)')) + '</label></div>' +
    '<div class="ex-foot"><span id="ex-count"></span><span class="ex-actions"><button type="button" class="btn ghost" id="ex-cancel">' + esc(L('Annuler', 'Cancel')) + '</button><button type="button" class="btn" id="ex-go">' + esc(L('Générer', 'Generate')) + '</button></span></div>' +
    '<p class="ex-hint" id="ex-hint"></p></div>';
  box.innerHTML = html;
  document.body.appendChild(box);
  var boxes = function () { return Array.prototype.slice.call(box.querySelectorAll('input[data-id]')); };
  function refresh() {
    groups.forEach(function (g) {
      var items = boxes().filter(function (b) { return b.getAttribute('data-g') === g.key; }), on = items.filter(function (b) { return b.checked; }).length;
      var gb = box.querySelector('input[data-group="' + g.key + '"]'); gb.checked = on === items.length && on > 0; gb.indeterminate = on > 0 && on < items.length;
    });
    var n = boxes().filter(function (b) { return b.checked; }).length;
    $('ex-count').textContent = n + L(' élément(s) sélectionné(s)', ' item(s) selected');
    $('ex-go').disabled = !n;
    var fmt = $('ex-format').value;
    $('ex-hint').textContent = fmt === 'pdf' ? L('La fenêtre d’impression va s’ouvrir : choisissez « Enregistrer au format PDF » comme imprimante.', 'The print window will open: choose “Save as PDF” as the printer.')
      : fmt === 'html' ? L('Un fichier .html autonome : il s’ouvre par double-clic, sans connexion, avec la même navigation qu’ici. Seuls les éléments cochés y figurent.', 'A standalone .html file: it opens with a double-click, offline, with the same navigation as here. Only the ticked items are included.')
      : L('Document Word avec page de garde, sommaire et tableaux, modifiable.', 'Editable Word document with a cover page, table of contents and tables.');
  }
  function applyPreset(p) {
    boxes().forEach(function (b) {
      var id = b.getAttribute('data-id'), g = b.getAttribute('data-g');
      b.checked = p === 'all' || (p === 'current' && id === unit) || (p === g) || (p === 'general' && g === 'general') ||
        ((p === 'apps' || p === 'flows' || p === 'tables') && id === 'overview' && false);
    });
    refresh();
  }
  $('ex-preset').value = unit ? 'current' : 'all';
  applyPreset($('ex-preset').value);
  if (unit) { var sel = boxes().filter(function (b) { return b.checked; })[0]; if (sel) { var tr = $('ex-tree'); tr.scrollTop = Math.max(0, sel.closest('label').offsetTop - tr.offsetTop - 40); } }
  $('ex-preset').onchange = function () { applyPreset(this.value); };
  $('ex-format').onchange = refresh;
  box.addEventListener('change', function (e) {
    var t = e.target;
    if (t.hasAttribute('data-group')) { var g = t.getAttribute('data-group'); boxes().forEach(function (b) { if (b.getAttribute('data-g') === g && b.closest('label').style.display !== 'none') b.checked = t.checked; }); }
    if (t.hasAttribute('data-id') || t.hasAttribute('data-group')) { $('ex-preset').value = 'custom'; refresh(); }
  });
  $('ex-filter').oninput = function () { var q = this.value.trim().toLowerCase(); box.querySelectorAll('.ex-item').forEach(function (l) { l.style.display = !q || l.textContent.toLowerCase().indexOf(q) !== -1 ? '' : 'none'; }); };
  function close() { box.remove(); document.removeEventListener('keydown', onKey); }
  function onKey(e) { if (e.key === 'Escape') close(); }
  document.addEventListener('keydown', onKey);
  $('ex-x').onclick = close; $('ex-cancel').onclick = close;
  box.addEventListener('click', function (e) { if (e.target === box) close(); });
  $('ex-go').onclick = function () {
    var ids = boxes().filter(function (b) { return b.checked; }).map(function (b) { return b.getAttribute('data-id'); });
    var order = solutionPages();
    ids.sort(function (a, b) { var qa = a === 'quality' ? 1 : 0, qb = b === 'quality' ? 1 : 0; return qa - qb || order.indexOf(a) - order.indexOf(b); });
    var opt = { screens: $('ex-screens').checked, detail: $('ex-steps').checked, system: $('ex-system').checked };
    var preset = $('ex-preset').value, fmt = $('ex-format').value;
    var scope = scopeLabel(ids, preset);
    var btn = this; btn.disabled = true; btn.textContent = L('Génération…', 'Generating…');
    setTimeout(function () {
      runExport(fmt, ids, opt, scope).then(function () { close(); }).catch(function (e) { alert(L('Échec de l’export : ', 'Export failed: ') + (e && e.message || e)); btn.disabled = false; btn.textContent = L('Générer', 'Generate'); });
    }, 30);
  };
}
function scopeLabel(ids, preset) {
  var all = solutionPages().filter(function (id) { return id.indexOf('screen:') !== 0; });
  if (preset === 'all' || ids.length === all.length) return L('Documentation complète de la solution', 'Complete solution documentation');
  if (ids.length === 1) {
    var k = ids[0].split(':')[0], t = unitTitle(ids[0]);
    return ({ app: L('Application : ', 'App: '), flow: L('Flux : ', 'Flow: '), table: L('Table : ', 'Table: ') }[k] || '') + t;
  }
  var c = { app: 0, flow: 0, table: 0, other: 0 };
  ids.forEach(function (id) { var k = id.split(':')[0]; if (c[k] !== undefined) c[k]++; else c.other++; });
  var parts = [];
  if (c.app) parts.push(c.app + L(' application(s)', ' app(s)'));
  if (c.flow) parts.push(c.flow + L(' flux', ' flow(s)'));
  if (c.table) parts.push(c.table + L(' table(s)', ' table(s)'));
  if (c.other) parts.push(c.other + L(' section(s) générale(s)', ' general section(s)'));
  return L('Sélection : ', 'Selection: ') + parts.join(', ');
}
function fileBase(scope) { return (SOL.info.name + ' - ' + scope).replace(/[\\/:*?"<>|]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 120); }
function runExport(fmt, ids, opt, scope) {
  var meta = exportMeta(scope);
  if (fmt === 'pdf') { printDoc(printHtml(exportSections(ids, opt), meta)); return Promise.resolve(); }
  if (fmt === 'docx') return docxBlob(exportSections(ids, opt), meta).then(function (b) { saveBlob(b, fileBase(scope) + '.docx'); });
  return exportHtmlSite(ids, opt, scope);
}
function subsetSolution(ids) {
  var keep = function (id) { return ids.indexOf(id) !== -1; };
  var s = JSON.parse(JSON.stringify(SOL));
  s.apps = s.apps.filter(function (a) { return keep('app:' + a.id); });
  s.flows = s.flows.filter(function (f) { return keep('flow:' + f.id); }).map(function (f) { delete f.raw; return f; });
  s.tables = s.tables.filter(function (t) { return keep('table:' + t.logical); });
  if (!keep('envvars')) s.envvars = [];
  if (!keep('connrefs')) s.connrefs = [];
  if (!keep('roles')) s.roles = [];
  if (!keep('choices')) s.choices = [];
  if (!keep('ai')) { s.aimodels = []; s.mdas = []; }
  if (!keep('overview')) { s.components = []; s.webresources = []; s.missing = []; }
  s.units = ids.slice();
  return s;
}
function exportHtmlSite(ids, opt, scope) {
  var sub = subsetSolution(ids);
  return viewerSource().then(function (src) {
    var boot = JSON.stringify({ kind: 'solution', sol: sub }).replace(/<\//g, '<\\/').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
    var out = src.replace(/<!--meta:start-->[\s\S]*?<!--meta:end-->/, '').replace(/var JSZIP_SRC = .*;\n/, function () { return 'var JSZIP_SRC = "";\n'; })
      .replace(/<meta name="robots" content="[^"]*">/, '<meta name="robots" content="noindex">')
      .replace(/<title>[\s\S]*?<\/title>/, function () { return '<title>' + esc(SOL.info.name + ' — ' + L('Documentation technique', 'Technical documentation')) + '</title>'; })
      .replace('var BOOT = null;', function () { return 'var BOOT = ' + boot + ';'; });
    saveBlob(new Blob([out], { type: 'text/html;charset=utf-8' }), fileBase(scope) + '.html');
  });
}

/* ---------- 5. Diagrammes (SVG, réutilisés dans la page, le PDF et Word) ---------- */
var DFONT = 'Segoe UI, Inter, Arial, sans-serif';
function svgUri(svg) { return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); }
function figHtml(b, print) {
  var parts = print && b.parts ? b.parts : [b];
  return parts.map(function (p, i) {
    var tall = !print && p.h > 1400;
    return '<figure class="pdv-fig' + (tall ? ' tall' : '') + '"><img src="' + svgUri(p.svg) + '" width="' + Math.round(p.w) + '" height="' + Math.round(p.h) + '" alt="' + esc(b.caption || '') + '">' +
      (b.caption ? '<figcaption>' + esc(b.caption) + (parts.length > 1 ? ' (' + (i + 1) + '/' + parts.length + ')' : '') + '</figcaption>' : '') + '</figure>';
  }).join('');
}
function trunc(s, n) { s = String(s == null ? '' : s); return s.length > n ? s.slice(0, n - 1) + '…' : s; }
function tw(s, size) { return String(s).length * size * 0.56; }
function txt(x, y, s, o) {
  o = o || {};
  return '<text x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" font-family="' + DFONT + '" font-size="' + (o.size || 12) + '"' + (o.weight ? ' font-weight="' + o.weight + '"' : '') +
    ' fill="' + (o.color || '#0c111d') + '"' + (o.anchor ? ' text-anchor="' + o.anchor + '"' : '') + '>' + esc(s) + '</text>';
}
function svgWrap(w, h, body) {
  w = Math.ceil(w); h = Math.ceil(h);
  return '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '">' +
    '<defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#64748b"/></marker>' +
    '<marker id="arb" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#3b4fd8"/></marker></defs>' +
    '<rect width="100%" height="100%" fill="#ffffff"/>' + body + '</svg>';
}
function box(x, y, w, h, fill, stroke, r) { return '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + h.toFixed(1) + '" rx="' + (r == null ? 8 : r) + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.3"/>'; }
function line(x1, y1, x2, y2, o) { o = o || {}; return '<path d="M' + x1.toFixed(1) + ',' + y1.toFixed(1) + ' L' + x2.toFixed(1) + ',' + y2.toFixed(1) + '" stroke="' + (o.color || '#64748b') + '" stroke-width="' + (o.width || 1.4) + '" fill="none"' + (o.dash ? ' stroke-dasharray="5 4"' : '') + (o.arrow === false ? '' : ' marker-end="url(#' + (o.marker || 'ar') + ')"') + '/>'; }
function curve(x1, y1, x2, y2, o) {
  o = o || {}; var dx = Math.max(40, Math.abs(x2 - x1) / 2);
  return '<path d="M' + x1.toFixed(1) + ',' + y1.toFixed(1) + ' C' + (x1 + dx).toFixed(1) + ',' + y1.toFixed(1) + ' ' + (x2 - dx).toFixed(1) + ',' + y2.toFixed(1) + ' ' + x2.toFixed(1) + ',' + y2.toFixed(1) + '" stroke="' + (o.color || '#94a3b8') + '" stroke-width="' + (o.width || 1.3) + '" fill="none"' + (o.dash ? ' stroke-dasharray="5 4"' : '') + ' marker-end="url(#' + (o.marker || 'ar') + ')" opacity="' + (o.opacity || 0.9) + '"/>';
}

/* --- Flux : schéma des étapes (blocs, conditions, boucles) --- */
var STEP_STYLE = {
  connector: ['#eef2ff', '#3b4fd8'], control: ['#fff7e6', '#b45309'], loop: ['#ecfdf5', '#047857'], scope: ['#f8fafc', '#64748b'],
  variable: ['#f1f5f9', '#475569'], data: ['#f5f3ff', '#6d28d9'], child: ['#fdf2f8', '#be185d'], http: ['#fef2f2', '#b91c1c'], end: ['#fef2f2', '#7f1d1d'], trigger: ['#0c111d', '#0c111d']
};
function stepKind(s) {
  if (/^(OpenApiConnection|ApiConnection|OpenApiConnectionWebhook)$/.test(s.type)) return 'connector';
  if (s.type === 'If' || s.type === 'Switch') return 'control';
  if (s.type === 'Foreach' || s.type === 'Until') return 'loop';
  if (s.type === 'Scope') return 'scope';
  if (/Variable$/.test(s.type)) return 'variable';
  if (s.type === 'Workflow') return 'child';
  if (s.type === 'Http') return 'http';
  if (s.type === 'Terminate') return 'end';
  return 'data';
}
function stepTree(steps) {
  var root = { children: [] }, stack = [root];
  steps.forEach(function (s, i) {
    var n = { s: s, idx: i + 1, children: [] };
    while (stack.length - 1 > s.depth) stack.pop();
    var parent = stack[stack.length - 1];
    parent.children.push(n);
    stack.push(n);
  });
  return root.children;
}
var FW = 250, FH = 50, FGAP = 26;
function layAction(n) {
  var s = n.s, st = STEP_STYLE[stepKind(s)];
  var sub = s.connector ? connLabel(s.connector) + (s.operation ? ' · ' + s.operation : '') : actionType(s.type, s.kind);
  return { w: FW, h: FH, draw: function (x, y) {
    return box(x, y, FW, FH, st[0], st[1]) + '<rect x="' + x + '" y="' + y + '" width="5" height="' + FH + '" rx="2" fill="' + st[1] + '"/>' +
      txt(x + 14, y + 20, trunc(n.idx + '. ' + s.name, 36), { size: 12.5, weight: 600 }) + txt(x + 14, y + 38, trunc(sub, 40), { size: 11, color: '#475066' }) +
      (s.errorHandling ? txt(x + FW - 10, y + 16, '⚠', { size: 12, color: '#b45309', anchor: 'end' }) : '');
  } };
}
function laySeq(nodes) {
  if (!nodes.length) return { w: FW * 0.6, h: 30, draw: function (x, y) { return box(x, y, FW * 0.6, 30, '#ffffff', '#cbd5e1', 6) + txt(x + FW * 0.3, y + 19, L('(aucune étape)', '(no steps)'), { size: 11, color: '#94a3b8', anchor: 'middle' }); } };
  var items = nodes.map(layNode);
  var w = Math.max.apply(null, items.map(function (i) { return i.w; }));
  var h = items.reduce(function (a, i) { return a + i.h; }, 0) + FGAP * (items.length - 1);
  return { w: w, h: h, draw: function (x, y) {
    var out = '', cy = y;
    items.forEach(function (it, k) {
      var ix = x + (w - it.w) / 2;
      out += it.draw(ix, cy);
      if (k < items.length - 1) out += line(x + w / 2, cy + it.h, x + w / 2, cy + it.h + FGAP - 2);
      cy += it.h + FGAP;
    });
    return out;
  } };
}
function layNode(n) {
  var t = n.s.type;
  if (t === 'If' || t === 'Switch') {
    var groups = {}, order = [];
    n.children.forEach(function (c) { var b = c.s.branch || ''; if (!groups[b]) { groups[b] = []; order.push(b); } groups[b].push(c); });
    if (t === 'If') { [L('Si oui', 'If yes'), L('Si non', 'If no')].forEach(function (b) { if (!groups[b]) { groups[b] = []; order.push(b); } }); order.sort(function (a, b) { return a === L('Si oui', 'If yes') ? -1 : b === L('Si oui', 'If yes') ? 1 : 0; }); }
    var head = layAction(n), branches = order.map(function (b) { return { label: b, lay: laySeq(groups[b]) }; });
    var bw = branches.reduce(function (a, b) { return a + b.lay.w; }, 0) + 34 * (branches.length - 1);
    var w = Math.max(head.w, bw), bh = Math.max.apply(null, branches.map(function (b) { return b.lay.h; }));
    var h = head.h + 44 + bh + 30;
    return { w: w, h: h, draw: function (x, y) {
      var out = head.draw(x + (w - head.w) / 2, y), cx = x + (w - bw) / 2, top = y + head.h + 44, bottom = top + bh + 22, mid = x + w / 2;
      branches.forEach(function (b) {
        var bx = cx + b.lay.w / 2;
        out += '<path d="M' + mid + ',' + (y + head.h) + ' L' + mid + ',' + (y + head.h + 14) + ' L' + bx + ',' + (y + head.h + 14) + ' L' + bx + ',' + (top - 2) + '" stroke="#b45309" stroke-width="1.4" fill="none" marker-end="url(#ar)"/>';
        out += '<rect x="' + (bx - tw(b.label, 10.5) / 2 - 7) + '" y="' + (y + head.h + 18) + '" width="' + (tw(b.label, 10.5) + 14) + '" height="17" rx="8" fill="#fff7e6" stroke="#f3c88b"/>' + txt(bx, y + head.h + 30, b.label, { size: 10.5, weight: 600, color: '#92400e', anchor: 'middle' });
        out += b.lay.draw(cx, top);
        out += '<path d="M' + bx + ',' + (top + b.lay.h) + ' L' + bx + ',' + bottom + ' L' + mid + ',' + bottom + '" stroke="#cbd5e1" stroke-width="1.3" fill="none"/>';
        cx += b.lay.w + 34;
      });
      out += '<circle cx="' + mid + '" cy="' + bottom + '" r="3.5" fill="#94a3b8"/>';
      return out;
    } };
  }
  if (t === 'Foreach' || t === 'Until' || t === 'Scope') {
    var head2 = layAction(n), inner = laySeq(n.children), pad = 18;
    var w2 = Math.max(head2.w, inner.w) + pad * 2, h2 = head2.h + 22 + inner.h + pad;
    var st = STEP_STYLE[stepKind(n.s)];
    return { w: w2, h: h2, draw: function (x, y) {
      return '<rect x="' + x + '" y="' + y + '" width="' + w2 + '" height="' + h2 + '" rx="12" fill="' + st[0] + '" fill-opacity="0.45" stroke="' + st[1] + '" stroke-dasharray="6 4" stroke-width="1.2"/>' +
        head2.draw(x + (w2 - head2.w) / 2, y) + line(x + w2 / 2, y + head2.h, x + w2 / 2, y + head2.h + 20) + inner.draw(x + (w2 - inner.w) / 2, y + head2.h + 22) +
        (t !== 'Scope' ? txt(x + w2 - 10, y + h2 - 8, t === 'Foreach' ? L('↻ pour chaque élément', '↻ for each item') : L('↻ jusqu’à la condition', '↻ until condition'), { size: 10.5, color: st[1], anchor: 'end' }) : '');
    } };
  }
  return layAction(n);
}
function layTrigger(f) {
  var tr = f.trigger || {}, label = triggerType(f.trigger), sub = tr.connector ? connLabel(tr.connector) + (tr.operation ? ' · ' + tr.operation : '') : (tr.kind || '');
  return { w: FW, h: FH, draw: function (x, y) { return box(x, y, FW, FH, '#0c111d', '#0c111d', 25) + txt(x + FW / 2, y + 21, trunc(L('Déclencheur : ', 'Trigger: ') + label, 38), { size: 12, weight: 600, color: '#fff', anchor: 'middle' }) + txt(x + FW / 2, y + 38, trunc(sub, 40), { size: 11, color: '#cbd5e1', anchor: 'middle' }); } };
}
function flowDiagram(f) {
  var tree = stepTree(f.steps || []);
  function render(nodes, withTrigger) {
    var seq = laySeq(nodes), trig = withTrigger ? layTrigger(f) : null, m = 24;
    var w = Math.max(seq.w, trig ? trig.w : 0) + m * 2, top = m + (trig ? trig.h + FGAP : 0), h = top + seq.h + m;
    var body = '';
    if (trig) { body += trig.draw((w - trig.w) / 2, m) + line(w / 2, m + trig.h, w / 2, top - 2); }
    body += seq.draw((w - seq.w) / 2, top);
    return { svg: svgWrap(w, h, body), w: w, h: h };
  }
  var full = render(tree, true);
  // Découpage pour le PDF et Word : morceaux d'environ 1 100 px de haut.
  var parts = [], cur = [], first = true, acc = 0;
  tree.forEach(function (n) {
    var hh = layNode(n).h + FGAP;
    if (cur.length && acc + hh > 1100) { parts.push(render(cur, first)); first = false; cur = []; acc = 0; }
    cur.push(n); acc += hh + (first && !cur.length ? FH + FGAP : 0);
  });
  if (cur.length) parts.push(render(cur, first));
  return { t: 'svg', svg: full.svg, w: full.w, h: full.h, parts: parts.length > 1 ? parts : null, caption: L('Schéma du flux ', 'Flow diagram ') + f.name };
}

/* --- Modèle de données Dataverse --- */
function tableRels(tables) {
  var set = {}; tables.forEach(function (t) { set[t.logical] = t; });
  var seen = {}, out = [];
  tables.forEach(function (t) {
    t.relationships.forEach(function (r) {
      if (!r.custom || seen[r.name]) return;
      var a, b;
      if (r.type === 'ManyToMany') { a = r.first; b = r.second; } else { a = r.referencing; b = r.referenced; }
      if (set[a] && set[b] && a !== b) { seen[r.name] = 1; out.push({ from: a, to: b, attr: r.attribute || r.intersect || '', nn: r.type === 'ManyToMany' }); }
    });
  });
  return out;
}
function tableBox(t, x, y, w, maxRows, highlight) {
  var cols = t.columns.filter(function (c) { return c.custom && (c.type === 'lookup' || c.type === 'customer' || c.type === 'owner'); });
  var prim = t.columns.filter(function (c) { return c.logical === (t.logical.split('_')[0] + '_name') || /^(nvarchar)$/.test(c.type) && /_name$/.test(c.logical); })[0];
  var rows = (prim ? [['🔑 ' + (prim.name || prim.logical), '']] : []).concat(cols.slice(0, maxRows).map(function (c) { return ['→ ' + (c.name || c.logical), L('recherche', 'lookup')]; }));
  if (cols.length > maxRows) rows.push(['+ ' + (cols.length - maxRows) + L(' autres', ' more'), '']);
  var extra = t.columns.filter(function (c) { return c.custom; }).length;
  var h = 46 + rows.length * 18 + 10;
  var out = box(x, y, w, h, '#ffffff', highlight ? '#3b4fd8' : '#94a3b8', 10) +
    '<path d="M' + (x + 1) + ',' + (y + 40) + ' L' + (x + w - 1) + ',' + (y + 40) + '" stroke="#e1e5ee"/>' +
    '<rect x="' + (x + 0.6) + '" y="' + (y + 0.6) + '" width="' + (w - 1.2) + '" height="39" rx="10" fill="' + (highlight ? '#eceffe' : '#f1f5f9') + '"/>' +
    txt(x + 12, y + 18, trunc(t.name, Math.floor(w / 7.4)), { size: 12.5, weight: 700 }) + txt(x + 12, y + 33, trunc(t.logical + ' · ' + extra + L(' col.', ' cols'), Math.floor(w / 6.4)), { size: 10.5, color: '#5d667a' });
  rows.forEach(function (r, i) { out += txt(x + 12, y + 58 + i * 18, trunc(r[0], Math.floor(w / 6.6)), { size: 11, color: i === 0 && prim ? '#0c111d' : '#2a379a' }); });
  return { svg: out, h: h };
}
function edgePoint(b, tx, ty) {
  var cx = b.x + b.w / 2, cy = b.y + b.h / 2, dx = tx - cx, dy = ty - cy;
  if (!dx && !dy) return [cx, cy];
  var sx = (b.w / 2) / Math.abs(dx || 1e-9), sy = (b.h / 2) / Math.abs(dy || 1e-9), k = Math.min(sx, sy);
  return [cx + dx * k, cy + dy * k];
}
function modelDiagram(tables) {
  if (!tables.length) return null;
  var rels = tableRels(tables), deg = {}, adj = {}, byName = {};
  tables.forEach(function (t) { adj[t.logical] = []; byName[t.logical] = t; });
  rels.forEach(function (r) { deg[r.from] = (deg[r.from] || 0) + 1; deg[r.to] = (deg[r.to] || 0) + 1; adj[r.from].push(r.to); adj[r.to].push(r.from); });
  var linked = tables.filter(function (t) { return deg[t.logical]; }), alone = tables.filter(function (t) { return !deg[t.logical]; });
  // Ordre BFS depuis la table la plus reliée, placé en spirale autour du centre de la grille.
  var order = [], done = {};
  linked.slice().sort(function (a, b) { return deg[b.logical] - deg[a.logical] || natural(a.name, b.name); }).forEach(function (t) {
    if (done[t.logical]) return; var q = [t.logical]; done[t.logical] = 1;
    while (q.length) { var c = q.shift(); order.push(c); adj[c].slice().sort(function (a, b) { return deg[b] - deg[a]; }).forEach(function (x) { if (!done[x]) { done[x] = 1; q.push(x); } }); }
  });
  var W = 210, GX = 110, GY = 80, m = 30, cols = Math.max(1, Math.min(5, Math.ceil(Math.sqrt(order.length)))), rows = Math.ceil(order.length / cols);
  var cells = []; for (var r = 0; r < rows; r++) for (var c = 0; c < cols; c++) cells.push([r, c]);
  var cr = (rows - 1) / 2, cc = (cols - 1) / 2;
  cells.sort(function (x, y) { return (Math.hypot(x[0] - cr, x[1] - cc) - Math.hypot(y[0] - cr, y[1] - cc)) || x[0] - y[0] || x[1] - y[1]; });
  var grid = {}, rowH = [];
  order.forEach(function (n, i) { var cell = cells[i], hb = tableBox(byName[n], 0, 0, W, 5).h; grid[n] = cell; rowH[cell[0]] = Math.max(rowH[cell[0]] || 0, hb); });
  for (var k = 0; k < rows; k++) rowH[k] = rowH[k] || 0;
  var rowY = [m]; for (var r2 = 1; r2 < rows; r2++) rowY[r2] = rowY[r2 - 1] + rowH[r2 - 1] + GY;
  var boxes = {};
  order.forEach(function (n) { var cell = grid[n]; boxes[n] = { x: m + cell[1] * (W + GX), y: rowY[cell[0]], w: W, h: tableBox(byName[n], 0, 0, W, 5).h }; });
  var w = m * 2 + cols * (W + GX) - GX, h = order.length ? rowY[rows - 1] + rowH[rows - 1] + m : m;
  var body = '';
  rels.forEach(function (rel) {
    var a = boxes[rel.from], b = boxes[rel.to]; if (!a || !b) return;
    var p1 = edgePoint(a, b.x + b.w / 2, b.y + b.h / 2), p2 = edgePoint(b, a.x + a.w / 2, a.y + a.h / 2);
    var mx = (p1[0] + p2[0]) / 2, my = (p1[1] + p2[1]) / 2, dx = p2[0] - p1[0], dy = p2[1] - p1[1], len = Math.hypot(dx, dy) || 1, bend = Math.min(40, len * 0.12);
    var qx = mx - dy / len * bend, qy = my + dx / len * bend;
    body += '<path d="M' + p1[0].toFixed(1) + ',' + p1[1].toFixed(1) + ' Q' + qx.toFixed(1) + ',' + qy.toFixed(1) + ' ' + p2[0].toFixed(1) + ',' + p2[1].toFixed(1) + '" stroke="' + (rel.nn ? '#be185d' : '#3b4fd8') + '" stroke-width="1.3" fill="none" opacity="0.6" marker-end="url(#arb)"/>';
  });
  order.forEach(function (n) { var b = boxes[n]; body += tableBox(byName[n], b.x, b.y, W, 5).svg; });
  if (alone.length) {
    var y0 = h + 10, AW = 200, AH = 40, acols = Math.max(1, Math.floor((Math.max(w, 900) - m * 2 + 14) / (AW + 14)));
    w = Math.max(w, m * 2 + Math.min(acols, alone.length) * (AW + 14) - 14);
    body += '<path d="M' + m + ',' + (y0 - 6) + ' L' + (w - m) + ',' + (y0 - 6) + '" stroke="#e1e5ee"/>' + txt(m, y0 + 14, L('Tables sans relation avec les autres tables de la solution', 'Tables with no relationship to other tables in the solution'), { size: 12, weight: 700, color: '#5d667a' });
    alone.sort(function (a, b) { return natural(a.name, b.name); }).forEach(function (t, i) {
      var x = m + (i % acols) * (AW + 14), y = y0 + 28 + Math.floor(i / acols) * (AH + 10);
      body += box(x, y, AW, AH, '#f8fafc', '#cbd5e1', 8) + txt(x + 10, y + 17, trunc(t.name, 28), { size: 11.5, weight: 600 }) + txt(x + 10, y + 32, trunc(t.logical, 32), { size: 10, color: '#5d667a' });
    });
    h = y0 + 28 + Math.ceil(alone.length / acols) * (AH + 10) + m;
  }
  return { t: 'svg', svg: svgWrap(w, h, body), w: w, h: h, caption: L('Modèle de données : chaque flèche part de la table qui contient la colonne de recherche (→) et pointe vers la table référencée. Le détail des relations est listé sous le schéma.', 'Data model: each arrow starts at the table holding the lookup column (→) and points to the referenced table. Relationship details are listed below the diagram.') };
}
function tableNeighborhood(t) {
  var rels = t.relationships.filter(function (r) { return r.custom; });
  if (!rels.length) return null;
  var others = [];
  rels.forEach(function (r) {
    var other, dir;
    if (r.type === 'ManyToMany') { other = r.first === t.logical ? r.second : r.first; dir = 'nn'; }
    else if (r.referencing === t.logical) { other = r.referenced; dir = 'out'; } else { other = r.referencing; dir = 'in'; }
    if (other === t.logical) dir = 'self';
    others.push({ name: other, dir: dir, attr: r.attribute || r.intersect || '' });
  });
  others = others.slice(0, 16);
  var W = 200, cw = 230, ch = 0, center = tableBox(t, 0, 0, cw, 6, true);
  ch = center.h;
  var n = others.length, R = Math.max(190, n * 26), m = 30;
  var w = R * 2 + W + m * 2 + 60, h = R * 2 + 80 + m * 2;
  var cx = w / 2, cy = h / 2;
  var body = '', boxesSvg = '';
  var cb = { x: cx - cw / 2, y: cy - ch / 2, w: cw, h: ch };
  others.forEach(function (o, i) {
    var ang = -Math.PI / 2 + (2 * Math.PI * i) / n, ox = cx + Math.cos(ang) * R, oy = cy + Math.sin(ang) * (R * 0.78);
    var ot = solTable(o.name), label = ot ? ot.name : o.name;
    var bh = 40, bx = ox - W / 2, by = oy - bh / 2, ob = { x: bx, y: by, w: W, h: bh };
    boxesSvg += box(bx, by, W, bh, ot ? '#f8fafc' : '#ffffff', '#94a3b8', 10) + txt(ox, oy - 2, trunc(label, 28), { size: 12, weight: 600, anchor: 'middle' }) + txt(ox, oy + 13, trunc(o.name, 32), { size: 10, color: '#5d667a', anchor: 'middle' });
    var p1, p2;
    if (o.dir === 'in') { p1 = edgePoint(ob, cx, cy); p2 = edgePoint(cb, ox, oy); } else { p1 = edgePoint(cb, ox, oy); p2 = edgePoint(ob, cx, cy); }
    body += line(p1[0], p1[1], p2[0], p2[1], { color: o.dir === 'nn' ? '#be185d' : '#3b4fd8', marker: 'arb' });
    var mx = (p1[0] + p2[0]) / 2, my = (p1[1] + p2[1]) / 2, lab = trunc(o.dir === 'nn' ? 'N:N' : o.attr, 24);
    boxesSvg += '<rect x="' + (mx - tw(lab, 10) / 2 - 5) + '" y="' + (my - 9) + '" width="' + (tw(lab, 10) + 10) + '" height="16" rx="8" fill="#ffffff" stroke="#e1e5ee"/>' + txt(mx, my + 3, lab, { size: 10, color: '#2a379a', anchor: 'middle' });
  });
  body += tableBox(t, cb.x, cb.y, cw, 6, true).svg;
  return { t: 'svg', svg: svgWrap(w, h, body + boxesSvg), w: w, h: h, caption: L('Relations de la table : flèche vers la table référencée par la colonne de recherche.', 'Table relationships: arrow toward the table referenced by the lookup column.') };
}

/* --- Navigation entre écrans --- */
function screenNavigation(a) {
  var names = a.screens.map(function (x) { return x.name; }), edges = [], seen = {};
  var re = /Navigate\(\s*(?:'([^']+)'|([A-Za-z_][\w.-]*))/g;
  function scan(from, text) { var m; re.lastIndex = 0; while ((m = re.exec(text))) { var to = m[1] || m[2]; if (names.indexOf(to) !== -1 && to !== from && !seen[from + '>' + to]) { seen[from + '>' + to] = 1; edges.push([from, to]); } } }
  function allText(props, controls) { return props.map(function (p) { return p[1]; }).join('\n') + '\n' + (controls || []).map(function (c) { return c.props.map(function (p) { return p[1]; }).join('\n'); }).join('\n'); }
  a.screens.forEach(function (x) { scan(x.name, allText(x.props, x.controls)); });
  a.components.forEach(function (c) { scan('⧉ ' + c.name, allText(c.props, c.controls) + '\n' + c.custom.map(function (p) { return p[1]; }).join('\n')); });
  scan(L('Application (OnStart / formules)', 'App (OnStart / formulas)'), a.formulas.map(function (p) { return p[1]; }).join('\n'));
  if (!edges.length) return null;
  var sources = [], targets = [];
  edges.forEach(function (e) { if (sources.indexOf(e[0]) === -1) sources.push(e[0]); if (targets.indexOf(e[1]) === -1) targets.push(e[1]); });
  function rank(n) { var i = names.indexOf(n); return i === -1 ? -1 : i; }
  sources.sort(function (x, y) { return rank(x) - rank(y); }); targets.sort(function (x, y) { return rank(x) - rank(y); });
  var W = 230, H = 32, GY = 8, GX = 260, m = 28, head = 26;
  var n = Math.max(sources.length, targets.length), h = m * 2 + head + n * (H + GY), w = m * 2 + W * 2 + GX;
  var ps = {}, pt = {};
  sources.forEach(function (x, i) { ps[x] = m + head + (n - sources.length) * (H + GY) / 2 + i * (H + GY); });
  targets.forEach(function (x, i) { pt[x] = m + head + (n - targets.length) * (H + GY) / 2 + i * (H + GY); });
  var body = txt(m, m + 10, L('Écran ou composant qui navigue', 'Screen or component that navigates'), { size: 12, weight: 700, color: '#2a379a' }) +
    txt(m + W + GX, m + 10, L('Écran affiché', 'Screen shown'), { size: 12, weight: 700, color: '#2a379a' });
  edges.forEach(function (e) { body += curve(m + W, ps[e[0]] + H / 2, m + W + GX - 2, pt[e[1]] + H / 2, { color: /^⧉/.test(e[0]) ? '#be185d' : '#3b4fd8', marker: 'arb', opacity: 0.45 }); });
  sources.forEach(function (x) { var comp = /^⧉/.test(x); body += box(m, ps[x], W, H, comp ? '#fdf2f8' : '#ffffff', comp ? '#be185d' : '#94a3b8', 8) + txt(m + 10, ps[x] + 20, trunc(x, 32), { size: 11.5, weight: 600 }); });
  targets.forEach(function (x) { body += box(m + W + GX, pt[x], W, H, '#eef2ff', '#3b4fd8', 8) + txt(m + W + GX + 10, pt[x] + 20, trunc(x, 32), { size: 11.5, weight: 600 }); });
  var orphan = names.filter(function (x) { return targets.indexOf(x) === -1; });
  return { t: 'svg', svg: svgWrap(w, h, body), w: w, h: h,
    caption: L('Appels Navigate() : à gauche l’écran ou le composant (⧉) qui navigue, à droite l’écran affiché.', 'Navigate() calls: on the left the screen or component (⧉) that navigates, on the right the screen shown.') +
      (orphan.length ? L(' Écrans jamais ciblés par Navigate : ', ' Screens never targeted by Navigate: ') + orphan.join(', ') + '.' : '') };
}

/* --- Architecture de la solution --- */
function shortFlowName(n) { var x = String(n).replace(/^\s*\[[^\]]*\]\s*[-–:]?\s*/, ''); return x || n; }
function architectureDiagram() {
  var apps = SOL.apps, flows = flowsInScope().slice().sort(function (a, b) { return natural(shortFlowName(a.name), shortFlowName(b.name)); });
  var tables = customTables().filter(function (t) { return (t.usedByApps || []).length || (t.usedByFlows || []).length; }).sort(function (a, b) { return natural(a.name, b.name); });
  if (!apps.length && !flows.length) return null;
  var W = 250, H = 42, GY = 10, GX = 150, m = 30, head = 30;
  var colsData = [
    { title: L('Applications', 'Apps'), items: apps.map(function (a) { return { key: 'a:' + a.id, label: a.name, sub: a.screens.length + L(' écrans', ' screens'), fill: '#f5e8fa', stroke: '#7b2a8f' }; }) },
    { title: L('Flux cloud', 'Cloud flows'), items: flows.map(function (f) { return { key: 'f:' + f.id, label: shortFlowName(f.name), sub: flowConnectors(f).filter(function (c) { return !/commondataservice/.test(c); }).map(connLabel).join(' · ') || L('Dataverse uniquement', 'Dataverse only'), fill: f.state === 'on' ? '#eef2ff' : '#f1f5f9', stroke: f.state === 'on' ? '#1f5fd6' : '#94a3b8' }; }) },
    { title: L('Tables Dataverse', 'Dataverse tables'), items: tables.map(function (t) { return { key: 't:' + t.logical, label: t.name, sub: t.logical, fill: '#ecfdf5', stroke: '#047857', dot: (t.usedByApps || []).length > 0 }; }) }
  ].filter(function (c) { return c.items.length; });
  var nC = colsData.length, maxRows = Math.max.apply(null, colsData.map(function (c) { return c.items.length; }));
  var h = m * 2 + head + maxRows * (H + GY) + 26, w = m * 2 + nC * W + (nC - 1) * GX, pos = {};
  colsData.forEach(function (c, ci) {
    var offset = (maxRows - c.items.length) * (H + GY) / 2;
    c.items.forEach(function (it, ri) { pos[it.key] = { x: m + ci * (W + GX), y: m + head + offset + ri * (H + GY) }; });
  });
  var edges = '';
  function link(a, b, color) { var p = pos[a], q = pos[b]; if (!p || !q) return; edges += curve(p.x + W, p.y + H / 2, q.x - 2, q.y + H / 2, { color: color, opacity: 0.55 }); }
  apps.forEach(function (a) { (a.flows || []).forEach(function (fid) { link('a:' + a.id, 'f:' + fid, '#7b2a8f'); }); });
  flows.forEach(function (f) {
    (f.tables || []).forEach(function (t) { link('f:' + f.id, 't:' + t, '#1f5fd6'); });
    (f.childFlows || []).forEach(function (c) { var p = pos['f:' + f.id], q = pos['f:' + c]; if (p && q) edges += '<path d="M' + (p.x + W) + ',' + (p.y + H / 2) + ' C' + (p.x + W + 55) + ',' + (p.y + H / 2) + ' ' + (q.x + W + 55) + ',' + (q.y + H / 2) + ' ' + (q.x + W + 2) + ',' + (q.y + H / 2) + '" stroke="#be185d" stroke-dasharray="4 3" fill="none" marker-end="url(#ar)" opacity="0.8"/>'; });
  });
  var body = edges;
  colsData.forEach(function (c, ci) {
    body += txt(m + ci * (W + GX), m + 12, c.title + ' (' + c.items.length + ')', { size: 12.5, weight: 700, color: '#2a379a' });
    c.items.forEach(function (it) {
      var p = pos[it.key];
      body += box(p.x, p.y, W, H, it.fill, it.stroke, 8) + txt(p.x + 10, p.y + 17, trunc(it.label, 34), { size: 11.5, weight: 600 }) + txt(p.x + 10, p.y + 33, trunc(it.sub, 40), { size: 10, color: '#5d667a' });
      if (it.dot) body += '<circle cx="' + (p.x + W - 12) + '" cy="' + (p.y + 12) + '" r="5" fill="#7b2a8f"><title>App</title></circle>';
    });
  });
  var ly = h - m + 4;
  body += '<circle cx="' + (m + 5) + '" cy="' + (ly - 4) + '" r="5" fill="#7b2a8f"/>' + txt(m + 16, ly, L('Table lue ou modifiée directement par une application', 'Table read or changed directly by an app'), { size: 11, color: '#5d667a' }) +
    '<path d="M' + (m + 330) + ',' + (ly - 4) + ' L' + (m + 360) + ',' + (ly - 4) + '" stroke="#be185d" stroke-dasharray="4 3"/>' + txt(m + 368, ly, L('Flux enfant appelé', 'Child flow called'), { size: 11, color: '#5d667a' });
  return { t: 'svg', svg: svgWrap(w, h, body), w: w, h: h, caption: L('Architecture : applications → flux appelés → tables Dataverse utilisées. Les connecteurs de chaque flux sont indiqués dans sa case.', 'Architecture: apps → flows called → Dataverse tables used. Each flow box lists its connectors.') };
}

/* --- PNG pour Word --- */
function svgToPng(svg, w, h) {
  return new Promise(function (ok, ko) {
    var img = new Image();
    var scale = Math.min(2, 7000 / Math.max(w, h));
    img.onload = function () {
      var c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w * scale)); c.height = Math.max(1, Math.round(h * scale));
      var ctx = c.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height); ctx.drawImage(img, 0, 0, c.width, c.height);
      c.toBlob(function (b) { if (!b) return ko(new Error('PNG')); b.arrayBuffer().then(function (buf) { ok(new Uint8Array(buf)); }); }, 'image/png');
    };
    img.onerror = function () { ko(new Error(L('Diagramme illisible.', 'Unreadable diagram.'))); };
    img.src = svgUri(svg);
  });
}
