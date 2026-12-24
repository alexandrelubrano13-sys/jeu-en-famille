/* Ludothèque de Poche — v2 */
'use strict';
const VERSION_APPLI = '2.0.3';
const CLE = 'ludotheque_poche_v2';
const ANCIENNE_CLE = 'ludotheque_poche_v1';
const CLE_ECRAN = 'ludotheque_ecran';

const EMOJIS = [['🦊', 'Renard'], ['🐮', 'Vache'], ['🐶', 'Chien'], ['🐌', 'Escargot'], ['🦛', 'Hippopotame'], ['🐵', 'Singe'], ['🦄', 'Licorne'], ['🐱', 'Chat'], ['🐼', 'Panda'], ['🐸', 'Grenouille'], ['🐯', 'Tigre'], ['🐰', 'Lapin']];
const COULEURS = [['#38BDF8', 'Bleu'], ['#C084FC', 'Violet'], ['#F472B6', 'Rose'], ['#FB923C', 'Orange'], ['#FACC15', 'Jaune'], ['#4ADE80', 'Vert'], ['#2DD4BF', 'Turquoise'], ['#F87171', 'Rouge']];
const TYPES = {
  flip7: { accent: '#FBBF24', sombre: '#1F1500', ic: 'flip7' },
  skyjo: { accent: '#34D399', sombre: '#052E1F', ic: 'skyjo' },
  uno: { accent: '#FB7185', sombre: '#2A0610', ic: 'uno' },
  libre: { accent: '#22D3EE', sombre: '#03222A', ic: 'libre' }
};
const JEUX_BASE = [
  { id: 'flip7', nom: 'Flip 7', type: 'flip7', cible: 200, sens: 'haut', drive: '' },
  { id: 'skyjo', nom: 'Skyjo', type: 'skyjo', cible: 100, sens: 'bas', drive: '' },
  { id: 'uno', nom: 'Uno', type: 'uno', cible: 500, sens: 'haut', drive: '' }
];
/* Règles rangées sur le Drive de la famille : présentes d'office sur tous les appareils */
const REGLES_PAR_DEFAUT = {
  flip7: 'https://drive.google.com/open?id=1TJ0gC7hKESqa7E3-Y34aBNou8wBgwSSa&usp=drive_fs',
  skyjo: 'https://drive.google.com/open?id=1RcEeeaOqpr2Q-8VX0xo7qbkPCXI9M0a_&usp=drive_fs'
};
const ANIMAUX = ['Vache Limousine', 'Chien Beauceron', 'Escargot', 'Hippopotame', 'Vache Highland', 'Singe'];
const F7_COUL = ['#C0245F', '#50555D', '#557308', '#BE2F3B', '#166A80', '#237A3C', '#7A3192', '#8E2536', '#3A7520', '#A85808', '#B81B1B', '#3B62AE', '#444A55'];

/* ---------- petites aides ---------- */
const $ = (s) => document.querySelector(s);
const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nouvelId = (p) => p + '_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const ic = {
  retour: '<svg viewBox="0 0 24 24" aria-hidden="true" style="stroke-width:2.4"><path d="m15 6-6 6 6 6"/></svg>',
  suite: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>',
  plus: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
  tableau: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 10h18M9 4v16"/></svg>',
  cartes: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="3" width="11" height="16" rx="2"/><path d="M9 21h9a2 2 0 0 0 2-2V8"/></svg>',
  annuler: '<svg viewBox="0 0 24 24" aria-hidden="true" style="stroke-width:2.2"><path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></svg>',
  fermer: '<svg viewBox="0 0 24 24" aria-hidden="true" style="stroke-width:2.4"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  couronne: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 7 4 4 5-7 5 7 4-4-2 12H5z"/></svg>',
  drapeau: '<svg viewBox="0 0 24 24" aria-hidden="true" style="width:15px;height:15px;stroke-width:2.2"><path d="M5 21V4"/><path d="M5 4h11l-2 4 2 4H5"/></svg>',
  alerte: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 9v4M12 17h.01"/><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/></svg>',
  effacer: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 4H8l-7 8 7 8h13a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z"/><path d="m18 9-6 6M12 9l6 6"/></svg>',
  crayon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>',
  ok: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
  lien: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></svg>',
  relancer: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/></svg>',
  cible: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2" class="plein"/></svg>',
  son: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/></svg>',
  muet: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4z"/><path d="m23 9-6 6M17 9l6 6"/></svg>',
  de: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="8.5" cy="8.5" r="1.3" class="plein"/><circle cx="15.5" cy="15.5" r="1.3" class="plein"/><circle cx="12" cy="12" r="1.3" class="plein"/></svg>'
};

/* ---------- données ---------- */
let etat;
function etatVide() {
  const noms = ['Alexandre', 'Emma', 'Maeva'];
  return {
    v: 2, son: true,
    joueurs: noms.map((nom, i) => ({ id: nouvelId('j') + i, nom, emoji: '', couleur: COULEURS[i][0] })),
    jeux: JEUX_BASE.map((j) => ({ ...j })),
    parties: {}, de: { hist: [] }, dernierJeu: null
  };
}
function migrer(v1) {
  const e = etatVide();
  const noms = Array.isArray(v1.players) && v1.players.length ? v1.players.map(String) : e.joueurs.map((j) => j.nom);
  e.joueurs = noms.map((nom, i) => ({ id: 'j' + i + '_' + Date.now().toString(36), nom, emoji: '', couleur: COULEURS[i % COULEURS.length][0] }));
  const parNom = Object.fromEntries(e.joueurs.map((j) => [j.nom, j.id]));
  if (Array.isArray(v1.games)) {
    e.jeux = v1.games.map((g) => {
      const base = JEUX_BASE.find((b) => b.id === g.id);
      const drive = g.driveUrl && !/^https:\/\/drive\.google\.com\/?$/.test(g.driveUrl) ? g.driveUrl : '';
      if (base) return { ...base, drive };
      return { id: g.id || nouvelId('jeu'), nom: g.name || 'Jeu', type: 'libre', cible: Number(g.target) || 100, sens: g.direction === 'low' ? 'bas' : 'haut', drive };
    });
    JEUX_BASE.forEach((b) => { if (!e.jeux.some((j) => j.id === b.id)) e.jeux.push({ ...b }); });
  }
  if (v1.scores && typeof v1.scores === 'object') {
    Object.entries(v1.scores).forEach(([jeuId, parJoueur]) => {
      if (!parJoueur || typeof parJoueur !== 'object') return;
      const listes = Object.entries(parJoueur).filter(([n, l]) => parNom[n] && Array.isArray(l));
      const nb = Math.max(0, ...listes.map(([, l]) => l.length));
      if (!nb) return;
      const manches = [];
      for (let i = 0; i < nb; i++) {
        const s = {};
        listes.forEach(([n, l]) => { if (typeof l[i] === 'number') s[parNom[n]] = l[i]; });
        manches.push({ s, d: null });
      }
      e.parties[jeuId] = { manches, encours: null, premierDonneur: 0, fini: false, pile: [], maj: Date.now() };
      e.dernierJeu = jeuId;
    });
  }
  if (typeof v1.soundEnabled === 'boolean') e.son = v1.soundEnabled;
  return e;
}
function charger() {
  try {
    const brut = localStorage.getItem(CLE);
    if (brut) { const e = JSON.parse(brut); if (e && e.v === 2 && Array.isArray(e.joueurs)) return e; }
    const ancien = localStorage.getItem(ANCIENNE_CLE);
    if (ancien) { const e = migrer(JSON.parse(ancien)); localStorage.setItem(CLE, JSON.stringify(e)); return e; }
  } catch (err) { console.warn('Lecture impossible', err); }
  return etatVide();
}
function reglesParDefaut(e) {
  e.reglesPosees = e.reglesPosees || {};
  Object.entries(REGLES_PAR_DEFAUT).forEach(([id, lien]) => {
    const g = e.jeux.find((j) => j.id === id);
    if (g && e.reglesPosees[id] !== lien) { if (!g.drive) g.drive = lien; e.reglesPosees[id] = lien; }
  });
  return e;
}
function sauver() { try { localStorage.setItem(CLE, JSON.stringify(etat)); } catch (err) { console.warn(err); } }

