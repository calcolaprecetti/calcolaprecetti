/*! calcolaprecetti.it - (c) 2026 il titolare indicato nelle Note legali (https://calcolaprecetti.it/note-legali/). Tutti i diritti riservati. Vietata la riproduzione, anche parziale, senza autorizzazione scritta. Licenza: file LICENSE. */
/* =====================================================================
   DATI DEL SITO (informativa privacy, note legali, contatti)
   Per cambiare titolare o email basta modificare queste righe.
   ===================================================================== */
var SITO = {
  nome: 'calcolaprecetti.it',
  titolare: 'avv. Alessandro Moro',
  email: 'info@calcolaprecetti.it',
  hosting: 'GitHub Pages, servizio di GitHub, Inc.',
  trasferimento: "Il fornitore ha sede negli Stati Uniti: il trasferimento avviene sulla base delle garanzie previste dal Capo V del GDPR, come indicato nell'informativa privacy del fornitore.",
  fornitoreEmail: "OVH SAS, con server nell'Unione europea",
  informativaAggiornata: '29.10.2026',
  piva: '04591770245',
  // Statistiche delle visite senza cookie (in fondo a questo file e nella pagina «Privacy»):
  // servizio 'umami' (codice: l'ID del sito, data-website-id nel codice dato da Umami), 'plausible'
  // oppure 'goatcounter' (codice: quello scelto all'iscrizione, es. 'calcolaprecetti').
  // servizio: '' le spegne. Cambiando servizio, l'informativa privacy si adegua da sola.
  statistiche: { servizio: 'umami', codice: 'bb2d5a3e-273f-4655-af5b-b3fdc692f6df' }
};
/* =====================================================================
   TABELLE DA AGGIORNARE
   ---------------------------------------------------------------------
   Questo file viene generato: le modifiche vanno fatte nel sorgente
   _sorgenti/v5/assets/core.js, poi si rigenera il sito con
   python3 _sorgenti/genera.py (istruzioni in _sorgenti/LEGGIMI.md).
   Una modifica fatta solo in assets/core.js andrebbe persa alla
   generazione successiva. Le tabelle valgono per tutte le pagine.

   1) Interessi moratori - ogni gennaio e ogni luglio (comunicato MEF in G.U.)
      Aggiungere in "bce" una riga con il primo giorno del semestre, il
      TASSO DI RIFERIMENTO BCE del comunicato (senza gli 8 punti, li
      aggiunge il programma) e la fonte, anche se il tasso non cambia:
          ['2027-01-01', 2.40, 'Comunicato MEF, G.U. n. 12 del 16.01.2027'],
      Poi portare "moraPubblicatiFinoAl" all'ultimo giorno del semestre
      (es. '2027-06-30').

   2) Interessi legali - ogni dicembre (decreto MEF in G.U. entro il 15/12)
      Aggiungere in "legali" una riga come:
          ['2027-01-01', 1.60, 'D.M. 10.12.2026, G.U. n. 290 del 14.12.2026'],
      e portare "legaliPubblicatiFinoAl" a '2027-12-31'.

   3) Compenso del precetto - solo se un nuovo decreto cambia i parametri
      forensi: correggere i valori medi in "precetto".

   4) Registro - aggiungere IN CIMA a "registro" una riga con la data e
      cosa è cambiato; aggiornare "aggiornamento" (mese a fondo pagina).

   5) Pagina degli interessi moratori - titolo, descrizione e intestazione
      prendono anno e tasso dall'ultima riga di "bce" e cambiano da soli.
      A ogni nuovo semestre vanno aggiornati a mano, con anno e tassi, il
      paragrafo «Tasso degli interessi moratori» e quello sui prodotti
      agricoli (_sorgenti/v5/interessi-moratori/index.html).

   6) Guide (cartella «guide») - i tassi scritti nel testo e i calcoli
      rapidi leggono queste tabelle e si aggiornano da soli. Vanno invece
      corretti a mano, nel file della singola guida, quando cambia la
      legge: nella guida al decreto ingiuntivo la tabella dei costi
      (contributo unificato e compenso medio: i calcoli leggono i numeri
      scritti nelle righe, attributi data-cu e data-comp) e la soglia del
      giudice di pace (data-gdp, oggi 10000; 30000 dal 31.10.2027, salvo
      altri rinvii). La data «Aggiornata il» si aggiorna da sola.

   Regole: decimali con il punto (2.40, non 2,40); date AAAA-MM-GG;
   testi tra apostrofi (se il testo contiene un apostrofo, racchiuderlo
   tra virgolette doppie); virgola a fine riga come nelle righe presenti.
   Verifica: «Prova con un esempio» deve dare € 2.256,33 e i casi della
   pagina «Tassi e verifiche» (calcolaprecetti.it/tassi/#verifica),
   aperti con «Apri nel calcolo», devono tornare.
   ===================================================================== */
