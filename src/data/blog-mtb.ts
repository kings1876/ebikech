import type { BlogPost } from './blog';
import { ORDER, PAY } from './blog-sales-more';

/**
 * Two E-Mountainbike buying guides: Scott E-Mountainbikes (21 models, exact CHF prices) and E-Mountainbikes with a low
 * step-through frame ("Damen", 6 models) plus the small-size diamond-frame alternative. Every figure comes from the
 * catalogue (weights and battery sizes are manufacturer data); the Cube prices are converted from the manufacturer's euro
 * price and shown as "ca.". No delivery-time, warranty or return promise is made.
 */
export const MTB_POSTS: BlogPost[] = [
  {
    id: 'scott-e-mountainbike-kaufen',
    slug: { de: 'scott-e-mountainbike-kaufen', fr: 'acheter-vtt-electrique-scott', it: 'acquistare-mountain-bike-elettrica-scott' },
    title: {
      de: 'Scott E-Mountainbike kaufen: Patron, Strike, Voltage, Aspect',
      fr: 'Acheter un VTT électrique Scott : Patron, Strike, Voltage',
      it: 'Acquistare una mountain bike elettrica Scott: Patron, Strike',
    },
    excerpt: {
      de: '21 neue Scott E-Mountainbikes ab Lager: Patron, Strike, Voltage und Aspect eRIDE im Vergleich, mit Preisen in CHF, Akku und Gratis Offerte.',
      fr: '21 VTT électriques Scott neufs en stock : Patron, Strike, Voltage et Aspect eRIDE comparés, avec prix en CHF, batterie et offre gratuite.',
      it: '21 mountain bike elettriche Scott nuove a magazzino: Patron, Strike, Voltage e Aspect eRIDE a confronto, con prezzi in CHF, batteria e offerta gratuita.',
    },
    publishedDate: '2026-11-29',
    readMinutes: 5,
    related: { brandId: 'scott', categoryId: 'e-mountainbikes', readNext: 'scott-e-bike-kaufen' },
    body: {
      de: [
        {
          heading: 'Scott E-Mountainbikes bei uns: 21 Modelle in vier Familien',
          paragraphs: [
            'Scott baut E-Mountainbikes in vier Familien: Patron, Strike und Voltage als Fullys, Aspect eRIDE als Hardtail. In unserem Katalog finden Sie 21 Modelle, alle neu und aus eigenem Lager: 19 Fullys und 2 Hardtails. Die Preise reichen von CHF 3’699 bis CHF 11’499, der mittlere Preis liegt bei CHF 6’699. 4 Modelle kosten höchstens CHF 5’000, 5 mindestens CHF 9’000.',
            'Beim Antrieb setzt Scott auf Bosch: 16 Modelle haben den Performance Line CX, 2 den CX-R und 3 den TQ HPR60. 16 Modelle haben einen 800-Wh-Akku, 14 einen Carbonrahmen und 6 einen aus Aluminium.',
          ],
          table: {
            caption: 'Scott E-Mountainbikes nach Familie: Bauart, Anzahl, Preis, Akku, Antrieb und Gewicht',
            head: ['Familie', 'Bauart', 'Modelle', 'Preis (CHF)', 'Akku', 'Antrieb', 'Gewicht (kg)'],
            rows: [
              ['Patron', 'E-Fully, meist Carbon', '12', '5’999–11’499', '800 Wh', 'Bosch CX, CX-R', '23,7–25,3'],
              ['Strike', 'E-Fully, Aluminium', '4', '3’999–5’799', '720–800 Wh', 'Bosch CX', '24,8–25,7'],
              ['Voltage', 'E-Fully, Carbon', '3', '6’299–9’999', '360 Wh', 'TQ HPR60', '19,1–19,9'],
              ['Aspect eRIDE', 'E-Hardtail, Aluminium', '2', '3’699–4’199', '600–800 Wh', 'Bosch CX', '25,8–28,6'],
            ],
          },
        },
        {
          heading: 'Patron: der Allround-Fully',
          paragraphs: [
            'Das Patron ist mit 12 Modellen die grösste Familie. Alle haben den Bosch CX oder CX-R mit 800 Wh, 11 einen Carbonrahmen, und sie wiegen laut Hersteller 23,7 bis 25,3 kg. Die Preise beginnen beim Patron 920 mit CHF 5’999 (24,8 kg) und enden beim Patron 900 Ultimate mit CHF 10’999 (23,7 kg). Dazu kommen 5 Patron-ST-Varianten von CHF 6’599 bis CHF 11’499.',
          ],
        },
        {
          heading: 'Strike: der günstige Einstieg ins Fully',
          paragraphs: [
            'Das Strike ist der günstigste Weg zu einem Scott Fully: Das Strike 40 kostet CHF 3’999 (720 Wh, 25,4 kg), das Strike 30 CHF 4’999, das Strike 20 CHF 5’399 und das Strike 10 CHF 5’799, alle mit 800 Wh. Alle vier haben einen Aluminiumrahmen und den Bosch CX und wiegen 24,8 bis 25,7 kg.',
          ],
        },
        {
          heading: 'Voltage: leicht dank TQ-Antrieb',
          paragraphs: [
            'Die drei Voltage-Modelle sind die leichtesten Scott E-Mountainbikes: Carbonrahmen, TQ HPR60 mit 60 Nm und ein kleiner 360-Wh-Akku. Das Voltage 920 kostet CHF 6’299 (19,8 kg), das Voltage 910 CHF 8’299 (19,9 kg), das Voltage 900 Tuned CHF 9’999 (19,1 kg). Sie fahren sich natürlicher als ein Bosch-Fully, haben aber weniger Reichweite.',
          ],
        },
        {
          heading: 'Aspect eRIDE: das E-Hardtail ab CHF 3’699',
          paragraphs: [
            'Wer Touren und Forstwege fährt, kommt mit dem Hardtail günstiger ans Ziel: Das Aspect eRIDE 910 kostet CHF 3’699 (600 Wh, 25,8 kg), das Aspect eRIDE 900 Wave CHF 4’199 (800 Wh, 28,6 kg). Das Wave ist das einzige Scott E-Mountainbike mit tiefem Einstieg.',
          ],
        },
        {
          heading: 'Welches Scott E-Mountainbike passt zu Ihnen?',
          paragraphs: [
            'Die Tabelle ordnet den Einsatz der passenden Familie zu. Die Rahmengrösse richtet sich nach Körpergrösse und Schrittlänge; die Grössentabelle des Herstellers ist der beste Ausgangspunkt. Wenn Sie unsicher sind, schreiben Sie uns über Beratung anfragen.',
          ],
          table: {
            caption: 'Scott E-Mountainbike nach Einsatz: passende Familie und Kennzahlen',
            head: ['Einsatz', 'Familie', 'Kennzahlen'],
            rows: [
              ['Einstieg ins Fully', 'Strike', 'ab CHF 3’999, 720–800 Wh, Aluminium'],
              ['Trails und Touren mit viel Akku', 'Patron', '12 Modelle, 800 Wh, ab CHF 5’999'],
              ['Leicht und natürlich', 'Voltage', 'ab 19,1 kg, 360 Wh, TQ-Antrieb'],
              ['Touren und Forstwege', 'Aspect eRIDE', 'Hardtail ab CHF 3’699'],
              ['Tiefer Einstieg', 'Aspect eRIDE 900 Wave', 'CHF 4’199, 800 Wh'],
            ],
          },
        },
        {
          heading: 'Scott E-Mountainbike bestellen',
          paragraphs: [
            ORDER.de,
            'Wenn Sie ein bestimmtes Modell im Auge haben, fordern Sie eine Gratis Offerte an: Sie nennen uns Modell und Körpergrösse, wir antworten mit einem unverbindlichen Angebot inklusive Krypto-Preis.',
          ],
        },
      ],
      fr: [
        {
          heading: 'VTT électriques Scott chez nous : 21 modèles en quatre gammes',
          paragraphs: [
            'Scott construit des VTT électriques en quatre gammes : Patron, Strike et Voltage en tout-suspendus, Aspect eRIDE en semi-rigide. Notre catalogue compte 21 modèles, tous neufs et en stock : 19 tout-suspendus et 2 semi-rigides. Les prix vont de CHF 3’699 à CHF 11’499, le prix médian est de CHF 6’699. 4 modèles coûtent CHF 5’000 au plus, 5 au moins CHF 9’000.',
            'Côté moteur, Scott mise sur Bosch : 16 modèles ont le Performance Line CX, 2 le CX-R et 3 le TQ HPR60. 16 modèles ont une batterie de 800 Wh, 14 un cadre carbone et 6 un cadre aluminium.',
          ],
          table: {
            caption: 'VTT électriques Scott par gamme : type, nombre, prix, batterie, moteur et poids',
            head: ['Gamme', 'Type', 'Modèles', 'Prix (CHF)', 'Batterie', 'Moteur', 'Poids (kg)'],
            rows: [
              ['Patron', 'Tout-suspendu, surtout carbone', '12', '5’999–11’499', '800 Wh', 'Bosch CX, CX-R', '23,7–25,3'],
              ['Strike', 'Tout-suspendu, aluminium', '4', '3’999–5’799', '720–800 Wh', 'Bosch CX', '24,8–25,7'],
              ['Voltage', 'Tout-suspendu, carbone', '3', '6’299–9’999', '360 Wh', 'TQ HPR60', '19,1–19,9'],
              ['Aspect eRIDE', 'Semi-rigide, aluminium', '2', '3’699–4’199', '600–800 Wh', 'Bosch CX', '25,8–28,6'],
            ],
          },
        },
        {
          heading: 'Patron : le tout-suspendu polyvalent',
          paragraphs: [
            'Avec 12 modèles, le Patron est la plus grande gamme. Tous ont le Bosch CX ou CX-R avec 800 Wh, 11 un cadre carbone, et ils pèsent de 23,7 à 25,3 kg selon le fabricant. Les prix commencent au Patron 920 à CHF 5’999 (24,8 kg) et finissent au Patron 900 Ultimate à CHF 10’999 (23,7 kg). S’y ajoutent 5 variantes Patron ST de CHF 6’599 à CHF 11’499.',
          ],
        },
        {
          heading: 'Strike : l’entrée de gamme du tout-suspendu',
          paragraphs: [
            'Le Strike est le moyen le moins cher d’obtenir un Scott tout-suspendu : le Strike 40 coûte CHF 3’999 (720 Wh, 25,4 kg), le Strike 30 CHF 4’999, le Strike 20 CHF 5’399 et le Strike 10 CHF 5’799, tous avec 800 Wh. Les quatre ont un cadre aluminium et le Bosch CX, et pèsent 24,8 à 25,7 kg.',
          ],
        },
        {
          heading: 'Voltage : léger grâce au moteur TQ',
          paragraphs: [
            'Les trois Voltage sont les VTT électriques Scott les plus légers : cadre carbone, TQ HPR60 de 60 Nm et petite batterie de 360 Wh. Le Voltage 920 coûte CHF 6’299 (19,8 kg), le Voltage 910 CHF 8’299 (19,9 kg), le Voltage 900 Tuned CHF 9’999 (19,1 kg). Ils sont plus naturels à rouler qu’un tout-suspendu Bosch, mais ont moins d’autonomie.',
          ],
        },
        {
          heading: 'Aspect eRIDE : le semi-rigide dès CHF 3’699',
          paragraphs: [
            'Pour les excursions et les chemins forestiers, le semi-rigide revient moins cher : l’Aspect eRIDE 910 coûte CHF 3’699 (600 Wh, 25,8 kg), l’Aspect eRIDE 900 Wave CHF 4’199 (800 Wh, 28,6 kg). Le Wave est le seul VTT électrique Scott à cadre bas.',
          ],
        },
        {
          heading: 'Quel VTT électrique Scott vous convient ?',
          paragraphs: [
            'Le tableau associe l’usage à la gamme qui convient. La taille du cadre dépend de votre taille et de votre entrejambe ; le tableau du fabricant est le meilleur point de départ. En cas de doute, écrivez-nous via Demander conseil.',
          ],
          table: {
            caption: 'VTT électrique Scott selon l’usage : gamme adaptée et chiffres clés',
            head: ['Usage', 'Gamme', 'Chiffres clés'],
            rows: [
              ['Entrée de gamme en tout-suspendu', 'Strike', 'dès CHF 3’999, 720–800 Wh, aluminium'],
              ['Sentiers et excursions avec beaucoup de batterie', 'Patron', '12 modèles, 800 Wh, dès CHF 5’999'],
              ['Léger et naturel', 'Voltage', 'dès 19,1 kg, 360 Wh, moteur TQ'],
              ['Excursions et chemins forestiers', 'Aspect eRIDE', 'Semi-rigide dès CHF 3’699'],
              ['Cadre bas', 'Aspect eRIDE 900 Wave', 'CHF 4’199, 800 Wh'],
            ],
          },
        },
        {
          heading: 'Commander un VTT électrique Scott',
          paragraphs: [
            ORDER.fr,
            'Si vous avez déjà un modèle en tête, demandez une offre gratuite : vous nous indiquez le modèle et votre taille, nous répondons par une offre sans engagement, avec le prix en crypto.',
          ],
        },
      ],
      it: [
        {
          heading: 'Le mountain bike elettriche Scott da noi: 21 modelli in quattro famiglie',
          paragraphs: [
            'Scott costruisce mountain bike elettriche in quattro famiglie: Patron, Strike e Voltage come full, Aspect eRIDE come hardtail. Il nostro catalogo conta 21 modelli, tutti nuovi e a magazzino: 19 full e 2 hardtail. I prezzi vanno da CHF 3’699 a CHF 11’499, il prezzo mediano è di CHF 6’699. 4 modelli costano al massimo CHF 5’000, 5 almeno CHF 9’000.',
            'Per il motore Scott punta su Bosch: 16 modelli hanno il Performance Line CX, 2 il CX-R e 3 il TQ HPR60. 16 modelli hanno una batteria da 800 Wh, 14 un telaio in carbonio e 6 in alluminio.',
          ],
          table: {
            caption: 'Mountain bike elettriche Scott per famiglia: tipo, numero, prezzo, batteria, motore e peso',
            head: ['Famiglia', 'Tipo', 'Modelli', 'Prezzo (CHF)', 'Batteria', 'Motore', 'Peso (kg)'],
            rows: [
              ['Patron', 'Full, soprattutto carbonio', '12', '5’999–11’499', '800 Wh', 'Bosch CX, CX-R', '23,7–25,3'],
              ['Strike', 'Full, alluminio', '4', '3’999–5’799', '720–800 Wh', 'Bosch CX', '24,8–25,7'],
              ['Voltage', 'Full, carbonio', '3', '6’299–9’999', '360 Wh', 'TQ HPR60', '19,1–19,9'],
              ['Aspect eRIDE', 'Hardtail, alluminio', '2', '3’699–4’199', '600–800 Wh', 'Bosch CX', '25,8–28,6'],
            ],
          },
        },
        {
          heading: 'Patron: la full versatile',
          paragraphs: [
            'Con 12 modelli la Patron è la famiglia più ampia. Tutte hanno il Bosch CX o CX-R con 800 Wh, 11 un telaio in carbonio, e pesano 23,7–25,3 kg secondo il produttore. I prezzi partono dalla Patron 920 a CHF 5’999 (24,8 kg) e arrivano alla Patron 900 Ultimate a CHF 10’999 (23,7 kg). Si aggiungono 5 varianti Patron ST da CHF 6’599 a CHF 11’499.',
          ],
        },
        {
          heading: 'Strike: l’ingresso economico alla full',
          paragraphs: [
            'La Strike è il modo più economico per avere una Scott full: la Strike 40 costa CHF 3’999 (720 Wh, 25,4 kg), la Strike 30 CHF 4’999, la Strike 20 CHF 5’399 e la Strike 10 CHF 5’799, tutte con 800 Wh. Tutte e quattro hanno un telaio in alluminio e il Bosch CX e pesano 24,8–25,7 kg.',
          ],
        },
        {
          heading: 'Voltage: leggera grazie al motore TQ',
          paragraphs: [
            'I tre modelli Voltage sono le mountain bike elettriche Scott più leggere: telaio in carbonio, TQ HPR60 da 60 Nm e una piccola batteria da 360 Wh. La Voltage 920 costa CHF 6’299 (19,8 kg), la Voltage 910 CHF 8’299 (19,9 kg), la Voltage 900 Tuned CHF 9’999 (19,1 kg). Si guidano in modo più naturale di una full Bosch, ma hanno meno autonomia.',
          ],
        },
        {
          heading: 'Aspect eRIDE: la hardtail da CHF 3’699',
          paragraphs: [
            'Per escursioni e strade forestali la hardtail costa meno: la Aspect eRIDE 910 costa CHF 3’699 (600 Wh, 25,8 kg), la Aspect eRIDE 900 Wave CHF 4’199 (800 Wh, 28,6 kg). La Wave è l’unica mountain bike elettrica Scott con telaio basso.',
          ],
        },
        {
          heading: 'Quale mountain bike elettrica Scott fa per voi?',
          paragraphs: [
            'La tabella abbina l’uso alla famiglia adatta. La taglia del telaio dipende da altezza e lunghezza della gamba; la tabella del produttore è il miglior punto di partenza. Se avete dubbi, scriveteci tramite Richiedi consulenza.',
          ],
          table: {
            caption: 'Mountain bike elettrica Scott in base all’uso: famiglia adatta e dati chiave',
            head: ['Uso', 'Famiglia', 'Dati chiave'],
            rows: [
              ['Ingresso alla full', 'Strike', 'da CHF 3’999, 720–800 Wh, alluminio'],
              ['Sentieri ed escursioni con molta batteria', 'Patron', '12 modelli, 800 Wh, da CHF 5’999'],
              ['Leggera e naturale', 'Voltage', 'da 19,1 kg, 360 Wh, motore TQ'],
              ['Escursioni e strade forestali', 'Aspect eRIDE', 'Hardtail da CHF 3’699'],
              ['Telaio basso', 'Aspect eRIDE 900 Wave', 'CHF 4’199, 800 Wh'],
            ],
          },
        },
        {
          heading: 'Ordinare una mountain bike elettrica Scott',
          paragraphs: [
            ORDER.it,
            'Se avete già un modello in mente, richiedete un’offerta gratuita: ci indicate modello e altezza, rispondiamo con un’offerta senza impegno, incluso il prezzo in crypto.',
          ],
        },
      ],
    },
    faq: {
      de: [
        { q: 'Wie viele Scott E-Mountainbikes gibt es im Katalog?', a: '21 Modelle, alle neu: 12 Patron, 4 Strike und 3 Voltage (Fullys) sowie 2 Aspect eRIDE (Hardtails), von CHF 3’699 bis CHF 11’499.' },
        { q: 'Was kostet das günstigste Scott E-Mountainbike?', a: 'Das Aspect eRIDE 910 (Hardtail, 600 Wh) kostet CHF 3’699. Das günstigste Fully ist das Strike 40 für CHF 3’999 (720 Wh).' },
        { q: 'Welches Scott E-Mountainbike ist am leichtesten?', a: 'Das Voltage 900 Tuned wiegt laut Hersteller 19,1 kg und kostet CHF 9’999. Alle drei Voltage-Modelle wiegen 19,1 bis 19,9 kg und haben einen TQ-Antrieb mit 360 Wh.' },
        { q: 'Gibt es ein Scott E-Mountainbike mit tiefem Einstieg?', a: 'Ja, das Aspect eRIDE 900 Wave (Hardtail, 800 Wh, 28,6 kg) für CHF 4’199.' },
        PAY.de,
      ],
      fr: [
        { q: 'Combien de VTT électriques Scott y a-t-il au catalogue ?', a: '21 modèles neufs : 12 Patron, 4 Strike et 3 Voltage (tout-suspendus) ainsi que 2 Aspect eRIDE (semi-rigides), de CHF 3’699 à CHF 11’499.' },
        { q: 'Quel est le VTT électrique Scott le moins cher ?', a: 'L’Aspect eRIDE 910 (semi-rigide, 600 Wh) coûte CHF 3’699. Le tout-suspendu le moins cher est le Strike 40, à CHF 3’999 (720 Wh).' },
        { q: 'Quel VTT électrique Scott est le plus léger ?', a: 'Le Voltage 900 Tuned pèse 19,1 kg selon le fabricant et coûte CHF 9’999. Les trois Voltage pèsent de 19,1 à 19,9 kg et ont un moteur TQ avec 360 Wh.' },
        { q: 'Existe-t-il un VTT électrique Scott à cadre bas ?', a: 'Oui, l’Aspect eRIDE 900 Wave (semi-rigide, 800 Wh, 28,6 kg), à CHF 4’199.' },
        PAY.fr,
      ],
      it: [
        { q: 'Quante mountain bike elettriche Scott ci sono a catalogo?', a: '21 modelli nuovi: 12 Patron, 4 Strike e 3 Voltage (full) e 2 Aspect eRIDE (hardtail), da CHF 3’699 a CHF 11’499.' },
        { q: 'Quanto costa la mountain bike elettrica Scott più economica?', a: 'La Aspect eRIDE 910 (hardtail, 600 Wh) costa CHF 3’699. La full più economica è la Strike 40 a CHF 3’999 (720 Wh).' },
        { q: 'Qual è la mountain bike elettrica Scott più leggera?', a: 'La Voltage 900 Tuned pesa 19,1 kg secondo il produttore e costa CHF 9’999. I tre modelli Voltage pesano 19,1–19,9 kg e hanno un motore TQ con 360 Wh.' },
        { q: 'Esiste una mountain bike elettrica Scott a telaio basso?', a: 'Sì, la Aspect eRIDE 900 Wave (hardtail, 800 Wh, 28,6 kg) a CHF 4’199.' },
        PAY.it,
      ],
    },
  },
  {
    id: 'e-mountainbike-damen-kaufen',
    slug: { de: 'e-mountainbike-damen-kaufen', fr: 'acheter-vtt-electrique-dame', it: 'acquistare-mountain-bike-elettrica-donna' },
    title: {
      de: 'E-Mountainbike Damen kaufen: Tiefeinstieg, Grösse und Modelle',
      fr: 'Acheter un VTT électrique dame : cadre bas, taille et modèles',
      it: 'Acquistare una mountain bike elettrica donna: telaio e taglia',
    },
    excerpt: {
      de: '6 neue E-Mountainbikes mit Tiefeinstieg und 78 Diamantrahmen in Grösse S im Vergleich: Preise in CHF, Gewicht, Akku und Gratis Offerte.',
      fr: '6 VTT électriques neufs à cadre bas et 78 cadres diamant en taille S comparés : prix en CHF, poids, batterie et offre gratuite.',
      it: '6 mountain bike elettriche nuove a telaio basso e 78 telai diamante in taglia S a confronto: prezzi in CHF, peso, batteria e offerta gratuita.',
    },
    publishedDate: '2026-11-29',
    readMinutes: 5,
    related: {
      categoryId: 'e-mountainbikes',
      frameType: 'step-through',
      ctaCollectionId: 'damen',
      readNext: 'e-mountainbike-kaufen',
      imageSlugs: ['cube-stereo-hybrid-one44-slx-800-fe', 'scott-aspect-eride-900-wave', 'cube-ams-hybrid-one44-c-62-pro-400x'],
      modelSlugs: ['scott-aspect-eride-900-wave', 'cube-stereo-hybrid-one44-slx-800-fe', 'cube-ams-hybrid-one44-c-62-pro-400x', 'scott-strike-40'],
    },
    body: {
      de: [
        {
          heading: 'E-Mountainbike Damen: 6 Tiefeinsteiger im Katalog',
          paragraphs: [
            'Ein Damen E-Mountainbike hat einen tiefen Durchstieg statt eines Oberrohrs: Sie steigen ohne Schwung über das Hinterrad auf und ab, auch mit Gepäck oder am Hang. Der Begriff beschreibt die Rahmenform; die Modelle passen für alle, die einen tiefen Einstieg wollen. In unserem Katalog finden Sie 6 E-Mountainbikes mit Tiefeinstieg, alle neu und aus eigenem Lager: 4 Hardtails und 2 Fullys, alle mit Aluminiumrahmen, Bosch Performance Line CX und 800-Wh-Akku.',
            'Die Preise reichen von ca. CHF 3’125 bis CHF 4’504, der mittlere Preis liegt bei ca. CHF 4’044. Die Cube-Preise sind aus dem Herstellerpreis in Euro umgerechnet und deshalb mit ca. gekennzeichnet; alle sechs haben hydraulische Shimano-Scheibenbremsen.',
          ],
          table: {
            caption: 'E-Mountainbikes mit Tiefeinstieg: Bauart, Preis, Gewicht, Grössen und Gabel-Federweg',
            head: ['Modell', 'Bauart', 'Preis (CHF)', 'Gewicht (kg)', 'Grössen', 'Federweg Gabel'],
            rows: [
              ['Cube Reaction Hybrid Pro 800 FE', 'Hardtail', 'ca. 3’125', '26,8', 'S–XXL', '120 mm'],
              ['Cube Reaction Hybrid Race 800 FE', 'Hardtail', 'ca. 3’585', '26,4', 'S–XXL', '120 mm'],
              ['Cube Reaction Hybrid SLX 800 FE', 'Hardtail', 'ca. 4’044', '26,3', 'S–XXL', '120 mm'],
              ['Scott Aspect eRIDE 900 Wave', 'Hardtail', '4’199', '28,6', 'S–L', 'k. A.'],
              ['Cube Stereo Hybrid ONE22 SLX 800 FE', 'Fully', 'ca. 4’044', '28,3', 'S–XL', '120 mm'],
              ['Cube Stereo Hybrid ONE44 SLX 800 FE', 'Fully', 'ca. 4’504', '29,2', 'S–XL', '140 mm'],
            ],
          },
        },
        {
          heading: 'Hardtail oder Fully?',
          paragraphs: [
            'Die vier Hardtails sind mit 26,3 bis 28,6 kg etwas leichter als die zwei Fullys (28,3 und 29,2 kg) und kosten weniger: Das günstigste, das Cube Reaction Hybrid Pro 800 FE, liegt bei ca. CHF 3’125. Ein Hardtail federt nur vorne und passt zu Forstwegen, Touren und dem Weg zur Arbeit. Das Stereo federt auch hinten und bietet mehr Komfort und Grip auf ruppigen Trails.',
          ],
        },
        {
          heading: 'Die Alternative: Diamantrahmen in Grösse S',
          paragraphs: [
            'Viele Fahrerinnen wählen ein E-Mountainbike mit Diamantrahmen in kleiner Grösse, weil die Auswahl viel grösser ist. 78 der 130 Diamantrahmen-Modelle gibt es in Grösse S, von ca. CHF 2’390 bis CHF 13’000 bei einem mittleren Preis von ca. CHF 5’515. 30 davon kosten höchstens CHF 5’000, 14 wiegen höchstens 22 kg. Die meisten sind Fullys (67), dazu kommen 11 Hardtails.',
            'Bei den Marken führen Cube und Haibike mit je 26 Modellen in Grösse S, gefolgt von Scott (15), Trek (7), Giant (3) und Thömus (1). Das leichteste ist das Cube AMS Hybrid ONE44 C:68X SLT 400X mit 16,8 kg (ca. CHF 7’354), das günstigste leichte das AMS Hybrid ONE44 C:62 Pro 400X mit 18,1 kg für ca. CHF 3’861.',
          ],
          table: {
            caption: 'E-Mountainbikes für Fahrerinnen: Tiefeinstieg oder Diamantrahmen in Grösse S',
            head: ['Option', 'Modelle', 'Preis (CHF)', 'Hinweis'],
            rows: [
              ['Tiefeinstieg, Hardtail', '4', 'ca. 3’125–4’199', '26,3–28,6 kg, 800 Wh'],
              ['Tiefeinstieg, Fully', '2', 'ca. 4’044–4’504', '28,3–29,2 kg, 800 Wh'],
              ['Diamantrahmen ab Grösse S', '78', 'ca. 2’390–13’000', 'mittlerer Preis ca. 5’515'],
              ['Diamantrahmen in S bis 22 kg', '14', 'ab ca. 3’861', 'leichtestes Modell 16,8 kg'],
            ],
          },
        },
        {
          heading: 'Grösse und Sitzposition',
          paragraphs: [
            'Massgebend sind Körpergrösse und Schrittlänge. Die Cube Reaction gibt es in S bis XXL, die Stereo in S bis XL, das Scott Aspect eRIDE 900 Wave in S bis L. Wer zwischen zwei Grössen liegt, wählt im Gelände eher die kleinere für mehr Kontrolle und für Touren die grössere für mehr Komfort. Die Grössentabelle des Herstellers ist der beste Ausgangspunkt; wenn Sie unsicher sind, schreiben Sie uns über Beratung anfragen.',
          ],
        },
        {
          heading: 'Damen E-Mountainbike bestellen',
          paragraphs: [
            ORDER.de,
            'Wenn Sie ein bestimmtes Modell im Auge haben, fordern Sie eine Gratis Offerte an: Sie nennen uns Modell und Körpergrösse, wir antworten mit einem unverbindlichen Angebot inklusive Krypto-Preis.',
          ],
        },
      ],
      fr: [
        {
          heading: 'VTT électriques dame au catalogue : 6 modèles à cadre bas',
          paragraphs: [
            'Un VTT électrique dame a un passage bas au lieu d’un tube supérieur : vous montez et descendez sans lever la jambe par-dessus la roue arrière, même avec des bagages ou en pente. Le terme décrit la forme du cadre ; ces modèles conviennent à toute personne qui souhaite un passage bas. Notre catalogue compte 6 VTT électriques à cadre bas, tous neufs et en stock : 4 semi-rigides et 2 tout-suspendus, tous avec cadre aluminium, Bosch Performance Line CX et batterie de 800 Wh.',
            'Les prix vont d’env. CHF 3’125 à CHF 4’504, le prix médian est d’env. CHF 4’044. Les prix Cube sont convertis depuis le prix du fabricant en euros et marqués « env. » ; les six modèles ont des freins à disque Shimano hydrauliques.',
          ],
          table: {
            caption: 'VTT électriques à cadre bas : type, prix, poids, tailles et débattement de la fourche',
            head: ['Modèle', 'Type', 'Prix (CHF)', 'Poids (kg)', 'Tailles', 'Débattement fourche'],
            rows: [
              ['Cube Reaction Hybrid Pro 800 FE', 'Semi-rigide', 'env. 3’125', '26,8', 'S–XXL', '120 mm'],
              ['Cube Reaction Hybrid Race 800 FE', 'Semi-rigide', 'env. 3’585', '26,4', 'S–XXL', '120 mm'],
              ['Cube Reaction Hybrid SLX 800 FE', 'Semi-rigide', 'env. 4’044', '26,3', 'S–XXL', '120 mm'],
              ['Scott Aspect eRIDE 900 Wave', 'Semi-rigide', '4’199', '28,6', 'S–L', 'n/d'],
              ['Cube Stereo Hybrid ONE22 SLX 800 FE', 'Tout-suspendu', 'env. 4’044', '28,3', 'S–XL', '120 mm'],
              ['Cube Stereo Hybrid ONE44 SLX 800 FE', 'Tout-suspendu', 'env. 4’504', '29,2', 'S–XL', '140 mm'],
            ],
          },
        },
        {
          heading: 'Semi-rigide ou tout-suspendu ?',
          paragraphs: [
            'Les quatre semi-rigides, de 26,3 à 28,6 kg, sont un peu plus légers que les deux tout-suspendus (28,3 et 29,2 kg) et coûtent moins : le moins cher, le Cube Reaction Hybrid Pro 800 FE, est à env. CHF 3’125. Un semi-rigide ne suspend que l’avant et convient aux chemins forestiers, aux excursions et au trajet domicile-travail. Le Stereo suspend aussi l’arrière et offre plus de confort et d’adhérence sur les sentiers accidentés.',
          ],
        },
        {
          heading: 'L’alternative : cadre diamant en taille S',
          paragraphs: [
            'Beaucoup de cyclistes choisissent un VTT électrique à cadre diamant en petite taille, car le choix est bien plus large. 78 des 130 modèles à cadre diamant existent en taille S, d’env. CHF 2’390 à CHF 13’000, pour un prix médian d’env. CHF 5’515. 30 d’entre eux coûtent CHF 5’000 au plus, 14 pèsent 22 kg au plus. La plupart sont des tout-suspendus (67), plus 11 semi-rigides.',
            'Côté marques, Cube et Haibike mènent avec 26 modèles chacun en taille S, suivis de Scott (15), Trek (7), Giant (3) et Thömus (1). Le plus léger est le Cube AMS Hybrid ONE44 C:68X SLT 400X, 16,8 kg (env. CHF 7’354) ; le moins cher des légers est l’AMS Hybrid ONE44 C:62 Pro 400X, 18,1 kg, à env. CHF 3’861.',
          ],
          table: {
            caption: 'VTT électriques pour cyclistes : cadre bas ou cadre diamant en taille S',
            head: ['Option', 'Modèles', 'Prix (CHF)', 'Remarque'],
            rows: [
              ['Cadre bas, semi-rigide', '4', 'env. 3’125–4’199', '26,3–28,6 kg, 800 Wh'],
              ['Cadre bas, tout-suspendu', '2', 'env. 4’044–4’504', '28,3–29,2 kg, 800 Wh'],
              ['Cadre diamant dès la taille S', '78', 'env. 2’390–13’000', 'prix médian env. 5’515'],
              ['Cadre diamant en S jusqu’à 22 kg', '14', 'dès env. 3’861', 'modèle le plus léger : 16,8 kg'],
            ],
          },
        },
        {
          heading: 'Taille et position',
          paragraphs: [
            'La taille et l’entrejambe sont déterminantes. Le Cube Reaction existe en S à XXL, le Stereo en S à XL, le Scott Aspect eRIDE 900 Wave en S à L. Entre deux tailles, choisissez en terrain plutôt la plus petite pour plus de contrôle, et pour les excursions la plus grande pour plus de confort. Le tableau du fabricant est le meilleur point de départ ; en cas de doute, écrivez-nous via Demander conseil.',
          ],
        },
        {
          heading: 'Commander un VTT électrique dame',
          paragraphs: [
            ORDER.fr,
            'Si vous avez déjà un modèle en tête, demandez une offre gratuite : vous nous indiquez le modèle et votre taille, nous répondons par une offre sans engagement, avec le prix en crypto.',
          ],
        },
      ],
      it: [
        {
          heading: 'Mountain bike elettriche donna a catalogo: 6 modelli a telaio basso',
          paragraphs: [
            'Una mountain bike elettrica donna ha un passaggio basso invece del tubo orizzontale: si sale e si scende senza alzare la gamba sopra la ruota posteriore, anche con i bagagli o in pendenza. Il termine descrive la forma del telaio; questi modelli vanno bene per chiunque voglia un passaggio basso. Il nostro catalogo conta 6 mountain bike elettriche a telaio basso, tutte nuove e a magazzino: 4 hardtail e 2 full, tutte con telaio in alluminio, Bosch Performance Line CX e batteria da 800 Wh.',
            'I prezzi vanno da ca. CHF 3’125 a CHF 4’504, il prezzo mediano è di ca. CHF 4’044. I prezzi Cube sono convertiti dal prezzo del produttore in euro e segnati «ca.»; tutti e sei i modelli hanno freni a disco Shimano idraulici.',
          ],
          table: {
            caption: 'Mountain bike elettriche a telaio basso: tipo, prezzo, peso, taglie ed escursione della forcella',
            head: ['Modello', 'Tipo', 'Prezzo (CHF)', 'Peso (kg)', 'Taglie', 'Escursione forcella'],
            rows: [
              ['Cube Reaction Hybrid Pro 800 FE', 'Hardtail', 'ca. 3’125', '26,8', 'S–XXL', '120 mm'],
              ['Cube Reaction Hybrid Race 800 FE', 'Hardtail', 'ca. 3’585', '26,4', 'S–XXL', '120 mm'],
              ['Cube Reaction Hybrid SLX 800 FE', 'Hardtail', 'ca. 4’044', '26,3', 'S–XXL', '120 mm'],
              ['Scott Aspect eRIDE 900 Wave', 'Hardtail', '4’199', '28,6', 'S–L', 'n/d'],
              ['Cube Stereo Hybrid ONE22 SLX 800 FE', 'Full', 'ca. 4’044', '28,3', 'S–XL', '120 mm'],
              ['Cube Stereo Hybrid ONE44 SLX 800 FE', 'Full', 'ca. 4’504', '29,2', 'S–XL', '140 mm'],
            ],
          },
        },
        {
          heading: 'Hardtail o full?',
          paragraphs: [
            'Le quattro hardtail, con 26,3–28,6 kg, sono un po’ più leggere delle due full (28,3 e 29,2 kg) e costano meno: la più economica, la Cube Reaction Hybrid Pro 800 FE, è a ca. CHF 3’125. Una hardtail ha la sospensione solo davanti e va bene per strade forestali, escursioni e tragitto casa-lavoro. La Stereo ha la sospensione anche dietro e offre più comfort e aderenza sui sentieri accidentati.',
          ],
        },
        {
          heading: 'L’alternativa: telaio diamante in taglia S',
          paragraphs: [
            'Molte cicliste scelgono una mountain bike elettrica a telaio diamante in taglia piccola, perché la scelta è molto più ampia. 78 dei 130 modelli a telaio diamante esistono in taglia S, da ca. CHF 2’390 a CHF 13’000, con un prezzo mediano di ca. CHF 5’515. 30 di questi costano al massimo CHF 5’000, 14 pesano al massimo 22 kg. La maggior parte sono full (67), più 11 hardtail.',
            'Tra le marche guidano Cube e Haibike con 26 modelli ciascuna in taglia S, seguite da Scott (15), Trek (7), Giant (3) e Thömus (1). La più leggera è la Cube AMS Hybrid ONE44 C:68X SLT 400X, 16,8 kg (ca. CHF 7’354); la più economica tra le leggere è la AMS Hybrid ONE44 C:62 Pro 400X, 18,1 kg, a ca. CHF 3’861.',
          ],
          table: {
            caption: 'Mountain bike elettriche per ciclisti: telaio basso o telaio diamante in taglia S',
            head: ['Opzione', 'Modelli', 'Prezzo (CHF)', 'Nota'],
            rows: [
              ['Telaio basso, hardtail', '4', 'ca. 3’125–4’199', '26,3–28,6 kg, 800 Wh'],
              ['Telaio basso, full', '2', 'ca. 4’044–4’504', '28,3–29,2 kg, 800 Wh'],
              ['Telaio diamante da taglia S', '78', 'ca. 2’390–13’000', 'prezzo mediano ca. 5’515'],
              ['Telaio diamante in S fino a 22 kg', '14', 'da ca. 3’861', 'modello più leggero: 16,8 kg'],
            ],
          },
        },
        {
          heading: 'Taglia e posizione',
          paragraphs: [
            'Contano altezza e lunghezza della gamba. La Cube Reaction esiste da S a XXL, la Stereo da S a XL, la Scott Aspect eRIDE 900 Wave da S a L. Se siete tra due taglie, scegliete in fuoristrada la più piccola per più controllo, per le escursioni la più grande per più comfort. La tabella del produttore è il miglior punto di partenza; se avete dubbi, scriveteci tramite Richiedi consulenza.',
          ],
        },
        {
          heading: 'Ordinare una mountain bike elettrica donna',
          paragraphs: [
            ORDER.it,
            'Se avete già un modello in mente, richiedete un’offerta gratuita: ci indicate modello e altezza, rispondiamo con un’offerta senza impegno, incluso il prezzo in crypto.',
          ],
        },
      ],
    },
    faq: {
      de: [
        { q: 'Gibt es Damen E-Mountainbikes im Katalog?', a: 'Ja, 6 neue E-Mountainbikes mit Tiefeinstieg: 4 Hardtails und 2 Fullys von Cube und Scott, ca. CHF 3’125 bis CHF 4’504, alle mit 800 Wh und Bosch CX.' },
        { q: 'Was kostet das günstigste Damen E-Mountainbike?', a: 'Das Cube Reaction Hybrid Pro 800 FE kostet ca. CHF 3’125 (Hardtail, 26,8 kg). Das günstigste Fully ist das Cube Stereo Hybrid ONE22 SLX 800 FE für ca. CHF 4’044.' },
        { q: 'Gibt es leichte E-Mountainbikes in kleiner Grösse?', a: 'Ja, 14 Modelle mit Diamantrahmen in Grösse S wiegen höchstens 22 kg. Das leichteste, das Cube AMS Hybrid ONE44 C:68X SLT 400X, wiegt 16,8 kg und kostet ca. CHF 7’354.' },
        { q: 'Hardtail oder Fully für Damen?', a: 'Das Hardtail ist leichter und günstiger und passt zu Forstwegen und Touren; das Fully bietet mehr Komfort auf ruppigen Trails. Beide Bauarten gibt es mit Tiefeinstieg.' },
        PAY.de,
      ],
      fr: [
        { q: 'Y a-t-il des VTT électriques dame au catalogue ?', a: 'Oui, 6 VTT électriques neufs à cadre bas : 4 semi-rigides et 2 tout-suspendus de Cube et Scott, d’env. CHF 3’125 à CHF 4’504, tous avec 800 Wh et Bosch CX.' },
        { q: 'Quel est le VTT électrique dame le moins cher ?', a: 'Le Cube Reaction Hybrid Pro 800 FE coûte env. CHF 3’125 (semi-rigide, 26,8 kg). Le tout-suspendu le moins cher est le Cube Stereo Hybrid ONE22 SLX 800 FE, à env. CHF 4’044.' },
        { q: 'Existe-t-il des VTT électriques légers en petite taille ?', a: 'Oui, 14 modèles à cadre diamant en taille S pèsent 22 kg au plus. Le plus léger, le Cube AMS Hybrid ONE44 C:68X SLT 400X, pèse 16,8 kg et coûte env. CHF 7’354.' },
        { q: 'Semi-rigide ou tout-suspendu pour une cycliste ?', a: 'Le semi-rigide est plus léger et moins cher, adapté aux chemins forestiers et aux excursions ; le tout-suspendu offre plus de confort sur les sentiers accidentés. Les deux existent à cadre bas.' },
        PAY.fr,
      ],
      it: [
        { q: 'Ci sono mountain bike elettriche donna a catalogo?', a: 'Sì, 6 mountain bike elettriche nuove a telaio basso: 4 hardtail e 2 full di Cube e Scott, da ca. CHF 3’125 a CHF 4’504, tutte con 800 Wh e Bosch CX.' },
        { q: 'Quanto costa la mountain bike elettrica donna più economica?', a: 'La Cube Reaction Hybrid Pro 800 FE costa ca. CHF 3’125 (hardtail, 26,8 kg). La full più economica è la Cube Stereo Hybrid ONE22 SLX 800 FE a ca. CHF 4’044.' },
        { q: 'Esistono mountain bike elettriche leggere in taglia piccola?', a: 'Sì, 14 modelli a telaio diamante in taglia S pesano al massimo 22 kg. La più leggera, la Cube AMS Hybrid ONE44 C:68X SLT 400X, pesa 16,8 kg e costa ca. CHF 7’354.' },
        { q: 'Hardtail o full per una ciclista?', a: 'La hardtail è più leggera ed economica, adatta a strade forestali ed escursioni; la full offre più comfort sui sentieri accidentati. Entrambe esistono a telaio basso.' },
        PAY.it,
      ],
    },
  },
];
