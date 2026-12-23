// ==UserScript==
// @name         Modulr - Import Aircall
// @namespace    https://github.com/BiggerThanTheMall
// @version      1.2.4
// @description  Recherche un appel Aircall depuis la fiche client Modulr puis crée un événement d'appel normalisé.
// @match        https://courtage.modulr.fr/fr/scripts/clients*
// @grant        none
// @updateURL    https://raw.githubusercontent.com/BiggerThanTheMall/modulr-aircall-import/main/modulr-aircall-import.user.js
// @downloadURL  https://raw.githubusercontent.com/BiggerThanTheMall/modulr-aircall-import/main/modulr-aircall-import.user.js
// ==/UserScript==

(function () {
  'use strict';

  const VERSION = '1.2.4';
  const API_ROOT = 'https://aircallmodulr.netlify.app';
  const BTN_ID = 'modulr-aircall-import-btn';
  const MODAL_ID = 'modulr-aircall-modal';
  const HOURS = 48;
  // Official Aircall symbol: https://aircall.io/favicon.svg (embedded, no external request).
  const AIRCALL_LOGO = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg fill="none" height="96" viewBox="0 0 96 96" width="96" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><clipPath id="a"><path d="m0 0h96v96h-96z"/></clipPath><mask id="b" height="96" maskUnits="userSpaceOnUse" width="96" x="0" y="0"><path d="m72.3746 2.06475c-5.414-1.24951-14.3136-2.06475-24.3746-2.06475-10.0611 0-18.9607.81524-24.3747 2.06475-10.7946 2.26519-19.29536 10.76595-21.56055 21.56055-1.24951 5.4141-2.06475 14.3137-2.06475 24.3747 0 10.0611.81524 18.9606 2.06475 24.3747 2.26519 10.7946 10.76595 19.2954 21.56055 21.5606 5.414 1.2495 14.3136 2.0647 24.3747 2.0647 10.061 0 18.9606-.8152 24.3746-2.0647 10.7947-2.2652 19.2955-10.766 21.5606-21.5606 1.2495-5.4141 2.0648-14.3136 2.0648-24.3747 0-10.061-.8153-18.9606-2.0648-24.3747-2.2651-10.7946-10.7659-19.29536-21.5606-21.56055z" fill="#fff"/></mask><g clip-path="url(#a)"><g mask="url(#b)"><path d="m72.3746 2.06475c-5.414-1.24951-14.3136-2.06475-24.3746-2.06475-10.0611 0-18.9607.81524-24.3747 2.06475-10.7946 2.26519-19.29536 10.76595-21.56055 21.56055-1.24951 5.4141-2.06475 14.3137-2.06475 24.3747 0 10.0611.81524 18.9606 2.06475 24.3747 2.26519 10.7946 10.76595 19.2954 21.56055 21.5606 5.414 1.2495 14.3136 2.0647 24.3747 2.0647 10.061 0 18.9606-.8152 24.3746-2.0647 10.7947-2.2652 19.2955-10.766 21.5606-21.5606 1.2495-5.4141 2.0648-14.3136 2.0648-24.3747 0-10.061-.8153-18.9606-2.0648-24.3747-2.2651-10.7946-10.7659-19.29536-21.5606-21.56055z" fill="#00bd82"/><path d="m59.5334 73.6917c-.9109-2.1682-2.8443-3.8009-5.1968-4.2945-1.4077-.3249-3.7215-.5368-6.3374-.5368s-4.9298.2119-6.3374.5368c-2.3357.4901-4.2583 2.103-5.1772 4.2481-.3187.7439-1.0822 1.1979-1.8901 1.1237-.1998-.0184-.3723-.0348-.5177-.0493-3.7642-.3748-6.723-.8976-8.4419-1.5078-.0028-.0015-.0062-.003-.0102-.0045-1.1536-.4335-1.9744-1.5468-1.9744-2.8519 0-.0324.0005-.0647.0015-.0969.0026-.0525.0057-.1062.0093-.1609.001-.0122.0021-.0244.0032-.0366.0033-.0341.0053-.0672.0062-.0991.293-3.9177 2.6723-13.0897 6.226-23.5586 4.0626-11.968 8.3111-21.657 10.2269-23.5469.3058-.3184.6587-.5851 1.0487-.7907.1522-.087.3451-.1701.5742-.2485.0059-.0021.0119-.0041.018-.0062 1.2587-.4256 3.5785-.7108 6.2325-.7108 2.6588 0 4.9786.2852 6.235.7101.0084.0028.0144.0048.0203.0069.229.0784.422.1615.5742.2485.39.2056.7428.4723 1.0458.7873.001.001.0019.0022.0029.0034 1.9157 1.8899 6.1643 11.5789 10.2269 23.5469 3.5537 10.4689 5.933 19.6409 6.226 23.5586.0008.0319.0029.065.0061.0991.0012.0122.0023.0244.0033.0366.0036.0547.0067.1084.0093.1609.001.0322.0015.0645.0015.0969 0 1.3051-.8208 2.4184-1.9744 2.8519-.004.0015-.0074.003-.0102.0045-1.7174.6096-4.6724 1.1321-8.432 1.5068-.1631.0163-.3604.035-.5917.0561-.7746.0707-1.5058-.3677-1.8064-1.0831z" fill="#fff"/></g></g></svg>');

  const COLLABORATORS = [
    { modulr: 'Ghais Kalah', aircall: 'Ghais Kalah' },
    { modulr: 'Jake CASIMIR', aircall: 'Jake CASIMIR' },
    { modulr: 'Eddy KALAH', aircall: 'Eddy Kalah' },
    { modulr: 'Nadia KALAH', aircall: 'Nadia Kalah' },
    { modulr: 'Sheana KRIEF', aircall: 'Sheana KRIEF' },
    { modulr: 'Doryan KALAH', aircall: 'Doryan Kalah' },
    { modulr: 'Youness OUACHBAB', aircall: 'Youness OUACHBAB' },
    { modulr: 'Louli VULLIOD-PIN', aircall: 'Louli VULLIOD' }
  ];

  const esc = value => String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

  const normalizeName = value => String(value || '')
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

    // Contact previews and related cards can repeat the primary card's IDs.
    function ltoaClientCard(doc) {
        const cards = [...doc.querySelectorAll('.vcard')].filter(n =>
            !n.closest('#clients_users_and_contacts,#related_clients,.client_association_sub_tab,span.hidden,.icons_cell'));
        const main = cards.filter(n => n.closest('.entity_info_block_0'));
        return (main.length ? main : cards).length === 1 ? (main[0] || cards[0]) : null;
    }

  function getClientId() {
    const url = new URL(location.href);
    if (!url.pathname.endsWith('/clients_card.php')) return '';
    const values = ['id','client_id','entity_id'].flatMap(k=>url.searchParams.getAll(k));
    const input = document.querySelector('#client_id_')?.value;
    if (input) values.push(input);
    for(const action of document.querySelectorAll('a.task_manage[id^="task:0:"]')) {
      if (action.closest('#related_clients,#clients_users_and_contacts,.client_association_sub_tab,span.hidden')) continue;
      const match = action.id.match(/^task:0:(?:class_name|entity_name):Client:entity_id:([1-9]\d*)(?::|$)/);
      if (match) values.push(match[1]);
    }
    return new Set(values).size === 1 && /^[1-9]\d*$/.test(values[0]) ? values[0] : '';
  }

  function getClientName() {
    return ltoaClientCard(document)?.querySelector('.vcard_name,.vcard_company_name')?.textContent?.trim() || 'Client';
  }

  function detectCurrentCollaborator() {
    const canon = value => normalizeName(value).split(' ').filter(Boolean).sort().join(' ');
    const modern = [...document.querySelectorAll('.connectedUser .app_header_user_name')];
    const legacy = document.querySelector('.connectedUser span.tooltip');
    const names = (modern.length ? modern.map(el=>el.textContent) :
      [legacy?.getAttribute('title'),legacy?.getAttribute('oldtitle'),legacy?.textContent]).map(canon).filter(n=>n.includes(' '));
    const matches = COLLABORATORS.filter(c=>names.includes(canon(c.modulr)));
    return matches.length === 1 ? matches[0] : null;
  }

  function normalizePhone(value) {
    return String(value || '').replace(/[^+\d]/g, '').trim();
  }

  function getPhonesOnPage() {
    const card = ltoaClientCard(document);
    if (!card) return [];
    const phones = [...card.querySelectorAll('a[href^="tel:"]')].map(a =>
      normalizePhone(a.getAttribute('href').slice(4).split(/[;?]/)[0] || a.textContent));
    return [...new Set(phones.filter(v=>/^\+?\d{8,15}$/.test(v)))].slice(0,10);
  }

  async function api(path) {
    const response = await fetch(`${API_ROOT}${path}`, {
      method: 'GET',
      mode: 'cors',
      credentials: 'omit',
      headers: { Accept: 'application/json' }
    });
    const text = await response.text();
    let body = {};
    try { body = JSON.parse(text || '{}'); } catch (_) {}
    if (!response.ok) throw new Error(body?.error || `API HTTP ${response.status}`);
    return body;
  }

  function formatDate(ts) {
    return ts ? new Date(Number(ts) * 1000).toLocaleDateString('fr-FR') : '';
  }
  function formatTime(ts) {
    return ts ? new Date(Number(ts) * 1000).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }) : '';
  }
  function formatDuration(seconds) {
    const total = Math.max(0, Number(seconds) || 0);
    const minutes = Math.floor(total / 60);
    const secs = total % 60;
    return `${minutes} min ${String(secs).padStart(2, '0')} s`;
  }

  function createModal(title, html, width = 820) {
    document.getElementById(MODAL_ID)?.remove();
    const overlay = document.createElement('div');
    overlay.id = MODAL_ID;
    overlay.style.cssText = 'position:fixed;inset:0;z-index:999999;background:rgba(15,23,42,.45);display:flex;align-items:center;justify-content:center;padding:20px';
    overlay.innerHTML = `
      <div style="width:min(${width}px,96vw);max-height:90vh;overflow:auto;background:#fff;border-radius:10px;box-shadow:0 22px 70px rgba(0,0,0,.30);font-family:Arial,sans-serif;color:#334155">
        <div style="display:flex;align-items:center;justify-content:space-between;padding:15px 18px;border-bottom:1px solid #e5e7eb;background:#f8fafc;position:sticky;top:0;z-index:2">
          <strong style="font-size:16px">${esc(title)}</strong>
          <button type="button" data-close style="border:0;background:transparent;font-size:24px;cursor:pointer;color:#64748b">×</button>
        </div>
        <div style="padding:18px">${html}</div>
      </div>`;
    document.body.appendChild(overlay);
    overlay.querySelector('[data-close]').onclick = () => overlay.remove();
    overlay.onclick = event => { if (event.target === overlay) overlay.remove(); };
    return overlay;
  }

  function phoneSourcePicker(pagePhones) {
    return new Promise(resolve => {
      const detected = [...new Set(pagePhones || [])];
      const phoneRows = detected.length
        ? detected.map(phone => `
          <label style="display:flex;align-items:center;gap:9px;padding:9px 10px;border:1px solid #e2e8f0;border-radius:7px;background:#fff;margin-bottom:7px;cursor:pointer">
            <input type="checkbox" data-page-phone value="${esc(phone)}" checked style="width:16px;height:16px">
            <span style="font-weight:600;color:#334155">${esc(phone)}</span>
          </label>`).join('')
        : '<div style="padding:10px 12px;border:1px dashed #cbd5e1;border-radius:7px;color:#94a3b8">Aucun numéro détecté sur cette fiche.</div>';

      const modal = createModal('Choisir le numéro de l’appel', `
        <div style="margin-bottom:14px;color:#64748b">L’événement sera enregistré sur <strong style="color:#334155">${esc(getClientName())}</strong>. Choisissez quel numéro Aircall rechercher.</div>
        <label style="display:block;border:1px solid #dbe2ea;border-radius:9px;padding:14px;margin-bottom:12px;background:#f8fafc;cursor:${detected.length ? 'pointer' : 'default'}">
          <div style="display:flex;align-items:center;gap:9px;margin-bottom:10px">
            <input type="radio" name="aircall-phone-source" value="page" ${detected.length ? 'checked' : 'disabled'}>
            <strong>Numéro(s) de la fiche client</strong>
          </div>
          <div style="padding-left:25px">${phoneRows}</div>
        </label>
        <label style="display:block;border:1px solid #dbe2ea;border-radius:9px;padding:14px;background:#fff;cursor:pointer">
          <div style="display:flex;align-items:center;gap:9px;margin-bottom:10px">
            <input type="radio" name="aircall-phone-source" value="manual" ${detected.length ? '' : 'checked'}>
            <strong>Saisir un autre numéro</strong>
          </div>
          <div style="padding-left:25px">
            <input id="aircall-manual-phone" type="tel" inputmode="tel" placeholder="Ex. 06 12 34 56 78 ou +33 6 12 34 56 78" style="width:100%;box-sizing:border-box;padding:10px 11px;border:1px solid #cbd5e1;border-radius:6px;font-size:14px">
            <div style="font-size:12px;color:#64748b;margin-top:6px">Banquier, avocat, compagnie, prestataire, pompe funèbre, etc.</div>
          </div>
        </label>
        <div id="aircall-phone-error" style="display:none;margin-top:10px;padding:9px 11px;border-radius:6px;background:#fef2f2;color:#b91c1c;font-size:12px"></div>
        <div style="display:flex;justify-content:flex-end;margin-top:18px">
          <button id="aircall-phone-next" type="button" style="padding:9px 16px;border:0;border-radius:6px;background:#4f7892;color:#fff;font-weight:700;cursor:pointer">Continuer</button>
        </div>`);

      const manualInput = modal.querySelector('#aircall-manual-phone');
      manualInput?.addEventListener('focus', () => {
        const radio = modal.querySelector('input[name="aircall-phone-source"][value="manual"]');
        if (radio) radio.checked = true;
      });
      modal.querySelectorAll('[data-page-phone]').forEach(input => {
        input.addEventListener('change', () => {
          const radio = modal.querySelector('input[name="aircall-phone-source"][value="page"]');
          if (radio && !radio.disabled) radio.checked = true;
        });
      });
      modal.querySelector('#aircall-phone-next').onclick = () => {
        const source = modal.querySelector('input[name="aircall-phone-source"]:checked')?.value;
        const error = modal.querySelector('#aircall-phone-error');
        let phones = [];
        if (source === 'page') {
          phones = [...modal.querySelectorAll('[data-page-phone]:checked')].map(input => normalizePhone(input.value)).filter(Boolean);
          if (!phones.length) {
            error.textContent = 'Sélectionnez au moins un numéro de la fiche.';
            error.style.display = 'block';
            return;
          }
        } else {
          const phone = normalizePhone(manualInput?.value || '');
          const digits = phone.replace(/\D/g, '');
          if (digits.length < 8 || digits.length > 15) {
            error.textContent = 'Saisissez un numéro de téléphone valide (8 à 15 chiffres).';
            error.style.display = 'block';
            manualInput?.focus();
            return;
          }
          phones = [phone];
        }
        modal.remove();
        resolve([...new Set(phones)].slice(0, 10));
      };
    });
  }

  function collaboratorPicker(phones) {
    return new Promise(resolve => {
      const current = detectCurrentCollaborator();
      const options = (current ? '' : '<option value="" selected>Choisir un collaborateur</option>') + COLLABORATORS.map(c => `<option value="${esc(c.aircall)}" ${c.aircall === current?.aircall ? 'selected' : ''}>${esc(c.modulr)}</option>`).join('');
      const modal = createModal('Récupérer un appel Aircall', `
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:16px">
          <div style="padding:12px;border:1px solid #e2e8f0;border-radius:8px;background:#f8fafc">
            <div style="font-size:11px;text-transform:uppercase;letter-spacing:.05em;color:#64748b;margin-bottom:4px">Client ModulR</div>
            <strong>${esc(getClientName())}</strong>
          </div>
          <div style="padding:12px;border:1px solid #e2e8f0;border-radius:8px;background:#f8fafc">
            <div style="font-size:11px;text-transform:uppercase;letter-spacing:.05em;color:#64748b;margin-bottom:4px">Numéro(s) recherché(s)</div>
            <strong>${phones.map(esc).join(' · ')}</strong>
          </div>
        </div>
        <label style="display:block;font-weight:700;margin-bottom:6px">Collaborateur concerné</label>
        <select id="aircall-collaborator" style="width:100%;box-sizing:border-box;padding:10px 11px;border:1px solid #cbd5e1;border-radius:6px;background:white;font-size:14px">${options}</select>
        <div style="font-size:12px;color:#64748b;margin-top:7px">Vérifiez le collaborateur avant de lancer la recherche.</div>
        <div style="display:flex;justify-content:flex-end;margin-top:18px">
          <button id="aircall-search" type="button" style="padding:9px 16px;border:0;border-radius:6px;background:#4f7892;color:#fff;font-weight:700;cursor:pointer">Rechercher les appels</button>
        </div>`);
      modal.querySelector('#aircall-search').onclick = () => {
        const value = modal.querySelector('#aircall-collaborator').value;
        const collaborator = COLLABORATORS.find(c=>c.aircall === value);
        if (!collaborator) return alert('Sélectionnez le collaborateur concerné.');
        modal.remove();
        resolve(collaborator);
      };
    });
  }

  function chooseCall(calls, collaborator) {
    return new Promise(resolve => {
      const rows = calls.map((call, index) => `
        <button type="button" data-call="${index}" style="width:100%;text-align:left;padding:13px 14px;margin-bottom:9px;background:#fff;border:1px solid #dbe2ea;border-radius:8px;cursor:pointer;transition:.15s">
          <div style="display:flex;justify-content:space-between;gap:12px;align-items:center">
            <strong style="color:#334155">${esc(formatDate(call.started_at))} à ${esc(formatTime(call.started_at))}</strong>
            <span style="font-size:12px;padding:3px 8px;border-radius:999px;background:${call.direction === 'inbound' ? '#e0f2fe' : '#ecfdf5'};color:#334155">${call.direction === 'inbound' ? 'Appel entrant' : 'Appel sortant'}</span>
          </div>
          <div style="margin-top:7px;color:#64748b">${esc(call.raw_digits || 'Numéro inconnu')} · ${esc(formatDuration(call.duration))}</div>
        </button>`).join('');
      const modal = createModal(`Appels de ${collaborator.modulr}`, `<div style="margin-bottom:12px;color:#64748b">${calls.length} appel${calls.length > 1 ? 's' : ''} correspondant au(x) numéro(s) sélectionné(s) sur les ${HOURS} dernières heures.</div>${rows}`);
      modal.querySelectorAll('[data-call]').forEach(button => {
        button.onclick = () => {
          const selected = calls[Number(button.dataset.call)];
          modal.remove();
          resolve(selected);
        };
      });
    });
  }

  function extractEvaluationScore(evaluation) {
    const values = evaluation?.evaluations;
    if (!Array.isArray(values) || !values.length) return '';
    const scores = values.map(item => item?.score?.normalized_score ?? item?.normalized_score ?? item?.score).filter(v => typeof v === 'number');
    if (!scores.length) return '';
    return `${Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)}/100`;
  }

  function extractInsights(detail) {
    const i = detail.insights || {};
    const summary = i.summary?.summary?.content || i.summary?.summary || i.summary?.content || '';
    const sentimentValue = i.sentiments?.sentiment?.participants?.find(p => p.type === 'external')?.value || i.sentiments?.sentiment?.participants?.[0]?.value || i.sentiments?.sentiment || '';
    const sentimentMap = { POSITIVE: 'Positif', NEGATIVE: 'Négatif', NEUTRAL: 'Neutre' };
    const sentiment = sentimentMap[String(sentimentValue).toUpperCase()] || sentimentValue || '';
    const topicPayload = i.topics?.topic?.content || i.topics?.topics || [];
    const topics = Array.isArray(topicPayload) ? topicPayload.map(item => typeof item === 'string' ? item : item?.name || item?.label || item?.content).filter(Boolean) : [];
    const actionPayload = i.action_items?.action_items || i.action_items?.items || [];
    const actions = Array.isArray(actionPayload) ? actionPayload.map(item => typeof item === 'string' ? item : item?.content || item?.text || item?.title).filter(Boolean) : [];
    return { summary: String(summary || '').trim(), sentiment: String(sentiment || '').trim(), topics: [...new Set(topics)], actions: [...new Set(actions)], quality: extractEvaluationScore(detail.evaluation) };
  }

  function buildNote(detail) {
    const call = detail.call;
    const ai = extractInsights(detail);
    const collaborator = call.user?.name || 'Collaborateur inconnu';
    const title = `Contact téléphonique (${formatDate(call.started_at)}) - ${collaborator}`;
    const body = [
      title,
      '',
      `Date / heure : ${formatDate(call.started_at)} à ${formatTime(call.started_at)}`,
      `Sens : ${call.direction === 'inbound' ? 'Appel entrant' : 'Appel sortant'}`,
      `Numéro : ${call.raw_digits || 'Non disponible'}`,
      `Durée : ${formatDuration(call.duration)}`,
      '',
      'Résumé de l’échange',
      ai.summary || 'Analyse Aircall en cours ou non disponible.',
      '',
      'Qualité de l’appel',
      ai.quality || 'Non disponible.',
      '',
      'Sentiment',
      ai.sentiment || 'Non disponible.',
      '',
      'Sujets abordés',
      ai.topics.length ? ai.topics.map(item => `• ${item}`).join('\n') : 'Non disponible.',
      '',
      'Actions à entreprendre',
      ai.actions.length ? ai.actions.map(item => `• ${item}`).join('\n') : 'Aucune action identifiée.'
    ].join('\n');
    return { title, body, eventType: call.direction === 'inbound' ? '49' : '50', call, ai };
  }

  async function createModulrNote(clientId, note) {
    if (!clientId || clientId !== getClientId()) throw Error('Fiche non vérifiée.');
    const body = new URLSearchParams();
    const values = {
      mcut: '', action: 'send', mode: 'create', entity_id: String(clientId), class_name: 'Client',
      'task[task_id]': '', create_tour: '0', task_mode: 'simple_event', add_following_task: '', selectItemadd_following_task: '',
      'task[name]': '', 'task[recall_date]': '', 'task[recall_hour]': '', task_actors_list_id: '0', selectItemtask_actors_list_id: '0',
      selectGrouptask_actors_list_id: '', 'task[event_type]': note.eventType, 'selectItemtask[event_type]': note.eventType,
      model_message: '0', selectItemmodel_message: '0', message_template_type: 'event', task_related_to_entity: '0', selectItemtask_related_to_entity: '0',
      'task[call_id]': String(note.call.id || ''), 'task[call_qualification]': '', 'selectItemtask[call_qualification]': '', 'task[notes]': note.body
    };
    for (const [key, value] of Object.entries(values)) body.append(key, value);
    const response = await fetch('/fr/scripts/Tasks/TasksManage.php', {
      method: 'POST', credentials: 'include',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8', 'X-Requested-With': 'XMLHttpRequest', Accept: 'application/json, text/javascript, */*; q=0.01' },
      body: body.toString()
    });
    if (!response.ok) throw new Error(`ModulR HTTP ${response.status}`);
    const payload=await response.text();
    let result=null;
    try{result=JSON.parse(payload);}catch{}
    if(response.redirected || !result || result.error || result.errors?.length || result.success===false ||
       ![true,1,'1','success','ok'].includes(result.success??result.status)){
        return {confirmed:false};
    }
    return {confirmed:true};
  }

  function section(label, content) {
    return `<div style="padding:12px 14px;border:1px solid #e2e8f0;border-radius:8px;background:#fff"><div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:#64748b;margin-bottom:6px">${esc(label)}</div><div style="white-space:pre-wrap;line-height:1.45;color:#334155">${esc(content || 'Non disponible.')}</div></div>`;
  }

  async function previewAndImport(call, clientId) {
    if (!clientId || clientId !== getClientId()) throw Error('La fiche active a changé. Relancez la recherche.');
    const detail = await api(`/api/calls/${encodeURIComponent(call.id)}`);
    const note = buildNote(detail);
    const modal = createModal('Prévisualisation avant import', `
      <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:14px;margin-bottom:14px">
        <div><div style="font-size:18px;font-weight:700;color:#1e293b">${esc(note.title)}</div><div style="margin-top:4px;color:#64748b">${esc(note.call.direction === 'inbound' ? 'Appel entrant' : 'Appel sortant')} · ${esc(formatDuration(note.call.duration))} · ${esc(note.call.raw_digits || '')}</div></div>
        <span style="padding:5px 9px;border-radius:999px;background:#eef2f6;color:#475569;font-size:12px">Type ModulR ${note.eventType === '49' ? 'Appel entrant' : 'Appel sortant'}</span>
      </div>
      <div style="display:grid;gap:10px">
        ${section('Résumé de l’échange', note.ai.summary || 'Analyse Aircall en cours ou non disponible.')}
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">${section('Qualité', note.ai.quality || 'Non disponible.')}${section('Sentiment', note.ai.sentiment || 'Non disponible.')}</div>
        ${section('Sujets abordés', note.ai.topics.length ? note.ai.topics.map(v => `• ${v}`).join('\n') : 'Non disponible.')}
        ${section('Actions à entreprendre', note.ai.actions.length ? note.ai.actions.map(v => `• ${v}`).join('\n') : 'Aucune action identifiée.')}
      </div>
      <details style="margin-top:12px"><summary style="cursor:pointer;color:#64748b">Voir le texte exact enregistré dans ModulR</summary><pre style="white-space:pre-wrap;background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:12px;font-family:Arial,sans-serif;line-height:1.45">${esc(note.body)}</pre></details>
      <div style="display:flex;justify-content:flex-end;margin-top:16px"><button type="button" id="aircall-import-confirm" style="padding:9px 16px;border:0;border-radius:6px;background:#4f7892;color:#fff;font-weight:700;cursor:pointer">Créer l’événement dans ModulR</button></div>`);
    modal.querySelector('#aircall-import-confirm').onclick = async event => {
      const button = event.currentTarget;
      button.disabled = true;
      button.textContent = 'Création…';
      try {
        if (clientId !== getClientId()) throw Error('Fiche modifiée. Import suspendu.');
        const result=await createModulrNote(clientId, note);
        modal.remove();
        if(result.confirmed)alert((note.eventType==='49'?'Appel entrant':'Appel sortant')+' créé dans ModulR.');
        else alert('Création non confirmée. Vérifiez le journal de la fiche avant tout nouvel import de cet appel.');
        if(getClientId()===clientId)location.reload();
      } catch (error) {
        alert('Création non confirmée. Vérifiez le journal de la fiche avant de réessayer.');
        button.textContent='Vérifier le journal';
        button.disabled=true;
      }
    };
  }

  async function run(button) {
    const clientId = getClientId();
    if (!clientId) return alert('Impossible d’identifier la fiche client ModulR.');
    const pagePhones = getPhonesOnPage();
    const phones = await phoneSourcePicker(pagePhones);
    if (!phones?.length) return;
    const collaborator = await collaboratorPicker(phones);
    if (!collaborator) return;

    const initial = button.innerHTML;
    button.disabled = true;
    button.textContent = '…';
    try {
      const result = await api(`/api/calls?phones=${encodeURIComponent(phones.join(','))}&hours=${HOURS}`);
      const allCalls = Array.isArray(result.calls) ? result.calls : [];
      const wanted = normalizeName(collaborator.aircall);
      const calls = allCalls.filter(call => normalizeName(call.user?.name) === wanted);
      if (!calls.length) {
        alert(`Aucun appel Aircall de ${collaborator.modulr} trouvé sur les ${HOURS} dernières heures pour le(s) numéro(s) sélectionné(s).`);
        return;
      }
      const selected = calls.length === 1 ? calls[0] : await chooseCall(calls, collaborator);
      if (selected) await previewAndImport(selected, clientId);
    } catch (error) {
      alert(`Aircall : ${error.message}`);
    } finally {
      button.disabled = false;
      button.innerHTML = initial;
    }
  }

  function isVisible(el) {
    if (!el) return false;
    const rect = el.getBoundingClientRect();
    const style = getComputedStyle(el);
    return rect.width > 0 && rect.height > 0 && style.display !== 'none' && style.visibility !== 'hidden';
  }

  function normalizeText(value) {
    return String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
  }

  function findEventsTitle() {
    return [...document.querySelectorAll('h1,h2,h3,h4,h5,h6,div,span,strong,label')]
      .filter(isVisible)
      .find(el => {
        const own = [...el.childNodes].filter(n => n.nodeType === Node.TEXT_NODE).map(n => n.textContent).join(' ');
        const text = normalizeText(own || el.textContent);
        return text === 'evenements' || text.startsWith('evenements ');
      }) || null;
  }

  function isPlusControl(el) {
    if (!isVisible(el)) return false;
    const text = normalizeText(el.textContent);
    const meta = normalizeText(`${el.id || ''} ${el.className || ''} ${el.title || ''} ${el.getAttribute?.('aria-label') || ''}`);
    return text === '+' || Boolean(el.querySelector?.('.fa-plus,.glyphicon-plus,[class*="plus"],[class*="add"]')) || /(^| )(plus|add|ajout|create|new)( |$)/.test(meta);
  }

  function findEventsPlus() {
    const title = findEventsTitle();
    const controls = [...document.querySelectorAll('button,a,[role="button"]')].filter(isPlusControl);
    if (!controls.length) return null;
    if (!title) return null;
    const tr = title.getBoundingClientRect();
    return controls
      .map(el => {
        const r = el.getBoundingClientRect();
        const vertical = Math.abs((r.top + r.height / 2) - (tr.top + tr.height / 2));
        const horizontal = Math.abs(r.left - tr.right);
        return { el, score: vertical * 5 + horizontal };
      })
      .sort((a, b) => a.score - b.score)[0]?.el || null;
  }

  function injectButton() {
    if (document.getElementById(BTN_ID) || !getClientId()) return;
    const plus = findEventsPlus();
    if (!plus?.parentElement) return;
    const button = document.createElement('button');
    button.id = BTN_ID;
    button.type = 'button';
    button.title = `Récupérer un appel Aircall · v${VERSION}`;
    button.setAttribute('aria-label', 'Récupérer un appel Aircall');
    button.innerHTML = `<img src="${AIRCALL_LOGO}" alt="" aria-hidden="true" width="21" height="21" style="display:block;margin:auto;pointer-events:none">`;
    button.className = 'ui_button';
    button.style.cssText = 'width:var(--button-height,33px);height:var(--button-height,33px);margin-inline-end:6px;padding:4px;box-sizing:border-box;justify-content:center';
    button.onclick = () => run(button);
    plus.parentElement.insertBefore(button, plus);
  }

  const airStyle = document.createElement('style');
  airStyle.textContent = `
    #modulr-aircall-modal {font-family:inherit!important;color:var(--mdr-color-text,#131f2e)}
    #modulr-aircall-modal>div {box-sizing:border-box;max-width:95vw;max-height:90vh;overflow:auto;overscroll-behavior:contain;border-radius:var(--mdr-radius-lg,12px)!important;background:var(--mdr-color-surface,#fff)!important}
    #modulr-aircall-modal :is(input,select,button) {font-family:inherit!important;font-size:13px!important}
    #modulr-aircall-modal :is(#aircall-import-confirm,#aircall-search) {background:var(--mdr-color-primary,#688396)!important;min-height:var(--button-height,33px);border-radius:var(--mdr-radius-sm,6px)!important;padding:5px 12px!important;font-weight:500!important}
    @media(max-width:600px){#modulr-aircall-modal div[style*="grid-template-columns:1fr 1fr"] {grid-template-columns:1fr!important}}
  `;
  document.head.append(airStyle);
  new MutationObserver(injectButton).observe(document.documentElement, { childList: true, subtree: true });
  injectButton();
  setTimeout(injectButton, 1000);
  setTimeout(injectButton, 2500);
  setTimeout(injectButton, 5000);
})();