var TABELLE = {
  aggiornamento: 'dicembre 2026',
  legali: [ // [dal, tasso %, fonte]
    ['1997-01-01', 5, 'L. 23.12.1996, n. 662, art. 2, comma 185'],
    ['1999-01-01', 2.5, 'D.M. 10.12.1998'],
    ['2001-01-01', 3.5, 'D.M. 11.12.2000'],
    ['2002-01-01', 3, 'D.M. 11.12.2001'],
    ['2004-01-01', 2.5, 'D.M. 01.12.2003'],
    ['2008-01-01', 3, 'D.M. 12.12.2007'],
    ['2010-01-01', 1, 'D.M. 04.12.2009'],
    ['2011-01-01', 1.5, 'D.M. 07.12.2010'],
    ['2012-01-01', 2.5, 'D.M. 12.12.2011'],
    ['2014-01-01', 1, 'D.M. 12.12.2013'],
    ['2015-01-01', 0.5, 'D.M. 11.12.2014'],
    ['2016-01-01', 0.2, 'D.M. 11.12.2015, G.U. n. 291 del 15.12.2015'],
    ['2017-01-01', 0.1, 'D.M. 07.12.2016, G.U. n. 291 del 14.12.2016'],
    ['2018-01-01', 0.3, 'D.M. 13.12.2017, G.U. n. 292 del 15.12.2017'],
    ['2019-01-01', 0.8, 'D.M. 12.12.2018, G.U. n. 291 del 15.12.2018'],
    ['2020-01-01', 0.05, 'D.M. 12.12.2019, G.U. n. 293 del 14.12.2019'],
    ['2021-01-01', 0.01, 'D.M. 11.12.2020, G.U. n. 310 del 15.12.2020'],
    ['2022-01-01', 1.25, 'D.M. 13.12.2021'],
    ['2023-01-01', 5, 'D.M. 13.12.2022, G.U. n. 292 del 15.12.2022'],
    ['2024-01-01', 2.5, "D.M. 29.11.2023, G.U. n. 288 dell'11.12.2023"],
    ['2025-01-01', 2, 'D.M. 10.12.2024, G.U. n. 294 del 16.12.2024'],
    ['2026-01-01', 1.6, 'D.M. 10.12.2025, G.U. n. 289 del 13.12.2025'],
    ['2027-01-01', 3.4, 'D.M. 14.12.2026, G.U. n. 291 del 15.12.2026']
  ],
  legaliPubblicatiFinoAl: '2027-12-31',
  bce: [ // [dal, tasso di riferimento BCE %, fonte] — al moratorio si aggiungono 8 punti
    // dal 2002 al 2012: regime previgente, per i contratti conclusi fino al 31.12.2012 si aggiungono 7 punti
    ['2002-07-01', 3.35], ['2003-01-01', 2.85], ['2003-07-01', 2.10], ['2004-01-01', 2.02], ['2004-07-01', 2.01],
    ['2005-01-01', 2.09], ['2005-07-01', 2.05], ['2006-01-01', 2.25], ['2006-07-01', 2.83], ['2007-01-01', 3.58],
    ['2007-07-01', 4.07], ['2008-01-01', 4.20], ['2008-07-01', 4.10], ['2009-01-01', 2.50], ['2009-07-01', 1.00],
    ['2011-07-01', 1.25], ['2012-01-01', 1.00],
    ['2013-01-01', 0.75], ['2013-07-01', 0.50], ['2014-01-01', 0.25], ['2014-07-01', 0.15],
    ['2015-01-01', 0.05], ['2016-07-01', 0.00], ['2023-01-01', 2.50], ['2023-07-01', 4.00],
    ['2024-01-01', 4.50],
    ['2024-07-01', 4.25, 'Comunicato MEF, G.U. n. 176 del 29.07.2024'],
    ['2025-01-01', 3.15, 'Comunicato MEF, G.U. n. 63 del 17.03.2025'],
    ['2025-07-01', 2.15, 'Comunicato MEF, G.U. del 14.07.2025'],
    ['2026-01-01', 2.15, 'Comunicato MEF, G.U. n. 15 del 20.01.2026'],
    ['2026-07-01', 2.40, 'Comunicato MEF, G.U. n. 163 del 16.07.2026']
  ],
  maggiorazioneMora: 8,
  moraPubblicatiFinoAl: '2026-12-31',
  precetto: [ // [valore fino a €, compenso medio €] — min -50%, max +50%
    [5200, 142], [26000, 236], [52000, 331], [260000, 425], [520000, 567]
  ],
  rimborsoForfettario: 15, cpa: 4, iva: 22,
  forfettario231: 40, // € di risarcimento forfettario delle spese di recupero (art. 6 D.Lgs. n. 231/2002)
  registro: [ // [data, cosa è cambiato] — le righe più recenti in alto
    ['2026-12-17', "Interessi legali 2027: 3,40% dal 01.01.2027 (D.M. 14.12.2026, G.U. n. 291 del 15.12.2026)."],
    ['2026-10-28', "Nel calcolo delle somme del precetto si possono aggiungere i € 40,00 di risarcimento forfettario (art. 6 D.Lgs. n. 231/2002), se riconosciuti nel titolo."],
    ['2026-10-08', "Nuova organizzazione del sito: i termini del precetto hanno una pagina propria; tabelle dei tassi, casi di verifica e registro sono riuniti nella pagina «Tassi e verifiche»; privacy e note legali hanno pagine proprie; nuova pagina «Chi sono»."],
    ['2026-10-06', "Pagina del calcolo interessi moratori ampliata: tassi dal 2002 con il regime dei contratti anteriori al 2013 (tasso BCE + 7 punti), maggiorazione per prodotti agricoli e alimentari, guida e domande frequenti."],
    ['2026-09-25', "Sito diviso in più pagine: motore di calcolo, tassi e stile ora in file condivisi nella cartella assets. Nuova pagina dedicata agli interessi moratori del D.Lgs. 231/2002."],
    ['2026-09-24', "Aggiunti gli acconti con imputazione ex art. 1194 c.c., la fonte di ogni tasso (decreti MEF e comunicati in G.U.), i casi di verifica e il calcolo dei termini del precetto."],
    ['2026-09-22', "Pubblicazione del sito. Interessi legali dal 1997 al 2026 (ultimo: 1,60% dal 01.01.2026); interessi moratori dal 2013 al 2° semestre 2026 (ultimo: tasso BCE 2,40%, mora 10,40% dal 01.07.2026); compenso del precetto secondo il D.M. 147/2022."]
  ]
};