const joueur = (id) => etat.joueurs.find((j) => j.id === id);
const jeuDe = (id) => etat.jeux.find((j) => j.id === id);
function partie(jeuId) {
  if (!etat.parties[jeuId]) etat.parties[jeuId] = { manches: [], encours: null, premierDonneur: 0, fini: false, pile: [], maj: 0 };
  return etat.parties[jeuId];
}
function total(jeuId, pid) {
  const p = etat.parties[jeuId];
  if (!p) return 0;
  let t = p.manches.reduce((a, m) => a + (Number(m.s[pid]) || 0), 0);
  if (p.encours) t += Number(p.encours.s[pid]) || 0;
  return t;
}
function nbManches(p) { return p.manches.length + (p.encours && Object.keys(p.encours.s).length ? 1 : 0); }
function donneurDe(p, index) {
  const n = etat.joueurs.length;
  if (!n) return null;
  return etat.joueurs[(((p.premierDonneur || 0) + index) % n + n) % n];
}
function classement(jeu) {
  const l = etat.joueurs.map((j) => ({ j, t: total(jeu.id, j.id) }));
  l.sort((a, b) => (jeu.sens === 'bas' ? a.t - b.t : b.t - a.t));
  return l;
}
function memoriser(p, libelle) {
  p.pile = p.pile || [];
  p.pile.push({ l: libelle, m: JSON.stringify(p.manches), e: JSON.stringify(p.encours), f: p.fini });
  if (p.pile.length > 30) p.pile.shift();
}

/* ---------- navigation ---------- */
let nav = { ecran: 'accueil', jeuId: null };
try { const n = JSON.parse(localStorage.getItem(CLE_ECRAN) || 'null'); if (n && n.ecran) nav = n; } catch (e) { /* rien */ }
function aller(ecran, jeuId) {
  nav = { ecran, jeuId: jeuId ?? nav.jeuId };
  try { localStorage.setItem(CLE_ECRAN, JSON.stringify(nav)); } catch (e) { /* rien */ }
  $('#contenu').scrollTop = 0;
  rendre();
}

/* ---------- son, vibration, toast, confettis ---------- */
let audio = null;
function ctx() {
  if (!audio) { const C = window.AudioContext || window.webkitAudioContext; if (C) audio = new C(); }
  if (audio && audio.state === 'suspended') audio.resume().catch(() => {});
  return audio;
}
function ton(f = 520, d = 0.08, type = 'sine', v = 0.1, retard = 0) {
  if (!etat.son) return;
  const a = ctx(); if (!a) return;
  try {
    const t = a.currentTime + retard, o = a.createOscillator(), g = a.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + d + 0.02);
  } catch (e) { /* rien */ }
}
function bruit(duree, v, retard = 0, filtre = 1800) {
  if (!etat.son) return;
  const a = ctx(); if (!a) return;
  try {
    const n = Math.floor(a.sampleRate * duree), buf = a.createBuffer(1, n, a.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3);
    const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
    s.buffer = buf; f.type = 'bandpass'; f.frequency.value = filtre; f.Q.value = 1.2; g.gain.value = v;
    s.connect(f); f.connect(g); g.connect(a.destination); s.start(a.currentTime + retard);
  } catch (e) { /* rien */ }
}
const fanfare = () => [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => ton(f, 0.25, 'triangle', 0.13, i * 0.085));
function vibre(m = 15) { try { if (navigator.vibrate) navigator.vibrate(m); } catch (e) { /* rien */ } }
let minuteToast;
function toast(t) { const el = $('#toast'); el.textContent = t; el.classList.add('vu'); clearTimeout(minuteToast); minuteToast = setTimeout(() => el.classList.remove('vu'), 2300); }

const toile = $('#confettis'), c2d = toile.getContext('2d');
let morceaux = [], anim = null;
function taille() { toile.width = innerWidth; toile.height = innerHeight; }
addEventListener('resize', taille); taille();
function confettis(n = 110) {
  const c = ['#22D3EE', '#FBBF24', '#A78BFA', '#34D399', '#FB7185', '#ffffff'];
  for (let i = 0; i < n; i++) morceaux.push({ x: Math.random() * toile.width, y: -20 - Math.random() * 100, w: 6 + Math.random() * 7, h: 8 + Math.random() * 8, c: c[i % c.length], vx: (Math.random() - 0.5) * 6, vy: 3 + Math.random() * 5, r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.22 });
  if (!anim) anime();
}
function anime() {
  c2d.clearRect(0, 0, toile.width, toile.height);
  morceaux.forEach((p) => { p.x += p.vx; p.y += p.vy; p.r += p.vr; p.vy += 0.08; c2d.save(); c2d.translate(p.x, p.y); c2d.rotate(p.r); c2d.fillStyle = p.c; c2d.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); c2d.restore(); });
  morceaux = morceaux.filter((p) => p.y < toile.height + 30);
  anim = morceaux.length ? requestAnimationFrame(anime) : null;
  if (!anim) c2d.clearRect(0, 0, toile.width, toile.height);
}

/* ---------- avatars ---------- */
function avatar(j, t = 32) {
  if (!j) return '';
  if (j.emoji) return `<span class="pastille" style="width:${t}px;height:${t}px;font-size:${Math.round(t * 0.56)}px;background:${j.couleur}33;border:1.5px solid ${j.couleur}">${esc(j.emoji)}</span>`;
  return `<span class="pastille" style="width:${t}px;height:${t}px;font-size:${Math.round(t * 0.46)}px;background:${j.couleur};color:#0B1120">${esc((j.nom || '?').trim().charAt(0).toUpperCase())}</span>`;
}
function iconeJeu(jeu) {
  const t = TYPES[jeu.type].ic;
  if (t === 'flip7') return '<div class="ic ic-flip7"><i>7</i></div>';
  if (t === 'skyjo') return '<div class="ic ic-skyjo"><i style="background:#34D399"></i><i style="background:#FBBF24"></i><i style="background:#38BDF8"></i><i style="background:#F87171"></i></div>';
  if (t === 'uno') return '<div class="ic ic-uno"><i></i></div>';
  return `<div class="ic ic-libre">${ic.cible}</div>`;
}
function sousTitre(jeu) {
  if (jeu.type === 'skyjo') return `Fin à ${jeu.cible} · le plus bas gagne`;
  return `Objectif ${jeu.cible} · le plus ${jeu.sens === 'bas' ? 'bas' : 'haut'} gagne`;
}
function fixeAccent(jeu) {
  const r = document.documentElement.style;
  const t = jeu ? TYPES[jeu.type] : TYPES.libre;
  r.setProperty('--accent', t.accent); r.setProperty('--accent-sombre', t.sombre);
}

/* ---------- brouillons (non enregistrés) ---------- */
const brouillon = { f7: { nums: [], bon: [], x2: false, fete: false }, uno: { gagnant: null, cartes: [] }, saisie: {}, finisseur: null };
function viderBrouillons() { brouillon.f7 = { nums: [], bon: [], x2: false, fete: false }; brouillon.uno.cartes = []; brouillon.saisie = {}; brouillon.finisseur = null; }

/* ---------- rendu ---------- */
function rendre() {
  document.querySelectorAll('.onglet').forEach((b) => {
    const o = b.dataset.onglet;
    b.classList.toggle('actif', (o === 'jeux' && ['accueil', 'jeu', 'manches'].includes(nav.ecran)) || o === nav.ecran);
  });
  const jeu = nav.jeuId ? jeuDe(nav.jeuId) : null;
  if ((nav.ecran === 'jeu' || nav.ecran === 'manches') && !jeu) nav.ecran = 'accueil';
  fixeAccent(nav.ecran === 'jeu' || nav.ecran === 'manches' ? jeu : null);
  if (nav.ecran === 'jeu') vueJeu(jeu);
  else if (nav.ecran === 'manches') vueManches(jeu);
  else if (nav.ecran === 'regles') vueRegles();
  else if (nav.ecran === 'de') vueDe();
  else vueAccueil();
}

