#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Approfondimenti per gli avvocati, nella parte «Per gli avvocati» (scheda «Approfondimenti»).

Stesso modello delle guide (guide_page in build_guides.py), con un percorso di due livelli e testi per i colleghi.
I numeri degli esempi vengono dal motore del sito: l'esempio degli acconti è anche il caso di verifica n. 5
(CASI in gen/patch_site.py) e si apre nel calcolatore con /#caso-5. Se cambia un tasso usato qui, vanno rifatti
insieme il testo e il caso di verifica.

Uso: lo lancia genera.py, dopo build_guides.py.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from build_guides import AP1, TOOL, contact, guide_page, law, nav, note, row, write, CONTACT_SITO  # noqa: E402

SITO_APPROF = dict(TOOL, **{
    'nav': lambda: nav('approfondimento'),
    'top': '',
    'crumbs': None,  # Home › approfondimento
    'toc': 'In questo approfondimento',
    'avviso': ('Questo approfondimento illustra le regole generali e il metodo del calcolatore: il conto va sempre verificato '
               'sul titolo e sugli atti del caso concreto.'),
    'contact': contact(CONTACT_SITO),
})

CASO = '/#caso-5'  # l'esempio caricato nel calcolatore

AP1_BODY = '\n'.join([
    '<section id="regola">',
    '<h2>La regola: prima spese e interessi, poi il capitale</h2>',
    law(('Art. 1194, comma 1, c.c.', 'Il debitore non può imputare il pagamento al capitale, piuttosto che agli interessi e alle spese, '
                                     'senza il consenso del creditore.'),
        ('Art. 1194, comma 2, c.c.', 'Il pagamento fatto in conto di capitale e d\'interessi deve essere imputato prima agli interessi.')),
    '<p>La regola protegge il creditore: finché il capitale resta intero continua a produrre interessi, mentre gli interessi già maturati '
    'di regola non ne producono altri (art. 1283 c.c.).</p>',
    '<p>Il codice mette interessi e spese prima del capitale, ma non fissa un ordine tra le due voci. Il calcolatore imputa prima le spese '
    'liquidate nel titolo, poi gli interessi maturati fino al giorno del pagamento, infine il capitale. Sul totale da intimare l\'ordine tra '
    'spese e interessi non incide, perché nel conto nessuna delle due voci produce interessi: conta che entrambe vengano prima del capitale.</p>',
    '<p>Con più crediti verso lo stesso debitore, per esempio più fatture, viene prima l\'art. 1193 c.c.: il debitore può dichiarare quale '
    'debito intende pagare e, se non lo fa, si applicano i criteri legali (debito scaduto, meno garantito, più oneroso, più antico). '
    'Il calcolatore imputa ogni acconto prima agli interessi e poi al capitale, partendo dalla voce più antica: se il debitore ha indicato '
    'una fattura diversa, controlla che il conto rispecchi la sua dichiarazione.</p>',
    '</section>',
    '',
    '<section id="liquidita">',
    '<h2>Quando si applica: crediti liquidi ed esigibili</h2>',
    '<p>Secondo l\'orientamento prevalente, l\'imputazione prima agli interessi e alle spese presuppone che capitale e accessori siano '
    'liquidi ed esigibili nello stesso momento (tra le altre, Cass. 16 aprile 2003, n. 6022).</p>',
    '<p>La conseguenza pratica più frequente riguarda il decreto ingiuntivo: un acconto versato prima del decreto non può andare a spese e '
    'compensi che il decreto liquida dopo. Va agli interessi già maturati e poi al capitale. Nel calcolatore basta indicare la data del '
    'titolo: gli acconti anteriori non toccano le spese liquidate.</p>',
    '</section>',
    '',
    '<section id="dopo">',
    '<h2>Dopo l\'acconto: interessi sul capitale residuo</h2>',
    '<p>Gli interessi si calcolano sul capitale intero fino al giorno del pagamento, compreso; dal giorno dopo, sul capitale che resta. '
    'Se l\'acconto non basta a coprire spese e interessi, il capitale resta intero e continua a produrre interessi per tutto il periodo.</p>',
    '</section>',
    '',
    '<section id="esempio">',
    '<h2>Esempio svolto: due acconti, prima e dopo il decreto</h2>',
    '<p>I dati del caso:</p>',
    '<ul>',
    '<li><strong>Fattura tra imprese di € 10.000,00</strong> scaduta il 31.01.2026: interessi moratori ex D.Lgs. 231/2002 dal 01.02.2026, '
    'senza bisogno di costituzione in mora.</li>',
    '<li><strong>Decreto ingiuntivo del 15.05.2026:</strong> spese € 145,50 (contributo unificato € 118,50 e anticipazione forfettaria € 27,00) '
    'e compensi € 567,00, più rimborso forfettario 15% e C.P.A. 4%. In tutto € 823,63.</li>',
    '<li><strong>Due acconti:</strong> € 2.000,00 il 10.03.2026, prima del decreto, ed € 3.000,00 il 20.07.2026, dopo.</li>',
    '<li><strong>Conteggio al 30.11.2026.</strong> Il creditore detrae l\'I.V.A., quindi sui compensi non si aggiunge.</li>',
    '</ul>',
    '<div class="scroll"><table class="det" id="contoAcconti">',
    '<thead><tr><th>Passaggio</th><th>Conto</th><th class="r">Importo</th></tr></thead>',
    '<tbody>',
    '<tr><td>1. Interessi fino al primo acconto</td><td>dal 01.02 al 10.03.2026, 38 giorni: 10.000,00 × 10,15% × 38 / 365</td>'
    '<td class="r">€ 105,67</td></tr>',
    '<tr><td>2. Primo acconto: € 2.000,00</td><td>le spese del decreto non esistono ancora: 105,67 agli interessi, 1.894,33 al capitale</td>'
    '<td class="r">residuo € 8.105,67</td></tr>',
    '<tr><td>3. Interessi fino al secondo acconto</td><td>dall\'11.03 al 30.06.2026, 112 giorni al 10,15%: 252,45; dal 01.07 al 20.07.2026, '
    '20 giorni al 10,40%: 46,19</td><td class="r">€ 298,64</td></tr>',
    '<tr><td>4. Secondo acconto: € 3.000,00</td><td>823,63 a spese e compensi del decreto, 298,64 agli interessi, 1.877,73 al capitale</td>'
    '<td class="r">residuo € 6.227,94</td></tr>',
    '<tr><td>5. Interessi fino al conteggio</td><td>dal 21.07 al 30.11.2026, 133 giorni: 6.227,94 × 10,40% × 133 / 365</td>'
    '<td class="r">€ 236,01</td></tr>',
    '<tr><td>6. Credito residuo</td><td>6.227,94 + 236,01: scaglione da € 5.200,01 a € 26.000,00, compenso medio del precetto € 236,00</td>'
    '<td class="r">€ 6.463,95</td></tr>',
    '</tbody>',
    '</table></div>',
    '<div class="g-conto">',
    '<p class="g-conto-t"><b>Il prospetto del calcolatore,</b> in sintesi: nel calcolatore rimborso forfettario e C.P.A. stanno su righe separate.</p>',
    '<div class="g-rows">',
    '\n'.join([
        row('Capitale', '€ 10.000,00'),
        row('Interessi di mora dal 01.02 al 30.11.2026, sul capitale a scalare dopo gli acconti', '€ 640,32'),
        row('Spese liquidate nel decreto ingiuntivo', '€ 145,50'),
        row('Compensi liquidati nel decreto ingiuntivo', '€ 567,00'),
        row('Rimborso forfettario 15% e C.P.A. 4% sui compensi', '€ 111,13'),
        row('A dedurre: acconto del 10.03.2026', '– € 2.000,00'),
        row('A dedurre: acconto del 20.07.2026', '– € 3.000,00'),
        row('Compenso dell\'atto di precetto', '€ 236,00'),
        row('Rimborso forfettario 15% e C.P.A. 4% sul compenso', '€ 46,26'),
        row('Totale', '€ 6.746,21', tot=True),
    ]),
    '</div>',
    '</div>',
    '<p>Puoi <a href="%s">aprire l\'esempio nel calcolatore</a>, con i dati già inseriti, e controllare ogni passaggio nel dettaglio degli '
    'interessi.</p>' % CASO,
    note('Il confronto', 'Imputando gli acconti al capitale, il credito residuo al 30.11.2026 sarebbe di € 6.413,53 invece di € 6.463,95: '
                        '€ 50,42 di interessi in meno, che il creditore perderebbe senza averlo consentito.'),
    '<p class="hint">Tassi usati: BCE 2,15% più 8 punti nel 1° semestre 2026 (Comunicato MEF, G.U. n. 15 del 20.01.2026) e BCE 2,40% più '
    '8 punti nel 2° semestre 2026 (Comunicato MEF, G.U. n. 163 del 16.07.2026). Compenso del precetto: tabella 6 del D.M. 55/2014, con i '
    'valori del D.M. 147/2022. Tutte le fonti sono nella pagina <a href="/tassi/">Tassi e fonti</a>.</p>',
    '</section>',
    '',
    '<section id="errori">',
    '<h2>Quattro errori frequenti</h2>',
    '<ul>',
    '<li><strong>Imputare l\'acconto al capitale</strong> perché così lo ha indicato il debitore: senza il consenso del creditore '
    'l\'indicazione non lo vincola (art. 1194, comma 1, c.c.).</li>',
    '<li><strong>Calcolare gli interessi sull\'intero capitale anche dopo l\'acconto,</strong> o fermarli: dal giorno dopo il pagamento '
    'corrono sul capitale residuo.</li>',
    '<li><strong>Usare un acconto anteriore al titolo per pagare le spese del titolo,</strong> che a quella data non erano ancora liquidate.</li>',
    '<li><strong>Calcolare il compenso del precetto sul credito originario:</strong> lo scaglione è quello del credito per cui si procede, '
    'al netto degli acconti.</li>',
    '</ul>',
    '</section>',
])

