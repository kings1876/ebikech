import type { BlogPost } from './blog';
import { ORDER, PAY } from './blog-sales-more';

/**
 * Informational guide for "E-Bike Test Schweiz": the shop runs no tests and publishes no test winners, so the post compares
 * manufacturer data from the catalogue (348 models; battery known for all, weight for 261, torque for 257; 94 prices are
 * converted from euro and shown as "ca."). Value-for-money (CHF per Wh) uses only models with a fixed CHF price. No test
 * result, delivery-time, warranty or return promise is made.
 */
export const TEST_POSTS: BlogPost[] = [
  {
    id: 'e-bike-test-schweiz',
    slug: { de: 'e-bike-test-schweiz', fr: 'test-velo-electrique-suisse', it: 'test-e-bike-svizzera' },
    title: {
      de: 'E-Bike Test Schweiz: Modelle nach Herstellerdaten vergleichen',
      fr: 'Test vélo électrique Suisse : comparer selon les données',
      it: 'Test e-bike Svizzera: confrontare i modelli con i dati',
    },
    excerpt: {
      de: 'Kein Testsieger, dafür Daten: Akku, Gewicht, Drehmoment und Preis pro Wh von 348 neuen E-Bikes im Vergleich, mit Preisen in CHF und Gratis Offerte.',
      fr: 'Pas de vainqueur des tests, mais des données : batterie, poids, couple et prix par Wh de 348 vélos électriques neufs, avec prix en CHF et offre gratuite.',
      it: 'Nessun vincitore dei test, ma dati: batteria, peso, coppia e prezzo per Wh di 348 e-bike nuove, con prezzi in CHF e offerta gratuita.',
    },
    publishedDate: '2026-12-09',
    readMinutes: 6,
    related: {
      readNext: 'e-bike-motoren-vergleich',
      imageSlugs: ['trek-domane-sl-6-axs-gen-5', 'specialized-s-works-turbo-levo-r', 'haibike-alltrack-6'],
      modelSlugs: ['specialized-turbo-vado-sl-2-4-0-step-through', 'trek-powerfly-4-800-wh-gen-5', 'riese-mueller-superdelite5', 'scott-fastlane-10'],
    },
    body: {
      de: [
        {
          heading: 'E-Bike Test Schweiz: was wir vergleichen und was nicht',
          paragraphs: [
            'Wer nach einem E-Bike Test oder einem Testsieger in der Schweiz sucht, will wissen, welches Modell sich lohnt. Wir testen keine E-Bikes selbst und führen keine Testsieger-Liste. Was wir bieten, ist ein Vergleich der Herstellerdaten von 348 neuen Modellen: Der Akku ist für alle 348 angegeben, das Drehmoment für 257 und das Gewicht für 261. Wo eine Angabe fehlt, steht das Modell nicht in der Rangliste.',
            'Unabhängige Fahrtests finden Sie bei Konsumentenmagazinen und Automobilclubs; wir behaupten keine Testergebnisse und nennen keine. Der Katalog hilft bei der Vorauswahl: Mit der Schaltfläche «Vergleichen» auf jeder Modellkarte stellen Sie bis zu 4 Modelle nebeneinander, mit Preis in CHF, Motor, Akku und Gewicht. Die mittleren Preise der Tabelle sind bei 94 der 348 Modelle aus dem Herstellerpreis in Euro umgerechnet.',
          ],
          table: {
            caption: 'Typische Werte nach Kategorie (Median): Anzahl Modelle, Preis, Akku und Gewicht',
            head: ['Kategorie', 'Modelle', 'Preis (CHF)', 'Akku', 'Gewicht (kg)'],
            rows: [
              ['E-Mountainbike', '136', '5’999', '800 Wh', '24,4'],
              ['Trekking E-Bike', '104', '4’199', '720 Wh', '28,2'],
              ['City E-Bike', '46', '3’999', '600 Wh', '28,2'],
              ['Gravel E-Bike', '29', '5’949', '360 Wh', '13,8'],
              ['Cargo E-Bike', '22', '4’999', '725 Wh', '41,1'],
              ['Falt E-Bike', '4', '2’665', '540 Wh', '25,3'],
              ['E-Bike 45 km/h', '6', '8’166', '983 Wh', '28,9 (1 Angabe)'],
            ],
          },
        },
        {
          heading: 'Akku: Wattstunden zählen, nicht Ampere',
          paragraphs: [
            'Die Kapazität in Wattstunden (Wh) zeigt, wie viel Energie im Akku steckt. Im Katalog liegt der Median bei 720 Wh, die Spanne reicht von 250 bis 1’440 Wh: 27 Modelle haben weniger als 400 Wh, 91 zwischen 400 und 599 Wh, 73 zwischen 600 und 799 Wh, 155 zwischen 800 und 999 Wh und 2 über 1’000 Wh. 346 von 348 Akkus sind herausnehmbar.',
            'Wie weit Sie mit einer Ladung kommen, hängt von Fahrergewicht, Gelände, Unterstützungsstufe und Temperatur ab. Vergleichen Sie Modelle deshalb über die Wattstunden und nicht über Reichweitenangaben. Die Stromer ST1, ST2, ST3 und ST5 haben alle 983 Wh; die Tabelle nennt davon das ST1.',
          ],
          table: {
            caption: 'Die grössten Akkus im Katalog: Kapazität, Preis, Gewicht und Kategorie',
            head: ['Modell', 'Akku', 'Preis (CHF)', 'Gewicht (kg)', 'Kategorie'],
            rows: [
              ['Stromer ST7', '1’440 Wh', 'ca. 11’943', 'k. A.', 'E-Bike 45 km/h'],
              ['Riese & Müller Superdelite5', '1’200 Wh', '8’069', '35,2', 'Trekking E-Bike'],
              ['Stromer ST1', '983 Wh', 'ca. 5’116', 'k. A.', 'E-Bike 45 km/h'],
              ['Specialized S-Works Turbo Levo R', '900 Wh', '13’999', '21,82', 'E-Mountainbike'],
              ['Specialized S-Works Turbo Levo 4', '900 Wh', '13’999', '24,0', 'E-Mountainbike'],
            ],
          },
        },
        {
          heading: 'Gewicht: das leichteste Modell jeder Kategorie',
          paragraphs: [
            'Das Gewicht ist für 261 Modelle angegeben, der Median liegt bei 25,3 kg, das leichteste Modell wiegt 9,4 kg, das schwerste 49 kg. Die fünf leichtesten sind Gravel E-Bikes: das BMC Teammachine 01 AMP ONE (9,4 kg), das Scott Fastlane Premium (9,9 kg), das BMC Teammachine 01 AMP TWO (10,2 kg), das Scott Fastlane 10 (10,6 kg) und das Trek Domane+ SL 9 AXS Gen 5 (11,0 kg). Die Tabelle nennt das leichteste Modell jeder Kategorie.',
          ],
          table: {
            caption: 'Leichtestes E-Bike pro Kategorie nach Herstellerangabe: Modell, Gewicht, Akku und Preis',
            head: ['Kategorie', 'Leichtestes Modell', 'Gewicht (kg)', 'Akku', 'Preis (CHF)'],
            rows: [
              ['Gravel E-Bike', 'BMC Teammachine 01 AMP ONE', '9,4', '290 Wh', '12’999'],
              ['Trekking E-Bike', 'Cube Kathmandu Hybrid C:62 SLT 400X', '16,2', '400 Wh', 'ca. 4’596'],
              ['E-Mountainbike', 'Cube AMS Hybrid ONE44 C:68X SLT 400X', '16,8', '400 Wh', 'ca. 7’354'],
              ['City E-Bike', 'Cube Editor Hybrid Pro 360 FE', '19,2', '360 Wh', 'ca. 1’838'],
              ['Falt E-Bike', 'Cube Compact Hybrid 540', '23,2', '540 Wh', 'ca. 2’298'],
              ['E-Bike 45 km/h', 'Cube Kathmandu Hybrid 45 800', '28,9', '800 Wh', 'ca. 4’596'],
              ['Cargo E-Bike', 'Riese & Müller Multicharger3', '30,1', '625 Wh', '4’719'],
            ],
          },
        },
        {
          heading: 'Motor: Drehmoment in Newtonmetern',
          paragraphs: [
            'Das Drehmoment (Nm) bestimmt, wie kräftig der Motor am Berg anschiebt. Es ist bei 257 Modellen angegeben: Der Median liegt bei 85 Nm, die Spanne reicht von 35 bis 130 Nm. 88 Modelle haben mindestens 100 Nm, 18 höchstens 50 Nm. Die höchsten Werte (130 Nm) haben zwei Cube Stereo Hybrid ONE44 mit dem Avinox-M2S-Antrieb, 47 Modelle liefern 120 Nm.',
            'Ein hohes Drehmoment ist nicht automatisch besser: Leichte Systeme setzen auf weniger Gewicht und ein natürlicheres Fahrgefühl. Entscheidend ist, was Sie fahren: steile Anstiege mit Gepäck verlangen mehr Kraft als der Arbeitsweg im Flachen.',
          ],
        },
        {
          heading: 'Preis pro Wattstunde: ein Hilfsmass für Preisbewusste',
          paragraphs: [
            'Teilen Sie den Preis durch die Wattstunden, erhalten Sie die Franken pro Wh. Wir rechnen das nur für Modelle mit festem CHF-Preis (ohne ca.) und mindestens 500 Wh. Die Zahl ist ein Hilfsmass und keine Qualitätsnote, denn Motor, Rahmen, Federung und Ausstattung zählen ebenfalls. Die Tabelle fasst die Spitzenwerte aller vier Kriterien zusammen.',
          ],
          table: {
            caption: 'Spitzenwerte je Kriterium im Katalog',
            head: ['Kriterium', 'Spitzenwert', 'Modell', 'Preis (CHF)'],
            rows: [
              ['Akku', '1’440 Wh', 'Stromer ST7', 'ca. 11’943'],
              ['Gewicht', '9,4 kg', 'BMC Teammachine 01 AMP ONE', '12’999'],
              ['Drehmoment', '130 Nm', 'Cube Stereo Hybrid ONE44 HPC EXC 800', 'ca. 4’412'],
              ['Preis pro Wh', 'CHF 4,12', 'Trek Powerfly+ 4 800 Wh Gen 5', '3’299'],
            ],
          },
        },
        {
          heading: 'Die fünf günstigsten E-Bikes pro Wattstunde',
          paragraphs: [
            'Bei den Modellen mit festem CHF-Preis und mindestens 500 Wh liegt das Trek Powerfly+ 4 800 Wh Gen 5 mit CHF 4,12 pro Wh vorn. Es folgen das Trek Inbound+ 2 R10 LS mit 600 Wh, das Haibike ALLTRACK 6 und zwei Specialized-Modelle mit 710 Wh.',
          ],
          table: {
            caption: 'Fünf günstigste Modelle pro Wattstunde: Preis, Akku, Franken pro Wh und Kategorie',
            head: ['Modell', 'Preis (CHF)', 'Akku', 'CHF pro Wh', 'Kategorie'],
            rows: [
              ['Trek Powerfly+ 4 800 Wh Gen 5', '3’299', '800 Wh', '4,12', 'E-Mountainbike'],
              ['Trek Inbound+ 2 R10 LS', '2’499', '600 Wh', '4,17', 'City E-Bike'],
              ['Haibike ALLTRACK 6', '3’399', '800 Wh', '4,25', 'E-Mountainbike'],
              ['Specialized Turbo Como 4.0', '3’299', '710 Wh', '4,65', 'City E-Bike'],
              ['Specialized Turbo Vado 2 4.0 Step-Through', '3’299', '710 Wh', '4,65', 'Trekking E-Bike'],
            ],
          },
        },
        {
          heading: 'So lesen Sie ein Datenblatt in vier Schritten',
          paragraphs: [
            'Erstens den Einsatz festlegen: Pendeln, Touren, Trails oder Transport. Zweitens den Akku in Wh prüfen: für den Alltag genügen oft 400 bis 600 Wh, für Touren mit vielen Höhenmetern sind 800 Wh und mehr sinnvoll. Drittens das Gewicht ansehen, wenn Sie das Rad tragen oder aufs Auto laden, und viertens das Drehmoment passend zum Gelände wählen.',
            'Danach bleiben die Rahmengrösse und die Probefahrt. Die Grössentabelle des Herstellers ist der beste Ausgangspunkt; wenn Sie unsicher sind, schreiben Sie uns über Beratung anfragen.',
          ],
        },
        {
          heading: 'Modelle vergleichen und bestellen',
          paragraphs: [
            'Legen Sie bis zu 4 Modelle mit «Vergleichen» nebeneinander und wählen Sie das passende. Die vier Modelle unten zeigen je einen Spitzenwert dieses Ratgebers.',
            ORDER.de,
            'Wenn Sie ein bestimmtes Modell im Auge haben, fordern Sie eine Gratis Offerte an: Sie nennen uns Modell und Körpergrösse, wir antworten mit einem unverbindlichen Angebot inklusive Krypto-Preis.',
          ],
        },
      ],
      fr: [
        {
          heading: 'Test vélo électrique en Suisse : ce que nous comparons et ce que nous ne faisons pas',
          paragraphs: [
            'Qui cherche un test de vélo électrique ou un vainqueur des tests en Suisse veut savoir quel modèle vaut le coup. Nous ne testons pas nous-mêmes les vélos électriques et ne tenons pas de palmarès. Nous proposons une comparaison des données des fabricants pour 348 modèles neufs : la batterie est indiquée pour les 348, le couple pour 257 et le poids pour 261. Quand une donnée manque, le modèle ne figure pas dans le classement.',
            'Des essais indépendants se trouvent dans les magazines de consommateurs et auprès des clubs automobiles ; nous n’affirmons aucun résultat de test et n’en citons aucun. Le catalogue aide à présélectionner : avec le bouton « Comparer » de chaque fiche, vous placez jusqu’à 4 modèles côte à côte, avec prix en CHF, moteur, batterie et poids. Les prix médians du tableau sont, pour 94 des 348 modèles, convertis depuis le prix du fabricant en euros.',
          ],
          table: {
            caption: 'Valeurs typiques par catégorie (médiane) : nombre de modèles, prix, batterie et poids',
            head: ['Catégorie', 'Modèles', 'Prix (CHF)', 'Batterie', 'Poids (kg)'],
            rows: [
              ['VTT électrique', '136', '5’999', '800 Wh', '24,4'],
              ['Vélo de trekking électrique', '104', '4’199', '720 Wh', '28,2'],
              ['Vélo de ville électrique', '46', '3’999', '600 Wh', '28,2'],
              ['Vélo gravel électrique', '29', '5’949', '360 Wh', '13,8'],
              ['Vélo cargo électrique', '22', '4’999', '725 Wh', '41,1'],
              ['Vélo électrique pliant', '4', '2’665', '540 Wh', '25,3'],
              ['Vélo électrique 45 km/h', '6', '8’166', '983 Wh', '28,9 (1 valeur)'],
            ],
          },
        },
        {
          heading: 'Batterie : les wattheures comptent, pas les ampères',
          paragraphs: [
            'La capacité en wattheures (Wh) indique la quantité d’énergie stockée. Au catalogue, la médiane est de 720 Wh et l’éventail va de 250 à 1’440 Wh : 27 modèles ont moins de 400 Wh, 91 entre 400 et 599 Wh, 73 entre 600 et 799 Wh, 155 entre 800 et 999 Wh et 2 plus de 1’000 Wh. 346 batteries sur 348 sont amovibles.',
            'La distance par charge dépend du poids du cycliste, du terrain, du niveau d’assistance et de la température. Comparez donc les modèles en wattheures et non selon des indications d’autonomie. Les Stromer ST1, ST2, ST3 et ST5 ont toutes 983 Wh ; le tableau cite le ST1.',
          ],
          table: {
            caption: 'Les plus grosses batteries du catalogue : capacité, prix, poids et catégorie',
            head: ['Modèle', 'Batterie', 'Prix (CHF)', 'Poids (kg)', 'Catégorie'],
            rows: [
              ['Stromer ST7', '1’440 Wh', 'env. 11’943', 'n/d', 'Vélo électrique 45 km/h'],
              ['Riese & Müller Superdelite5', '1’200 Wh', '8’069', '35,2', 'Vélo de trekking électrique'],
              ['Stromer ST1', '983 Wh', 'env. 5’116', 'n/d', 'Vélo électrique 45 km/h'],
              ['Specialized S-Works Turbo Levo R', '900 Wh', '13’999', '21,82', 'VTT électrique'],
              ['Specialized S-Works Turbo Levo 4', '900 Wh', '13’999', '24,0', 'VTT électrique'],
            ],
          },
        },
        {
          heading: 'Poids : le modèle le plus léger de chaque catégorie',
          paragraphs: [
            'Le poids est indiqué pour 261 modèles, la médiane est de 25,3 kg, le modèle le plus léger pèse 9,4 kg, le plus lourd 49 kg. Les cinq plus légers sont des vélos gravel électriques : le BMC Teammachine 01 AMP ONE (9,4 kg), le Scott Fastlane Premium (9,9 kg), le BMC Teammachine 01 AMP TWO (10,2 kg), le Scott Fastlane 10 (10,6 kg) et le Trek Domane+ SL 9 AXS Gen 5 (11,0 kg). Le tableau donne le modèle le plus léger de chaque catégorie.',
          ],
          table: {
            caption: 'Vélo électrique le plus léger par catégorie selon le fabricant : modèle, poids, batterie et prix',
            head: ['Catégorie', 'Modèle le plus léger', 'Poids (kg)', 'Batterie', 'Prix (CHF)'],
            rows: [
              ['Vélo gravel électrique', 'BMC Teammachine 01 AMP ONE', '9,4', '290 Wh', '12’999'],
              ['Vélo de trekking électrique', 'Cube Kathmandu Hybrid C:62 SLT 400X', '16,2', '400 Wh', 'env. 4’596'],
              ['VTT électrique', 'Cube AMS Hybrid ONE44 C:68X SLT 400X', '16,8', '400 Wh', 'env. 7’354'],
              ['Vélo de ville électrique', 'Cube Editor Hybrid Pro 360 FE', '19,2', '360 Wh', 'env. 1’838'],
              ['Vélo électrique pliant', 'Cube Compact Hybrid 540', '23,2', '540 Wh', 'env. 2’298'],
              ['Vélo électrique 45 km/h', 'Cube Kathmandu Hybrid 45 800', '28,9', '800 Wh', 'env. 4’596'],
              ['Vélo cargo électrique', 'Riese & Müller Multicharger3', '30,1', '625 Wh', '4’719'],
            ],
          },
        },
        {
          heading: 'Moteur : le couple en newtonmètres',
          paragraphs: [
            'Le couple (Nm) détermine la force avec laquelle le moteur pousse en montée. Il est indiqué pour 257 modèles : la médiane est de 85 Nm, l’éventail va de 35 à 130 Nm. 88 modèles ont au moins 100 Nm, 18 au plus 50 Nm. Les valeurs les plus élevées (130 Nm) reviennent à deux Cube Stereo Hybrid ONE44 avec le moteur Avinox M2S, 47 modèles délivrent 120 Nm.',
            'Un couple élevé n’est pas automatiquement meilleur : les systèmes légers misent sur moins de poids et des sensations plus naturelles. L’essentiel est ce que vous roulez : des montées raides avec des bagages demandent plus de force que le trajet domicile-travail sur le plat.',
          ],
        },
        {
          heading: 'Prix par wattheure : un repère pour qui compte',
          paragraphs: [
            'Divisez le prix par les wattheures et vous obtenez les francs par Wh. Nous ne le calculons que pour les modèles à prix fixe en CHF (sans « env. ») et d’au moins 500 Wh. Le chiffre est un repère, pas une note de qualité, car le moteur, le cadre, la suspension et l’équipement comptent aussi. Le tableau résume les valeurs maximales des quatre critères.',
          ],
          table: {
            caption: 'Valeurs maximales par critère au catalogue',
            head: ['Critère', 'Valeur maximale', 'Modèle', 'Prix (CHF)'],
            rows: [
              ['Batterie', '1’440 Wh', 'Stromer ST7', 'env. 11’943'],
              ['Poids', '9,4 kg', 'BMC Teammachine 01 AMP ONE', '12’999'],
              ['Couple', '130 Nm', 'Cube Stereo Hybrid ONE44 HPC EXC 800', 'env. 4’412'],
              ['Prix par Wh', 'CHF 4,12', 'Trek Powerfly+ 4 800 Wh Gen 5', '3’299'],
            ],
          },
        },
        {
          heading: 'Les cinq vélos électriques les moins chers par wattheure',
          paragraphs: [
            'Parmi les modèles à prix fixe en CHF et d’au moins 500 Wh, le Trek Powerfly+ 4 800 Wh Gen 5 est en tête avec CHF 4,12 par Wh. Suivent le Trek Inbound+ 2 R10 LS avec 600 Wh, le Haibike ALLTRACK 6 et deux Specialized avec 710 Wh.',
          ],
          table: {
            caption: 'Cinq modèles les moins chers par wattheure : prix, batterie, francs par Wh et catégorie',
            head: ['Modèle', 'Prix (CHF)', 'Batterie', 'CHF par Wh', 'Catégorie'],
            rows: [
              ['Trek Powerfly+ 4 800 Wh Gen 5', '3’299', '800 Wh', '4,12', 'VTT électrique'],
              ['Trek Inbound+ 2 R10 LS', '2’499', '600 Wh', '4,17', 'Vélo de ville électrique'],
              ['Haibike ALLTRACK 6', '3’399', '800 Wh', '4,25', 'VTT électrique'],
              ['Specialized Turbo Como 4.0', '3’299', '710 Wh', '4,65', 'Vélo de ville électrique'],
              ['Specialized Turbo Vado 2 4.0 Step-Through', '3’299', '710 Wh', '4,65', 'Vélo de trekking électrique'],
            ],
          },
        },
        {
          heading: 'Lire une fiche technique en quatre étapes',
          paragraphs: [
            'D’abord définir l’usage : trajets, excursions, sentiers ou transport. Ensuite vérifier la batterie en Wh : pour le quotidien, 400 à 600 Wh suffisent souvent, pour des sorties avec beaucoup de dénivelé, 800 Wh et plus ont du sens. Troisièmement regarder le poids si vous portez le vélo ou le chargez en voiture, et quatrièmement choisir le couple selon le terrain.',
            'Restent la taille du cadre et l’essai. Le tableau du fabricant est le meilleur point de départ ; en cas de doute, écrivez-nous via Demander conseil.',
          ],
        },
        {
          heading: 'Comparer les modèles et commander',
          paragraphs: [
            'Placez jusqu’à 4 modèles côte à côte avec « Comparer » et choisissez le bon. Les quatre modèles ci-dessous illustrent chacun une valeur maximale de ce guide.',
            ORDER.fr,
            'Si vous avez déjà un modèle en tête, demandez une offre gratuite : vous nous indiquez le modèle et votre taille, nous répondons par une offre sans engagement, avec le prix en crypto.',
          ],
        },
      ],
      it: [
        {
          heading: 'Test e-bike in Svizzera: cosa confrontiamo e cosa no',
          paragraphs: [
            'Chi cerca un test e-bike o un vincitore dei test in Svizzera vuole sapere quale modello vale la pena. Non testiamo noi stessi le e-bike e non teniamo una classifica dei vincitori. Offriamo un confronto dei dati dei produttori per 348 modelli nuovi: la batteria è indicata per tutti i 348, la coppia per 257 e il peso per 261. Dove un dato manca, il modello non compare in classifica.',
            'Prove indipendenti si trovano nelle riviste dei consumatori e presso gli automobile club; non affermiamo risultati di test e non ne citiamo. Il catalogo aiuta nella preselezione: con il pulsante «Confronta» di ogni scheda mettete fino a 4 modelli uno accanto all’altro, con prezzo in CHF, motore, batteria e peso. I prezzi mediani della tabella sono, per 94 dei 348 modelli, convertiti dal prezzo del produttore in euro.',
          ],
          table: {
            caption: 'Valori tipici per categoria (mediana): numero di modelli, prezzo, batteria e peso',
            head: ['Categoria', 'Modelli', 'Prezzo (CHF)', 'Batteria', 'Peso (kg)'],
            rows: [
              ['Mountain bike elettrica', '136', '5’999', '800 Wh', '24,4'],
              ['Bicicletta elettrica trekking', '104', '4’199', '720 Wh', '28,2'],
              ['Bicicletta elettrica city', '46', '3’999', '600 Wh', '28,2'],
              ['Bicicletta elettrica gravel', '29', '5’949', '360 Wh', '13,8'],
              ['Bicicletta elettrica cargo', '22', '4’999', '725 Wh', '41,1'],
              ['Bicicletta elettrica pieghevole', '4', '2’665', '540 Wh', '25,3'],
              ['Bicicletta elettrica 45 km/h', '6', '8’166', '983 Wh', '28,9 (1 dato)'],
            ],
          },
        },
        {
          heading: 'Batteria: contano i wattora, non gli ampere',
          paragraphs: [
            'La capacità in wattora (Wh) indica quanta energia contiene la batteria. A catalogo la mediana è di 720 Wh e l’intervallo va da 250 a 1’440 Wh: 27 modelli hanno meno di 400 Wh, 91 tra 400 e 599 Wh, 73 tra 600 e 799 Wh, 155 tra 800 e 999 Wh e 2 oltre 1’000 Wh. 346 batterie su 348 sono estraibili.',
            'La distanza con una carica dipende da peso del ciclista, terreno, livello di assistenza e temperatura. Confrontate quindi i modelli in wattora e non in base a indicazioni di autonomia. Le Stromer ST1, ST2, ST3 e ST5 hanno tutte 983 Wh; la tabella cita la ST1.',
          ],
          table: {
            caption: 'Le batterie più grandi del catalogo: capacità, prezzo, peso e categoria',
            head: ['Modello', 'Batteria', 'Prezzo (CHF)', 'Peso (kg)', 'Categoria'],
            rows: [
              ['Stromer ST7', '1’440 Wh', 'ca. 11’943', 'n/d', 'Bicicletta elettrica 45 km/h'],
              ['Riese & Müller Superdelite5', '1’200 Wh', '8’069', '35,2', 'Bicicletta elettrica trekking'],
              ['Stromer ST1', '983 Wh', 'ca. 5’116', 'n/d', 'Bicicletta elettrica 45 km/h'],
              ['Specialized S-Works Turbo Levo R', '900 Wh', '13’999', '21,82', 'Mountain bike elettrica'],
              ['Specialized S-Works Turbo Levo 4', '900 Wh', '13’999', '24,0', 'Mountain bike elettrica'],
            ],
          },
        },
        {
          heading: 'Peso: il modello più leggero di ogni categoria',
          paragraphs: [
            'Il peso è indicato per 261 modelli, la mediana è di 25,3 kg, il modello più leggero pesa 9,4 kg, il più pesante 49 kg. I cinque più leggeri sono e-bike gravel: la BMC Teammachine 01 AMP ONE (9,4 kg), la Scott Fastlane Premium (9,9 kg), la BMC Teammachine 01 AMP TWO (10,2 kg), la Scott Fastlane 10 (10,6 kg) e la Trek Domane+ SL 9 AXS Gen 5 (11,0 kg). La tabella indica il modello più leggero di ogni categoria.',
          ],
          table: {
            caption: 'E-bike più leggera per categoria secondo il produttore: modello, peso, batteria e prezzo',
            head: ['Categoria', 'Modello più leggero', 'Peso (kg)', 'Batteria', 'Prezzo (CHF)'],
            rows: [
              ['Bicicletta elettrica gravel', 'BMC Teammachine 01 AMP ONE', '9,4', '290 Wh', '12’999'],
              ['Bicicletta elettrica trekking', 'Cube Kathmandu Hybrid C:62 SLT 400X', '16,2', '400 Wh', 'ca. 4’596'],
              ['Mountain bike elettrica', 'Cube AMS Hybrid ONE44 C:68X SLT 400X', '16,8', '400 Wh', 'ca. 7’354'],
              ['Bicicletta elettrica city', 'Cube Editor Hybrid Pro 360 FE', '19,2', '360 Wh', 'ca. 1’838'],
              ['Bicicletta elettrica pieghevole', 'Cube Compact Hybrid 540', '23,2', '540 Wh', 'ca. 2’298'],
              ['Bicicletta elettrica 45 km/h', 'Cube Kathmandu Hybrid 45 800', '28,9', '800 Wh', 'ca. 4’596'],
              ['Bicicletta elettrica cargo', 'Riese & Müller Multicharger3', '30,1', '625 Wh', '4’719'],
            ],
          },
        },
        {
          heading: 'Motore: la coppia in newtonmetri',
          paragraphs: [
            'La coppia (Nm) determina quanta forza il motore dà in salita. È indicata per 257 modelli: la mediana è di 85 Nm, l’intervallo va da 35 a 130 Nm. 88 modelli hanno almeno 100 Nm, 18 al massimo 50 Nm. I valori più alti (130 Nm) spettano a due Cube Stereo Hybrid ONE44 con il motore Avinox M2S, 47 modelli erogano 120 Nm.',
            'Una coppia elevata non è automaticamente meglio: i sistemi leggeri puntano su meno peso e una guida più naturale. Conta ciò che guidate: salite ripide con bagagli richiedono più forza del tragitto casa-lavoro in piano.',
          ],
        },
        {
          heading: 'Prezzo per wattora: un riferimento per chi guarda al prezzo',
          paragraphs: [
            'Dividete il prezzo per i wattora e otterrete i franchi per Wh. Lo calcoliamo solo per i modelli con prezzo fisso in CHF (senza «ca.») e almeno 500 Wh. Il valore è un riferimento, non un voto di qualità, perché contano anche motore, telaio, sospensioni e dotazione. La tabella riassume i valori massimi dei quattro criteri.',
          ],
          table: {
            caption: 'Valori massimi per criterio a catalogo',
            head: ['Criterio', 'Valore massimo', 'Modello', 'Prezzo (CHF)'],
            rows: [
              ['Batteria', '1’440 Wh', 'Stromer ST7', 'ca. 11’943'],
              ['Peso', '9,4 kg', 'BMC Teammachine 01 AMP ONE', '12’999'],
              ['Coppia', '130 Nm', 'Cube Stereo Hybrid ONE44 HPC EXC 800', 'ca. 4’412'],
              ['Prezzo per Wh', 'CHF 4,12', 'Trek Powerfly+ 4 800 Wh Gen 5', '3’299'],
            ],
          },
        },
        {
          heading: 'Le cinque e-bike più economiche per wattora',
          paragraphs: [
            'Tra i modelli con prezzo fisso in CHF e almeno 500 Wh, la Trek Powerfly+ 4 800 Wh Gen 5 è in testa con CHF 4,12 per Wh. Seguono la Trek Inbound+ 2 R10 LS con 600 Wh, la Haibike ALLTRACK 6 e due Specialized con 710 Wh.',
          ],
          table: {
            caption: 'Cinque modelli più economici per wattora: prezzo, batteria, franchi per Wh e categoria',
            head: ['Modello', 'Prezzo (CHF)', 'Batteria', 'CHF per Wh', 'Categoria'],
            rows: [
              ['Trek Powerfly+ 4 800 Wh Gen 5', '3’299', '800 Wh', '4,12', 'Mountain bike elettrica'],
              ['Trek Inbound+ 2 R10 LS', '2’499', '600 Wh', '4,17', 'Bicicletta elettrica city'],
              ['Haibike ALLTRACK 6', '3’399', '800 Wh', '4,25', 'Mountain bike elettrica'],
              ['Specialized Turbo Como 4.0', '3’299', '710 Wh', '4,65', 'Bicicletta elettrica city'],
              ['Specialized Turbo Vado 2 4.0 Step-Through', '3’299', '710 Wh', '4,65', 'Bicicletta elettrica trekking'],
            ],
          },
        },
        {
          heading: 'Leggere una scheda tecnica in quattro passi',
          paragraphs: [
            'Prima definire l’uso: tragitti, escursioni, sentieri o trasporto. Poi controllare la batteria in Wh: per la quotidianità bastano spesso 400–600 Wh, per escursioni con molto dislivello hanno senso 800 Wh e oltre. Terzo, guardare il peso se portate la bici a mano o la caricate in auto, e quarto, scegliere la coppia adatta al terreno.',
            'Restano la taglia del telaio e la prova. La tabella del produttore è il miglior punto di partenza; se avete dubbi, scriveteci tramite Richiedi consulenza.',
          ],
        },
        {
          heading: 'Confrontare i modelli e ordinare',
          paragraphs: [
            'Mettete fino a 4 modelli uno accanto all’altro con «Confronta» e scegliete quello giusto. I quattro modelli qui sotto mostrano ciascuno un valore massimo di questa guida.',
            ORDER.it,
            'Se avete già un modello in mente, richiedete un’offerta gratuita: ci indicate modello e altezza, rispondiamo con un’offerta senza impegno, incluso il prezzo in crypto.',
          ],
        },
      ],
    },
    faq: {
      de: [
        { q: 'Gibt es einen E-Bike Testsieger?', a: 'Wir führen keine Testsieger-Liste und testen keine E-Bikes selbst. Der Katalog vergleicht Herstellerdaten wie Akku, Gewicht, Drehmoment und Preis von 348 neuen Modellen.' },
        { q: 'Welches E-Bike hat den grössten Akku?', a: 'Das Stromer ST7 mit 1’440 Wh (ca. CHF 11’943), gefolgt vom Riese & Müller Superdelite5 mit 1’200 Wh (CHF 8’069).' },
        { q: 'Welches E-Bike ist am leichtesten?', a: 'Das BMC Teammachine 01 AMP ONE wiegt laut Hersteller 9,4 kg (Gravel E-Bike, 290 Wh, CHF 12’999). Das leichteste E-Mountainbike ist das Cube AMS Hybrid ONE44 C:68X SLT 400X mit 16,8 kg.' },
        { q: 'Wie vergleiche ich E-Bikes im Shop?', a: 'Klicken Sie bei bis zu 4 Modellen auf «Vergleichen» und öffnen Sie den Vergleich: Er zeigt Preis in CHF, Motor, Akku und Gewicht nebeneinander.' },
        PAY.de,
      ],
      fr: [
        { q: 'Y a-t-il un vainqueur des tests de vélos électriques ?', a: 'Nous ne tenons pas de palmarès et ne testons pas nous-mêmes les vélos électriques. Le catalogue compare les données des fabricants, comme batterie, poids, couple et prix, de 348 modèles neufs.' },
        { q: 'Quel vélo électrique a la plus grosse batterie ?', a: 'Le Stromer ST7 avec 1’440 Wh (env. CHF 11’943), suivi du Riese & Müller Superdelite5 avec 1’200 Wh (CHF 8’069).' },
        { q: 'Quel vélo électrique est le plus léger ?', a: 'Le BMC Teammachine 01 AMP ONE pèse 9,4 kg selon le fabricant (vélo gravel électrique, 290 Wh, CHF 12’999). Le VTT électrique le plus léger est le Cube AMS Hybrid ONE44 C:68X SLT 400X, 16,8 kg.' },
        { q: 'Comment comparer des vélos électriques dans la boutique ?', a: 'Cliquez sur « Comparer » pour 4 modèles au plus, puis ouvrez la comparaison : elle montre côte à côte le prix en CHF, le moteur, la batterie et le poids.' },
        PAY.fr,
      ],
      it: [
        { q: 'Esiste un vincitore dei test sulle e-bike?', a: 'Non teniamo una classifica dei vincitori e non testiamo noi stessi le e-bike. Il catalogo confronta i dati dei produttori, come batteria, peso, coppia e prezzo, di 348 modelli nuovi.' },
        { q: 'Quale e-bike ha la batteria più grande?', a: 'La Stromer ST7 con 1’440 Wh (ca. CHF 11’943), seguita dalla Riese & Müller Superdelite5 con 1’200 Wh (CHF 8’069).' },
        { q: 'Qual è la e-bike più leggera?', a: 'La BMC Teammachine 01 AMP ONE pesa 9,4 kg secondo il produttore (e-bike gravel, 290 Wh, CHF 12’999). La mountain bike elettrica più leggera è la Cube AMS Hybrid ONE44 C:68X SLT 400X, 16,8 kg.' },
        { q: 'Come confronto le e-bike nel negozio?', a: 'Cliccate su «Confronta» per al massimo 4 modelli e aprite il confronto: mostra affiancati prezzo in CHF, motore, batteria e peso.' },
        PAY.it,
      ],
    },
  },
];