function enteteApp(titre, sous, droite = '') {
  $('#entete').innerHTML = `<div class="logo">${ic.de}</div><div class="titre-app"><h1>${titre}</h1><p>${sous}</p></div>${droite}`;
}
function enteteJeu(jeu, retour, droite) {
  $('#entete').innerHTML = `<button class="carre" data-action="${retour}" aria-label="Retour">${ic.retour}</button>
    <div class="titre-jeu"><h1>${esc(jeu.nom)}</h1><p>${esc(sousTitre(jeu))}</p></div>${droite}`;
}

function vueAccueil() {
  enteteApp('Ludothèque', 'de Poche · soirées jeux', `<button class="carre ${etat.son ? '' : 'coupe'}" data-action="son" aria-label="${etat.son ? 'Couper le son' : 'Remettre le son'}">${etat.son ? ic.son : ic.muet}</button>`);
  let bloc = '';
  const dj = etat.dernierJeu && jeuDe(etat.dernierJeu), pj = dj && etat.parties[dj.id];
  if (dj && pj && !pj.fini && nbManches(pj) > 0) {
    const cl = classement(dj), t = TYPES[dj.type], idx = pj.manches.length, dn = donneurDe(pj, idx);
    bloc = `<button class="encours" data-action="ouvrir-jeu" data-id="${dj.id}" style="--accent:${t.accent};--accent-sombre:${t.sombre};border-color:${t.accent}73;box-shadow:0 12px 32px -12px ${t.accent}59">
      <div class="haut"><span>Partie en cours</span><span>Manche ${idx + 1}${dn ? ' · distribue ' + esc(dn.nom) : ''}</span></div>
      <div class="milieu"><div><div class="nom">${esc(dj.nom)}</div><div class="mene">${esc(cl[0].j.nom)} mène avec <strong style="color:#fff">${cl[0].t} pts</strong></div></div>
      <span class="reprendre">Reprendre ${ic.suite}</span></div>
      <div class="scores">${etat.joueurs.slice(0, 4).map((j) => `<div>${avatar(j, 24)}<span>${total(dj.id, j.id)}</span></div>`).join('')}</div></button>`;
  }
  $('#contenu').innerHTML = `<div class="vue">${bloc}
    <section><div class="entete-section"><h2 class="etiquette">Joueurs</h2><span>Touchez un joueur pour le modifier</span></div>
      <div class="joueurs">${etat.joueurs.map((j) => `<button class="joueur" data-action="joueur" data-id="${j.id}">${avatar(j, 34)}<span class="chip-nom">${esc(j.nom)}</span></button>`).join('')}
      <button class="joueur ajout" data-action="joueur" data-id="">${ic.plus}<span>Ajouter</span></button></div></section>
    <section><h2 class="etiquette" style="margin-bottom:10px">Jeux</h2><div class="liste-jeux">
      ${etat.jeux.map((g) => { const p = etat.parties[g.id]; let info = sousTitre(g); if (p && nbManches(p) && !p.fini) info = `Manche ${p.manches.length + 1} en cours · ${g.sens === 'bas' ? 'fin à' : 'objectif'} ${g.cible}`; else if (p && p.fini && p.gagnant && joueur(p.gagnant)) info = `Objectif ${g.cible} · dernier gagnant : ${joueur(p.gagnant).nom}`;
        return `<button class="ligne-jeu" data-action="ouvrir-jeu" data-id="${g.id}">${iconeJeu(g)}<div class="infos"><b>${esc(g.nom)}</b><span>${esc(info)}</span></div><span style="color:${TYPES[g.type].accent};display:flex">${ic.suite}</span></button>`; }).join('')}
      <button class="ajout-jeu" data-action="nouveau-jeu">${ic.plus}Ajouter un jeu (compteur libre)</button></div></section>
    <p class="version">Version ${VERSION_APPLI}</p></div>`;
}

/* ----- écran d'un jeu ----- */
function bandeauManche(jeu, p) {
  const idx = p.manches.length, dn = donneurDe(p, idx);
  return `<div class="ligne-manche"><b>Manche ${idx + 1}</b>${dn ? `<button class="donneur" data-action="donneur">${ic.cartes}Distribue : <strong style="color:${dn.couleur}">${esc(dn.nom)}</strong></button>` : ''}</div>`;
}
function lienAnnuler(p) {
  if (!p.pile || !p.pile.length) return '';
  return `<button class="lien-annuler" data-action="annuler">${ic.annuler}Annuler ${esc(p.pile[p.pile.length - 1].l)}</button>`;
}
function blocFin(jeu, p) {
  const g = joueur(p.gagnant);
  return `<div class="total-manche" style="flex-direction:column;align-items:stretch;gap:12px;--accent:var(--ambre)"><div style="display:flex;align-items:center;gap:12px">${g ? avatar(g, 44) : ''}<div><div class="q">Partie terminée</div><div style="font-family:var(--titre);font-size:22px;font-weight:700;margin-top:4px">${g ? esc(g.nom) + ' gagne !' : 'Fin de partie'}</div></div></div>
    <button class="bouton plein" data-action="nouvelle-partie" style="--accent-sombre:#1F1500">Nouvelle partie</button></div>`;
}
function vueClassement(jeu) {
  const cl = classement(jeu), max = Math.max(jeu.cible, ...cl.map((c) => Math.abs(c.t)));
  return `<section><h2 class="etiquette" style="margin-bottom:8px">Classement</h2><div class="classement">${cl.map((c, i) => `
    <div class="cl ${i === 0 ? 'premier' : ''}"><span class="r">${i === 0 ? ic.couronne : i + 1}</span>${avatar(c.j, 26)}<span class="nm">${esc(c.j.nom)}</span>
    <span class="bar"><i style="width:${Math.max(0, Math.min(100, (c.t / max) * 100))}%;background:${c.j.couleur}"></i></span><span class="pts">${c.t}</span></div>`).join('')}</div></section>`;
}
function tuilesJoueurs(jeu, p, actifId, faits = {}) {
  const n = etat.joueurs.length;
  return `<div class="scores-joueurs ${n > 4 ? 'defile' : ''}" style="--n:${Math.min(n, 4)}">${etat.joueurs.map((j) => {
    const t = total(jeu.id, j.id), pc = Math.max(0, Math.min(100, (t / jeu.cible) * 100));
    return `<button class="sj ${j.id === actifId ? 'actif' : ''} ${faits[j.id] ? 'fait' : ''}" data-action="f7-joueur" data-id="${j.id}">
      <div class="n"><i style="background:${j.couleur}"></i>${esc(j.nom)}${faits[j.id] !== undefined && faits[j.id] !== null ? `<em>+${faits[j.id]}</em>` : ''}</div><div class="t">${t}</div><div class="b"><i style="width:${pc}%;background:${j.couleur}"></i></div></button>`;
  }).join('')}</div>`;
}

function vueJeu(jeu) {
  const p = partie(jeu.id);
  enteteJeu(jeu, 'accueil', `<button class="carre" data-action="manches" aria-label="Tableau des manches">${ic.tableau}</button>`);
  let corps = '';
  if (!etat.joueurs.length) corps = '<p class="vide">Ajoutez d\'abord des joueurs sur l\'accueil.</p>';
  else if (p.fini) corps = blocFin(jeu, p) + vueClassement(jeu) + lienAnnuler(p);
  else if (jeu.type === 'flip7') corps = corpsFlip7(jeu, p);
  else if (jeu.type === 'uno') corps = corpsUno(jeu, p);
  else corps = corpsSaisie(jeu, p);
  if (!p.fini && nbManches(p)) corps += `<button class="bouton danger" data-action="nouvelle-partie">${ic.relancer}Nouvelle partie</button>`;
  $('#contenu').innerHTML = `<div class="vue">${corps}</div>`;
}

