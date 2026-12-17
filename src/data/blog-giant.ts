import type { BlogPost } from './blog';
import { ORDER, PAY } from './blog-sales-more';

/**
 * Brand buying guide: Giant (9 models: 8 E-Mountainbikes and 1 E-Rennvelo). The Swiss Giant page shows no price, so every
 * CHF figure is the manufacturer's euro list price converted at the ECB rate of 2026-10-30 (0.9194) for the cheapest
 * variant, shown as "ca.". Weight is known only for the three Talon models; frame sizes only for Talon and Defy. The
 * Stance price is for the E+ 2 (625 Wh, 85 Nm); the 800 Wh / 100 Nm figures belong to E+ 0 and E+ 1. The Defy page gives
 * 75 Nm in its table and 30 Nm in its text; both are stated. No delivery-time, warranty or return promise is made.
 */
export const GIANT_POSTS: BlogPost[] = [
  {
    id: 'giant-e-bike-kaufen',
    slug: { de: 'giant-e-bike-kaufen', fr: 'acheter-velo-electrique-giant', it: 'acquistare-e-bike-giant' },
    title: {
      de: 'Giant E-Bike kaufen: Reign, Trance, Stance, Fathom, Talon',
      fr: 'Acheter un vélo électrique Giant : Reign, Trance, Talon',
      it: 'Acquistare una e-bike Giant: Reign, Trance, Stance, Talon',
    },
    excerpt: {
      de: '9 neue Giant E-Bikes ab Lager: Reign, Trance, Stance, Fathom, Talon und Defy im Vergleich, mit Preisen in CHF, Motor, Akku und Gratis Offerte.',
      fr: '9 vélos électriques Giant neufs en stock : Reign, Trance, Stance, Fathom, Talon et Defy comparés, avec prix en CHF, moteur, batterie et offre gratuite.',
      it: '9 e-bike Giant nuove a magazzino: Reign, Trance, Stance, Fathom, Talon e Defy a confronto, con prezzi in CHF, motore, batteria e offerta gratuita.',
    },
    publishedDate: '2026-12-17',
    readMinutes: 6,
    related: {
      brandId: 'giant',
      readNext: 'e-bike-marken-vergleich',
      imageSlugs: ['giant-trance-advanced-e-2027', 'giant-reign-advanced-e-2027', 'giant-defy-advanced-e-elite'],
      modelSlugs: ['giant-talon-e-2027', 'giant-fathom-e-2027', 'giant-stance-e-2027', 'giant-reign-advanced-e-2026'],
    },
    body: {
      de: [
        {
          heading: 'Giant E-Bikes bei uns: 9 Modelle, alle neu und aus eigenem Lager',
          paragraphs: [
            'Wer ein Giant E-Bike kaufen will, findet bei uns 9 Modelle des taiwanesischen Herstellers: 8 E-Mountainbikes (4 Fullys und 4 Hardtails) und ein E-Rennvelo. Die Preise reichen von ca. CHF 2’390 bis ca. CHF 6’436, der mittlere Preis liegt bei ca. CHF 3’678. Auf der Schweizer Herstellerseite zeigt Giant keinen CHF-Preis; wir rechnen deshalb den Euro-Listenpreis des Herstellers (Stand 30. Oktober 2026) zum EZB-Kurs um und kennzeichnen jeden Preis mit ca. Er gilt für die günstigste Ausstattungsvariante; höhere Varianten wie E+ 1 oder E+ 0 kosten mehr.',
            'Alle Modelle haben einen Giant-SyncDrive-Motor, vier davon erreichen 100 Nm oder mehr. Fünf Modelle stammen aus dem Modelljahr 2027, vier aus dem Modelljahr 2026: Reign Advanced E+, Talon E+, Talon E+ EX und Defy Advanced E+ Elite. Gewichtsangaben gibt es nur für die drei Talon; wir vergleichen bei den anderen Modellen Motor, Akku, Federweg und Preis.',
          ],
          table: {
            caption: 'Alle Giant E-Bikes im Katalog: Modelljahr, Bauart, Preis, Akku und Drehmoment',
            head: ['Modell', 'Jahr', 'Bauart', 'Preis (CHF)', 'Akku', 'Drehmoment'],
            rows: [
              ['Talon E+', '2027', 'E-Hardtail', 'ca. 2’390', '430 Wh', '85 Nm'],
              ['Talon E+', '2026', 'E-Hardtail', 'ca. 2’390', '430 Wh', '75 Nm'],
              ['Talon E+ EX', '2026', 'E-Hardtail', 'ca. 2’527', '430 Wh', '75 Nm'],
              ['Fathom E+', '2027', 'E-Hardtail', 'ca. 2’758', '800 Wh', '100 Nm'],
              ['Stance E+', '2027', 'E-Fully', 'ca. 3’678', '625–800 Wh', '85–100 Nm'],
              ['Trance Advanced E+', '2027', 'E-Fully', 'ca. 5’516', '840 Wh', '120 Nm'],
              ['Reign Advanced E+', '2026', 'E-Fully', 'ca. 5’975', '560 Wh', '90 Nm'],
              ['Defy Advanced E+ Elite', '2026', 'E-Rennvelo', 'ca. 5’976', '400 Wh', '75 Nm'],
              ['Reign Advanced E+', '2027', 'E-Fully', 'ca. 6’436', '560 Wh', '100 Nm'],
            ],
          },
        },
        {
          heading: 'Giant E-Mountainbike: Reign, Trance, Stance, Fathom und Talon',
          paragraphs: [
            'Das Reign Advanced E+ ist das Enduro-E-MTB der Marke: 180 mm Federweg an der Gabel (Fox 38 oder RockShox Zeb), SyncDrive Pro3X mit 100 Nm im Modelljahr 2027 und 560 Wh. Das Trance Advanced E+ ist der Carbon-Trail-Fully mit 160 mm Federweg, dem stärksten Motor des Sortiments (SyncDrive Pro 4, 120 Nm) und dem grössten Akku mit 840 Wh. Für Reign und Trance (2027) gibt es optional einen 280-Wh-Zusatzakku.',
            'Das Stance E+ ist der Aluminium-Trail-Fully mit 150 mm Gabel und rund 140 mm Federweg hinten. Der Einstiegspreis von ca. CHF 3’678 gilt für die Variante E+ 2 mit SyncDrive Sport3 (85 Nm, 625 Wh); die Varianten E+ 0 und E+ 1 haben 100 Nm und 800 Wh. Bei den Hardtails kostet das Fathom E+ ca. CHF 2’758 und bringt 800 Wh, 100 Nm und eine 130-mm-Gabel mit 29-Zoll-Rädern; das Talon E+ ist mit ca. CHF 2’390 der Einstieg.',
          ],
          table: {
            caption: 'Giant SyncDrive Motoren im Katalog: Drehmoment und zugehörige Modelle',
            head: ['Motor', 'Drehmoment', 'Modelle'],
            rows: [
              ['SyncDrive Pro 4', '120 Nm', 'Trance Advanced E+ (2027)'],
              ['SyncDrive Pro3X', '100 Nm', 'Reign Advanced E+ (2027), Fathom E+, Stance E+ 0 und E+ 1'],
              ['SyncDrive Pro3', '90 Nm', 'Reign Advanced E+ (2026)'],
              ['SyncDrive Sport 3', '85 Nm', 'Talon E+ (2027), Stance E+ 2'],
              ['SyncDrive Sport 2 (Yamaha)', '75 Nm', 'Talon E+ und Talon E+ EX (2026)'],
              ['SyncDrive Move Plus', '75 Nm', 'Defy Advanced E+ Elite'],
            ],
          },
        },
        {
          heading: 'Talon und Reign: was sich zwischen 2026 und 2027 geändert hat',
          paragraphs: [
            'Talon und Reign gibt es in zwei Modelljahren. Beim Talon E+ bleibt der Einstiegspreis bei ca. CHF 2’390, der Motor wechselt von Sport 2 mit 75 Nm auf Sport 3 mit 85 Nm. Beim Reign Advanced E+ steigt das Drehmoment von 90 auf 100 Nm, der Preis von ca. CHF 5’975 auf ca. CHF 6’436. Der Akku ist bei beiden gleich gross. Wer das Vorjahresmodell wählt, spart beim Reign rund CHF 460.',
            'Das Talon E+ wiegt laut Hersteller 21,7 kg (2027) und 21,9 kg (2026), jeweils in Grösse M; es gibt es in S, M, L und XL. Beim Talon E+ EX nennt die Spezifikation 24,2 kg, der Herstellertext 21,7 kg ohne Gepäckträger. Für Talon und Defy gibt es optional einen 200-Wh-Zusatzakku. Alle Giant Modelle sehen Sie im Katalog.',
          ],
          table: {
            caption: 'Giant Modelljahr 2026 und 2027 im Vergleich: Motor, Drehmoment, Akku und Preis',
            head: ['Modell', 'Modelljahr 2026', 'Modelljahr 2027'],
            rows: [
              ['Talon E+', 'Sport 2 (Yamaha), 75 Nm, 430 Wh, 21,9 kg, ca. CHF 2’390', 'Sport 3, 85 Nm, 430 Wh, 21,7 kg, ca. CHF 2’390'],
              ['Reign Advanced E+', 'Pro3, 90 Nm, 560 Wh, ca. CHF 5’975', 'Pro3X, 100 Nm, 560 Wh, ca. CHF 6’436'],
            ],
          },
        },
        {
          heading: 'Giant Defy Advanced E+ Elite: das E-Rennvelo',
          paragraphs: [
            'Das Defy Advanced E+ Elite ist das einzige Giant ohne Federung: ein Carbon-Rennvelo mit Endurance-Geometrie, Nabenmotor SyncDrive Move Plus und 400 Wh für ca. CHF 5’976. Es hat die elektronische SRAM-Rival-AXS-Schaltung mit 12 Gängen, hydraulische Scheibenbremsen und 700x32-Reifen. Die Herstellerseite nennt in der Tabelle 75 Nm, im Text 30 Nm; wir geben deshalb beide Werte an. Das Defy gibt es in S, M, ML, L und XL. Wer Strasse und Schotter verbinden will, findet weitere Modelle bei den Gravel E-Bikes.',
          ],
        },
        {
          heading: 'Akku und Preis pro Wh: wo Sie am meisten Akku bekommen',
          paragraphs: [
            'Beim Preis pro Wattstunde liegt das Fathom E+ klar vorn: ca. CHF 2’758 für 800 Wh sind ca. CHF 3,45 pro Wh. Das Talon E+ kommt auf ca. CHF 5,56, das Stance E+ in der Variante E+ 2 (625 Wh) auf ca. CHF 5,88. Die Reign-Modelle sind mit 560 Wh und Enduro-Ausstattung deutlich teurer pro Wh; dafür bieten sie 180 mm Federweg. Alle Preise sind umgerechnet und gelten für die günstigste Variante.',
          ],
          table: {
            caption: 'Giant E-Mountainbikes: Preis pro Wattstunde (günstigste Variante)',
            head: ['Modell', 'Preis (CHF)', 'Akku', 'CHF pro Wh'],
            rows: [
              ['Fathom E+ (2027)', 'ca. 2’758', '800 Wh', 'ca. 3,45'],
              ['Talon E+ (2027)', 'ca. 2’390', '430 Wh', 'ca. 5,56'],
              ['Stance E+ 2 (2027)', 'ca. 3’678', '625 Wh', 'ca. 5,88'],
              ['Trance Advanced E+ (2027)', 'ca. 5’516', '840 Wh', 'ca. 6,57'],
              ['Reign Advanced E+ (2026)', 'ca. 5’975', '560 Wh', 'ca. 10,67'],
              ['Reign Advanced E+ (2027)', 'ca. 6’436', '560 Wh', 'ca. 11,49'],
            ],
          },
        },
        {
          heading: 'Welches Giant E-Bike passt zu Ihnen?',
          paragraphs: [
            'Die Tabelle ordnet den Einsatz dem passenden Modell zu. Für den Alltag auf Asphalt sind Trekking E-Bikes und City E-Bikes besser geeignet; Giant ist in unserem Katalog nur mit E-Mountainbikes und einem E-Rennvelo vertreten. Die Rahmengrösse richtet sich nach Körpergrösse und Schrittlänge; die Grössentabelle des Herstellers ist der beste Ausgangspunkt. Wenn Sie unsicher sind, schreiben Sie uns über Beratung anfragen.',
          ],
          table: {
            caption: 'Giant E-Bike nach Einsatz: passendes Modell und Kennzahlen',
            head: ['Einsatz', 'Modell', 'Kennzahlen'],
            rows: [
              ['Günstiger Einstieg ins E-Mountainbike', 'Talon E+', 'ca. CHF 2’390, 430 Wh, 21,7 kg'],
              ['Viel Akku fürs Geld', 'Fathom E+', 'ca. CHF 2’758, 800 Wh, 100 Nm'],
              ['Trails und Touren', 'Stance E+', 'ab ca. CHF 3’678, 150 mm Gabel'],
              ['Kraftvoll mit grossem Akku', 'Trance Advanced E+', 'ca. CHF 5’516, 840 Wh, 120 Nm'],
              ['Enduro und Bergabfahrten', 'Reign Advanced E+', 'ab ca. CHF 5’975, 180 mm Gabel'],
              ['Sportlich auf der Strasse', 'Defy Advanced E+ Elite', 'ca. CHF 5’976, 400 Wh, SRAM Rival AXS'],
            ],
          },
        },
        {
          heading: 'Giant E-Bike bestellen',
          paragraphs: [
            ORDER.de,
            'Wenn Sie ein bestimmtes Modell oder eine höhere Ausstattungsvariante im Auge haben, fordern Sie eine Gratis Offerte an: Sie nennen uns Modell, Variante und Körpergrösse, wir antworten mit einem unverbindlichen Angebot inklusive Krypto-Preis.',
          ],
        },
      ],
      fr: [
        {
          heading: 'Vélos électriques Giant chez nous : 9 modèles, tous neufs et en stock',
          paragraphs: [
            'Pour acheter un vélo électrique Giant, vous trouvez chez nous 9 modèles du fabricant taïwanais : 8 VTT électriques (4 tout-suspendus et 4 semi-rigides) et un vélo de route électrique. Les prix vont d’env. CHF 2’390 à env. CHF 6’436, le prix médian est d’env. CHF 3’678. Sur le site suisse du fabricant, Giant n’affiche pas de prix en CHF ; nous convertissons donc le prix catalogue en euros du fabricant (état au 30 octobre 2026) au taux de la BCE et marquons chaque prix « env. ». Il vaut pour la variante d’équipement la moins chère ; les variantes supérieures comme E+ 1 ou E+ 0 coûtent plus.',
            'Tous les modèles ont un moteur Giant SyncDrive, dont quatre atteignent 100 Nm ou plus. Cinq modèles sont du millésime 2027, quatre du millésime 2026 : Reign Advanced E+, Talon E+, Talon E+ EX et Defy Advanced E+ Elite. Le poids n’est indiqué que pour les trois Talon ; pour les autres modèles, nous comparons moteur, batterie, débattement et prix.',
          ],
          table: {
            caption: 'Tous les vélos électriques Giant du catalogue : millésime, type, prix, batterie et couple',
            head: ['Modèle', 'Année', 'Type', 'Prix (CHF)', 'Batterie', 'Couple'],
            rows: [
              ['Talon E+', '2027', 'Semi-rigide', 'env. 2’390', '430 Wh', '85 Nm'],
              ['Talon E+', '2026', 'Semi-rigide', 'env. 2’390', '430 Wh', '75 Nm'],
              ['Talon E+ EX', '2026', 'Semi-rigide', 'env. 2’527', '430 Wh', '75 Nm'],
              ['Fathom E+', '2027', 'Semi-rigide', 'env. 2’758', '800 Wh', '100 Nm'],
              ['Stance E+', '2027', 'Tout-suspendu', 'env. 3’678', '625–800 Wh', '85–100 Nm'],
              ['Trance Advanced E+', '2027', 'Tout-suspendu', 'env. 5’516', '840 Wh', '120 Nm'],
              ['Reign Advanced E+', '2026', 'Tout-suspendu', 'env. 5’975', '560 Wh', '90 Nm'],
              ['Defy Advanced E+ Elite', '2026', 'Vélo de route', 'env. 5’976', '400 Wh', '75 Nm'],
              ['Reign Advanced E+', '2027', 'Tout-suspendu', 'env. 6’436', '560 Wh', '100 Nm'],
            ],
          },
        },
        {
          heading: 'VTT électrique Giant : Reign, Trance, Stance, Fathom et Talon',
          paragraphs: [
            'Le Reign Advanced E+ est le VTT électrique d’enduro de la marque : 180 mm de débattement à la fourche (Fox 38 ou RockShox Zeb), SyncDrive Pro3X avec 100 Nm au millésime 2027 et 560 Wh. Le Trance Advanced E+ est le tout-suspendu carbone de sentier avec 160 mm de débattement, le moteur le plus puissant de la gamme (SyncDrive Pro 4, 120 Nm) et la plus grande batterie avec 840 Wh. Pour Reign et Trance (2027), une batterie supplémentaire de 280 Wh est disponible en option.',
            'Le Stance E+ est le tout-suspendu aluminium de sentier avec fourche de 150 mm et environ 140 mm de débattement à l’arrière. Le prix d’entrée d’env. CHF 3’678 vaut pour la variante E+ 2 avec SyncDrive Sport3 (85 Nm, 625 Wh) ; les variantes E+ 0 et E+ 1 ont 100 Nm et 800 Wh. Côté semi-rigides, le Fathom E+ coûte env. CHF 2’758 et offre 800 Wh, 100 Nm et une fourche de 130 mm avec roues de 29 pouces ; le Talon E+ est l’entrée de gamme à env. CHF 2’390.',
          ],
          table: {
            caption: 'Moteurs Giant SyncDrive du catalogue : couple et modèles concernés',
            head: ['Moteur', 'Couple', 'Modèles'],
            rows: [
              ['SyncDrive Pro 4', '120 Nm', 'Trance Advanced E+ (2027)'],
              ['SyncDrive Pro3X', '100 Nm', 'Reign Advanced E+ (2027), Fathom E+, Stance E+ 0 et E+ 1'],
              ['SyncDrive Pro3', '90 Nm', 'Reign Advanced E+ (2026)'],
              ['SyncDrive Sport 3', '85 Nm', 'Talon E+ (2027), Stance E+ 2'],
              ['SyncDrive Sport 2 (Yamaha)', '75 Nm', 'Talon E+ et Talon E+ EX (2026)'],
              ['SyncDrive Move Plus', '75 Nm', 'Defy Advanced E+ Elite'],
            ],
          },
        },
        {
          heading: 'Talon et Reign : ce qui a changé entre 2026 et 2027',
          paragraphs: [
            'Talon et Reign existent en deux millésimes. Pour le Talon E+, le prix d’entrée reste à env. CHF 2’390, le moteur passe de Sport 2 avec 75 Nm à Sport 3 avec 85 Nm. Pour le Reign Advanced E+, le couple passe de 90 à 100 Nm, le prix d’env. CHF 5’975 à env. CHF 6’436. La batterie a la même taille dans les deux cas. Qui choisit le modèle de l’année précédente économise environ CHF 460 sur le Reign.',
            'Le Talon E+ pèse selon le fabricant 21,7 kg (2027) et 21,9 kg (2026), en taille M ; il existe en S, M, L et XL. Pour le Talon E+ EX, la fiche indique 24,2 kg, le texte du fabricant 21,7 kg sans porte-bagages. Pour le Talon et le Defy, une batterie supplémentaire de 200 Wh est disponible en option. Vous voyez tous les modèles Giant dans le catalogue.',
          ],
          table: {
            caption: 'Giant millésimes 2026 et 2027 comparés : moteur, couple, batterie et prix',
            head: ['Modèle', 'Millésime 2026', 'Millésime 2027'],
            rows: [
              ['Talon E+', 'Sport 2 (Yamaha), 75 Nm, 430 Wh, 21,9 kg, env. CHF 2’390', 'Sport 3, 85 Nm, 430 Wh, 21,7 kg, env. CHF 2’390'],
              ['Reign Advanced E+', 'Pro3, 90 Nm, 560 Wh, env. CHF 5’975', 'Pro3X, 100 Nm, 560 Wh, env. CHF 6’436'],
            ],
          },
        },
        {
          heading: 'Giant Defy Advanced E+ Elite : le vélo de route électrique',
          paragraphs: [
            'Le Defy Advanced E+ Elite est le seul Giant sans suspension : un vélo de route carbone à géométrie endurance, avec moteur dans le moyeu SyncDrive Move Plus et 400 Wh, à env. CHF 5’976. Il a le changement de vitesse électronique SRAM Rival AXS à 12 vitesses, des freins à disque hydrauliques et des pneus 700x32. Le site du fabricant indique 75 Nm dans le tableau et 30 Nm dans le texte ; nous donnons donc les deux valeurs. Le Defy existe en S, M, ML, L et XL. Pour relier route et chemin, d’autres modèles figurent parmi les vélos gravel électriques.',
          ],
        },
        {
          heading: 'Batterie et prix par Wh : où obtenir le plus de batterie',
          paragraphs: [
            'Pour le prix par wattheure, le Fathom E+ est nettement en tête : env. CHF 2’758 pour 800 Wh font env. CHF 3,45 par Wh. Le Talon E+ arrive à env. CHF 5,56, le Stance E+ en variante E+ 2 (625 Wh) à env. CHF 5,88. Les Reign sont nettement plus chers par Wh avec 560 Wh et un équipement d’enduro ; en contrepartie, ils offrent 180 mm de débattement. Tous les prix sont convertis et valent pour la variante la moins chère.',
          ],
          table: {
            caption: 'VTT électriques Giant : prix par wattheure (variante la moins chère)',
            head: ['Modèle', 'Prix (CHF)', 'Batterie', 'CHF par Wh'],
            rows: [
              ['Fathom E+ (2027)', 'env. 2’758', '800 Wh', 'env. 3,45'],
              ['Talon E+ (2027)', 'env. 2’390', '430 Wh', 'env. 5,56'],
              ['Stance E+ 2 (2027)', 'env. 3’678', '625 Wh', 'env. 5,88'],
              ['Trance Advanced E+ (2027)', 'env. 5’516', '840 Wh', 'env. 6,57'],
              ['Reign Advanced E+ (2026)', 'env. 5’975', '560 Wh', 'env. 10,67'],
              ['Reign Advanced E+ (2027)', 'env. 6’436', '560 Wh', 'env. 11,49'],
            ],
          },
        },
        {
          heading: 'Quel vélo électrique Giant vous convient ?',
          paragraphs: [
            'Le tableau associe l’usage au modèle qui convient. Pour le quotidien sur route, les vélos de trekking électriques et les vélos de ville électriques conviennent mieux ; Giant n’est présent dans notre catalogue qu’avec des VTT électriques et un vélo de route électrique. La taille du cadre dépend de votre taille et de votre entrejambe ; le tableau du fabricant est le meilleur point de départ. En cas de doute, écrivez-nous via Demander conseil.',
          ],
          table: {
            caption: 'Vélo électrique Giant selon l’usage : modèle adapté et chiffres clés',
            head: ['Usage', 'Modèle', 'Chiffres clés'],
            rows: [
              ['Entrée de gamme en VTT électrique', 'Talon E+', 'env. CHF 2’390, 430 Wh, 21,7 kg'],
              ['Beaucoup de batterie pour le prix', 'Fathom E+', 'env. CHF 2’758, 800 Wh, 100 Nm'],
              ['Sentiers et excursions', 'Stance E+', 'dès env. CHF 3’678, fourche de 150 mm'],
              ['Puissant avec grande batterie', 'Trance Advanced E+', 'env. CHF 5’516, 840 Wh, 120 Nm'],
              ['Enduro et descentes', 'Reign Advanced E+', 'dès env. CHF 5’975, fourche de 180 mm'],
              ['Sportif sur route', 'Defy Advanced E+ Elite', 'env. CHF 5’976, 400 Wh, SRAM Rival AXS'],
            ],
          },
        },
        {
          heading: 'Commander un vélo électrique Giant',
          paragraphs: [
            ORDER.fr,
            'Si vous avez déjà un modèle ou une variante d’équipement supérieure en tête, demandez une offre gratuite : vous nous indiquez le modèle, la variante et votre taille, nous répondons par une offre sans engagement, avec le prix en crypto.',
          ],
        },
      ],
      it: [
        {
          heading: 'Le e-bike Giant da noi: 9 modelli, tutti nuovi e a magazzino',
          paragraphs: [
            'Per acquistare una e-bike Giant trovate da noi 9 modelli del produttore taiwanese: 8 mountain bike elettriche (4 full e 4 hardtail) e una bici da corsa elettrica. I prezzi vanno da ca. CHF 2’390 a ca. CHF 6’436, il prezzo mediano è di ca. CHF 3’678. Sul sito svizzero del produttore Giant non mostra prezzi in CHF; convertiamo quindi il prezzo di listino in euro del produttore (stato al 30 ottobre 2026) al cambio della BCE e contrassegniamo ogni prezzo con ca. Vale per la variante di allestimento più economica; le varianti superiori come E+ 1 o E+ 0 costano di più.',
            'Tutti i modelli hanno un motore Giant SyncDrive, quattro dei quali raggiungono 100 Nm o più. Cinque modelli sono del modello 2027, quattro del modello 2026: Reign Advanced E+, Talon E+, Talon E+ EX e Defy Advanced E+ Elite. I dati sul peso esistono solo per i tre Talon; per gli altri modelli confrontiamo motore, batteria, escursione e prezzo.',
          ],
          table: {
            caption: 'Tutte le e-bike Giant a catalogo: anno, tipo, prezzo, batteria e coppia',
            head: ['Modello', 'Anno', 'Tipo', 'Prezzo (CHF)', 'Batteria', 'Coppia'],
            rows: [
              ['Talon E+', '2027', 'Hardtail', 'ca. 2’390', '430 Wh', '85 Nm'],
              ['Talon E+', '2026', 'Hardtail', 'ca. 2’390', '430 Wh', '75 Nm'],
              ['Talon E+ EX', '2026', 'Hardtail', 'ca. 2’527', '430 Wh', '75 Nm'],
              ['Fathom E+', '2027', 'Hardtail', 'ca. 2’758', '800 Wh', '100 Nm'],
              ['Stance E+', '2027', 'Full', 'ca. 3’678', '625–800 Wh', '85–100 Nm'],
              ['Trance Advanced E+', '2027', 'Full', 'ca. 5’516', '840 Wh', '120 Nm'],
              ['Reign Advanced E+', '2026', 'Full', 'ca. 5’975', '560 Wh', '90 Nm'],
              ['Defy Advanced E+ Elite', '2026', 'Bici da corsa', 'ca. 5’976', '400 Wh', '75 Nm'],
              ['Reign Advanced E+', '2027', 'Full', 'ca. 6’436', '560 Wh', '100 Nm'],
            ],
          },
        },
        {
          heading: 'Mountain bike elettrica Giant: Reign, Trance, Stance, Fathom e Talon',
          paragraphs: [
            'La Reign Advanced E+ è la mountain bike elettrica da enduro del marchio: 180 mm di escursione alla forcella (Fox 38 o RockShox Zeb), SyncDrive Pro3X con 100 Nm nel modello 2027 e 560 Wh. La Trance Advanced E+ è la full in carbonio da sentiero con 160 mm di escursione, il motore più potente della gamma (SyncDrive Pro 4, 120 Nm) e la batteria più grande con 840 Wh. Per Reign e Trance (2027) è disponibile a richiesta una batteria supplementare da 280 Wh.',
            'La Stance E+ è la full in alluminio da sentiero con forcella da 150 mm e circa 140 mm di escursione dietro. Il prezzo d’ingresso di ca. CHF 3’678 vale per la variante E+ 2 con SyncDrive Sport3 (85 Nm, 625 Wh); le varianti E+ 0 ed E+ 1 hanno 100 Nm e 800 Wh. Tra le hardtail la Fathom E+ costa ca. CHF 2’758 e offre 800 Wh, 100 Nm e una forcella da 130 mm con ruote da 29 pollici; la Talon E+ è l’ingresso a ca. CHF 2’390.',
          ],
          table: {
            caption: 'Motori Giant SyncDrive a catalogo: coppia e modelli interessati',
            head: ['Motore', 'Coppia', 'Modelli'],
            rows: [
              ['SyncDrive Pro 4', '120 Nm', 'Trance Advanced E+ (2027)'],
              ['SyncDrive Pro3X', '100 Nm', 'Reign Advanced E+ (2027), Fathom E+, Stance E+ 0 ed E+ 1'],
              ['SyncDrive Pro3', '90 Nm', 'Reign Advanced E+ (2026)'],
              ['SyncDrive Sport 3', '85 Nm', 'Talon E+ (2027), Stance E+ 2'],
              ['SyncDrive Sport 2 (Yamaha)', '75 Nm', 'Talon E+ e Talon E+ EX (2026)'],
              ['SyncDrive Move Plus', '75 Nm', 'Defy Advanced E+ Elite'],
            ],
          },
        },
        {
          heading: 'Talon e Reign: cosa è cambiato tra 2026 e 2027',
          paragraphs: [
            'Talon e Reign esistono in due modelli annuali. Per la Talon E+ il prezzo d’ingresso resta a ca. CHF 2’390, il motore passa da Sport 2 con 75 Nm a Sport 3 con 85 Nm. Per la Reign Advanced E+ la coppia sale da 90 a 100 Nm, il prezzo da ca. CHF 5’975 a ca. CHF 6’436. La batteria ha la stessa capacità. Chi sceglie il modello dell’anno precedente risparmia circa CHF 460 sulla Reign.',
            'La Talon E+ pesa secondo il produttore 21,7 kg (2027) e 21,9 kg (2026), in taglia M; esiste in S, M, L e XL. Per la Talon E+ EX la scheda indica 24,2 kg, il testo del produttore 21,7 kg senza portapacchi. Per Talon e Defy è disponibile a richiesta una batteria supplementare da 200 Wh. Tutti i modelli Giant sono visibili nel catalogo.',
          ],
          table: {
            caption: 'Giant modelli 2026 e 2027 a confronto: motore, coppia, batteria e prezzo',
            head: ['Modello', 'Modello 2026', 'Modello 2027'],
            rows: [
              ['Talon E+', 'Sport 2 (Yamaha), 75 Nm, 430 Wh, 21,9 kg, ca. CHF 2’390', 'Sport 3, 85 Nm, 430 Wh, 21,7 kg, ca. CHF 2’390'],
              ['Reign Advanced E+', 'Pro3, 90 Nm, 560 Wh, ca. CHF 5’975', 'Pro3X, 100 Nm, 560 Wh, ca. CHF 6’436'],
            ],
          },
        },
        {
          heading: 'Giant Defy Advanced E+ Elite: la bici da corsa elettrica',
          paragraphs: [
            'La Defy Advanced E+ Elite è l’unica Giant senza sospensioni: una bici da corsa in carbonio con geometria endurance, motore nel mozzo SyncDrive Move Plus e 400 Wh a ca. CHF 5’976. Ha il cambio elettronico SRAM Rival AXS a 12 velocità, freni a disco idraulici e pneumatici 700x32. Il sito del produttore indica 75 Nm nella tabella e 30 Nm nel testo; riportiamo quindi entrambi i valori. La Defy esiste in S, M, ML, L e XL. Chi vuole unire strada e sterrato trova altri modelli tra le biciclette elettriche gravel.',
          ],
        },
        {
          heading: 'Batteria e prezzo per Wh: dove si ottiene più batteria',
          paragraphs: [
            'Per il prezzo per wattora la Fathom E+ è nettamente in testa: ca. CHF 2’758 per 800 Wh fanno ca. CHF 3,45 per Wh. La Talon E+ arriva a ca. CHF 5,56, la Stance E+ nella variante E+ 2 (625 Wh) a ca. CHF 5,88. Le Reign sono molto più care per Wh con 560 Wh e dotazione da enduro; in cambio offrono 180 mm di escursione. Tutti i prezzi sono convertiti e valgono per la variante più economica.',
          ],
          table: {
            caption: 'Mountain bike elettriche Giant: prezzo per wattora (variante più economica)',
            head: ['Modello', 'Prezzo (CHF)', 'Batteria', 'CHF per Wh'],
            rows: [
              ['Fathom E+ (2027)', 'ca. 2’758', '800 Wh', 'ca. 3,45'],
              ['Talon E+ (2027)', 'ca. 2’390', '430 Wh', 'ca. 5,56'],
              ['Stance E+ 2 (2027)', 'ca. 3’678', '625 Wh', 'ca. 5,88'],
              ['Trance Advanced E+ (2027)', 'ca. 5’516', '840 Wh', 'ca. 6,57'],
              ['Reign Advanced E+ (2026)', 'ca. 5’975', '560 Wh', 'ca. 10,67'],
              ['Reign Advanced E+ (2027)', 'ca. 6’436', '560 Wh', 'ca. 11,49'],
            ],
          },
        },
        {
          heading: 'Quale e-bike Giant fa per voi?',
          paragraphs: [
            'La tabella abbina l’uso al modello adatto. Per il quotidiano su asfalto sono più adatte le E-Bike Trekking e le E-Bike City; Giant è presente nel nostro catalogo solo con mountain bike elettriche e una bici da corsa elettrica. La taglia del telaio dipende da altezza e lunghezza della gamba; la tabella del produttore è il miglior punto di partenza. Se avete dubbi, scriveteci tramite Richiedi consulenza.',
          ],
          table: {
            caption: 'E-bike Giant in base all’uso: modello adatto e dati chiave',
            head: ['Uso', 'Modello', 'Dati chiave'],
            rows: [
              ['Ingresso alla mountain bike elettrica', 'Talon E+', 'ca. CHF 2’390, 430 Wh, 21,7 kg'],
              ['Molta batteria per il prezzo', 'Fathom E+', 'ca. CHF 2’758, 800 Wh, 100 Nm'],
              ['Sentieri ed escursioni', 'Stance E+', 'da ca. CHF 3’678, forcella da 150 mm'],
              ['Potente con batteria grande', 'Trance Advanced E+', 'ca. CHF 5’516, 840 Wh, 120 Nm'],
              ['Enduro e discese', 'Reign Advanced E+', 'da ca. CHF 5’975, forcella da 180 mm'],
              ['Sportiva su strada', 'Defy Advanced E+ Elite', 'ca. CHF 5’976, 400 Wh, SRAM Rival AXS'],
            ],
          },
        },
        {
          heading: 'Ordinare una e-bike Giant',
          paragraphs: [
            ORDER.it,
            'Se avete già in mente un modello o una variante di allestimento superiore, richiedete un’offerta gratuita: ci indicate modello, variante e altezza, rispondiamo con un’offerta senza impegno, incluso il prezzo in crypto.',
          ],
        },
      ],
    },
    faq: {
      de: [
        { q: 'Wie viele Giant E-Bikes gibt es im Katalog?', a: '9 Modelle, alle neu: 8 E-Mountainbikes (4 Fullys, 4 Hardtails) und 1 E-Rennvelo, von ca. CHF 2’390 bis ca. CHF 6’436.' },
        { q: 'Was kostet das günstigste Giant E-Bike?', a: 'Das Talon E+ kostet ab ca. CHF 2’390 (430 Wh, 21,7 kg im Modelljahr 2027). Das günstigste Modell mit grossem Akku ist das Fathom E+ für ca. CHF 2’758 (800 Wh, 100 Nm).' },
        { q: 'Warum steht bei den Giant-Preisen «ca.»?', a: 'Giant zeigt auf der Schweizer Seite keinen CHF-Preis. Wir rechnen den Euro-Listenpreis (Stand 30. Oktober 2026) zum EZB-Kurs um; der Preis gilt für die günstigste Ausstattungsvariante.' },
        { q: 'Welches Giant E-Bike hat den stärksten Motor?', a: 'Das Trance Advanced E+ (2027) mit SyncDrive Pro 4: 120 Nm und 840-Wh-Akku, ab ca. CHF 5’516.' },
        PAY.de,
      ],
      fr: [
        { q: 'Combien de vélos électriques Giant y a-t-il au catalogue ?', a: '9 modèles neufs : 8 VTT électriques (4 tout-suspendus, 4 semi-rigides) et 1 vélo de route électrique, d’env. CHF 2’390 à env. CHF 6’436.' },
        { q: 'Quel est le vélo électrique Giant le moins cher ?', a: 'Le Talon E+ coûte dès env. CHF 2’390 (430 Wh, 21,7 kg au millésime 2027). Le modèle le moins cher avec grande batterie est le Fathom E+, à env. CHF 2’758 (800 Wh, 100 Nm).' },
        { q: 'Pourquoi les prix Giant sont-ils marqués « env. » ?', a: 'Giant n’affiche pas de prix en CHF sur son site suisse. Nous convertissons le prix catalogue en euros (état au 30 octobre 2026) au taux de la BCE ; le prix vaut pour la variante d’équipement la moins chère.' },
        { q: 'Quel vélo électrique Giant a le moteur le plus puissant ?', a: 'Le Trance Advanced E+ (2027) avec SyncDrive Pro 4 : 120 Nm et batterie de 840 Wh, dès env. CHF 5’516.' },
        PAY.fr,
      ],
      it: [
        { q: 'Quante e-bike Giant ci sono a catalogo?', a: '9 modelli nuovi: 8 mountain bike elettriche (4 full, 4 hardtail) e 1 bici da corsa elettrica, da ca. CHF 2’390 a ca. CHF 6’436.' },
        { q: 'Quanto costa la e-bike Giant più economica?', a: 'La Talon E+ costa da ca. CHF 2’390 (430 Wh, 21,7 kg nel modello 2027). Il modello più economico con batteria grande è la Fathom E+ a ca. CHF 2’758 (800 Wh, 100 Nm).' },
        { q: 'Perché i prezzi Giant sono indicati con «ca.»?', a: 'Giant non mostra prezzi in CHF sul sito svizzero. Convertiamo il prezzo di listino in euro (stato al 30 ottobre 2026) al cambio della BCE; il prezzo vale per la variante di allestimento più economica.' },
        { q: 'Quale e-bike Giant ha il motore più potente?', a: 'La Trance Advanced E+ (2027) con SyncDrive Pro 4: 120 Nm e batteria da 840 Wh, da ca. CHF 5’516.' },
        PAY.it,
      ],
    },
  },
];
