import type { BlogPost } from './blog';
import { ORDER, PAY } from './blog-sales-more';

/**
 * Brand buying guide: Cannondale (27 models, exact CHF prices from the Swiss manufacturer page, retrieved 2026-10-31).
 * Every figure comes from the catalogue. The catalogue has no weight and no frame-size data for these models, so none is
 * claimed; torque is stated only where the data sheet gives it (Habit Neo 60 Nm, Moterra SL 85 Nm, FlyingV and Tesoro Neo
 * Carbon 60 Nm). No delivery-time, warranty or return promise is made.
 */
export const CANNONDALE_POSTS: BlogPost[] = [
  {
    id: 'cannondale-e-bike-kaufen',
    slug: { de: 'cannondale-e-bike-kaufen', fr: 'acheter-velo-electrique-cannondale', it: 'acquistare-e-bike-cannondale' },
    title: {
      de: 'Cannondale E-Bike kaufen: Moterra, Mavaro, Tesoro, Habit',
      fr: 'Acheter un vélo électrique Cannondale : Moterra, Mavaro',
      it: 'Acquistare una e-bike Cannondale: Moterra, Mavaro, Tesoro',
    },
    excerpt: {
      de: '27 neue Cannondale E-Bikes ab Lager: Moterra, Habit, Mavaro, FlyingV, Tesoro und Cargo im Vergleich, mit Preisen in CHF, Akku und Gratis Offerte.',
      fr: '27 vélos électriques Cannondale neufs en stock : Moterra, Habit, Mavaro, FlyingV, Tesoro et cargo comparés, avec prix en CHF, batterie et offre gratuite.',
      it: '27 e-bike Cannondale nuove a magazzino: Moterra, Habit, Mavaro, FlyingV, Tesoro e cargo a confronto, con prezzi in CHF, batteria e offerta gratuita.',
    },
    publishedDate: '2026-12-10',
    readMinutes: 6,
    related: {
      brandId: 'cannondale',
      readNext: 'e-bike-marken-vergleich',
      imageSlugs: ['cannondale-moterra-neo-2', 'cannondale-flyingv-2', 'cannondale-tesoro-neo-1'],
      modelSlugs: ['cannondale-tesoro-neo-3', 'cannondale-mavaro-neo-2', 'cannondale-moterra-neo-eq', 'cannondale-moterra-sl-2'],
    },
    body: {
      de: [
        {
          heading: 'Cannondale E-Bikes bei uns: 27 Modelle in vier Kategorien',
          paragraphs: [
            'Wer ein Cannondale E-Bike kaufen will, findet bei uns 27 Modelle der amerikanischen Marke, alle neu und aus eigenem Lager: 14 E-Mountainbikes, 6 City E-Bikes, 4 Cargo E-Bikes und 3 Trekking E-Bikes. Die CHF-Preise stammen von der Schweizer Herstellerseite (Stand 31. Oktober 2026) und reichen von CHF 3’799 bis CHF 13’999; der mittlere Preis liegt bei CHF 5’299. 13 Modelle kosten höchstens CHF 5’000, 2 mindestens CHF 10’000.',
            'Beim Antrieb dominiert Bosch mit 20 Modellen: 12 mit Performance Line CX, 3 mit SX, 4 mit Cargo Line und 1 mit Performance Line. Dazu kommen 4 Moterra SL mit Shimano EP801 und 3 Habit Neo mit dem leichten Fazua Ride 60. 13 Modelle haben einen Carbonrahmen. Gewichtsangaben liegen für diese Modelle nicht vor; wir vergleichen deshalb Preis, Akku, Antrieb und Ausstattung.',
          ],
          table: {
            caption: 'Cannondale E-Bikes nach Kategorie: Anzahl, Preis, Akku, Antrieb und Rahmen',
            head: ['Kategorie', 'Modelle', 'Preis (CHF)', 'Akku', 'Antrieb', 'Rahmen'],
            rows: [
              ['E-Mountainbike', '14', '3’999–13’999', '480–800 Wh', 'Bosch CX 7, Shimano EP801 4, Fazua 3', 'Carbon 10, Aluminium 4'],
              ['City E-Bike', '6', '3’999–5’499', '400–800 Wh', 'Bosch CX 3, Bosch SX 3', 'Carbon 3, Aluminium 3'],
              ['Trekking E-Bike', '3', '3’799–5’899', '625–800 Wh', 'Bosch CX 2, Performance Line 1', 'Aluminium 3'],
              ['Cargo E-Bike', '4', '4’499–5’999', '545–725 Wh', 'Bosch Cargo Line 4', 'Aluminium 4'],
            ],
          },
        },
        {
          heading: 'Cannondale E-Mountainbike: Moterra Neo, Moterra SL und Habit Neo',
          paragraphs: [
            'Die 14 E-Mountainbikes sind die grösste Gruppe. Das Moterra Neo mit Bosch CX gibt es in 7 Ausführungen ab CHF 3’999 (Moterra Neo 4, 600 Wh); die anderen sechs haben 800 Wh. Das Moterra SL setzt auf den Shimano EP801 mit 85 Nm und 601 Wh (4 Modelle, CHF 6’999 bis CHF 13’999), das Habit Neo auf den Fazua Ride 60 mit 60 Nm und 480 Wh (3 Modelle, CHF 6’999 bis CHF 12’499). Das Moterra Neo LT 1 (CHF 7’399) hat laut Datenblatt 170 mm Gabelfederweg und 165 mm am Hinterbau.',
          ],
          table: {
            caption: 'Cannondale E-Mountainbikes: Preis, Akku, Antrieb, Rahmen und Gabel',
            head: ['Modell', 'Preis (CHF)', 'Akku', 'Antrieb', 'Rahmen', 'Gabel'],
            rows: [
              ['Moterra Neo 4', '3’999', '600 Wh', 'Bosch CX', 'Aluminium', '160 mm'],
              ['Moterra Neo 4+', '4’299', '800 Wh', 'Bosch CX', 'Aluminium', '160 mm'],
              ['Moterra Neo 3', '4’799', '800 Wh', 'Bosch CX', 'Aluminium', '160 mm'],
              ['Moterra Neo EQ', '4’999', '800 Wh', 'Bosch CX', 'Aluminium', '150 mm'],
              ['Habit Neo 3', '6’999', '480 Wh', 'Fazua Ride 60', 'Carbon', '150 mm'],
              ['Moterra Neo 2', '6’999', '800 Wh', 'Bosch CX', 'Carbon', '160 mm'],
              ['Moterra SL 2', '6’999', '601 Wh', 'Shimano EP801', 'Carbon', '160 mm'],
              ['Moterra Neo LT 1', '7’399', '800 Wh', 'Bosch CX', 'Carbon', '170 mm'],
              ['Moterra SL 1 (C65195U)', '8’499', '601 Wh', 'Shimano EP801', 'Carbon', '160 mm'],
              ['Moterra Neo 1', '8’799', '800 Wh', 'Bosch CX', 'Carbon', '160 mm'],
              ['Moterra SL 1 (C65104U)', '8’999', '601 Wh', 'Shimano EP801', 'Carbon', '160 mm'],
              ['Habit Neo 2', '8’999', '480 Wh', 'Fazua Ride 60', 'Carbon', '150 mm'],
              ['Habit Neo 1', '12’499', '480 Wh', 'Fazua Ride 60', 'Carbon', '150 mm'],
              ['Moterra SL LAB71 (C65054U)', '13’999', '601 Wh', 'Shimano EP801', 'Carbon', '160 mm'],
            ],
          },
        },
        {
          heading: 'Cannondale City E-Bike: Mavaro, FlyingV und Tesoro Neo Carbon',
          paragraphs: [
            'Das Mavaro ist das Alltagsrad mit grossem Akku: Das Mavaro Neo 2 hat 750 Wh (CHF 4’299), das Mavaro 2 600 Wh (CHF 4’999) und das Mavaro 1 800 Wh mit stufenloser Enviolo-Nabe (CHF 5’499). Alle drei haben Bosch CX, eine Cannondale-HeadShok-Gabel mit 50 mm Federweg und den Gates-CDX-Riemen. Das FlyingV mit Carbonrahmen und Bosch SX (60 Nm, 400 Wh) kostet CHF 4’299 (FlyingV 2) und CHF 4’799 (FlyingV 1 mit elektronischer Nexus-Schaltung); das Tesoro Neo Carbon 3 mit Bosch SX kostet CHF 3’999.',
          ],
          table: {
            caption: 'Cannondale City E-Bikes: Preis, Akku, Antrieb, Rahmen und Schaltung',
            head: ['Modell', 'Preis (CHF)', 'Akku', 'Antrieb', 'Rahmen', 'Schaltung'],
            rows: [
              ['Tesoro Neo Carbon 3', '3’999', '400 Wh', 'Bosch SX', 'Carbon', 'Shimano CUES, 10-fach'],
              ['FlyingV 2', '4’299', '400 Wh', 'Bosch SX', 'Carbon', 'Nexus Inter-5E, 5-Gang'],
              ['Mavaro Neo 2', '4’299', '750 Wh', 'Bosch CX', 'Aluminium', 'Nexus, 5-Gang'],
              ['FlyingV 1', '4’799', '400 Wh', 'Bosch SX', 'Carbon', 'Nexus Inter-5E Di2, elektronisch'],
              ['Mavaro 2', '4’999', '600 Wh', 'Bosch CX', 'Aluminium', 'Nexus Inter-5E, 5-Gang'],
              ['Mavaro 1', '5’499', '800 Wh', 'Bosch CX', 'Aluminium', 'Enviolo, stufenlos'],
            ],
          },
        },
        {
          heading: 'Tesoro Neo, Cargowagen und Wonderwagen: Trekking und Cargo',
          paragraphs: [
            'Das Tesoro Neo ist das Trekking E-Bike der Marke: Das Tesoro Neo 3+ kostet CHF 3’799 (625 Wh) und ist das günstigste Cannondale im Katalog; das Tesoro Neo 1 hat 800 Wh (CHF 4’999), das Tesoro Neo Automatiq 800 Wh mit automatischer Enviolo-Schaltung (CHF 5’899). Die vier Cargo-Modelle haben alle den Bosch Cargo Line: Das Cargowagen Neo hat einen integrierten Gepäckträger für 80 kg, das Wonderwagen Neo eine wetterfeste Kinderkabine für zwei Kinder.',
          ],
          table: {
            caption: 'Cannondale Trekking und Cargo E-Bikes: Preis, Akku, Antrieb und Besonderheit',
            head: ['Modell', 'Kategorie', 'Preis (CHF)', 'Akku', 'Antrieb', 'Besonderheit'],
            rows: [
              ['Tesoro Neo 3+', 'Trekking', '3’799', '625 Wh', 'Bosch Performance Line', 'Gabel 63 mm'],
              ['Cargowagen Neo 2', 'Cargo', '4’499', '545 Wh', 'Bosch Cargo Line', 'Gepäckträger für 80 kg'],
              ['Tesoro Neo 1', 'Trekking', '4’999', '800 Wh', 'Bosch CX', 'Gabel 100 mm'],
              ['Wonderwagen Neo 2', 'Cargo', '4’999', '545 Wh', 'Bosch Cargo Line', 'Kinderkabine für zwei Kinder'],
              ['Cargowagen Neo 1', 'Cargo', '5’299', '725 Wh', 'Bosch Cargo Line', 'Enviolo Pro, stufenlos'],
              ['Tesoro Neo Automatiq', 'Trekking', '5’899', '800 Wh', 'Bosch CX', 'Enviolo mit Automatiq'],
              ['Wonderwagen Neo 1', 'Cargo', '5’999', '725 Wh', 'Bosch Cargo Line', 'Kinderkabine, Enviolo Pro'],
            ],
          },
        },
        {
          heading: 'Welches Cannondale E-Bike passt zu Ihnen?',
          paragraphs: [
            'Beim Preis pro Wattstunde liegt das Moterra Neo 4+ vorn: CHF 4’299 für 800 Wh sind CHF 5,37 pro Wh, gefolgt vom Mavaro Neo 2 mit CHF 5,73 und dem Moterra Neo 3 mit CHF 6,00. 9 Modelle haben einen 800-Wh-Akku. Die Rahmengrösse richtet sich nach Körpergrösse und Schrittlänge; die Grössentabelle des Herstellers ist der beste Ausgangspunkt. Wenn Sie unsicher sind, schreiben Sie uns über Beratung anfragen.',
          ],
          table: {
            caption: 'Cannondale E-Bike nach Einsatz: passendes Modell und Kennzahlen',
            head: ['Einsatz', 'Modell', 'Kennzahlen'],
            rows: [
              ['Günstiger Einstieg ins E-Mountainbike', 'Moterra Neo 4', 'CHF 3’999, 600 Wh, Bosch CX'],
              ['Viel Akku im Gelände', 'Moterra Neo 4+', 'CHF 4’299, 800 Wh, Bosch CX'],
              ['Leicht und natürlich', 'Habit Neo 3', 'CHF 6’999, 480 Wh, Fazua, 60 Nm'],
              ['Sportlich mit Shimano EP801', 'Moterra SL 2', 'CHF 6’999, 601 Wh, 85 Nm'],
              ['Pendeln in der Stadt', 'Mavaro Neo 2', 'CHF 4’299, 750 Wh, Bosch CX'],
              ['Leichter Carbon-Pendler', 'FlyingV 2', 'CHF 4’299, 400 Wh, Bosch SX, 60 Nm'],
              ['Touren und Alltag', 'Tesoro Neo 3+', 'CHF 3’799, 625 Wh'],
              ['Familie und Lasten', 'Cargowagen Neo 2', 'CHF 4’499, 545 Wh, Gepäckträger 80 kg'],
            ],
          },
        },
        {
          heading: 'Cannondale E-Bike bestellen',
          paragraphs: [
            ORDER.de,
            'Wenn Sie ein bestimmtes Modell im Auge haben, fordern Sie eine Gratis Offerte an: Sie nennen uns Modell und Körpergrösse, wir antworten mit einem unverbindlichen Angebot inklusive Krypto-Preis.',
          ],
        },
      ],
      fr: [
        {
          heading: 'Vélos électriques Cannondale chez nous : 27 modèles en quatre catégories',
          paragraphs: [
            'Pour acheter un vélo électrique Cannondale, vous trouvez chez nous 27 modèles de la marque américaine, tous neufs et en stock : 14 VTT électriques, 6 vélos de ville électriques, 4 vélos cargo électriques et 3 vélos de trekking électriques. Les prix en CHF proviennent du site suisse du fabricant (état au 31 octobre 2026) et vont de CHF 3’799 à CHF 13’999 ; le prix médian est de CHF 5’299. 13 modèles coûtent CHF 5’000 au plus, 2 au moins CHF 10’000.',
            'Côté moteur, Bosch domine avec 20 modèles : 12 avec Performance Line CX, 3 avec SX, 4 avec Cargo Line et 1 avec Performance Line. S’y ajoutent 4 Moterra SL avec Shimano EP801 et 3 Habit Neo avec le léger Fazua Ride 60. 13 modèles ont un cadre carbone. Les poids ne sont pas disponibles pour ces modèles ; nous comparons donc le prix, la batterie, le moteur et l’équipement.',
          ],
          table: {
            caption: 'Vélos électriques Cannondale par catégorie : nombre, prix, batterie, moteur et cadre',
            head: ['Catégorie', 'Modèles', 'Prix (CHF)', 'Batterie', 'Moteur', 'Cadre'],
            rows: [
              ['VTT électrique', '14', '3’999–13’999', '480–800 Wh', 'Bosch CX 7, Shimano EP801 4, Fazua 3', 'Carbone 10, aluminium 4'],
              ['Vélo de ville électrique', '6', '3’999–5’499', '400–800 Wh', 'Bosch CX 3, Bosch SX 3', 'Carbone 3, aluminium 3'],
              ['Vélo de trekking électrique', '3', '3’799–5’899', '625–800 Wh', 'Bosch CX 2, Performance Line 1', 'Aluminium 3'],
              ['Vélo cargo électrique', '4', '4’499–5’999', '545–725 Wh', 'Bosch Cargo Line 4', 'Aluminium 4'],
            ],
          },
        },
        {
          heading: 'VTT électrique Cannondale : Moterra Neo, Moterra SL et Habit Neo',
          paragraphs: [
            'Les 14 VTT électriques forment le plus grand groupe. Le Moterra Neo avec Bosch CX existe en 7 versions dès CHF 3’999 (Moterra Neo 4, 600 Wh) ; les six autres ont 800 Wh. Le Moterra SL mise sur le Shimano EP801 avec 85 Nm et 601 Wh (4 modèles, de CHF 6’999 à CHF 13’999), le Habit Neo sur le Fazua Ride 60 avec 60 Nm et 480 Wh (3 modèles, de CHF 6’999 à CHF 12’499). Le Moterra Neo LT 1 (CHF 7’399) a selon la fiche technique 170 mm de débattement à la fourche et 165 mm à l’arrière.',
          ],
          table: {
            caption: 'VTT électriques Cannondale : prix, batterie, moteur, cadre et fourche',
            head: ['Modèle', 'Prix (CHF)', 'Batterie', 'Moteur', 'Cadre', 'Fourche'],
            rows: [
              ['Moterra Neo 4', '3’999', '600 Wh', 'Bosch CX', 'Aluminium', '160 mm'],
              ['Moterra Neo 4+', '4’299', '800 Wh', 'Bosch CX', 'Aluminium', '160 mm'],
              ['Moterra Neo 3', '4’799', '800 Wh', 'Bosch CX', 'Aluminium', '160 mm'],
              ['Moterra Neo EQ', '4’999', '800 Wh', 'Bosch CX', 'Aluminium', '150 mm'],
              ['Habit Neo 3', '6’999', '480 Wh', 'Fazua Ride 60', 'Carbone', '150 mm'],
              ['Moterra Neo 2', '6’999', '800 Wh', 'Bosch CX', 'Carbone', '160 mm'],
              ['Moterra SL 2', '6’999', '601 Wh', 'Shimano EP801', 'Carbone', '160 mm'],
              ['Moterra Neo LT 1', '7’399', '800 Wh', 'Bosch CX', 'Carbone', '170 mm'],
              ['Moterra SL 1 (C65195U)', '8’499', '601 Wh', 'Shimano EP801', 'Carbone', '160 mm'],
              ['Moterra Neo 1', '8’799', '800 Wh', 'Bosch CX', 'Carbone', '160 mm'],
              ['Moterra SL 1 (C65104U)', '8’999', '601 Wh', 'Shimano EP801', 'Carbone', '160 mm'],
              ['Habit Neo 2', '8’999', '480 Wh', 'Fazua Ride 60', 'Carbone', '150 mm'],
              ['Habit Neo 1', '12’499', '480 Wh', 'Fazua Ride 60', 'Carbone', '150 mm'],
              ['Moterra SL LAB71 (C65054U)', '13’999', '601 Wh', 'Shimano EP801', 'Carbone', '160 mm'],
            ],
          },
        },
        {
          heading: 'Vélo de ville électrique Cannondale : Mavaro, FlyingV et Tesoro Neo Carbon',
          paragraphs: [
            'Le Mavaro est le vélo du quotidien avec grande batterie : le Mavaro Neo 2 a 750 Wh (CHF 4’299), le Mavaro 2 600 Wh (CHF 4’999) et le Mavaro 1 800 Wh avec moyeu continu Enviolo (CHF 5’499). Tous trois ont le Bosch CX, une fourche Cannondale HeadShok de 50 mm de débattement et la courroie Gates CDX. Le FlyingV avec cadre carbone et Bosch SX (60 Nm, 400 Wh) coûte CHF 4’299 (FlyingV 2) et CHF 4’799 (FlyingV 1, avec changement de vitesse Nexus électronique) ; le Tesoro Neo Carbon 3 avec Bosch SX coûte CHF 3’999.',
          ],
          table: {
            caption: 'Vélos de ville électriques Cannondale : prix, batterie, moteur, cadre et transmission',
            head: ['Modèle', 'Prix (CHF)', 'Batterie', 'Moteur', 'Cadre', 'Transmission'],
            rows: [
              ['Tesoro Neo Carbon 3', '3’999', '400 Wh', 'Bosch SX', 'Carbone', 'Shimano CUES, 10 vitesses'],
              ['FlyingV 2', '4’299', '400 Wh', 'Bosch SX', 'Carbone', 'Nexus Inter-5E, 5 vitesses'],
              ['Mavaro Neo 2', '4’299', '750 Wh', 'Bosch CX', 'Aluminium', 'Nexus, 5 vitesses'],
              ['FlyingV 1', '4’799', '400 Wh', 'Bosch SX', 'Carbone', 'Nexus Inter-5E Di2, électronique'],
              ['Mavaro 2', '4’999', '600 Wh', 'Bosch CX', 'Aluminium', 'Nexus Inter-5E, 5 vitesses'],
              ['Mavaro 1', '5’499', '800 Wh', 'Bosch CX', 'Aluminium', 'Enviolo, continu'],
            ],
          },
        },
        {
          heading: 'Tesoro Neo, Cargowagen et Wonderwagen : trekking et cargo',
          paragraphs: [
            'Le Tesoro Neo est le vélo de trekking de la marque : le Tesoro Neo 3+ coûte CHF 3’799 (625 Wh) et c’est le Cannondale le moins cher du catalogue ; le Tesoro Neo 1 a 800 Wh (CHF 4’999), le Tesoro Neo Automatiq 800 Wh avec changement de vitesse Enviolo automatique (CHF 5’899). Les quatre modèles cargo ont tous le Bosch Cargo Line : le Cargowagen Neo a un porte-bagages intégré pour 80 kg, le Wonderwagen Neo une cabine pour deux enfants résistante aux intempéries.',
          ],
          table: {
            caption: 'Vélos de trekking et cargo électriques Cannondale : prix, batterie, moteur et particularité',
            head: ['Modèle', 'Catégorie', 'Prix (CHF)', 'Batterie', 'Moteur', 'Particularité'],
            rows: [
              ['Tesoro Neo 3+', 'Trekking', '3’799', '625 Wh', 'Bosch Performance Line', 'Fourche 63 mm'],
              ['Cargowagen Neo 2', 'Cargo', '4’499', '545 Wh', 'Bosch Cargo Line', 'Porte-bagages 80 kg'],
              ['Tesoro Neo 1', 'Trekking', '4’999', '800 Wh', 'Bosch CX', 'Fourche 100 mm'],
              ['Wonderwagen Neo 2', 'Cargo', '4’999', '545 Wh', 'Bosch Cargo Line', 'Cabine pour deux enfants'],
              ['Cargowagen Neo 1', 'Cargo', '5’299', '725 Wh', 'Bosch Cargo Line', 'Enviolo Pro, continu'],
              ['Tesoro Neo Automatiq', 'Trekking', '5’899', '800 Wh', 'Bosch CX', 'Enviolo avec Automatiq'],
              ['Wonderwagen Neo 1', 'Cargo', '5’999', '725 Wh', 'Bosch Cargo Line', 'Cabine enfants, Enviolo Pro'],
            ],
          },
        },
        {
          heading: 'Quel vélo électrique Cannondale vous convient ?',
          paragraphs: [
            'Pour le prix par wattheure, le Moterra Neo 4+ est en tête : CHF 4’299 pour 800 Wh font CHF 5,37 par Wh, devant le Mavaro Neo 2 à CHF 5,73 et le Moterra Neo 3 à CHF 6,00. 9 modèles ont une batterie de 800 Wh. La taille du cadre dépend de votre taille et de votre entrejambe ; le tableau du fabricant est le meilleur point de départ. En cas de doute, écrivez-nous via Demander conseil.',
          ],
          table: {
            caption: 'Vélo électrique Cannondale selon l’usage : modèle adapté et chiffres clés',
            head: ['Usage', 'Modèle', 'Chiffres clés'],
            rows: [
              ['Entrée de gamme en VTT électrique', 'Moterra Neo 4', 'CHF 3’999, 600 Wh, Bosch CX'],
              ['Beaucoup de batterie en terrain', 'Moterra Neo 4+', 'CHF 4’299, 800 Wh, Bosch CX'],
              ['Léger et naturel', 'Habit Neo 3', 'CHF 6’999, 480 Wh, Fazua, 60 Nm'],
              ['Sportif avec Shimano EP801', 'Moterra SL 2', 'CHF 6’999, 601 Wh, 85 Nm'],
              ['Pendulaire en ville', 'Mavaro Neo 2', 'CHF 4’299, 750 Wh, Bosch CX'],
              ['Pendulaire carbone léger', 'FlyingV 2', 'CHF 4’299, 400 Wh, Bosch SX, 60 Nm'],
              ['Excursions et quotidien', 'Tesoro Neo 3+', 'CHF 3’799, 625 Wh'],
              ['Famille et charges', 'Cargowagen Neo 2', 'CHF 4’499, 545 Wh, porte-bagages 80 kg'],
            ],
          },
        },
        {
          heading: 'Commander un vélo électrique Cannondale',
          paragraphs: [
            ORDER.fr,
            'Si vous avez déjà un modèle en tête, demandez une offre gratuite : vous nous indiquez le modèle et votre taille, nous répondons par une offre sans engagement, avec le prix en crypto.',
          ],
        },
      ],
      it: [
        {
          heading: 'Le e-bike Cannondale da noi: 27 modelli in quattro categorie',
          paragraphs: [
            'Per acquistare una e-bike Cannondale trovate da noi 27 modelli del marchio americano, tutti nuovi e a magazzino: 14 mountain bike elettriche, 6 e-bike city, 4 e-bike cargo e 3 e-bike trekking. I prezzi in CHF provengono dal sito svizzero del produttore (stato al 31 ottobre 2026) e vanno da CHF 3’799 a CHF 13’999; il prezzo mediano è di CHF 5’299. 13 modelli costano al massimo CHF 5’000, 2 almeno CHF 10’000.',
            'Per il motore domina Bosch con 20 modelli: 12 con Performance Line CX, 3 con SX, 4 con Cargo Line e 1 con Performance Line. A questi si aggiungono 4 Moterra SL con Shimano EP801 e 3 Habit Neo con il leggero Fazua Ride 60. 13 modelli hanno il telaio in carbonio. Per questi modelli non sono disponibili dati sul peso; confrontiamo quindi prezzo, batteria, motore e dotazione.',
          ],
          table: {
            caption: 'E-bike Cannondale per categoria: numero, prezzo, batteria, motore e telaio',
            head: ['Categoria', 'Modelli', 'Prezzo (CHF)', 'Batteria', 'Motore', 'Telaio'],
            rows: [
              ['Mountain bike elettrica', '14', '3’999–13’999', '480–800 Wh', 'Bosch CX 7, Shimano EP801 4, Fazua 3', 'Carbonio 10, alluminio 4'],
              ['E-bike city', '6', '3’999–5’499', '400–800 Wh', 'Bosch CX 3, Bosch SX 3', 'Carbonio 3, alluminio 3'],
              ['E-bike trekking', '3', '3’799–5’899', '625–800 Wh', 'Bosch CX 2, Performance Line 1', 'Alluminio 3'],
              ['E-bike cargo', '4', '4’499–5’999', '545–725 Wh', 'Bosch Cargo Line 4', 'Alluminio 4'],
            ],
          },
        },
        {
          heading: 'Mountain bike elettrica Cannondale: Moterra Neo, Moterra SL e Habit Neo',
          paragraphs: [
            'Le 14 mountain bike elettriche sono il gruppo più grande. La Moterra Neo con Bosch CX esiste in 7 versioni da CHF 3’999 (Moterra Neo 4, 600 Wh); le altre sei hanno 800 Wh. La Moterra SL punta sullo Shimano EP801 con 85 Nm e 601 Wh (4 modelli, da CHF 6’999 a CHF 13’999), la Habit Neo sul Fazua Ride 60 con 60 Nm e 480 Wh (3 modelli, da CHF 6’999 a CHF 12’499). La Moterra Neo LT 1 (CHF 7’399) ha secondo la scheda tecnica 170 mm di escursione alla forcella e 165 mm dietro.',
          ],
          table: {
            caption: 'Mountain bike elettriche Cannondale: prezzo, batteria, motore, telaio e forcella',
            head: ['Modello', 'Prezzo (CHF)', 'Batteria', 'Motore', 'Telaio', 'Forcella'],
            rows: [
              ['Moterra Neo 4', '3’999', '600 Wh', 'Bosch CX', 'Alluminio', '160 mm'],
              ['Moterra Neo 4+', '4’299', '800 Wh', 'Bosch CX', 'Alluminio', '160 mm'],
              ['Moterra Neo 3', '4’799', '800 Wh', 'Bosch CX', 'Alluminio', '160 mm'],
              ['Moterra Neo EQ', '4’999', '800 Wh', 'Bosch CX', 'Alluminio', '150 mm'],
              ['Habit Neo 3', '6’999', '480 Wh', 'Fazua Ride 60', 'Carbonio', '150 mm'],
              ['Moterra Neo 2', '6’999', '800 Wh', 'Bosch CX', 'Carbonio', '160 mm'],
              ['Moterra SL 2', '6’999', '601 Wh', 'Shimano EP801', 'Carbonio', '160 mm'],
              ['Moterra Neo LT 1', '7’399', '800 Wh', 'Bosch CX', 'Carbonio', '170 mm'],
              ['Moterra SL 1 (C65195U)', '8’499', '601 Wh', 'Shimano EP801', 'Carbonio', '160 mm'],
              ['Moterra Neo 1', '8’799', '800 Wh', 'Bosch CX', 'Carbonio', '160 mm'],
              ['Moterra SL 1 (C65104U)', '8’999', '601 Wh', 'Shimano EP801', 'Carbonio', '160 mm'],
              ['Habit Neo 2', '8’999', '480 Wh', 'Fazua Ride 60', 'Carbonio', '150 mm'],
              ['Habit Neo 1', '12’499', '480 Wh', 'Fazua Ride 60', 'Carbonio', '150 mm'],
              ['Moterra SL LAB71 (C65054U)', '13’999', '601 Wh', 'Shimano EP801', 'Carbonio', '160 mm'],
            ],
          },
        },
        {
          heading: 'E-bike city Cannondale: Mavaro, FlyingV e Tesoro Neo Carbon',
          paragraphs: [
            'La Mavaro è la bici di tutti i giorni con batteria grande: la Mavaro Neo 2 ha 750 Wh (CHF 4’299), la Mavaro 2 600 Wh (CHF 4’999) e la Mavaro 1 800 Wh con mozzo continuo Enviolo (CHF 5’499). Tutte e tre hanno il Bosch CX, una forcella Cannondale HeadShok con 50 mm di escursione e la cinghia Gates CDX. La FlyingV con telaio in carbonio e Bosch SX (60 Nm, 400 Wh) costa CHF 4’299 (FlyingV 2) e CHF 4’799 (FlyingV 1, con cambio Nexus elettronico); la Tesoro Neo Carbon 3 con Bosch SX costa CHF 3’999.',
          ],
          table: {
            caption: 'E-bike city Cannondale: prezzo, batteria, motore, telaio e trasmissione',
            head: ['Modello', 'Prezzo (CHF)', 'Batteria', 'Motore', 'Telaio', 'Trasmissione'],
            rows: [
              ['Tesoro Neo Carbon 3', '3’999', '400 Wh', 'Bosch SX', 'Carbonio', 'Shimano CUES, 10 velocità'],
              ['FlyingV 2', '4’299', '400 Wh', 'Bosch SX', 'Carbonio', 'Nexus Inter-5E, 5 velocità'],
              ['Mavaro Neo 2', '4’299', '750 Wh', 'Bosch CX', 'Alluminio', 'Nexus, 5 velocità'],
              ['FlyingV 1', '4’799', '400 Wh', 'Bosch SX', 'Carbonio', 'Nexus Inter-5E Di2, elettronico'],
              ['Mavaro 2', '4’999', '600 Wh', 'Bosch CX', 'Alluminio', 'Nexus Inter-5E, 5 velocità'],
              ['Mavaro 1', '5’499', '800 Wh', 'Bosch CX', 'Alluminio', 'Enviolo, continuo'],
            ],
          },
        },
        {
          heading: 'Tesoro Neo, Cargowagen e Wonderwagen: trekking e cargo',
          paragraphs: [
            'La Tesoro Neo è la e-bike trekking del marchio: la Tesoro Neo 3+ costa CHF 3’799 (625 Wh) ed è la Cannondale più economica del catalogo; la Tesoro Neo 1 ha 800 Wh (CHF 4’999), la Tesoro Neo Automatiq 800 Wh con cambio Enviolo automatico (CHF 5’899). I quattro modelli cargo hanno tutti il Bosch Cargo Line: la Cargowagen Neo ha un portapacchi integrato per 80 kg, la Wonderwagen Neo una cabina resistente alle intemperie per due bambini.',
          ],
          table: {
            caption: 'E-bike trekking e cargo Cannondale: prezzo, batteria, motore e particolarità',
            head: ['Modello', 'Categoria', 'Prezzo (CHF)', 'Batteria', 'Motore', 'Particolarità'],
            rows: [
              ['Tesoro Neo 3+', 'Trekking', '3’799', '625 Wh', 'Bosch Performance Line', 'Forcella 63 mm'],
              ['Cargowagen Neo 2', 'Cargo', '4’499', '545 Wh', 'Bosch Cargo Line', 'Portapacchi 80 kg'],
              ['Tesoro Neo 1', 'Trekking', '4’999', '800 Wh', 'Bosch CX', 'Forcella 100 mm'],
              ['Wonderwagen Neo 2', 'Cargo', '4’999', '545 Wh', 'Bosch Cargo Line', 'Cabina per due bambini'],
              ['Cargowagen Neo 1', 'Cargo', '5’299', '725 Wh', 'Bosch Cargo Line', 'Enviolo Pro, continuo'],
              ['Tesoro Neo Automatiq', 'Trekking', '5’899', '800 Wh', 'Bosch CX', 'Enviolo con Automatiq'],
              ['Wonderwagen Neo 1', 'Cargo', '5’999', '725 Wh', 'Bosch Cargo Line', 'Cabina bambini, Enviolo Pro'],
            ],
          },
        },
        {
          heading: 'Quale e-bike Cannondale fa per voi?',
          paragraphs: [
            'Per il prezzo per wattora è in testa la Moterra Neo 4+: CHF 4’299 per 800 Wh fanno CHF 5,37 per Wh, davanti alla Mavaro Neo 2 con CHF 5,73 e alla Moterra Neo 3 con CHF 6,00. 9 modelli hanno una batteria da 800 Wh. La taglia del telaio dipende da altezza e lunghezza della gamba; la tabella del produttore è il miglior punto di partenza. Se avete dubbi, scriveteci tramite Richiedi consulenza.',
          ],
          table: {
            caption: 'E-bike Cannondale in base all’uso: modello adatto e dati chiave',
            head: ['Uso', 'Modello', 'Dati chiave'],
            rows: [
              ['Ingresso alla mountain bike elettrica', 'Moterra Neo 4', 'CHF 3’999, 600 Wh, Bosch CX'],
              ['Molta batteria in fuoristrada', 'Moterra Neo 4+', 'CHF 4’299, 800 Wh, Bosch CX'],
              ['Leggera e naturale', 'Habit Neo 3', 'CHF 6’999, 480 Wh, Fazua, 60 Nm'],
              ['Sportiva con Shimano EP801', 'Moterra SL 2', 'CHF 6’999, 601 Wh, 85 Nm'],
              ['Pendolarismo in città', 'Mavaro Neo 2', 'CHF 4’299, 750 Wh, Bosch CX'],
              ['Pendolare leggero in carbonio', 'FlyingV 2', 'CHF 4’299, 400 Wh, Bosch SX, 60 Nm'],
              ['Escursioni e quotidiano', 'Tesoro Neo 3+', 'CHF 3’799, 625 Wh'],
              ['Famiglia e carichi', 'Cargowagen Neo 2', 'CHF 4’499, 545 Wh, portapacchi 80 kg'],
            ],
          },
        },
        {
          heading: 'Ordinare una e-bike Cannondale',
          paragraphs: [
            ORDER.it,
            'Se avete già un modello in mente, richiedete un’offerta gratuita: ci indicate modello e altezza, rispondiamo con un’offerta senza impegno, incluso il prezzo in crypto.',
          ],
        },
      ],
    },
    faq: {
      de: [
        { q: 'Wie viele Cannondale E-Bikes gibt es im Katalog?', a: '27 Modelle, alle neu: 14 E-Mountainbikes, 6 City, 4 Cargo und 3 Trekking, von CHF 3’799 bis CHF 13’999.' },
        { q: 'Was kostet das günstigste Cannondale E-Bike?', a: 'Das Tesoro Neo 3+ (Trekking, 625 Wh) kostet CHF 3’799. Das günstigste E-Mountainbike ist das Moterra Neo 4 für CHF 3’999 (600 Wh, Bosch CX).' },
        { q: 'Welchen Antrieb haben Cannondale E-Bikes?', a: '20 Modelle haben einen Bosch-Antrieb, 4 (Moterra SL) den Shimano EP801 und 3 (Habit Neo) den Fazua Ride 60.' },
        { q: 'Welches Cannondale E-Bike hat den grössten Akku?', a: '9 Modelle haben 800 Wh, darunter das Moterra Neo 4+ (CHF 4’299), das Tesoro Neo 1 (CHF 4’999) und das Mavaro 1 (CHF 5’499).' },
        PAY.de,
      ],
      fr: [
        { q: 'Combien de vélos électriques Cannondale y a-t-il au catalogue ?', a: '27 modèles neufs : 14 VTT électriques, 6 ville, 4 cargo et 3 trekking, de CHF 3’799 à CHF 13’999.' },
        { q: 'Quel est le vélo électrique Cannondale le moins cher ?', a: 'Le Tesoro Neo 3+ (trekking, 625 Wh) coûte CHF 3’799. Le VTT électrique le moins cher est le Moterra Neo 4, à CHF 3’999 (600 Wh, Bosch CX).' },
        { q: 'Quel moteur équipe les vélos électriques Cannondale ?', a: '20 modèles ont un moteur Bosch, 4 (Moterra SL) le Shimano EP801 et 3 (Habit Neo) le Fazua Ride 60.' },
        { q: 'Quel vélo électrique Cannondale a la plus grande batterie ?', a: '9 modèles ont 800 Wh, dont le Moterra Neo 4+ (CHF 4’299), le Tesoro Neo 1 (CHF 4’999) et le Mavaro 1 (CHF 5’499).' },
        PAY.fr,
      ],
      it: [
        { q: 'Quante e-bike Cannondale ci sono a catalogo?', a: '27 modelli nuovi: 14 mountain bike elettriche, 6 city, 4 cargo e 3 trekking, da CHF 3’799 a CHF 13’999.' },
        { q: 'Quanto costa la e-bike Cannondale più economica?', a: 'La Tesoro Neo 3+ (trekking, 625 Wh) costa CHF 3’799. La mountain bike elettrica più economica è la Moterra Neo 4 a CHF 3’999 (600 Wh, Bosch CX).' },
        { q: 'Che motore hanno le e-bike Cannondale?', a: '20 modelli hanno un motore Bosch, 4 (Moterra SL) lo Shimano EP801 e 3 (Habit Neo) il Fazua Ride 60.' },
        { q: 'Quale e-bike Cannondale ha la batteria più grande?', a: '9 modelli hanno 800 Wh, tra cui la Moterra Neo 4+ (CHF 4’299), la Tesoro Neo 1 (CHF 4’999) e la Mavaro 1 (CHF 5’499).' },
        PAY.it,
      ],
    },
  },
];