/* Flip 7 : chaque joueur saisit sa manche à tour de rôle */
function ordreF7(p) {
  const n = etat.joueurs.length, d = (((p.premierDonneur || 0) + p.manches.length) % n + n) % n;
  return etat.joueurs.map((_, k) => etat.joueurs[(d + 1 + k) % n]);
}
function actifF7(p) {
  const s = p.encours ? p.encours.s : {};
  if (brouillon.f7.joueur && joueur(brouillon.f7.joueur) && s[brouillon.f7.joueur] === undefined) return brouillon.f7.joueur;
  const j = ordreF7(p).find((x) => s[x.id] === undefined);
  return j ? j.id : null;
}
function calcF7() {
  const b = brouillon.f7, somme = b.nums.reduce((a, x) => a + x, 0), sb = b.bon.reduce((a, x) => a + x, 0), f7 = b.nums.length >= 7 ? 15 : 0;
  let formule = b.x2 ? `(${somme} × 2)` : String(somme);
  if (sb) formule += ` + ${sb}`;
  if (f7) formule += ' + 15 Flip 7 !';
  return { total: somme * (b.x2 ? 2 : 1) + sb + f7, formule };
}
function corpsFlip7(jeu, p) {
  const actif = actifF7(p), j = joueur(actif), c = calcF7(), b = brouillon.f7, faits = {};
  if (p.encours) Object.entries(p.encours.s).forEach(([k, v]) => { faits[k] = v; });
  return `${bandeauManche(jeu, p)}${tuilesJoueurs(jeu, p, actif, faits)}
    <div class="total-manche"><div><div class="q">Manche ${j ? 'de ' + esc(j.nom) : ''}</div><div class="f">${c.formule}</div><div class="compteur ${b.nums.length >= 7 ? 'plein' : ''}">${b.nums.length} / 7 cartes</div></div><div class="gros">${c.total}</div></div>
    <section><h2 class="etiquette" style="margin-bottom:8px">Cartes posées</h2><div class="grille-f7">${F7_COUL.map((col, n) => `<button class="c7 ${b.nums.includes(n) ? 'on' : ''}" data-action="f7-num" data-n="${n}" aria-pressed="${b.nums.includes(n)}" style="color:${col}">${n}</button>`).join('')}</div></section>
    <section><h2 class="etiquette" style="margin-bottom:8px">Bonus</h2><div class="grille-bonus">${[2, 4, 6, 8, 10].map((v) => `<button class="cb ${b.bon.includes(v) ? 'on' : ''}" data-action="f7-bonus" data-v="${v}" aria-pressed="${b.bon.includes(v)}">+${v}</button>`).join('')}<button class="cb ${b.x2 ? 'on' : ''}" data-action="f7-x2" aria-pressed="${b.x2}">×2</button></div></section>
    <div class="actions"><button class="doublon" data-action="f7-doublon">Doublon<br>0 pt</button><button class="bouton plein" data-action="f7-valider">Valider ${c.total} pts${j ? ' pour ' + esc(j.nom) : ''}</button></div>
    ${lienAnnuler(p)}${vueClassement(jeu)}`;
}

/* Skyjo et jeux libres : tout le monde en même temps */
function corpsSaisie(jeu, p) {
  const sky = jeu.type === 'skyjo';
  const vals = etat.joueurs.map((j) => ({ j }));
  const note = noteSky();
  const qui = sky ? `<section><h2 class="etiquette" style="margin-bottom:8px">1 · Qui a tout retourné en premier ?</h2><div class="chips ${etat.joueurs.length > 4 ? 'defile' : ''}" style="--n:${Math.min(etat.joueurs.length, 4)};${etat.joueurs.length > 4 ? 'display:flex' : ''}">${etat.joueurs.map((j) => `<button class="chip ${brouillon.finisseur === j.id ? 'choisi' : ''}" data-action="finisseur" data-id="${j.id}" style="${etat.joueurs.length > 4 ? 'min-width:104px' : ''}">${brouillon.finisseur === j.id ? ic.drapeau : ''}<span class="chip-nom">${esc(j.nom)}</span></button>`).join('')}</div></section>` : '';
  return `${bandeauManche(jeu, p)}${qui}
    <section><h2 class="etiquette" style="margin-bottom:8px">${sky ? '2 · ' : ''}Points de la manche</h2><div class="carte saisie">${vals.map(({ j }) => `
      <div class="rang-bloc"><div class="rang">${avatar(j, 32)}<label for="s-${j.id}">${esc(j.nom)}</label>
      <button class="signe" data-action="signe" data-id="${j.id}" aria-label="Changer le signe">±</button>
      <input id="s-${j.id}" class="champ ${sky && brouillon.finisseur === j.id ? 'alerte' : ''}" type="text" inputmode="numeric" autocomplete="off" data-saisie="${j.id}" value="${esc(brouillon.saisie[j.id] ?? '')}" placeholder="0"></div>
      ${sky && brouillon.finisseur === j.id ? `<div class="note" id="noteSky">${note}</div>` : ''}</div>`).join('')}</div></section>
    <button class="bouton plein" data-action="valider-saisie">Valider la manche ${p.manches.length + 1}</button>
    ${lienAnnuler(p)}${vueClassement(jeu)}`;
}
function noteSky() {
  const f = brouillon.finisseur;
  if (!f || !joueur(f)) return '';
  const v = lireNombre(brouillon.saisie[f]);
  if (v === null || v <= 0) return '';
  const autres = etat.joueurs.filter((j) => j.id !== f).map((j) => lireNombre(brouillon.saisie[j.id])).filter((x) => x !== null);
  return autres.some((x) => x <= v) ? `${ic.alerte}<span>Pas le plus bas : ${v} compte double → <strong>${v * 2}</strong></span>` : '';
}
function lireNombre(t) {
  if (t === undefined || t === null || String(t).trim() === '' || String(t).trim() === '-') return null;
  const n = parseInt(String(t).replace(/[^0-9-]/g, ''), 10);
  return Number.isFinite(n) ? n : null;
}

/* Uno : le gagnant marque les cartes des autres */
const UNO_C = { r: '#DC2626', b: '#2563EB', v: '#16A34A', j: '#EAB308' };
const UNO_CARTES = [...Array.from({ length: 10 }, (_, n) => ({ t: String(n), v: n, c: ['r', 'b', 'v', 'j'][n % 4], nom: 'Carte ' + n })),
  { t: '+2', v: 20, c: 'r', nom: '+2, 20 points' }, { t: '⇄', v: 20, c: 'b', nom: 'Inversion, 20 points' }, { t: '⊘', v: 20, c: 'v', nom: 'Passer, 20 points' },
  { t: 'Joker', v: 50, c: 'noir', nom: 'Joker, 50 points' }, { t: '+4', v: 50, c: 'noir', nom: '+4, 50 points' }];
function corpsUno(jeu, p) {
  if (!joueur(brouillon.uno.gagnant)) brouillon.uno.gagnant = null;
  const g = joueur(brouillon.uno.gagnant), somme = brouillon.uno.cartes.reduce((a, c) => a + c.v, 0), n = etat.joueurs.length;
  return `${bandeauManche(jeu, p)}
    <section><h2 class="etiquette" style="margin-bottom:8px">Qui a gagné la manche ?</h2><div class="chips" style="--n:${Math.min(n, 4)};${n > 4 ? 'display:flex;overflow-x:auto' : ''}">${etat.joueurs.map((j) => `<button class="chip ${brouillon.uno.gagnant === j.id ? 'choisi' : ''}" data-action="uno-gagnant" data-id="${j.id}" style="flex-direction:column;gap:0;${n > 4 ? 'min-width:96px' : ''}"><span class="chip-nom">${esc(j.nom)}</span><small>${total(jeu.id, j.id)}</small></button>`).join('')}</div></section>
    <div class="uno-total"><div style="display:flex;align-items:center;justify-content:space-between"><div><div class="q" style="font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--rose)">Cartes des autres</div><div style="font-size:13px;color:var(--clair);margin-top:4px">${brouillon.uno.cartes.length} carte(s) comptée(s)</div></div>
      <div class="gros" style="font-family:var(--titre);font-size:52px;font-weight:800;line-height:1;text-shadow:0 0 24px rgba(251,113,133,.45)">${somme}</div></div>
      <div class="jetons"><div>${brouillon.uno.cartes.map((c) => `<span>${esc(c.t)}</span>`).join('')}</div><button data-action="uno-retirer" aria-label="Retirer la dernière carte">${ic.effacer}</button></div></div>
    <div class="grille-uno">${UNO_CARTES.map((c, i) => { const noir = c.c === 'noir', fond = noir ? '#111827' : UNO_C[c.c], encre = noir ? '#fff' : (c.c === 'j' ? '#A16207' : UNO_C[c.c]);
      return `<button class="cu ${noir ? 'noir' : ''}" data-action="uno-carte" data-i="${i}" aria-label="${c.nom}" style="background:${fond}"><span><b style="color:${encre};${c.t.length > 2 ? 'font-size:12px' : ''}">${esc(c.t)}</b></span></button>`; }).join('')}</div>
    <button class="bouton plein" data-action="uno-valider" ${g ? '' : 'disabled'}>${g ? `Ajouter ${somme} pts à ${esc(g.nom)}` : 'Choisissez le gagnant'}</button>
    ${lienAnnuler(p)}${vueClassement(jeu)}`;
}