APPROF1 = {
    'path': AP1,
    'crumb': 'Precetto con acconti',
    'title': 'Precetto con acconti: imputazione ex art. 1194 c.c.',
    'desc': ('Come imputare gli acconti nel precetto: spese, interessi e capitale ex art. 1194 c.c., interessi sul residuo '
             'e un esempio svolto con decreto ingiuntivo.'),
    'og': 'Acconti prima e dopo il decreto ingiuntivo: come si imputano e quanto intimare, con un esempio svolto.',
    'h1': 'Precetto con acconti: <mark>come si imputano</mark>',
    'lead': ('Il debitore ha pagato una parte. Prima di scrivere il precetto bisogna stabilire dove va ogni euro: alle spese, agli '
             'interessi o al capitale. Da qui dipendono gli interessi successivi e anche il compenso del precetto.'),
    'per': 'Per gli avvocati',
    'pubblicata': '2026-12-22',
    'brief': [
        '<mark>Prima spese e interessi, poi il capitale.</mark> Senza il consenso del creditore il debitore non può imputare al capitale '
        '(art. 1194 c.c.).',
        '<mark>Dopo l\'acconto gli interessi corrono sul capitale residuo,</mark> dal giorno successivo al pagamento.',
        '<mark>Gli acconti anteriori al titolo</mark> non coprono le spese che il titolo liquida dopo.',
        '<mark>Il compenso del precetto</mark> si calcola sullo scaglione del credito residuo, al netto degli acconti.',
    ],
    'toc': [('regola', 'La regola'), ('liquidita', 'Quando si applica'), ('dopo', 'Dopo l\'acconto'), ('esempio', 'Esempio svolto'),
            ('errori', 'Quattro errori frequenti'), ('domande', 'Domande frequenti'), ('mossa', 'Prova con i tuoi dati')],
    'body': AP1_BODY,
    'gloss': [],
    'faqs': [
        ('Il debitore può imputare l\'acconto al capitale?',
         'Solo con il consenso del creditore (art. 1194, comma 1, c.c.). Un\'indicazione del solo debitore non vincola il creditore.'),
        ('E se l\'acconto non copre nemmeno spese e interessi?',
         'Va tutto a spese e interessi e il capitale resta intero: gli interessi successivi continuano a maturare sull\'intero capitale.'),
        ('Gli acconti vanno indicati nel precetto?',
         'Sì: il precetto intima le somme ancora dovute, quindi gli acconti vanno dedotti. Il calcolatore li riporta come righe «A dedurre», '
         'con la data e il richiamo all\'art. 1194 c.c.'),
        ('Su quale valore si calcola il compenso del precetto?',
         'Sullo scaglione del credito per cui si procede: capitale, interessi e spese, al netto degli acconti. Nell\'esempio il credito residuo '
         'è di € 6.463,95 e lo scaglione è quello da € 5.200,01 a € 26.000,00.'),
    ],
    'mossa': '''<section class="g-move" id="mossa">
<h2>Prova con <mark>i tuoi dati</mark></h2>
<p>Inserisci capitale, spese del titolo, data del titolo e acconti: il calcolatore imputa ogni pagamento e ricalcola gli interessi sul residuo.</p>
<div class="actions"><a class="btn btn-primary" href="%s">Apri l'esempio nel calcolatore</a><a class="btn btn-secondary" href="/">Calcola le somme del precetto</a><a class="btn btn-secondary" href="/tassi/">Tassi e fonti</a></div>
</section>''' % CASO,
    'norme': ('Codice civile, artt. 1193, 1194 e 1283. D.Lgs. 9 ottobre 2002, n. 231, artt. 4 e 5. '
              'D.M. 10 marzo 2014, n. 55, tabella 6, con i valori del D.M. 13 agosto 2022, n. 147.'),
}

APPROFONDIMENTI = (APPROF1,)

if __name__ == '__main__':
    for g in APPROFONDIMENTI:
        page, mins, words = guide_page(g, SITO_APPROF)
        f = write(g['path'], page)
        print('%-44s %5d parole, %d min, %6d byte | titolo %d, descrizione %d caratteri'
              % (g['path'], words, mins, len(page.encode('utf-8')), len(g['title']), len(g['desc'])))
