import type { BlogPost } from './blog';
import { ORDER, PAY } from './blog-sales-more';

/**
 * Two buying guides: Trek E-Mountainbikes (20 models, exact CHF prices) and Trekking and City E-Bikes with a low
 * step-through frame ("Damen", 25 models from 5 brands). Every figure comes from the catalogue (weights and battery sizes
 * are manufacturer data); the Cube prices are converted from the manufacturer's euro price and shown as "ca.". No
 * delivery-time, warranty or return promise is made.
 */
export const TREK_POSTS: BlogPost[] = [
  {
    id: 'trek-e-mountainbike-kaufen',
    slug: { de: 'trek-e-mountainbike-kaufen', fr: 'acheter-vtt-electrique-trek', it: 'acquistare-mountain-bike-elettrica-trek' },
    title: {
      de: 'Trek E-Mountainbike kaufen: Powerfly, Rail, Fuel EX, Slash',
      fr: 'Acheter un VTT électrique Trek : Powerfly, Rail, Fuel EX',
      it: 'Acquistare una mountain bike elettrica Trek: Powerfly, Rail',
    },
    excerpt: {
      de: '20 neue Trek E-Mountainbikes ab Lager: Powerfly, Rail, Fuel EX, Fuel LX und Slash im Vergleich, mit Preisen in CHF, Akku und Gratis Offerte.',
      fr: '20 VTT électriques Trek neufs en stock : Powerfly, Rail, Fuel EX, Fuel LX et Slash comparés, avec prix en CHF, batterie et offre gratuite.',
      it: '20 mountain bike elettriche Trek nuove a magazzino: Powerfly, Rail, Fuel EX, Fuel LX e Slash a confronto, con prezzi in CHF, batteria e offerta gratuita.',
    },
    publishedDate: '2026-11-30',
    readMinutes: 5,
    related: { brandId: 'trek', categoryId: 'e-mountainbikes', readNext: 'trek-e-bike-kaufen' },
    body: {
      de: [
        {
          heading: 'Trek E-Mountainbikes bei uns: 20 Modelle in sechs Familien',
          paragraphs: [
            'Trek baut E-Mountainbikes in sechs Familien: Powerfly als Hardtail, Powerfly FS, Rail, Fuel EX, Fuel LX und Slash als Fullys. In unserem Katalog finden Sie 20 Modelle, alle neu und aus eigenem Lager: 16 Fullys und 4 Hardtails. Die Preise reichen von CHF 2’999 bis CHF 11’699, der mittlere Preis liegt bei CHF 5’949. 7 Modelle kosten höchstens CHF 5’000, 3 mindestens CHF 10’000.',
            'Beim Antrieb gibt es zwei Lager: 11 Modelle (Powerfly, Powerfly FS, Rail) haben den Bosch Performance Line CX, fast alle mit 800 Wh. 9 Modelle (Fuel EX, Fuel LX, Slash) haben den leichten TQ HPR60 mit 580 Wh. Die Hälfte der Modelle hat einen Carbonrahmen, die andere Hälfte Aluminium.',
          ],
          table: {
            caption: 'Trek E-Mountainbikes nach Familie: Bauart, Anzahl, Preis, Akku, Antrieb und Gewicht',
            head: ['Familie', 'Bauart', 'Modelle', 'Preis (CHF)', 'Akku', 'Antrieb', 'Gewicht (kg)'],
            rows: [
              ['Powerfly', 'E-Hardtail', '4', '2’999–4’499', '600–800 Wh', 'Bosch CX', '23,1–24,1'],
              ['Powerfly FS', 'E-Fully', '3', '4’199–5’949', '800 Wh', 'Bosch CX', '24,9–25,5'],
              ['Rail', 'E-Fully', '4', '4’499–6’999', '800 Wh', 'Bosch CX', '23,9–25,1'],
              ['Fuel EX', 'E-Fully', '6', '5’499–11’499', '580 Wh', 'TQ HPR60', 'ab 19,7 (2 Angaben)'],
              ['Fuel LX', 'E-Fully', '1', '11’699', '580 Wh', 'TQ HPR60', 'k. A.'],
              ['Slash', 'E-Fully', '2', '6’999–10’499', '580 Wh', 'TQ HPR60', '20,9–21,6'],
            ],
          },
        },
        {
          heading: 'Powerfly: das Hardtail ab CHF 2’999 und der Fully mit Bosch CX',
          paragraphs: [
            'Das Powerfly ist der Einstieg: Das Powerfly 4 Gen 5 kostet CHF 2’999 (600 Wh, 23,1 kg), das Powerfly 4 mit 800 Wh CHF 3’299, das Powerfly 6 CHF 3’799 und das Powerfly 8 CHF 4’499 (23,08 kg). Wer hinten Federweg will, wählt das Powerfly FS: Das FS 4 kostet CHF 4’199, das FS 6 CHF 4’999 und das FS 8 CHF 5’949, alle mit 800 Wh und Bosch CX.',
          ],
        },
        {
          heading: 'Rail: der Trail-Fully mit Bosch CX',
          paragraphs: [
            'Das Rail gibt es in vier Ausführungen: Rail 5 für CHF 4’499, Rail 8 für CHF 5’499, Rail 9.7 für CHF 5’949 und Rail 9.8 für CHF 6’999. Alle haben den Bosch CX mit 800 Wh, wiegen 23,9 bis 25,1 kg und sind in den Grössen S bis XL erhältlich.',
          ],
        },
        {
          heading: 'Fuel EX, Fuel LX und Slash: leicht mit TQ-Antrieb',
          paragraphs: [
            'Die neun Modelle mit TQ HPR60 und 580 Wh sind die leichtesten Trek E-Mountainbikes. Das Fuel EX 9.7 wiegt 19,73 kg und kostet CHF 5’999, das Fuel EX 8 kostet CHF 5’499 (21,68 kg); die Fuel EX 9.8 und 9.9 reichen von CHF 8’499 bis CHF 11’499. Das Slash 9.7 kostet CHF 6’999 (21,58 kg), das Slash 9.9 X0 AXS T-Type CHF 10’499 (20,88 kg, Grössen M bis XL). Das Fuel LX 9.9 X0 AXS ist mit CHF 11’699 das teuerste Modell; seine Gabel federt laut Datenblatt 170 mm, es gibt es in S bis XXL.',
          ],
        },
        {
          heading: 'Welches Trek E-Mountainbike passt zu Ihnen?',
          paragraphs: [
            'Die Tabelle ordnet den Einsatz der passenden Familie zu. Beim Akku gilt: 800 Wh für lange Touren und viele Höhenmeter, 580 Wh mit TQ-Antrieb für ein leichtes, natürliches Fahrgefühl. Die Rahmengrösse richtet sich nach Körpergrösse und Schrittlänge; die Grössentabelle des Herstellers ist der beste Ausgangspunkt. Wenn Sie unsicher sind, schreiben Sie uns über Beratung anfragen.',
          ],
          table: {
            caption: 'Trek E-Mountainbike nach Einsatz: passende Familie und Kennzahlen',
            head: ['Einsatz', 'Familie', 'Kennzahlen'],
            rows: [
              ['Einstieg ins E-Mountainbike', 'Powerfly', 'Hardtail ab CHF 2’999, Bosch CX'],
              ['Fully für Touren und Trails', 'Powerfly FS', 'ab CHF 4’199, 800 Wh'],
              ['Trails und Bergabfahrten', 'Rail', '4 Modelle, 800 Wh, Grössen S bis XL'],
              ['Leicht und natürlich', 'Fuel EX', 'ab 19,7 kg, TQ-Antrieb, 580 Wh'],
              ['Sportlich mit viel Federweg', 'Slash und Fuel LX', 'Slash ab CHF 6’999, Fuel LX mit 170 mm Gabel'],
            ],
          },
        },
        {
          heading: 'Trek E-Mountainbike bestellen',
          paragraphs: [
            ORDER.de,
            'Wenn Sie ein bestimmtes Modell im Auge haben, fordern Sie eine Gratis Offerte an: Sie nennen uns Modell und Körpergrösse, wir antworten mit einem unverbindlichen Angebot inklusive Krypto-Preis.',
          ],
        },
      ],
      fr: [
        {
          heading: 'VTT électriques Trek chez nous : 20 modèles en six gammes',
          paragraphs: [
            'Trek construit ses VTT électriques en six gammes : Powerfly en semi-rigide, Powerfly FS, Rail, Fuel EX, Fuel LX et Slash en tout-suspendus. Notre catalogue compte 20 modèles, tous neufs et en stock : 16 tout-suspendus et 4 semi-rigides. Les prix vont de CHF 2’999 à CHF 11’699, le prix médian est de CHF 5’949. 7 modèles coûtent CHF 5’000 au plus, 3 au moins CHF 10’000.',
            'Côté moteur, deux camps : 11 modèles (Powerfly, Powerfly FS, Rail) ont le Bosch Performance Line CX, presque tous avec 800 Wh. 9 modèles (Fuel EX, Fuel LX, Slash) ont le TQ HPR60 léger avec 580 Wh. La moitié des modèles a un cadre carbone, l’autre moitié un cadre aluminium.',
          ],
          table: {
            caption: 'VTT électriques Trek par gamme : type, nombre, prix, batterie, moteur et poids',
            head: ['Gamme', 'Type', 'Modèles', 'Prix (CHF)', 'Batterie', 'Moteur', 'Poids (kg)'],
            rows: [
              ['Powerfly', 'Semi-rigide', '4', '2’999–4’499', '600–800 Wh', 'Bosch CX', '23,1–24,1'],
              ['Powerfly FS', 'Tout-suspendu', '3', '4’199–5’949', '800 Wh', 'Bosch CX', '24,9–25,5'],
              ['Rail', 'Tout-suspendu', '4', '4’499–6’999', '800 Wh', 'Bosch CX', '23,9–25,1'],
              ['Fuel EX', 'Tout-suspendu', '6', '5’499–11’499', '580 Wh', 'TQ HPR60', 'dès 19,7 (2 valeurs)'],
              ['Fuel LX', 'Tout-suspendu', '1', '11’699', '580 Wh', 'TQ HPR60', 'n/d'],
              ['Slash', 'Tout-suspendu', '2', '6’999–10’499', '580 Wh', 'TQ HPR60', '20,9–21,6'],
            ],
          },
        },
        {
          heading: 'Powerfly : le semi-rigide dès CHF 2’999 et le tout-suspendu Bosch CX',
          paragraphs: [
            'Le Powerfly est l’entrée de gamme : le Powerfly 4 Gen 5 coûte CHF 2’999 (600 Wh, 23,1 kg), le Powerfly 4 avec 800 Wh CHF 3’299, le Powerfly 6 CHF 3’799 et le Powerfly 8 CHF 4’499 (23,08 kg). Pour une suspension arrière, le Powerfly FS : le FS 4 coûte CHF 4’199, le FS 6 CHF 4’999 et le FS 8 CHF 5’949, tous avec 800 Wh et Bosch CX.',
          ],
        },
        {
          heading: 'Rail : le tout-suspendu de sentier avec Bosch CX',
          paragraphs: [
            'Le Rail existe en quatre versions : Rail 5 à CHF 4’499, Rail 8 à CHF 5’499, Rail 9.7 à CHF 5’949 et Rail 9.8 à CHF 6’999. Tous ont le Bosch CX avec 800 Wh, pèsent 23,9 à 25,1 kg et existent en tailles S à XL.',
          ],
        },
        {
          heading: 'Fuel EX, Fuel LX et Slash : légers avec moteur TQ',
          paragraphs: [
            'Les neuf modèles avec TQ HPR60 et 580 Wh sont les VTT électriques Trek les plus légers. Le Fuel EX 9.7 pèse 19,73 kg et coûte CHF 5’999, le Fuel EX 8 coûte CHF 5’499 (21,68 kg) ; les Fuel EX 9.8 et 9.9 vont de CHF 8’499 à CHF 11’499. Le Slash 9.7 coûte CHF 6’999 (21,58 kg), le Slash 9.9 X0 AXS T-Type CHF 10’499 (20,88 kg, tailles M à XL). Le Fuel LX 9.9 X0 AXS est le plus cher, à CHF 11’699 ; sa fourche débat de 170 mm selon la fiche technique, il existe en S à XXL.',
          ],
        },
        {
          heading: 'Quel VTT électrique Trek vous convient ?',
          paragraphs: [
            'Le tableau associe l’usage à la gamme qui convient. Pour la batterie : 800 Wh pour les longues sorties et le dénivelé, 580 Wh avec moteur TQ pour des sensations légères et naturelles. La taille du cadre dépend de votre taille et de votre entrejambe ; le tableau du fabricant est le meilleur point de départ. En cas de doute, écrivez-nous via Demander conseil.',
          ],
          table: {
            caption: 'VTT électrique Trek selon l’usage : gamme adaptée et chiffres clés',
            head: ['Usage', 'Gamme', 'Chiffres clés'],
            rows: [
              ['Entrée de gamme en VTT électrique', 'Powerfly', 'Semi-rigide dès CHF 2’999, Bosch CX'],
              ['Tout-suspendu pour excursions et sentiers', 'Powerfly FS', 'dès CHF 4’199, 800 Wh'],
              ['Sentiers et descentes', 'Rail', '4 modèles, 800 Wh, tailles S à XL'],
              ['Léger et naturel', 'Fuel EX', 'dès 19,7 kg, moteur TQ, 580 Wh'],
              ['Sportif avec beaucoup de débattement', 'Slash et Fuel LX', 'Slash dès CHF 6’999, Fuel LX avec fourche de 170 mm'],
            ],
          },
        },
        {
          heading: 'Commander un VTT électrique Trek',
          paragraphs: [
            ORDER.fr,
            'Si vous avez déjà un modèle en tête, demandez une offre gratuite : vous nous indiquez le modèle et votre taille, nous répondons par une offre sans engagement, avec le prix en crypto.',
          ],
        },
      ],
      it: [
        {
          heading: 'Le mountain bike elettriche Trek da noi: 20 modelli in sei famiglie',
          paragraphs: [
            'Trek costruisce mountain bike elettriche in sei famiglie: Powerfly come hardtail, Powerfly FS, Rail, Fuel EX, Fuel LX e Slash come full. Il nostro catalogo conta 20 modelli, tutti nuovi e a magazzino: 16 full e 4 hardtail. I prezzi vanno da CHF 2’999 a CHF 11’699, il prezzo mediano è di CHF 5’949. 7 modelli costano al massimo CHF 5’000, 3 almeno CHF 10’000.',
            'Per il motore ci sono due schieramenti: 11 modelli (Powerfly, Powerfly FS, Rail) hanno il Bosch Performance Line CX, quasi tutti con 800 Wh. 9 modelli (Fuel EX, Fuel LX, Slash) hanno il leggero TQ HPR60 con 580 Wh. Metà dei modelli ha il telaio in carbonio, l’altra metà in alluminio.',
          ],
          table: {
            caption: 'Mountain bike elettriche Trek per famiglia: tipo, numero, prezzo, batteria, motore e peso',
            head: ['Famiglia', 'Tipo', 'Modelli', 'Prezzo (CHF)', 'Batteria', 'Motore', 'Peso (kg)'],
            rows: [
              ['Powerfly', 'Hardtail', '4', '2’999–4’499', '600–800 Wh', 'Bosch CX', '23,1–24,1'],
              ['Powerfly FS', 'Full', '3', '4’199–5’949', '800 Wh', 'Bosch CX', '24,9–25,5'],
              ['Rail', 'Full', '4', '4’499–6’999', '800 Wh', 'Bosch CX', '23,9–25,1'],
              ['Fuel EX', 'Full', '6', '5’499–11’499', '580 Wh', 'TQ HPR60', 'da 19,7 (2 dati)'],
              ['Fuel LX', 'Full', '1', '11’699', '580 Wh', 'TQ HPR60', 'n/d'],
              ['Slash', 'Full', '2', '6’999–10’499', '580 Wh', 'TQ HPR60', '20,9–21,6'],
            ],
          },
        },
        {
          heading: 'Powerfly: la hardtail da CHF 2’999 e la full con Bosch CX',
          paragraphs: [
            'La Powerfly è l’ingresso: la Powerfly 4 Gen 5 costa CHF 2’999 (600 Wh, 23,1 kg), la Powerfly 4 con 800 Wh CHF 3’299, la Powerfly 6 CHF 3’799 e la Powerfly 8 CHF 4’499 (23,08 kg). Chi vuole la sospensione posteriore sceglie la Powerfly FS: la FS 4 costa CHF 4’199, la FS 6 CHF 4’999 e la FS 8 CHF 5’949, tutte con 800 Wh e Bosch CX.',
          ],
        },
        {
          heading: 'Rail: la full da sentiero con Bosch CX',
          paragraphs: [
            'La Rail esiste in quattro versioni: Rail 5 a CHF 4’499, Rail 8 a CHF 5’499, Rail 9.7 a CHF 5’949 e Rail 9.8 a CHF 6’999. Tutte hanno il Bosch CX con 800 Wh, pesano 23,9–25,1 kg e esistono nelle taglie da S a XL.',
          ],
        },
        {
          heading: 'Fuel EX, Fuel LX e Slash: leggere con motore TQ',
          paragraphs: [
            'I nove modelli con TQ HPR60 e 580 Wh sono le mountain bike elettriche Trek più leggere. La Fuel EX 9.7 pesa 19,73 kg e costa CHF 5’999, la Fuel EX 8 costa CHF 5’499 (21,68 kg); le Fuel EX 9.8 e 9.9 vanno da CHF 8’499 a CHF 11’499. La Slash 9.7 costa CHF 6’999 (21,58 kg), la Slash 9.9 X0 AXS T-Type CHF 10’499 (20,88 kg, taglie da M a XL). La Fuel LX 9.9 X0 AXS è la più cara, a CHF 11’699; la forcella ha 170 mm di escursione secondo la scheda tecnica, esiste da S a XXL.',
          ],
        },
        {
          heading: 'Quale mountain bike elettrica Trek fa per voi?',
          paragraphs: [
            'La tabella abbina l’uso alla famiglia adatta. Per la batteria: 800 Wh per le escursioni lunghe e molto dislivello, 580 Wh con motore TQ per una guida leggera e naturale. La taglia del telaio dipende da altezza e lunghezza della gamba; la tabella del produttore è il miglior punto di partenza. Se avete dubbi, scriveteci tramite Richiedi consulenza.',
          ],
          table: {
            caption: 'Mountain bike elettrica Trek in base all’uso: famiglia adatta e dati chiave',
            head: ['Uso', 'Famiglia', 'Dati chiave'],
            rows: [
              ['Ingresso alla mountain bike elettrica', 'Powerfly', 'Hardtail da CHF 2’999, Bosch CX'],
              ['Full per escursioni e sentieri', 'Powerfly FS', 'da CHF 4’199, 800 Wh'],
              ['Sentieri e discese', 'Rail', '4 modelli, 800 Wh, taglie da S a XL'],
              ['Leggera e naturale', 'Fuel EX', 'da 19,7 kg, motore TQ, 580 Wh'],
              ['Sportiva con molta escursione', 'Slash e Fuel LX', 'Slash da CHF 6’999, Fuel LX con forcella da 170 mm'],
            ],
          },
        },
        {
          heading: 'Ordinare una mountain bike elettrica Trek',
          paragraphs: [
            ORDER.it,
            'Se avete già un modello in mente, richiedete un’offerta gratuita: ci indicate modello e altezza, rispondiamo con un’offerta senza impegno, incluso il prezzo in crypto.',
          ],
        },
      ],
    },
    faq: {
      de: [
        { q: 'Wie viele Trek E-Mountainbikes gibt es im Katalog?', a: '20 Modelle, alle neu: 16 Fullys und 4 Hardtails, von CHF 2’999 bis CHF 11’699.' },
        { q: 'Was kostet das günstigste Trek E-Mountainbike?', a: 'Das Powerfly 4 Gen 5 (Hardtail, 600 Wh) kostet CHF 2’999. Das günstigste Fully ist das Powerfly FS 4 Gen 4 für CHF 4’199 (800 Wh).' },
        { q: 'Welches Trek E-Mountainbike ist am leichtesten?', a: 'Das Fuel EX 9.7 Gen 2 wiegt laut Hersteller 19,73 kg und kostet CHF 5’999. Alle neun Modelle mit TQ HPR60 haben einen 580-Wh-Akku.' },
        { q: 'Welchen Antrieb haben die Trek E-Mountainbikes?', a: '11 Modelle (Powerfly, Powerfly FS, Rail) haben den Bosch Performance Line CX, 9 (Fuel EX, Fuel LX, Slash) den TQ HPR60.' },
        PAY.de,
      ],
      fr: [
        { q: 'Combien de VTT électriques Trek y a-t-il au catalogue ?', a: '20 modèles neufs : 16 tout-suspendus et 4 semi-rigides, de CHF 2’999 à CHF 11’699.' },
        { q: 'Quel est le VTT électrique Trek le moins cher ?', a: 'Le Powerfly 4 Gen 5 (semi-rigide, 600 Wh) coûte CHF 2’999. Le tout-suspendu le moins cher est le Powerfly FS 4 Gen 4, à CHF 4’199 (800 Wh).' },
        { q: 'Quel VTT électrique Trek est le plus léger ?', a: 'Le Fuel EX 9.7 Gen 2 pèse 19,73 kg selon le fabricant et coûte CHF 5’999. Les neuf modèles avec TQ HPR60 ont une batterie de 580 Wh.' },
        { q: 'Quel moteur équipe les VTT électriques Trek ?', a: '11 modèles (Powerfly, Powerfly FS, Rail) ont le Bosch Performance Line CX, 9 (Fuel EX, Fuel LX, Slash) le TQ HPR60.' },
        PAY.fr,
      ],
      it: [
        { q: 'Quante mountain bike elettriche Trek ci sono a catalogo?', a: '20 modelli nuovi: 16 full e 4 hardtail, da CHF 2’999 a CHF 11’699.' },
        { q: 'Quanto costa la mountain bike elettrica Trek più economica?', a: 'La Powerfly 4 Gen 5 (hardtail, 600 Wh) costa CHF 2’999. La full più economica è la Powerfly FS 4 Gen 4 a CHF 4’199 (800 Wh).' },
        { q: 'Qual è la mountain bike elettrica Trek più leggera?', a: 'La Fuel EX 9.7 Gen 2 pesa 19,73 kg secondo il produttore e costa CHF 5’999. I nove modelli con TQ HPR60 hanno una batteria da 580 Wh.' },
        { q: 'Che motore hanno le mountain bike elettriche Trek?', a: '11 modelli (Powerfly, Powerfly FS, Rail) hanno il Bosch Performance Line CX, 9 (Fuel EX, Fuel LX, Slash) il TQ HPR60.' },
        PAY.it,
      ],
    },
  },
  {
    id: 'trekking-e-bike-damen-kaufen',
    slug: { de: 'trekking-e-bike-damen-kaufen', fr: 'acheter-velo-trekking-electrique-dame', it: 'acquistare-e-bike-trekking-donna' },
    title: {
      de: 'Trekking E-Bike Damen kaufen: Tiefeinsteiger im Vergleich',
      fr: 'Acheter un vélo de trekking électrique dame : cadre bas',
      it: 'Acquistare una e-bike trekking donna: telaio basso e modelli',
    },
    excerpt: {
      de: '25 neue Damen E-Bikes mit Tiefeinstieg von 5 Marken: 9 Trekking und 16 City im Vergleich, mit Preisen in CHF, Gewicht, Akku und Gratis Offerte.',
      fr: '25 vélos électriques dame neufs à cadre bas de 5 marques : 9 trekking et 16 ville comparés, avec prix en CHF, poids, batterie et offre gratuite.',
      it: '25 e-bike donna nuove a telaio basso di 5 marche: 9 trekking e 16 city a confronto, con prezzi in CHF, peso, batteria e offerta gratuita.',
    },
    publishedDate: '2026-11-30',
    readMinutes: 5,
    related: {
      frameType: 'step-through',
      ctaCollectionId: 'damen',
      readNext: 'trekking-e-bike-kaufen',
      imageSlugs: ['specialized-turbo-vado-2-5-0-step-through', 'riese-mueller-swing5', 'trek-district-4-r10-ls'],
      modelSlugs: ['specialized-turbo-vado-sl-2-4-0-step-through', 'riese-mueller-charger5-mixte', 'trek-inbound-2-r10-ls', 'kalkhoff-endeavour-1-move'],
    },
    body: {
      de: [
        {
          heading: 'Trekking und City E-Bikes mit Tiefeinstieg: 25 Modelle im Katalog',
          paragraphs: [
            'Ein Damen E-Bike hat einen tiefen Durchstieg statt eines Oberrohrs: Sie steigen ohne Schwung über das Hinterrad auf und ab, etwa mit Gepäck oder Kindersitz. Der Begriff beschreibt die Rahmenform; die Modelle passen für alle, die einen tiefen Einstieg wollen. Für Alltag, Pendeln und Reisen sind Trekking E-Bike und City E-Bike die gefragtesten Kategorien.',
            'In unserem Katalog finden Sie 25 solche Modelle von 5 Marken, alle neu und aus eigenem Lager: 9 Trekking und 16 City. Die Preise reichen von ca. CHF 2’390 bis CHF 7’509, der mittlere Preis liegt bei CHF 3’299; 10 Modelle kosten höchstens CHF 3’000, 14 haben einen Akku mit mindestens 600 Wh. Die Cube-Preise sind aus dem Herstellerpreis in Euro umgerechnet und deshalb mit ca. gekennzeichnet.',
          ],
          table: {
            caption: 'Damen E-Bikes mit Tiefeinstieg: Trekking und City im Vergleich',
            head: ['Kategorie', 'Modelle', 'Preis (CHF)', 'Marken', 'Akku', 'Gewicht (kg)'],
            rows: [
              ['Trekking E-Bike', '9', '2’399–7’509', 'Specialized 5, Riese & Müller 2, Kalkhoff 1, Trek 1', '360–800 Wh', '18,75–32,3'],
              ['City E-Bike', '16', 'ca. 2’390–4’069', 'Cube 7, Riese & Müller 4, Trek 3, Kalkhoff 2', '360–600 Wh', '21,8–30,1'],
            ],
          },
        },
        {
          heading: 'Trekking E-Bike Damen: 9 Modelle von Kalkhoff bis Riese & Müller',
          paragraphs: [
            'Die Specialized Turbo Vado und Tero bilden mit 5 Modellen die grösste Gruppe. Das Turbo Vado SL 2 4.0 wiegt nur 18,75 kg (520 Wh, CHF 3’299) und ist damit das leichteste Damen E-Bike im Katalog; das Turbo Vado 2 4.0 und das 5.0 haben 710 Wh (CHF 3’299 und CHF 4’499). Das günstigste Trekking E-Bike ist das Kalkhoff Endeavour 1 Move für CHF 2’399. Für lange Reisen gibt es das Trek Charter 5 Auto mit 800 Wh (CHF 5’099, 31,5 kg) und das Riese & Müller Homage5 mit 800 Wh (CHF 7’509, 32,3 kg).',
          ],
          table: {
            caption: 'Trekking E-Bikes mit Tiefeinstieg: Preis, Akku, Gewicht und Antrieb',
            head: ['Modell', 'Preis (CHF)', 'Akku', 'Gewicht (kg)', 'Antrieb'],
            rows: [
              ['Kalkhoff Endeavour 1 Move', '2’399', '360 Wh', '27,3', 'Bosch'],
              ['Specialized Turbo Vado SL 2 4.0', '3’299', '520 Wh', '18,75', 'Specialized SL 1.2'],
              ['Specialized Turbo Vado 2 4.0', '3’299', '710 Wh', '26,85', 'Specialized 2.0'],
              ['Specialized Turbo Vado SL 2 4.0 EQ', '3’499', '520 Wh', '20,54', 'Specialized SL 1.2'],
              ['Riese & Müller Charger5 Mixte', '4’249', '540 Wh', '28,7', 'Bosch Performance Line'],
              ['Specialized Turbo Vado 2 5.0', '4’499', '710 Wh', '26,05', 'Specialized 2.2'],
              ['Specialized Turbo Tero 5.0 EQ', '4’499', '710 Wh', 'k. A.', 'Specialized 2.2'],
              ['Trek Charter 5 Auto 800 Wh Lowstep', '5’099', '800 Wh', '31,5', 'Bosch PX'],
              ['Riese & Müller Homage5', '7’509', '800 Wh', '32,3', 'Bosch CX'],
            ],
          },
        },
        {
          heading: 'City E-Bike Damen: 16 Modelle ab ca. CHF 2’390',
          paragraphs: [
            'Bei den City E-Bikes führt Cube mit 7 Supreme- und Aruba-Modellen (600 Wh, 27,9 bis 30,1 kg), gefolgt von Riese & Müller mit Swing, Nevo und Culture Mixte, Trek mit District und Inbound und Kalkhoff mit Image. Das Trek Inbound 2 R10 LS kombiniert 600 Wh mit 22,4 kg bei CHF 2’499, das Riese & Müller Culture Mixte wiegt 21,8 kg (400 Wh, CHF 4’069).',
          ],
          table: {
            caption: 'City E-Bikes mit Tiefeinstieg nach Marke: Anzahl, Preis, Akku und Gewicht',
            head: ['Marke', 'Modelle', 'Preis (CHF)', 'Akku', 'Gewicht (kg)'],
            rows: [
              ['Cube', '7', 'ca. 2’390–3’953', '600 Wh', '27,9–30,1'],
              ['Riese & Müller', '4', '3’649–4’069', '400–540 Wh', '21,8–27,7'],
              ['Trek', '3', '2’499–2’999', '360–600 Wh', '22,4–26,4'],
              ['Kalkhoff', '2', '2’399–2’799', '360–540 Wh', '26,4–27,6'],
            ],
          },
        },
        {
          heading: 'Grösse, Gewicht und Akku',
          paragraphs: [
            'Für kleine Fahrerinnen gibt es 4 Modelle in XS: die drei Kalkhoff (Image 1 Move, Image 1 Advance, Endeavour 1 Move) und das Riese & Müller Swing5. Beim Gewicht wiegen nur 4 der 25 Modelle höchstens 25 kg, 3 höchstens 22 kg; wenn Sie das Rad tragen müssen, lohnt der Blick auf die Specialized-SL-Modelle.',
            'Beim Akku genügen 360 bis 540 Wh für den Stadtverkehr; für Touren und Reisen sind die 5 Modelle mit 710 oder 800 Wh sinnvoll. Die Grössentabelle des Herstellers ist der beste Ausgangspunkt; wenn Sie unsicher sind, schreiben Sie uns über Beratung anfragen.',
          ],
        },
        {
          heading: 'Damen E-Bike bestellen',
          paragraphs: [
            ORDER.de,
            'Wenn Sie ein bestimmtes Modell im Auge haben, fordern Sie eine Gratis Offerte an: Sie nennen uns Modell und Körpergrösse, wir antworten mit einem unverbindlichen Angebot inklusive Krypto-Preis.',
          ],
        },
      ],
      fr: [
        {
          heading: 'Vélos de trekking et de ville à cadre bas : 25 modèles au catalogue',
          paragraphs: [
            'Un vélo électrique dame a un passage bas au lieu d’un tube supérieur : vous montez et descendez sans lever la jambe par-dessus la roue arrière, par exemple avec des bagages ou un siège enfant. Le terme décrit la forme du cadre ; ces modèles conviennent à toute personne qui souhaite un passage bas. Pour le quotidien, les trajets et les voyages, le vélo de trekking électrique et le vélo de ville électrique sont les catégories les plus demandées.',
            'Notre catalogue compte 25 modèles de ce type de 5 marques, tous neufs et en stock : 9 trekking et 16 ville. Les prix vont d’env. CHF 2’390 à CHF 7’509, le prix médian est de CHF 3’299 ; 10 modèles coûtent CHF 3’000 au plus, 14 ont une batterie d’au moins 600 Wh. Les prix Cube sont convertis depuis le prix du fabricant en euros et marqués « env. ».',
          ],
          table: {
            caption: 'Vélos électriques dame à cadre bas : trekking et ville comparés',
            head: ['Catégorie', 'Modèles', 'Prix (CHF)', 'Marques', 'Batterie', 'Poids (kg)'],
            rows: [
              ['Vélo de trekking électrique', '9', '2’399–7’509', 'Specialized 5, Riese & Müller 2, Kalkhoff 1, Trek 1', '360–800 Wh', '18,75–32,3'],
              ['Vélo de ville électrique', '16', 'env. 2’390–4’069', 'Cube 7, Riese & Müller 4, Trek 3, Kalkhoff 2', '360–600 Wh', '21,8–30,1'],
            ],
          },
        },
        {
          heading: 'Vélo de trekking électrique dame : 9 modèles de Kalkhoff à Riese & Müller',
          paragraphs: [
            'Les Specialized Turbo Vado et Tero forment avec 5 modèles le plus grand groupe. Le Turbo Vado SL 2 4.0 ne pèse que 18,75 kg (520 Wh, CHF 3’299) et c’est donc le vélo électrique dame le plus léger du catalogue ; les Turbo Vado 2 4.0 et 5.0 ont 710 Wh (CHF 3’299 et CHF 4’499). Le vélo de trekking le moins cher est le Kalkhoff Endeavour 1 Move, à CHF 2’399. Pour les longs voyages, il y a le Trek Charter 5 Auto avec 800 Wh (CHF 5’099, 31,5 kg) et le Riese & Müller Homage5 avec 800 Wh (CHF 7’509, 32,3 kg).',
          ],
          table: {
            caption: 'Vélos de trekking électriques à cadre bas : prix, batterie, poids et moteur',
            head: ['Modèle', 'Prix (CHF)', 'Batterie', 'Poids (kg)', 'Moteur'],
            rows: [
              ['Kalkhoff Endeavour 1 Move', '2’399', '360 Wh', '27,3', 'Bosch'],
              ['Specialized Turbo Vado SL 2 4.0', '3’299', '520 Wh', '18,75', 'Specialized SL 1.2'],
              ['Specialized Turbo Vado 2 4.0', '3’299', '710 Wh', '26,85', 'Specialized 2.0'],
              ['Specialized Turbo Vado SL 2 4.0 EQ', '3’499', '520 Wh', '20,54', 'Specialized SL 1.2'],
              ['Riese & Müller Charger5 Mixte', '4’249', '540 Wh', '28,7', 'Bosch Performance Line'],
              ['Specialized Turbo Vado 2 5.0', '4’499', '710 Wh', '26,05', 'Specialized 2.2'],
              ['Specialized Turbo Tero 5.0 EQ', '4’499', '710 Wh', 'n/d', 'Specialized 2.2'],
              ['Trek Charter 5 Auto 800 Wh Lowstep', '5’099', '800 Wh', '31,5', 'Bosch PX'],
              ['Riese & Müller Homage5', '7’509', '800 Wh', '32,3', 'Bosch CX'],
            ],
          },
        },
        {
          heading: 'Vélo de ville électrique dame : 16 modèles dès env. CHF 2’390',
          paragraphs: [
            'Côté ville, Cube mène avec 7 modèles Supreme et Aruba (600 Wh, 27,9 à 30,1 kg), suivi de Riese & Müller avec Swing, Nevo et Culture Mixte, de Trek avec District et Inbound et de Kalkhoff avec Image. Le Trek Inbound 2 R10 LS associe 600 Wh à 22,4 kg pour CHF 2’499, le Riese & Müller Culture Mixte pèse 21,8 kg (400 Wh, CHF 4’069).',
          ],
          table: {
            caption: 'Vélos de ville électriques à cadre bas par marque : nombre, prix, batterie et poids',
            head: ['Marque', 'Modèles', 'Prix (CHF)', 'Batterie', 'Poids (kg)'],
            rows: [
              ['Cube', '7', 'env. 2’390–3’953', '600 Wh', '27,9–30,1'],
              ['Riese & Müller', '4', '3’649–4’069', '400–540 Wh', '21,8–27,7'],
              ['Trek', '3', '2’499–2’999', '360–600 Wh', '22,4–26,4'],
              ['Kalkhoff', '2', '2’399–2’799', '360–540 Wh', '26,4–27,6'],
            ],
          },
        },
        {
          heading: 'Taille, poids et batterie',
          paragraphs: [
            'Pour les petites cyclistes, 4 modèles existent en XS : les trois Kalkhoff (Image 1 Move, Image 1 Advance, Endeavour 1 Move) et le Riese & Müller Swing5. Côté poids, seuls 4 des 25 modèles pèsent 25 kg au plus, 3 pèsent 22 kg au plus ; si vous devez porter le vélo, regardez les modèles Specialized SL.',
            'Pour la batterie, 360 à 540 Wh suffisent en ville ; pour les excursions et les voyages, les 5 modèles de 710 ou 800 Wh ont du sens. Le tableau du fabricant est le meilleur point de départ ; en cas de doute, écrivez-nous via Demander conseil.',
          ],
        },
        {
          heading: 'Commander un vélo électrique dame',
          paragraphs: [
            ORDER.fr,
            'Si vous avez déjà un modèle en tête, demandez une offre gratuite : vous nous indiquez le modèle et votre taille, nous répondons par une offre sans engagement, avec le prix en crypto.',
          ],
        },
      ],
      it: [
        {
          heading: 'E-bike trekking e city a telaio basso: 25 modelli a catalogo',
          paragraphs: [
            'Una e-bike donna ha un passaggio basso invece del tubo orizzontale: si sale e si scende senza alzare la gamba sopra la ruota posteriore, ad esempio con i bagagli o il seggiolino per bambini. Il termine descrive la forma del telaio; questi modelli vanno bene per chiunque voglia un passaggio basso. Per la quotidianità, il pendolarismo e i viaggi, la e-bike trekking e la e-bike city sono le categorie più richieste.',
            'Il nostro catalogo conta 25 modelli di questo tipo di 5 marche, tutti nuovi e a magazzino: 9 trekking e 16 city. I prezzi vanno da ca. CHF 2’390 a CHF 7’509, il prezzo mediano è di CHF 3’299; 10 modelli costano al massimo CHF 3’000, 14 hanno una batteria da almeno 600 Wh. I prezzi Cube sono convertiti dal prezzo del produttore in euro e segnati «ca.».',
          ],
          table: {
            caption: 'E-bike donna a telaio basso: trekking e city a confronto',
            head: ['Categoria', 'Modelli', 'Prezzo (CHF)', 'Marche', 'Batteria', 'Peso (kg)'],
            rows: [
              ['Bicicletta elettrica trekking', '9', '2’399–7’509', 'Specialized 5, Riese & Müller 2, Kalkhoff 1, Trek 1', '360–800 Wh', '18,75–32,3'],
              ['Bicicletta elettrica city', '16', 'ca. 2’390–4’069', 'Cube 7, Riese & Müller 4, Trek 3, Kalkhoff 2', '360–600 Wh', '21,8–30,1'],
            ],
          },
        },
        {
          heading: 'E-bike trekking donna: 9 modelli da Kalkhoff a Riese & Müller',
          paragraphs: [
            'Le Specialized Turbo Vado e Tero formano con 5 modelli il gruppo più ampio. La Turbo Vado SL 2 4.0 pesa solo 18,75 kg (520 Wh, CHF 3’299) ed è quindi la e-bike donna più leggera del catalogo; le Turbo Vado 2 4.0 e 5.0 hanno 710 Wh (CHF 3’299 e CHF 4’499). La e-bike trekking più economica è la Kalkhoff Endeavour 1 Move a CHF 2’399. Per i viaggi lunghi ci sono la Trek Charter 5 Auto con 800 Wh (CHF 5’099, 31,5 kg) e la Riese & Müller Homage5 con 800 Wh (CHF 7’509, 32,3 kg).',
          ],
          table: {
            caption: 'E-bike trekking a telaio basso: prezzo, batteria, peso e motore',
            head: ['Modello', 'Prezzo (CHF)', 'Batteria', 'Peso (kg)', 'Motore'],
            rows: [
              ['Kalkhoff Endeavour 1 Move', '2’399', '360 Wh', '27,3', 'Bosch'],
              ['Specialized Turbo Vado SL 2 4.0', '3’299', '520 Wh', '18,75', 'Specialized SL 1.2'],
              ['Specialized Turbo Vado 2 4.0', '3’299', '710 Wh', '26,85', 'Specialized 2.0'],
              ['Specialized Turbo Vado SL 2 4.0 EQ', '3’499', '520 Wh', '20,54', 'Specialized SL 1.2'],
              ['Riese & Müller Charger5 Mixte', '4’249', '540 Wh', '28,7', 'Bosch Performance Line'],
              ['Specialized Turbo Vado 2 5.0', '4’499', '710 Wh', '26,05', 'Specialized 2.2'],
              ['Specialized Turbo Tero 5.0 EQ', '4’499', '710 Wh', 'n/d', 'Specialized 2.2'],
              ['Trek Charter 5 Auto 800 Wh Lowstep', '5’099', '800 Wh', '31,5', 'Bosch PX'],
              ['Riese & Müller Homage5', '7’509', '800 Wh', '32,3', 'Bosch CX'],
            ],
          },
        },
        {
          heading: 'E-bike city donna: 16 modelli da ca. CHF 2’390',
          paragraphs: [
            'Tra le e-bike city guida Cube con 7 modelli Supreme e Aruba (600 Wh, 27,9–30,1 kg), seguita da Riese & Müller con Swing, Nevo e Culture Mixte, da Trek con District e Inbound e da Kalkhoff con Image. La Trek Inbound 2 R10 LS unisce 600 Wh a 22,4 kg per CHF 2’499, la Riese & Müller Culture Mixte pesa 21,8 kg (400 Wh, CHF 4’069).',
          ],
          table: {
            caption: 'E-bike city a telaio basso per marca: numero, prezzo, batteria e peso',
            head: ['Marca', 'Modelli', 'Prezzo (CHF)', 'Batteria', 'Peso (kg)'],
            rows: [
              ['Cube', '7', 'ca. 2’390–3’953', '600 Wh', '27,9–30,1'],
              ['Riese & Müller', '4', '3’649–4’069', '400–540 Wh', '21,8–27,7'],
              ['Trek', '3', '2’499–2’999', '360–600 Wh', '22,4–26,4'],
              ['Kalkhoff', '2', '2’399–2’799', '360–540 Wh', '26,4–27,6'],
            ],
          },
        },
        {
          heading: 'Taglia, peso e batteria',
          paragraphs: [
            'Per le cicliste di bassa statura ci sono 4 modelli in XS: le tre Kalkhoff (Image 1 Move, Image 1 Advance, Endeavour 1 Move) e la Riese & Müller Swing5. Per il peso, solo 4 dei 25 modelli pesano al massimo 25 kg, 3 al massimo 22 kg; se dovete portare la bici a mano, guardate i modelli Specialized SL.',
            'Per la batteria, 360–540 Wh bastano in città; per escursioni e viaggi hanno senso i 5 modelli da 710 o 800 Wh. La tabella del produttore è il miglior punto di partenza; se avete dubbi, scriveteci tramite Richiedi consulenza.',
          ],
        },
        {
          heading: 'Ordinare una e-bike donna',
          paragraphs: [
            ORDER.it,
            'Se avete già un modello in mente, richiedete un’offerta gratuita: ci indicate modello e altezza, rispondiamo con un’offerta senza impegno, incluso il prezzo in crypto.',
          ],
        },
      ],
    },
    faq: {
      de: [
        { q: 'Wie viele Trekking und City E-Bikes mit Tiefeinstieg gibt es?', a: '25 neue Modelle von 5 Marken: 9 Trekking und 16 City, von ca. CHF 2’390 bis CHF 7’509.' },
        { q: 'Was kostet das günstigste Trekking E-Bike für Damen?', a: 'Das Kalkhoff Endeavour 1 Move für CHF 2’399 (Bosch, 360 Wh, 27,3 kg). Das günstigste City E-Bike ist das Cube Supreme Hybrid Comfort ONE 600 für ca. CHF 2’390; ohne ca.-Preis das Kalkhoff Image 1 Move für CHF 2’399.' },
        { q: 'Welches Damen E-Bike ist am leichtesten?', a: 'Das Specialized Turbo Vado SL 2 4.0 wiegt laut Hersteller 18,75 kg (520 Wh) und kostet CHF 3’299. Es folgt das Turbo Vado SL 2 4.0 EQ mit 20,54 kg.' },
        { q: 'Gibt es Damen E-Bikes in Grösse XS?', a: 'Ja, 4 Modelle: Kalkhoff Image 1 Move, Image 1 Advance und Endeavour 1 Move sowie das Riese & Müller Swing5.' },
        PAY.de,
      ],
      fr: [
        { q: 'Combien de vélos de trekking et de ville à cadre bas y a-t-il ?', a: '25 modèles neufs de 5 marques : 9 trekking et 16 ville, d’env. CHF 2’390 à CHF 7’509.' },
        { q: 'Quel est le vélo de trekking électrique dame le moins cher ?', a: 'Le Kalkhoff Endeavour 1 Move, à CHF 2’399 (Bosch, 360 Wh, 27,3 kg). Le vélo de ville le moins cher est le Cube Supreme Hybrid Comfort ONE 600, à env. CHF 2’390 ; sans prix « env. », le Kalkhoff Image 1 Move, à CHF 2’399.' },
        { q: 'Quel vélo électrique dame est le plus léger ?', a: 'Le Specialized Turbo Vado SL 2 4.0 pèse 18,75 kg selon le fabricant (520 Wh) et coûte CHF 3’299. Suit le Turbo Vado SL 2 4.0 EQ avec 20,54 kg.' },
        { q: 'Existe-t-il des vélos électriques dame en taille XS ?', a: 'Oui, 4 modèles : Kalkhoff Image 1 Move, Image 1 Advance et Endeavour 1 Move ainsi que le Riese & Müller Swing5.' },
        PAY.fr,
      ],
      it: [
        { q: 'Quante e-bike trekking e city a telaio basso ci sono?', a: '25 modelli nuovi di 5 marche: 9 trekking e 16 city, da ca. CHF 2’390 a CHF 7’509.' },
        { q: 'Quanto costa la e-bike trekking donna più economica?', a: 'La Kalkhoff Endeavour 1 Move a CHF 2’399 (Bosch, 360 Wh, 27,3 kg). La e-bike city più economica è la Cube Supreme Hybrid Comfort ONE 600 a ca. CHF 2’390; senza prezzo «ca.», la Kalkhoff Image 1 Move a CHF 2’399.' },
        { q: 'Qual è la e-bike donna più leggera?', a: 'La Specialized Turbo Vado SL 2 4.0 pesa 18,75 kg secondo il produttore (520 Wh) e costa CHF 3’299. Segue la Turbo Vado SL 2 4.0 EQ con 20,54 kg.' },
        { q: 'Esistono e-bike donna in taglia XS?', a: 'Sì, 4 modelli: Kalkhoff Image 1 Move, Image 1 Advance ed Endeavour 1 Move e la Riese & Müller Swing5.' },
        PAY.it,
      ],
    },
  },
];