/* ----- tableau des manches ----- */
function vueManches(jeu) {
  const p = partie(jeu.id), js = etat.joueurs;
  enteteJeu(jeu, 'retour-jeu', '');
  $('#entete').querySelector('.titre-jeu h1').textContent = 'Tableau des manches';
  $('#entete').querySelector('.titre-jeu p').textContent = `${jeu.nom} · ${p.manches.length} manche(s) · le plus ${jeu.sens === 'bas' ? 'bas' : 'haut'} gagne`;
  const lignes = p.manches.map((m, i) => ({ m, i, encours: false }));
  if (p.encours && Object.keys(p.encours.s).length) lignes.push({ m: p.encours, i: p.manches.length, encours: true });
  const tot = js.map((j) => total(jeu.id, j.id)), meilleur = jeu.sens === 'bas' ? Math.min(...tot) : Math.max(...tot);
  const largeur = js.length ? Math.floor(78 / js.length) : 78;
  const tableau = !lignes.length ? '<p class="vide">Aucune manche pour l\'instant.</p>' : `<div class="boite-tableau"><table class="tableau" style="${js.length > 4 ? 'min-width:' + (110 + js.length * 70) + 'px' : ''}">
    <thead><tr><th scope="col">Manche</th>${js.map((j) => `<th scope="col" style="width:${largeur}%;color:${j.couleur}">${esc(j.nom)}</th>`).join('')}</tr></thead>
    <tbody>${lignes.map(({ m, i, encours }) => { const d = m.d ? joueur(m.d) : (encours ? donneurDe(p, i) : null);
      return `<tr><th scope="row"><div>${i + 1}${d ? `<span class="puce-d" style="background:${d.couleur}29;color:${d.couleur}" title="${esc(d.nom)} distribue">${esc(d.nom.charAt(0).toUpperCase())}</span>` : ''}${encours ? '<span style="font-size:10px;color:var(--doux)">en cours</span>' : ''}</div></th>
      ${js.map((j) => { const v = m.s[j.id], x = m.x && m.x[j.id];
        return `<td><button data-action="corriger" data-m="${encours ? 'e' : i}" data-id="${j.id}" class="${x ? 'double' : ''} ${v < 0 ? 'neg' : ''}" aria-label="Corriger ${esc(j.nom)}, manche ${i + 1}">${v === undefined ? '<span style="color:#475569">–</span>' : v}${x ? `<small>${x} × 2</small>` : ''}</button></td>`; }).join('')}</tr>`; }).join('')}</tbody>
    <tfoot><tr><th scope="row">Total</th>${js.map((j, k) => `<td class="${tot[k] === meilleur ? 'meilleur' : ''}">${tot[k]}</td>`).join('')}</tr></tfoot></table></div>`;
  const legende = lignes.length ? `<p style="font-size:12.5px;color:var(--doux);display:flex;align-items:center;gap:8px"><span class="puce-d" style="background:rgba(148,163,184,.14);color:var(--clair)">A</span>qui distribue · touchez un score pour le corriger</p>` : '';
  $('#contenu').innerHTML = `<div class="vue">${tableau}${legende}
    <div class="actions">${p.pile && p.pile.length ? `<button class="bouton contour" style="flex:1" data-action="annuler">${ic.annuler}Annuler</button>` : ''}<button class="bouton danger" style="flex:1" data-action="nouvelle-partie">Nouvelle partie</button></div></div>`;
}

/* ----- règles ----- */
function vueRegles() {
  enteteApp('Règles du jeu', 'Vos PDF rangés sur Google Drive');
  $('#contenu').innerHTML = `<div class="vue">${etat.jeux.map((g) => g.drive ? `
    <div class="regle">${iconeJeu(g)}<div class="infos"><b>${esc(g.nom)}</b><span class="ok">${ic.ok}Lien enregistré</span></div>
      <button class="carre" data-action="regle" data-id="${g.id}" aria-label="Changer le lien de ${esc(g.nom)}">${ic.crayon}</button>
      <a class="ouvrir" href="${esc(g.drive)}" target="_blank" rel="noopener noreferrer">Ouvrir</a></div>` : `
    <div class="regle sans">${iconeJeu(g)}<div class="infos"><b>${esc(g.nom)}</b><span>Pas encore de règles</span></div>
      <button class="lier" data-action="regle" data-id="${g.id}">${ic.lien}Lier un PDF</button></div>`).join('')}
    <p class="aide">Dans Drive : sur le PDF, ⋮ → Partager → « Copier le lien », puis collez-le ici.</p></div>`;
}

/* ----- dé des animaux ----- */
const PIPS = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
const PLACE = ['rotateY(0deg)', 'rotateY(90deg)', 'rotateX(90deg)', 'rotateX(-90deg)', 'rotateY(-90deg)', 'rotateY(180deg)'];
const VISE = [[0, 0], [0, -90], [-90, 0], [90, 0], [0, 90], [0, 180]];
const de = { val: etat0de(), ax: 0, ay: 0, roule: false, lance: false };
function etat0de() { return 1; }
function vueDe() {
  enteteApp('Dé des animaux', 'Touchez le dé pour le lancer');
  const [tx, ty] = VISE[de.val - 1];
  if (!de.lance) { de.ax = tx; de.ay = ty; }
  $('#contenu').innerHTML = `<div class="vue vue-de">
    <button class="scene" data-action="lancer" aria-label="Lancer le dé"><span class="ombre"></span><span id="eclats"></span>
      <span class="lanceur"><span class="incline"><span class="cube" style="transform:rotateX(${de.ax}deg) rotateY(${de.ay}deg)">
      ${PLACE.map((pl, k) => `<span class="face" style="transform:${pl} translateZ(calc(var(--c) / 2))"><img src="images/face${k + 1}.jpg" alt="${ANIMAUX[k]}"><span class="biseau"></span><span class="points">${Array.from({ length: 9 }, (_, i) => `<i class="${PIPS[k + 1].includes(i) ? 'p' : ''}"></i>`).join('')}</span></span>`).join('')}
      </span></span></span></button>
    <p id="annonce" class="lecteur" aria-live="polite"></p></div>`;
}
/* Tirage équitable : générateur cryptographique du téléphone, sans biais entre les 6 faces */
function hasard6() {
  if (window.crypto && crypto.getRandomValues) {
    const t = new Uint32Array(1); let x;
    do { crypto.getRandomValues(t); x = t[0]; } while (x >= 4294967292);
    return 1 + (x % 6);
  }
  return 1 + Math.floor(Math.random() * 6);
}
function lancerDe() {
  if (de.roule) return;
  const v = hasard6(), [tx, ty] = VISE[v - 1];
  const suivant = (a, t, tours) => { const m = ((a % 360) + 360) % 360; let r = a - m + tours * 360 + t; if (r < a + 540) r += 360; return r; };
  // Le lancer s'anime toujours, même si le téléphone a « Supprimer les animations » activé :
  // c'est l'action demandée par la personne, courte et sans clignotement.
  const doux = false;
  de.val = v; de.lance = true;
  const cube = $('.cube'), lanceur = $('.lanceur'), ombre = $('.ombre');
  const fin = () => {
    de.roule = false;
    if (nav.ecran !== 'de') return;
    const an = $('#annonce'); if (an) an.textContent = ANIMAUX[v - 1];
    if (!doux) eclats();
    ton(880, 0.14, 'triangle', 0.1); ton(1320, 0.18, 'sine', 0.06, 0.06);
  };
  if (doux || !cube) { de.ax = tx; de.ay = ty; if (cube) cube.style.transform = `rotateX(${tx}deg) rotateY(${ty}deg)`; fin(); return; }
  de.roule = true;
  de.ax = suivant(de.ax, tx, 2); de.ay = suivant(de.ay, ty, 3);
  [lanceur, ombre].forEach((el) => { el.classList.remove('saute'); void el.offsetWidth; el.classList.add('saute'); });
  cube.style.transition = 'transform 1.5s cubic-bezier(.12,.72,.2,1)';
  requestAnimationFrame(() => { cube.style.transform = `rotateX(${de.ax}deg) rotateY(${de.ay}deg)`; });
  // bruit du dé qui roule, puis rebonds
  bruit(0.09, 0.5, 0, 2400); [0.08, 0.16, 0.25, 0.33, 0.42].forEach((t) => bruit(0.05, 0.25, t, 1500 + Math.random() * 1500));
  bruit(0.07, 0.6, 0.62, 900); bruit(0.06, 0.4, 1.0, 1000); bruit(0.05, 0.25, 1.25, 1100);
  vibre([12, 40, 10, 380, 25, 300, 15]);
  clearTimeout(de.minuteur); de.minuteur = setTimeout(fin, 1550);
}
function eclats() {
  const zone = $('#eclats'); if (!zone) return;
  const c = ['#22D3EE', '#FBBF24', '#F472B6', '#A78BFA', '#34D399'];
  zone.innerHTML = `<span class="halo" style="border-color:${c[de.val % 5]}"></span>` + Array.from({ length: 14 }, (_, k) => {
    const a = (k / 14) * Math.PI * 2 + 0.2, d = 0.7 + (k % 3) * 0.1;
    return `<span class="eclat" style="background:${c[k % 5]};border-radius:${k % 2 ? '2px' : '50%'};--dx:calc(var(--c) * ${(Math.cos(a) * d).toFixed(3)});--dy:calc(var(--c) * ${(Math.sin(a) * d).toFixed(3)})"></span>`;
  }).join('');
  setTimeout(() => { if (zone.isConnected) zone.innerHTML = ''; }, 900);
}