/* =====================================================================
   CASI DI VERIFICA (pagina «Tassi e verifiche»)
   Conteggi svolti a mano. "pagina" dice quale calcolo li apre
   (precetto: la home; termini: la pagina dei termini); "dati" sono i
   valori che vengono caricati. Se cambia un tasso usato qui, il conto
   scritto in "conto" e "risultato" va rifatto.
   ===================================================================== */
var CASI = [
  { titolo: 'Interessi legali in un solo anno',
    testo: 'Capitale € 10.000,00, interessi legali dal 01.01.2026 al 30.06.2026, senza spese né compenso di precetto.',
    conto: ['181 giorni al tasso legale 2026 (1,60%):', '10.000,00 × 1,60% × 181 / 365 = 79,34'],
    risultato: 'Interessi € 79,34; totale € 10.079,34.',
    pagina: 'precetto',
    dati: { end: '2026-06-30', items: [{ amount: '10.000,00', type: 'legal', from: '2026-01-01' }], feeMode: 'free', feeFree: '' } },
  { titolo: 'Interessi moratori su più semestri',
    testo: 'Capitale € 1.394,25, interessi moratori ex D.Lgs. 231/2002 dal 25.09.2025 al 21.09.2026, senza spese né compenso di precetto.',
    conto: ['2° semestre 2025, 98 giorni: 1.394,25 × 10,15% × 98 / 365 = 38,00',
            '1° semestre 2026, 181 giorni: 1.394,25 × 10,15% × 181 / 365 = 70,18',
            '2° semestre 2026, 83 giorni: 1.394,25 × 10,40% × 83 / 365 = 32,97'],
    risultato: 'Interessi € 141,15; totale € 1.535,40.',
    pagina: 'precetto',
    dati: { end: '2026-09-21', items: [{ amount: '1.394,25', type: 'mora', from: '2025-09-25' }], feeMode: 'free', feeFree: '' } },
  { titolo: 'Acconto imputato ex art. 1194 c.c.',
    testo: 'Capitale € 5.000,00 con interessi moratori dal 01.01.2026; spese liquidate nel titolo del 15.12.2025 € 400,00; acconto di € 1.000,00 il 01.04.2026; conteggio al 30.06.2026, senza compenso di precetto.',
    conto: ['Interessi dal 01.01 al 01.04.2026, 91 giorni: 5.000,00 × 10,15% × 91 / 365 = 126,53',
            'Acconto: 400,00 alle spese, 126,53 agli interessi, 473,47 al capitale; capitale residuo 4.526,53',
            'Interessi dal 02.04 al 30.06.2026, 90 giorni: 4.526,53 × 10,15% × 90 / 365 = 113,29',
            '5.000,00 + 126,53 + 113,29 + 400,00 − 1.000,00 = 4.639,82'],
    risultato: 'Totale € 4.639,82.',
    pagina: 'precetto',
    dati: { end: '2026-06-30', items: [{ amount: '5.000,00', type: 'mora', from: '2026-01-01' }], spese: '400,00', feeMode: 'free', feeFree: '',
            acconti: [{ date: '2026-04-01', amount: '1.000,00' }], titleDate: '2025-12-15' } },
  { titolo: 'Termini del precetto',
    testo: 'Precetto notificato il 01.10.2026 con il termine di 10 giorni; istanza ex art. 492-bis presentata il 20.10.2026, esito comunicato il 10.11.2026.',
    conto: ['10 giorni: 11.10.2026, domenica, prorogato a lunedì 12.10.2026; esecuzione dal 13.10.2026',
            '90 giorni: 30.12.2026, più 21 giorni di sospensione (dal 20.10 al 10.11.2026) = 20.01.2027'],
    risultato: 'Efficacia fino a mercoledì 20.01.2027.',
    pagina: 'termini',
    dati: { notifica: '2026-10-01', giorni: '10', bis: true, bisFrom: '2026-10-20', bisTo: '2026-11-10' } },
  { titolo: 'Due acconti, prima e dopo il decreto ingiuntivo',
    testo: 'Capitale € 10.000,00 con interessi moratori dal 01.02.2026; decreto ingiuntivo del 15.05.2026 con spese € 145,50 e compensi € 567,00, più rimborso forfettario e C.P.A.; acconti di € 2.000,00 il 10.03.2026 e di € 3.000,00 il 20.07.2026; conteggio al 30.11.2026, compenso di precetto medio.',
    conto: ['Interessi dal 01.02 al 10.03.2026, 38 giorni: 10.000,00 × 10,15% × 38 / 365 = 105,67',
            'Primo acconto, anteriore al decreto: 105,67 agli interessi, 1.894,33 al capitale; capitale residuo 8.105,67',
            'Interessi dal giorno 11.03 al 30.06.2026, 112 giorni: 8.105,67 × 10,15% × 112 / 365 = 252,45; dal 01.07 al 20.07.2026, 20 giorni: 8.105,67 × 10,40% × 20 / 365 = 46,19',
            'Secondo acconto: 823,63 a spese e compensi del decreto, 298,64 agli interessi, 1.877,73 al capitale; capitale residuo 6.227,94',
            'Interessi dal 21.07 al 30.11.2026, 133 giorni: 6.227,94 × 10,40% × 133 / 365 = 236,01',
            'Credito residuo 6.227,94 + 236,01 = 6.463,95; compenso medio del precetto 236,00, rimborso forfettario 35,40, C.P.A. 10,86'],
    risultato: 'Totale € 6.746,21.',
    pagina: 'precetto',
    dati: { end: '2026-11-30', items: [{ amount: '10.000,00', type: 'mora', from: '2026-02-01' }], titolo: 'di', spese: '145,50', compensi: '567,00',
            feeMode: 'medio', acconti: [{ date: '2026-03-10', amount: '2.000,00' }, { date: '2026-07-20', amount: '3.000,00' }], titleDate: '2026-05-15' } }
];