/* ---------- fenêtres du bas ---------- */
function ouvrirFeuille(html, centre = false) {
  const v = $('#voile');
  v.className = 'voile' + (centre ? ' centre' : '');
  v.innerHTML = centre ? html : `<div class="feuille" role="dialog" aria-modal="true"><div class="poignee"></div>${html}</div>`;
  v.hidden = false;
  const champ = v.querySelector('[data-focus]'); if (champ) setTimeout(() => champ.focus(), 120);
}
function fermerFeuille() { const v = $('#voile'); v.hidden = true; v.innerHTML = ''; }
$('#voile').addEventListener('click', (e) => { if (e.target.id === 'voile') fermerFeuille(); });
const titreFeuille = (t, s = '') => `<div class="feuille-titre"><div><b>${t}</b>${s ? `<small>${s}</small>` : ''}</div><button class="carre" data-action="fermer" aria-label="Fermer">${ic.fermer}</button></div>`;

/* joueur */
let edition = null;
function feuilleJoueur(id) {
  const j = id ? joueur(id) : null;
  edition = { id: id || null, nom: j ? j.nom : '', emoji: j ? j.emoji : '', mode: j && j.emoji ? 'emoji' : 'initiale', couleur: j ? j.couleur : COULEURS[etat.joueurs.length % COULEURS.length][0], confirmer: false };
  dessinerJoueur(true);
}
function dessinerJoueur(premier) {
  const e = edition, faux = { nom: e.nom || '?', emoji: e.mode === 'emoji' ? (e.emoji || '🦊') : '', couleur: e.couleur };
  const html = `${titreFeuille(e.id ? 'Modifier le joueur' : 'Nouveau joueur')}
    <div style="display:flex;align-items:center;gap:16px"><span id="apercu">${avatar(faux, 84).replace('class="pastille"', `class="pastille apercu" style="box-shadow:0 0 24px ${e.couleur}55"`)}</span>
      <div style="flex:1"><label class="etiquette" for="nomJoueur">Prénom</label><input id="nomJoueur" class="texte" maxlength="18" value="${esc(e.nom)}" ${premier && !e.id ? 'data-focus' : ''} autocomplete="off"></div></div>
    <section><h3 class="etiquette" style="margin-bottom:8px">Avatar</h3><div class="segment"><button class="${e.mode === 'initiale' ? 'on' : ''}" data-action="mode-avatar" data-mode="initiale">Initiale</button><button class="${e.mode === 'emoji' ? 'on' : ''}" data-action="mode-avatar" data-mode="emoji">Emoji</button></div>
      <div class="emojis ${e.mode === 'emoji' ? '' : 'off'}" style="margin-top:10px">${EMOJIS.map(([c, n]) => { const on = e.mode === 'emoji' && (e.emoji || '🦊') === c; return `<button data-action="emoji" data-e="${c}" aria-label="${n}" aria-pressed="${on}" style="${on ? `background:${e.couleur}26;border:2px solid ${e.couleur};box-shadow:0 0 14px ${e.couleur}66` : ''}">${c}</button>`; }).join('')}</div></section>
    <section><h3 class="etiquette" style="margin-bottom:8px">Couleur</h3><div class="couleurs">${COULEURS.map(([c, n]) => `<button data-action="couleur" data-c="${c}" aria-label="${n}" aria-pressed="${e.couleur === c}" style="background:${c};${e.couleur === c ? `border-color:#fff;box-shadow:0 0 0 2px ${c},0 0 16px ${c}88` : ''}"></button>`).join('')}</div></section>
    <button class="bouton plein" data-action="enregistrer-joueur" style="--accent:var(--cyan);--accent-sombre:#03222A">Enregistrer</button>
    ${e.id ? `<button class="bouton danger" data-action="retirer-joueur">${e.confirmer ? 'Toucher encore pour confirmer' : 'Retirer ce joueur'}</button>` : ''}`;
  if (premier) ouvrirFeuille(html);
  else { const f = $('.feuille'); const pos = f.scrollTop; f.innerHTML = '<div class="poignee"></div>' + html; f.scrollTop = pos; }
}

/* jeu libre */
function feuilleNouveauJeu() {
  ouvrirFeuille(`${titreFeuille('Ajouter un jeu', 'Compteur de points libre')}
    <div><label class="etiquette" for="nomJeu">Nom du jeu</label><input id="nomJeu" class="texte" placeholder="Ex. : Yahtzee, Mille Bornes…" maxlength="30" data-focus autocomplete="off"></div>
    <div class="deux"><div><label class="etiquette" for="cibleJeu">Score de fin</label><input id="cibleJeu" class="texte" inputmode="numeric" value="100"></div>
      <div><span class="etiquette" style="display:block;margin-bottom:6px">Qui gagne ?</span><div class="segment" id="sensJeu"><button class="on" data-action="sens" data-sens="haut">+ haut</button><button data-action="sens" data-sens="bas">+ bas</button></div></div></div>
    <div><label class="etiquette" for="driveJeu">Lien des règles (facultatif)</label><input id="driveJeu" class="texte" type="url" placeholder="https://drive.google.com/…" autocomplete="off"></div>
    <button class="bouton plein" data-action="creer-jeu" style="--accent:var(--cyan);--accent-sombre:#03222A">Créer le jeu</button>`);
}
function feuilleRegle(id) {
  const g = jeuDe(id); if (!g) return;
  const libre = !JEUX_BASE.some((b) => b.id === g.id);
  ouvrirFeuille(`${titreFeuille('Règles : ' + esc(g.nom))}
    <div><label class="etiquette" for="lienRegle">Lien de partage Google Drive</label><input id="lienRegle" class="texte" type="url" value="${esc(g.drive)}" placeholder="https://drive.google.com/…" data-focus autocomplete="off"></div>
    <button class="bouton plein" data-action="enregistrer-regle" data-id="${g.id}" style="--accent:var(--cyan);--accent-sombre:#03222A">Enregistrer le lien</button>
    ${libre ? `<button class="bouton danger" data-action="supprimer-jeu" data-id="${g.id}">Supprimer ce jeu</button>` : ''}`);
}
function feuilleDonneur(jeu, p) {
  const idx = p.manches.length, d = donneurDe(p, idx);
  ouvrirFeuille(`${titreFeuille('Qui distribue ?', `Manche ${idx + 1} — l'appli fait ensuite tourner dans l'ordre`)}
    <div class="chips" style="--n:2">${etat.joueurs.map((j, k) => `<button class="chip ${d && d.id === j.id ? 'choisi' : ''}" data-action="choisir-donneur" data-k="${k}" style="justify-content:flex-start;padding:6px 10px;--accent:var(--cyan)">${avatar(j, 30)}<span class="chip-nom">${esc(j.nom)}</span></button>`).join('')}</div>`);
}
let correction = null;
function feuilleCorrection(jeu, m, pid) {
  const p = partie(jeu.id), j = joueur(pid), manche = m === 'e' ? p.encours : p.manches[m];
  if (!manche || !j) return;
  correction = { jeuId: jeu.id, m, pid, v: manche.s[pid] ?? 0 };
  const num = m === 'e' ? p.manches.length + 1 : Number(m) + 1;
  ouvrirFeuille(`${titreFeuille(`${esc(j.nom)} · manche ${num}`, `<span id="apresCorr">Total après correction : ${total(jeu.id, pid) - (Number(manche.s[pid]) || 0) + correction.v}</span>`)}
    <div class="correction"><button class="signe" data-action="corr" data-d="-1" aria-label="Moins un">−</button>
      <input id="valCorr" class="champ" type="text" inputmode="numeric" value="${correction.v}" aria-label="Nouveau score" autocomplete="off">
      <button class="signe" data-action="corr" data-d="1" aria-label="Plus un">+</button></div>
    <div class="deux"><button class="bouton contour" data-action="corr-signe">± Changer le signe</button><button class="bouton plein" data-action="enregistrer-corr" style="--accent:var(--cyan);--accent-sombre:#03222A">Enregistrer</button></div>`);
}
function majApresCorr() {
  const c = correction, p = partie(c.jeuId), manche = c.m === 'e' ? p.encours : p.manches[c.m];
  const v = lireNombre($('#valCorr').value) ?? 0;
  const el = $('#apresCorr'); if (el) el.textContent = `Total après correction : ${total(c.jeuId, c.pid) - (Number(manche.s[c.pid]) || 0) + v}`;
}
function feter(titre, sous, j) {
  ouvrirFeuille(`<div class="fete" role="dialog" aria-modal="true">${j ? avatar(j, 64) : ''}<div class="grand">${esc(titre)}</div><p>${esc(sous)}</p><button class="bouton plein" data-action="fermer">Super ! Continuer</button></div>`, true);
  confettis(); fanfare(); vibre([40, 40, 70, 40, 100]);
}

/* ---------- logique des parties ---------- */
function verifierFin(jeu, p) {
  const cl = classement(jeu), depasse = etat.joueurs.some((j) => total(jeu.id, j.id) >= jeu.cible);
  if (!depasse) return false;
  p.fini = true; p.gagnant = cl[0].j.id;
  sauver();
  feter('VICTOIRE !', `${cl[0].j.nom} gagne ${jeu.nom} avec ${cl[0].t} points !`, cl[0].j);
  return true;
}
function cloreManche(jeu, p, manche) {
  manche.d = (donneurDe(p, p.manches.length) || {}).id || null;
  p.manches.push(manche); p.encours = null; p.maj = Date.now(); etat.dernierJeu = jeu.id;
}
function validerF7(jeu, valeur, libre) {
  const p = partie(jeu.id), actif = actifF7(p), j = joueur(actif);
  if (!j) return;
  memoriser(p, `la saisie de ${j.nom} (+${valeur})`);
  if (!p.encours) p.encours = { s: {} };
  p.encours.s[actif] = valeur;
  brouillon.f7 = { nums: [], bon: [], x2: false, fete: false };
  etat.dernierJeu = jeu.id; p.maj = Date.now();
  const complet = etat.joueurs.every((x) => p.encours.s[x.id] !== undefined);
  if (complet) {
    cloreManche(jeu, p, p.encours);
    sauver();
    if (!verifierFin(jeu, p)) { toast(`Manche ${p.manches.length} terminée`); ton(720, 0.12); vibre(24); }
  } else { sauver(); toast(libre || `+${valeur} pts pour ${j.nom}`); ton(720, 0.12); vibre(20); }
  rendre();
}
function validerSaisie(jeu) {
  const p = partie(jeu.id), s = {}, x = {};
  etat.joueurs.forEach((j) => { s[j.id] = lireNombre(brouillon.saisie[j.id]) ?? 0; });
  let msg = `Manche ${p.manches.length + 1} enregistrée`;
  if (jeu.type === 'skyjo' && brouillon.finisseur && s[brouillon.finisseur] !== undefined) {
    const f = brouillon.finisseur, v = s[f];
    if (v > 0 && etat.joueurs.some((j) => j.id !== f && s[j.id] <= v)) { s[f] = v * 2; x[f] = v; msg = `Pénalité ×2 pour ${joueur(f).nom} (${v} → ${v * 2})`; }
  }
  memoriser(p, `la manche ${p.manches.length + 1}`);
  cloreManche(jeu, p, { s, x: Object.keys(x).length ? x : undefined });
  brouillon.saisie = {}; brouillon.finisseur = null;
  sauver();
  if (!verifierFin(jeu, p)) { toast(msg); ton(620, 0.1); vibre(22); }
  rendre();
}
function validerUno(jeu) {
  const p = partie(jeu.id), g = joueur(brouillon.uno.gagnant);
  if (!g) return;
  const somme = brouillon.uno.cartes.reduce((a, c) => a + c.v, 0), s = {};
  etat.joueurs.forEach((j) => { s[j.id] = j.id === g.id ? somme : 0; });
  memoriser(p, `la manche ${p.manches.length + 1} (${g.nom} +${somme})`);
  cloreManche(jeu, p, { s });
  brouillon.uno.cartes = []; brouillon.uno.gagnant = null;
  sauver();
  if (!verifierFin(jeu, p)) { toast(`+${somme} pts pour ${g.nom}`); ton(720, 0.12); vibre(22); }
  rendre();
}