var Core = (function () {
  var DAY = 86400000;

  function toDay(s) {
    if (!s) return null;
    var p = String(s).split('-');
    if (p.length !== 3) return null;
    var y = +p[0], m = +p[1], d = +p[2];
    if (!y || !m || !d) return null;
    return Math.round(Date.UTC(y, m - 1, d) / DAY);
  }
  function parts(n) {
    var dt = new Date(n * DAY);
    return { y: dt.getUTCFullYear(), m: dt.getUTCMonth() + 1, d: dt.getUTCDate(), w: dt.getUTCDay() };
  }
  function dayOf(y, m, d) { return Math.round(Date.UTC(y, m - 1, d) / DAY); }
  function fmtDate(n) {
    var p = parts(n);
    return (p.d < 10 ? '0' : '') + p.d + '.' + (p.m < 10 ? '0' : '') + p.m + '.' + p.y;
  }
  function isoOf(n) {
    var p = parts(n);
    return p.y + '-' + (p.m < 10 ? '0' : '') + p.m + '-' + (p.d < 10 ? '0' : '') + p.d;
  }
  var WD = ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato'];
  function weekday(n) { return WD[parts(n).w]; }

  function r2(x) { return Math.round(x * 100 + (x >= 0 ? 1e-7 : -1e-7)) / 100; }

  function parseNum(s) {
    if (s === null || s === undefined) return NaN;
    s = String(s).trim().replace(/[€%\s\u00a0]/g, '');
    if (!s) return NaN;
    var hasComma = s.indexOf(',') >= 0, hasDot = s.indexOf('.') >= 0;
    if (hasComma && hasDot) s = s.replace(/\./g, '').replace(',', '.');
    else if (hasComma) s = s.replace(',', '.');
    else if (hasDot) {
      var pp = s.split('.');
      if (pp.length > 2 || (pp[1] && pp[1].length === 3)) s = s.replace(/\./g, '');
    }
    var v = Number(s);
    return isFinite(v) ? v : NaN;
  }

  // Formattazione italiana fissa (1.394,25), indipendente dal browser
  function num(x) {
    var neg = x < 0, t = Math.abs(r2(x)).toFixed(2).split('.');
    return (neg ? '-' : '') + t[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ',' + t[1];
  }
  function eur(x) { return (r2(x) < 0 ? '–\u00a0' : '') + '€\u00a0' + num(Math.abs(x)); }
  function pct(x) { return num(x) + '%'; }

  var LEG = TABELLE.legali.map(function (r) { return [toDay(r[0]), r[1], r[2] || '']; });
  var BCE = TABELLE.bce.map(function (r) { return [toDay(r[0]), r[1], r[2] || '']; });
  var LEG_LAST = toDay(TABELLE.legaliPubblicatiFinoAl);
  var DAY2013 = toDay('2013-01-01'), DAY_AGRI = toDay('2015-07-04');
  var MORA_LAST = toDay(TABELLE.moraPubblicatiFinoAl);

  function rowAt(table, day) {
    var r = null;
    for (var i = 0; i < table.length; i++) {
      if (table[i][0] <= day) r = table[i]; else break;
    }
    return r;
  }
  function rateAt(table, day) { var r = rowAt(table, day); return r ? r[1] : null; }

  function semStart(day) { var p = parts(day); return dayOf(p.y, p.m <= 6 ? 1 : 7, 1); }
  function semName(day) { var p = parts(day); return (p.m <= 6 ? '1°' : '2°') + ' semestre ' + p.y; }
  function moraSource(day) {
    var s = semStart(day);
    for (var i = 0; i < BCE.length; i++) if (BCE[i][0] === s && BCE[i][2]) return BCE[i][2];
    return 'Comunicato MEF (art. 5 D.Lgs. 231/2002)';
  }
  function legalSource(day) { var r = rowAt(LEG, day); return r && r[2] ? r[2] : 'Decreto MEF'; }

  // Divide [s, e] per anno (legali) o per semestre (moratori)
  function split(kind, s, e) {
    var out = [];
    while (s <= e) {
      var p = parts(s), next;
      if (kind === 'legal') next = dayOf(p.y + 1, 1, 1);
      else next = p.m <= 6 ? dayOf(p.y, 7, 1) : dayOf(p.y + 1, 1, 1);
      var end = Math.min(e, next - 1);
      out.push([s, end]);
      s = end + 1;
    }
    return out;
  }

  function interest(cap, type, from, to, opt) {
    var res = { segments: [], total: 0, warnings: [] };
    if (type === 'none' || !(cap > 0) || to === null) return res;
    if (from === null) { res.warnings.push('missingFrom'); return res; }
    if (from > to) { res.warnings.push('fromAfterEnd'); return res; }
    var pieces = [];
    if (type === 'legal1284') {
      var d = opt.domanda;
      if (d === null) { res.warnings.push('missingDomanda'); pieces.push(['legal', from, to]); }
      else {
        if (d > from) pieces.push(['legal', from, Math.min(to, d - 1)]);
        if (d <= to) pieces.push(['mora', Math.max(d, from), to]);
      }
    } else if (type === 'fixed') {
      if (!(opt.rate >= 0)) { res.warnings.push('missingRate'); return res; }
      pieces.push(['fixed', from, to]);
    } else {
      pieces.push([type, from, to]);
    }
    pieces.forEach(function (pc) {
      var kind = pc[0];
      if (pc[1] > pc[2]) return;
      var segs = kind === 'fixed' ? [[pc[1], pc[2]]] : split(kind, pc[1], pc[2]);
      segs.forEach(function (sg) {
        var rate, src = '', base = null;
        if (kind === 'fixed') { rate = opt.rate; src = 'Tasso convenzionale indicato'; }
        else if (kind === 'legal') {
          rate = rateAt(LEG, sg[0]);
          src = 'Tasso legale ' + parts(sg[0]).y + ': ' + legalSource(sg[0]);
        } else {
          var points = opt.points === undefined ? TABELLE.maggiorazioneMora : opt.points, extra = opt.extra || 0;
          base = rateAt(BCE, sg[0]);
          rate = base === null ? null : base + points + extra;
          if (base !== null) src = 'Tasso BCE ' + pct(base) + ' + ' + points + ' punti' +
            (extra ? ' + ' + extra + ' punti (prodotti agricoli e alimentari)' : '') + ' (' + semName(sg[0]) +
            (type === 'legal1284' ? ', art. 1284, comma 4, c.c.' : '') + '): ' + moraSource(sg[0]);
          if (base !== null && points === 8 && sg[0] < DAY2013) res.warnings.push('pre2013');
          if (base !== null && extra && sg[0] < DAY_AGRI) res.warnings.push('agri2015');
        }
        if (rate === null) { res.warnings.push(kind === 'legal' ? 'legalTooOld' : 'moraTooOld'); return; }
        if (kind === 'legal' && sg[0] > LEG_LAST) res.warnings.push('future');
        if (kind === 'mora' && sg[0] > MORA_LAST) res.warnings.push('future');
        var days = sg[1] - sg[0] + 1;
        var amount = r2(cap * rate / 100 * days / 365);
        res.segments.push({ kind: kind, s: sg[0], e: sg[1], days: days, rate: rate, amount: amount, cap: cap, src: src });
        res.total = r2(res.total + amount);
      });
    });
    return res;
  }

  function accessori(compenso, o) {
    var rows = [];
    var rf = o.rf ? r2(compenso * TABELLE.rimborsoForfettario / 100) : 0;
    if (o.rf) rows.push({ label: 'Rimborso forfettario ' + TABELLE.rimborsoForfettario + '% su ' + eur(compenso), amount: rf });
    var b1 = r2(compenso + rf);
    var cpa = o.cpa ? r2(b1 * TABELLE.cpa / 100) : 0;
    if (o.cpa) rows.push({ label: 'C.P.A. ' + TABELLE.cpa + '% su ' + eur(b1), amount: cpa });
    var b2 = r2(b1 + cpa);
    var iva = o.iva ? r2(b2 * TABELLE.iva / 100) : 0;
    if (o.iva) rows.push({ label: 'I.V.A. ' + TABELLE.iva + '% su ' + eur(b2), amount: iva });
    return { rows: rows, total: r2(b2 + iva) };
  }

  function scaglione(valore) {
    var prev = 0;
    for (var i = 0; i < TABELLE.precetto.length; i++) {
      var t = TABELLE.precetto[i];
      if (valore <= t[0]) return { from: prev === 0 ? 0.01 : prev + 0.01, to: t[0], medio: t[1], min: r2(t[1] * 0.5), max: r2(t[1] * 1.5) };
      prev = t[0];
    }
    return null;
  }

  var TITOLO = { di: 'nel decreto ingiuntivo', sent: 'nella sentenza', ord: "nell'ordinanza", altro: 'nel titolo' };

  function interestLabel(it, cap, s, e, domanda, scaled) {
    var tail = scaled ? ' dal ' + fmtDate(s) + ' al ' + fmtDate(e) + ', sul capitale a scalare dopo gli acconti'
                      : ' su ' + eur(cap) + ' dal ' + fmtDate(s) + ' al ' + fmtDate(e);
    switch (it.type) {
      case 'mora': return 'Interessi di mora ex D.Lgs. n. 231/2002' + tail;
      case 'legal': return 'Interessi legali ex art. 1284, comma 1, c.c.' + tail;
      case 'legal1284':
        return 'Interessi' + tail + ' (legali' + (domanda !== null && domanda <= e ? '; dal ' + fmtDate(Math.max(domanda, s)) + ' ex art. 1284, comma 4, c.c.' : '') + ')';
      case 'fixed': return 'Interessi al tasso convenzionale del ' + pct(parseNum(it.rate)) + tail;
    }
    return 'Interessi' + tail;
  }

  var MSG = {
    missingFrom: 'indica da quando decorrono gli interessi.',
    fromAfterEnd: 'la decorrenza è successiva alla data del conteggio, quindi non maturano interessi.',
    missingDomanda: 'indica la data della domanda giudiziale; per ora gli interessi sono calcolati tutti al tasso legale.',
    missingRate: 'indica il tasso convenzionale.',
    moraTooOld: 'i tassi moratori in tabella partono dal 01.07.2002; per i periodi precedenti usa un tasso convenzionale.',
    pre2013: 'per i contratti conclusi prima del 01.01.2013 il tasso di mora è il tasso BCE più 7 punti, non 8: per questi casi usa la pagina del calcolo interessi moratori o il tasso convenzionale.',
    agri2015: 'fino al 03.07.2015 la maggiorazione per i prodotti agricoli e alimentari era di 2 punti.',
    legalTooOld: 'i tassi legali in tabella partono dal 01.01.1997.',
    future: "per i periodi successivi all'ultimo tasso pubblicato è stato usato l'ultimo disponibile."
  };

  // st: { end, items:[{desc, amount, type, from, domanda, rate}], forfait, titolo, spese, compensi,
  //       feeMode:'medio'|'min'|'max'|'free', feeFree, rf, cpa, iva, extras:[{desc, amount}],
  //       acconti:[{date, amount}], titleDate }
  function compute(st) {
    var res = { rows: [], details: [], warnings: [], total: 0, empty: true, fee: null, valore: 0, payments: [], sources: [] };
    var end = toDay(st.end);
    if (end === null) res.warnings.push('Indica la data del conteggio.');

    // voci di capitale
    var list = [];
    st.items.forEach(function (it, i) {
      var cap = parseNum(it.amount);
      if (!(cap > 0)) return;
      list.push({ it: it, i: i, cap0: cap, C: cap, I: 0, tot: 0, segs: [], warn: {},
                  from: toDay(it.from), t: toDay(it.from), dom: toDay(it.domanda), rate: parseNum(it.rate) });
    });
    res.empty = !list.length;
    var multi = list.length > 1;
    list.forEach(function (x, k) {
      x.name = (x.it.desc || '').trim() || (multi ? 'Capitale (voce ' + (x.i + 1) + ')' : 'Capitale');
      x.prefix = multi ? 'Voce ' + (x.i + 1) + ': ' : '';
    });
    function warnItem(x, w) {
      if (x.warn[w]) return;
      x.warn[w] = 1;
      res.warnings.push(x.prefix + MSG[w].charAt(0).toUpperCase() + MSG[w].slice(1));
    }
    function accrue(x, d) {
      if (x.it.type === 'none' || end === null) return;
      if (x.t === null) { warnItem(x, 'missingFrom'); return; }
      if (x.t > d) return;
      var r = interest(x.C, x.it.type, x.t, d, { domanda: x.dom, rate: x.rate });
      r.warnings.forEach(function (w) { warnItem(x, w); });
      x.segs = x.segs.concat(r.segments);
      x.I = r2(x.I + r.total);
      x.tot = r2(x.tot + r.total);
      x.t = d + 1;
    }

    // spese liquidate nel titolo
    var prep = TITOLO[st.titolo] || TITOLO.altro;
    var spese = parseNum(st.spese), comp = parseNum(st.compensi);
    var titRows = [], titTot = 0;
    if (spese > 0) { titRows.push({ label: 'Spese liquidate ' + prep, amount: spese }); titTot = r2(titTot + spese); }
    if (comp > 0) {
      titRows.push({ label: 'Compensi liquidati ' + prep, amount: comp });
      var a = accessori(comp, st);
      titRows = titRows.concat(a.rows);
      titTot = r2(titTot + a.total);
    }

    // acconti: imputazione ex art. 1194 c.c. (spese, interessi, capitale)
    var pays = [];
    (st.acconti || []).forEach(function (p) {
      var v = parseNum(p.amount), d = toDay(p.date);
      if (!(v > 0)) return;
      if (d === null) { res.warnings.push("Indica la data dell'acconto di " + eur(v) + '.'); return; }
      if (end !== null && d > end) { res.warnings.push("L'acconto del " + fmtDate(d) + ' è successivo alla data del conteggio: non è stato considerato.'); return; }
      pays.push({ day: d, amount: r2(v) });
    });
    pays.sort(function (p, q) { return p.day - q.day; });
    var T = toDay(st.titleDate), S = titTot, accTot = 0;
    // € 40 dell'art. 6 D.Lgs. n. 231/2002, se riconosciuti nel titolo: sono spese di recupero, dovute dall'inizio del ritardo;
    // negli acconti vengono imputati per primi, prima delle spese liquidate nel titolo (artt. 1193 e 1194 c.c.)
    var forfait = st.forfait && list.length ? TABELLE.forfettario231 : 0, F = forfait;
    var F0 = list.reduce(function (m, x) { return x.from !== null && (m === null || x.from < m) ? x.from : m; }, null);
    if (pays.length && titTot > 0 && T === null)
      res.warnings.push('Indica la data del titolo: per ora gli acconti sono imputati anche alle spese liquidate nel titolo, qualunque sia la loro data.');
    var ordered = list.slice().sort(function (p, q) {
      var a1 = p.from === null ? Infinity : p.from, b1 = q.from === null ? Infinity : q.from;
      return a1 - b1 || p.i - q.i;
    });
    pays.forEach(function (p) {
      list.forEach(function (x) { accrue(x, p.day); });
      var rest = p.amount, rec = { day: p.day, amount: p.amount, spese: 0, interessi: 0, capitale: 0, eccedenza: 0, residuo: 0 };
      if (F > 0 && (F0 === null || F0 <= p.day)) { var vf = r2(Math.min(rest, F)); F = r2(F - vf); rest = r2(rest - vf); rec.spese = vf; }
      if (S > 0 && (T === null || T <= p.day)) { var vs = r2(Math.min(rest, S)); S = r2(S - vs); rest = r2(rest - vs); rec.spese = r2(rec.spese + vs); }
      ordered.forEach(function (x) { var vi = r2(Math.min(rest, x.I)); x.I = r2(x.I - vi); rest = r2(rest - vi); rec.interessi = r2(rec.interessi + vi); });
      ordered.forEach(function (x) { var vc = r2(Math.min(rest, x.C)); x.C = r2(x.C - vc); rest = r2(rest - vc); rec.capitale = r2(rec.capitale + vc); });
      rec.eccedenza = rest;
      rec.residuo = r2(list.reduce(function (t, x) { return t + x.C; }, 0));
      if (rest > 0) res.warnings.push("L'acconto del " + fmtDate(p.day) + ' supera il dovuto a quella data di ' + eur(rest) + ": l'eccedenza non è stata imputata.");
      accTot = r2(accTot + p.amount - rest);
      res.payments.push(rec);
    });
    list.forEach(function (x) {
      if (end === null || x.it.type === 'none') return;
      if (x.from !== null && x.from > end) { warnItem(x, 'fromAfterEnd'); return; }
      accrue(x, end);
    });

    // righe del prospetto
    var capTot = 0, intTot = 0, seenSrc = {};
    list.forEach(function (x) {
      capTot = r2(capTot + x.cap0);
      res.rows.push({ label: x.name, amount: x.cap0 });
      if (!x.segs.length) return;
      var s = x.segs[0].s, e = x.segs[x.segs.length - 1].e;
      var scaled = x.segs.some(function (g) { return g.cap !== x.cap0; });
      res.rows.push({ label: interestLabel(x.it, x.cap0, s, e, x.dom, scaled), amount: x.tot });
      res.details.push({ title: x.name, cap: x.cap0, segments: x.segs, total: x.tot, scaled: scaled });
      intTot = r2(intTot + x.tot);
      x.segs.forEach(function (g) { if (g.src && !seenSrc[g.src]) { seenSrc[g.src] = 1; res.sources.push(g.src); } });
    });
    if (forfait) res.rows.push({ label: 'Risarcimento forfettario ex art. 6 D.Lgs. n. 231/2002', amount: forfait });
    res.rows = res.rows.concat(titRows);
    res.payments.forEach(function (p) {
      var v = r2(p.amount - p.eccedenza);
      if (v > 0) res.rows.push({ label: 'A dedurre: acconto del ' + fmtDate(p.day) + ' (imputazione ex art. 1194 c.c.)', amount: -v, acconto: true });
    });

    var extTot = 0, extraRows = [];
    (st.extras || []).forEach(function (x) {
      var v = parseNum(x.amount);
      if (v > 0) { extraRows.push({ label: (x.desc || '').trim() || 'Altre spese', amount: v }); extTot = r2(extTot + v); }
    });

    res.valore = r2(Math.max(0, capTot + intTot + forfait + titTot + extTot - accTot));
    var sc = scaglione(res.valore);
    res.scaglione = sc;
    var fee = 0, estinto = !res.empty && pays.length && res.valore <= 0;
    if (estinto) res.warnings.push('Con gli acconti il credito risulta interamente pagato: non ci sono somme da intimare.');
    if (estinto) fee = 0;
    else if (st.feeMode === 'free') fee = parseNum(st.feeFree) > 0 ? r2(parseNum(st.feeFree)) : 0;
    else if (sc) fee = st.feeMode === 'min' ? sc.min : st.feeMode === 'max' ? sc.max : sc.medio;
    else if (!res.empty) res.warnings.push('Il valore supera € 520.000,00: indica il compenso del precetto come importo libero.');
    if (res.empty) fee = 0;
    res.fee = fee;
    if (fee > 0) {
      res.rows.push({ label: 'Compenso atto di precetto (D.M. n. 55/2014 e s.m.i.)', amount: fee });
      res.rows = res.rows.concat(accessori(fee, st).rows);
    }
    res.rows = res.rows.concat(extraRows);
    res.total = r2(res.rows.reduce(function (t, r) { return t + r.amount; }, 0));
    return res;
  }

  /* ---------- termini del precetto (artt. 480, 481, 492-bis c.p.c.) ---------- */
  function easter(y) { // algoritmo gregoriano anonimo
    var a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4,
        f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30,
        i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
    var month = Math.floor((h + l - 7 * m + 114) / 31), day = ((h + l - 7 * m + 114) % 31) + 1;
    return dayOf(y, month, day);
  }
  var FISSE = [[1, 1], [1, 6], [4, 25], [5, 1], [6, 2], [8, 15], [11, 1], [12, 8], [12, 25], [12, 26]];
  function holiday(n) { // festività nazionali (senza i patroni locali)
    var p = parts(n);
    if (p.w === 0) return 'domenica';
    for (var i = 0; i < FISSE.length; i++) if (FISSE[i][0] === p.m && FISSE[i][1] === p.d) return 'festivo';
    if (p.y >= 2026 && p.m === 10 && p.d === 4) return 'festivo';
    if (n === easter(p.y) + 1) return 'festivo';
    return '';
  }
  function proroga(n) { // art. 155, commi 4 e 5, c.p.c.: festivo o sabato → primo giorno non festivo
    var d = n;
    while (holiday(d) || parts(d).w === 6) d++;
    return d;
  }
  function termini(o) {
    var n = toDay(o.notifica);
    if (n === null) return null;
    var out = { notifica: n, warnings: [] };
    var g = parseInt(o.giorni, 10);
    if (!(g > 0)) g = 10;
    if (g < 10) out.warnings.push('Il termine per adempiere non può essere inferiore a 10 giorni, salvo autorizzazione (art. 482 c.p.c.).');
    out.giorni = g;
    out.adempiere = n + g;
    out.adempiereProrogato = proroga(out.adempiere);
    out.esecuzioneDal = out.adempiereProrogato + 1;
    out.sospensione = 0;
    out.sospeso = false;
    if (o.bis) {
      var a = toDay(o.bisFrom), b = toDay(o.bisTo);
      if (a === null) out.warnings.push("Indica la data di deposito dell'istanza ex art. 492-bis.");
      else if (a <= n) out.warnings.push("La data dell'istanza è anteriore o uguale alla notifica: controlla le date.");
      else if (b === null) { out.sospeso = true; out.bisFrom = a; out.giorniResidui = 90 - (a - n); }
      else if (b < a) out.warnings.push("La comunicazione dell'esito è anteriore al deposito dell'istanza: controlla le date.");
      else { out.sospensione = b - a; out.bisFrom = a; out.bisTo = b; }
    }
    out.efficacia = n + 90 + out.sospensione;
    out.efficaciaProrogata = proroga(out.efficacia);
    return out;
  }

  function moraNow(today) {
    var last = MORA_LAST, day = today > last ? last : today;
    var base = rateAt(BCE, day);
    return { day: day, base: base, rate: base === null ? null : base + TABELLE.maggiorazioneMora, sem: semName(day),
             src: moraSource(day), pending: today > last };
  }
  return { moraNow: moraNow, semName: semName, compute: compute, interest: interest, toDay: toDay, fmtDate: fmtDate, isoOf: isoOf, parseNum: parseNum,
           eur: eur, num: num, pct: pct, r2: r2, scaglione: scaglione, rateAt: rateAt, rowAt: rowAt, LEG: LEG, BCE: BCE,
           moraSource: moraSource, legalSource: legalSource, termini: termini, weekday: weekday, holiday: holiday, easter: easter };
})();

/* =====================================================================
   STATISTICHE DELLE VISITE, SENZA COOKIE (pagina «Privacy»)
   Contano le pagine viste e alcune azioni: calcolo fatto, esempio, copia
   per Word, file .docx, stampa, calendario, richiesta di valutazione del credito.
   Non usano cookie né la memoria del browser e non mandano mai i dati
   dei calcoli: solo l'indirizzo della pagina, il sito di provenienza e
   il nome dell'azione (con Umami anche titolo della pagina, lingua del
   browser e risoluzione dello schermo, come fa il suo script). Contano solo sul sito pubblicato (non nelle copie
   in locale né nelle anteprime) e si fermano se il browser chiede di
   non essere tracciato (Do Not Track, Global Privacy Control).
   Il servizio si sceglie in SITO.statistiche, in cima a questo file.
   Per contare un'azione nuova basta l'attributo data-conta="nome" su un
   pulsante o un collegamento.
   ===================================================================== */
var Conta = (function () {
  'use strict';
  var S = (typeof SITO !== 'undefined' && SITO.statistiche) || {}, fatti = {}, nav = window.navigator || {};
  var attivo = (S.servizio === 'plausible' || (S.servizio === 'goatcounter' && /^[a-z0-9-]+$/.test(S.codice || '')) ||
                (S.servizio === 'umami' && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(S.codice || ''))) &&
    location.protocol === 'https:' && location.hostname === SITO.nome &&
    nav.doNotTrack !== '1' && nav.doNotTrack !== 'yes' && window.doNotTrack !== '1' &&
    nav.globalPrivacyControl !== true && !nav.webdriver;
  function provenienza() { // solo il sito esterno da cui si arriva, senza parametri; vuoto per le pagine interne
    var r = document.referrer || '';
    if (!r || r.indexOf(location.protocol + '//' + location.host + '/') === 0) return '';
    return r.split(/[?#]/)[0];
  }
  function invia(nome, evento) {
    if (!attivo) return;
    try {
      if (S.servizio === 'goatcounter') {
        var img = new Image();
        img.src = 'https://' + S.codice + '.goatcounter.com/count?p=' + encodeURIComponent(nome) +
          (evento ? '&e=true' : '&t=' + encodeURIComponent(document.title) + '&r=' + encodeURIComponent(provenienza())) +
          '&rnd=' + Math.random().toString(36).slice(2);
      } else if (S.servizio === 'umami') { // Umami Cloud, stessi dati del suo script (pagina vista: senza «name»)
        if (!window.fetch) return;
        var sc = window.screen || {}, p = { website: S.codice, hostname: location.hostname, language: nav.language || '',
          screen: (sc.width || 0) + 'x' + (sc.height || 0), title: document.title,
          url: location.protocol + '//' + location.host + location.pathname, referrer: evento ? '' : provenienza() };
        if (evento) p.name = nome;
        fetch('https://gateway.umami.is/api/send', { method: 'POST', keepalive: true, credentials: 'omit',
          headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ type: 'event', payload: p }) })['catch'](function () {});
      } else if (window.fetch) {
        fetch('https://plausible.io/api/event', { method: 'POST', keepalive: true, headers: { 'Content-Type': 'text/plain' },
          body: JSON.stringify({ name: evento ? nome : 'pageview', url: location.protocol + '//' + location.host + location.pathname,
                                 domain: SITO.nome, referrer: evento ? null : (provenienza() || null) }) })['catch'](function () {});
      }
    } catch (e) { /* le statistiche non devono mai disturbare i calcoli */ }
  }
  function evento(nome, unaVolta) {
    if (unaVolta) { if (fatti[nome]) return; fatti[nome] = true; }
    invia(nome, true);
  }
  invia(location.pathname, false);
  document.addEventListener('click', function (e) {
    var el = e.target && e.target.closest ? e.target.closest('[data-conta]') : null;
    if (el) evento(el.getAttribute('data-conta'));
  });
  return { evento: evento, attivo: attivo };
})();