/* ---------- actions ---------- */
const actions = {
  onglet: (b) => { const o = b.dataset.onglet; aller(o === 'jeux' ? 'accueil' : o); ton(420, 0.05); },
  accueil: () => aller('accueil'),
  'retour-jeu': () => aller('jeu'),
  son: () => { etat.son = !etat.son; sauver(); if (etat.son) ton(660, 0.08); rendre(); },
  'ouvrir-jeu': (b) => { viderBrouillons(); aller('jeu', b.dataset.id); ton(540, 0.07); vibre(12); },
  manches: () => aller('manches'),
  joueur: (b) => feuilleJoueur(b.dataset.id),
  fermer: () => fermerFeuille(),
  'mode-avatar': (b) => { edition.nom = $('#nomJoueur').value; edition.mode = b.dataset.mode; if (edition.mode === 'emoji' && !edition.emoji) edition.emoji = '🦊'; dessinerJoueur(); },
  emoji: (b) => { edition.nom = $('#nomJoueur').value; edition.emoji = b.dataset.e; edition.mode = 'emoji'; dessinerJoueur(); },
  couleur: (b) => { edition.nom = $('#nomJoueur').value; edition.couleur = b.dataset.c; dessinerJoueur(); },
  'enregistrer-joueur': () => {
    const nom = $('#nomJoueur').value.trim();
    if (!nom) { toast('Indiquez un prénom'); $('#nomJoueur').focus(); return; }
    if (etat.joueurs.some((j) => j.id !== edition.id && j.nom.toLowerCase() === nom.toLowerCase())) { toast('Ce prénom existe déjà'); return; }
    const val = { nom, emoji: edition.mode === 'emoji' ? (edition.emoji || '🦊') : '', couleur: edition.couleur };
    if (edition.id) Object.assign(joueur(edition.id), val);
    else etat.joueurs.push({ id: nouvelId('j'), ...val });
    sauver(); fermerFeuille(); ton(620, 0.08); rendre();
  },
  'retirer-joueur': () => {
    if (!edition.confirmer) { edition.nom = $('#nomJoueur').value; edition.confirmer = true; dessinerJoueur(); return; }
    if (etat.joueurs.length <= 1) { toast('Il faut au moins un joueur'); return; }
    etat.joueurs = etat.joueurs.filter((j) => j.id !== edition.id);
    sauver(); fermerFeuille(); ton(280, 0.08); rendre();
  },
  'nouveau-jeu': () => feuilleNouveauJeu(),
  sens: (b) => document.querySelectorAll('#sensJeu button').forEach((x) => x.classList.toggle('on', x === b)),
  'creer-jeu': () => {
    const nom = $('#nomJeu').value.trim(); if (!nom) { toast('Indiquez le nom du jeu'); return; }
    const sens = $('#sensJeu .on').dataset.sens, id = nouvelId('jeu');
    etat.jeux.push({ id, nom, type: 'libre', cible: Math.max(1, parseInt($('#cibleJeu').value, 10) || 100), sens, drive: $('#driveJeu').value.trim() });
    sauver(); fermerFeuille(); toast(`« ${nom} » ajouté`); ton(720, 0.1); rendre();
  },
  regle: (b) => feuilleRegle(b.dataset.id),
  'enregistrer-regle': (b) => { const g = jeuDe(b.dataset.id); g.drive = $('#lienRegle').value.trim(); sauver(); fermerFeuille(); toast(g.drive ? 'Lien enregistré' : 'Lien retiré'); rendre(); },
  'supprimer-jeu': (b) => {
    if (b.dataset.ok !== '1') { b.dataset.ok = '1'; b.textContent = 'Toucher encore pour supprimer'; return; }
    etat.jeux = etat.jeux.filter((g) => g.id !== b.dataset.id); delete etat.parties[b.dataset.id];
    if (etat.dernierJeu === b.dataset.id) etat.dernierJeu = null;
    sauver(); fermerFeuille(); rendre();
  },
  donneur: () => { const jeu = jeuDe(nav.jeuId); feuilleDonneur(jeu, partie(jeu.id)); },
  'choisir-donneur': (b) => { const p = partie(nav.jeuId), n = etat.joueurs.length; p.premierDonneur = ((Number(b.dataset.k) - p.manches.length) % n + n) % n; sauver(); fermerFeuille(); rendre(); },
  annuler: () => {
    const p = partie(nav.jeuId), s = p.pile && p.pile.pop(); if (!s) return;
    p.manches = JSON.parse(s.m); p.encours = JSON.parse(s.e); p.fini = false; delete p.gagnant;
    sauver(); toast('Annulé : ' + s.l); ton(330, 0.1); rendre();
  },
  'nouvelle-partie': () => {
    const jeu = jeuDe(nav.jeuId), p = partie(nav.jeuId);
    if (p.fini || !nbManches(p)) { actions['confirmer-nouvelle'](); return; }
    ouvrirFeuille(`${titreFeuille('Nouvelle partie de ' + esc(jeu.nom) + ' ?', 'Les scores de la partie en cours seront effacés.')}
      <div class="deux"><button class="bouton contour" data-action="fermer">Non, continuer</button><button class="bouton plein" data-action="confirmer-nouvelle" style="--accent:#F87171;--accent-sombre:#2A0606">Oui, recommencer</button></div>`);
  },
  'confirmer-nouvelle': () => {
    const p = partie(nav.jeuId), n = etat.joueurs.length;
    const prochain = n ? (((p.premierDonneur || 0) + p.manches.length) % n + n) % n : 0;
    etat.parties[nav.jeuId] = { manches: [], encours: null, premierDonneur: prochain, fini: false, pile: [], maj: Date.now(), gagnant: p.gagnant };
    viderBrouillons(); sauver(); fermerFeuille(); toast('Nouvelle partie !'); ton(440, 0.1); aller('jeu');
  },
  'f7-joueur': (b) => { const p = partie(nav.jeuId); if (p.encours && p.encours.s[b.dataset.id] !== undefined) { toast('Déjà saisi pour cette manche'); return; } brouillon.f7.joueur = b.dataset.id; ton(480, 0.05); rendre(); },
  'f7-num': (b) => {
    const n = Number(b.dataset.n), f = brouillon.f7, i = f.nums.indexOf(n);
    if (i >= 0) { f.nums.splice(i, 1); ton(300, 0.05); } else { f.nums.push(n); ton(460 + n * 28, 0.07); vibre(14); }
    if (f.nums.length < 7) f.fete = false;
    rendre();
    if (f.nums.length === 7 && !f.fete) { f.fete = true; const j = joueur(actifF7(partie(nav.jeuId))); feter('FLIP 7 ! +15', `${j ? j.nom : ''} a aligné 7 cartes différentes !`, j); }
  },
  'f7-bonus': (b) => { const v = Number(b.dataset.v), f = brouillon.f7, i = f.bon.indexOf(v); if (i >= 0) f.bon.splice(i, 1); else f.bon.push(v); ton(620, 0.06); vibre(12); rendre(); },
  'f7-x2': () => { brouillon.f7.x2 = !brouillon.f7.x2; ton(brouillon.f7.x2 ? 780 : 320, 0.08, 'triangle'); rendre(); },
  'f7-valider': () => validerF7(jeuDe(nav.jeuId), calcF7().total),
  'f7-doublon': () => { const j = joueur(actifF7(partie(nav.jeuId))); validerF7(jeuDe(nav.jeuId), 0, j ? `${j.nom} a fait un doublon : 0 pt` : ''); },
  finisseur: (b) => { lireSaisies(); brouillon.finisseur = brouillon.finisseur === b.dataset.id ? null : b.dataset.id; ton(600, 0.06); rendre(); },
  signe: (b) => { lireSaisies(); const id = b.dataset.id, v = lireNombre(brouillon.saisie[id]); brouillon.saisie[id] = v === null ? '-' : String(-v); rendre(); const el = $('#s-' + id); if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); } },
  'valider-saisie': () => { lireSaisies(); validerSaisie(jeuDe(nav.jeuId)); },
  'uno-gagnant': (b) => { brouillon.uno.gagnant = b.dataset.id; ton(460, 0.05); rendre(); },
  'uno-carte': (b) => { const c = UNO_CARTES[Number(b.dataset.i)]; brouillon.uno.cartes.push({ t: c.t, v: c.v }); ton(500 + c.v * 4, 0.05); vibre(10); rendre(); },
  'uno-retirer': () => { brouillon.uno.cartes.pop(); ton(280, 0.06); rendre(); },
  'uno-valider': () => validerUno(jeuDe(nav.jeuId)),
  corriger: (b) => feuilleCorrection(jeuDe(nav.jeuId), b.dataset.m, b.dataset.id),
  corr: (b) => { const el = $('#valCorr'); el.value = (lireNombre(el.value) ?? 0) + Number(b.dataset.d); majApresCorr(); },
  'corr-signe': () => { const el = $('#valCorr'); el.value = -(lireNombre(el.value) ?? 0); majApresCorr(); },
  'enregistrer-corr': () => {
    const c = correction, p = partie(c.jeuId), manche = c.m === 'e' ? p.encours : p.manches[c.m], j = joueur(c.pid);
    const v = lireNombre($('#valCorr').value) ?? 0;
    memoriser(p, `la correction de ${j.nom}`);
    manche.s[c.pid] = v; if (manche.x) delete manche.x[c.pid];
    p.fini = false; delete p.gagnant;
    sauver(); fermerFeuille(); toast('Score corrigé'); rendre();
    verifierFin(jeuDe(c.jeuId), p) && rendre();
  },
  lancer: () => lancerDe()
};
function lireSaisies() { document.querySelectorAll('[data-saisie]').forEach((el) => { brouillon.saisie[el.dataset.saisie] = el.value; }); }

document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-action]');
  if (!b || b.disabled) return;
  const f = actions[b.dataset.action];
  if (f) { e.preventDefault(); ctx(); f(b, e); }
});
document.addEventListener('input', (e) => {
  if (e.target.dataset.saisie) {
    brouillon.saisie[e.target.dataset.saisie] = e.target.value;
    const n = $('#noteSky'); if (n) n.innerHTML = noteSky();
  }
  if (e.target.id === 'valCorr') majApresCorr();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !$('#voile').hidden) fermerFeuille();
  if (e.key === 'Enter' && e.target.dataset && e.target.dataset.saisie) {
    const champs = [...document.querySelectorAll('[data-saisie]')], i = champs.indexOf(e.target);
    if (champs[i + 1]) champs[i + 1].focus(); else e.target.blur();
  }
});

/* ---------- démarrage ---------- */
etat = reglesParDefaut(charger());
sauver();
rendre();
if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
