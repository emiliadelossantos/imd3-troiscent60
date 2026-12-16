const img = new URL("../../img/article-1.jpg", import.meta.url);

// Une ligne par article: a(rubrique, titre, auteur, minutes)
const a = (rubrique, titre, author, readTime) => ({
  rubrique,
  titre,
  author,
  readTime,
  img,
  href: "article.html",
});

export const articles = [
  // 12 de Culture (la rubrique montre 8 et charge 4 plus avec «Voir plus»)
  a(
    "Culture",
    "European Film Awards : Fatherland, La Bola Negra et Fjord en tête des nominations",
    "David Mouriquand",
    5,
  ),
  a(
    "Culture",
    "Lucia Caminos : une grande révolution dans GTA VI",
    "Laura Fernandez",
    5,
  ),
  a(
    "Culture",
    "Cecil Beaton et l’amour loin des projecteurs",
    "Gloria Crespo MacLennan",
    4,
  ),
  a(
    "Culture",
    "Gustavo Bernal, l’artiste qui fait de la musique avec son crayon",
    "Cristina Esguerra",
    4,
  ),
  a(
    "Culture",
    "Le chanteur Marc Aymon dévoile “Foyers” : “Cet album est un acte de résistance”",
    "Stéphane Gobbo",
    8,
  ),
  a(
    "Culture",
    "Le Festival Filmar en América Latina s’ouvre avec “El deshielo”",
    "Stéphane Gobbo",
    2,
  ),
  a(
    "Culture",
    "“Une des choses les plus difficiles est d’avoir quelque chose à raconter” dit le réalisateur de “Fatherland” ",
    "Stéphane Gobbo",
    3,
  ),
  a(
    "Culture",
    "Fernando Sixto et Marion Innocenzi, patrons de la Cave12, ce sous-sol où se façonnent les sons",
    "Philippe Simon",
    5,
  ),
  a(
    "Culture",
    "Le Jukebox de novembre 2026 : The Young Gods, Pomme, Priya Ragu…",
    "Virginie Nussbaum et Philippe Simon",
    4,
  ),
  a(
    "Culture",
    "Guillaume Guilherme, le Genevois qui propage son amour de la danse à Zurich",
    "Alexandre Demidoff",
    5,
  ),
  a(
    "Culture",
    "Abracadabra : à Lausanne, le mudac teste les formules magiques du design sur son public",
    "Éléonore Sulser",
    3,
  ),
  a(
    "Culture",
    "De Fjord à U2 : votre guide culturel de la semaine",
    "Non indiqué",
    4,
  ),

  // 12 de Société
  a(
    "Société",
    "Une nouvelle génération qui assume sa sobriété",
    "Aurèle Cuttat",
    4,
  ),
  a(
    "Société",
    "L’emploi des jeunes : syndicats et patronat ouvrent les négociations",
    "Bertrand Bissuel et Thibaud Métais",
    4,
  ),
  a(
    "Société",
    "	Le sentiment de déclassement gagne une partie de la population française",
    "Claire Ané",
    5,
  ),
  a(
    "Société",
    "Quand les petits boulots deviennent indispensables pour joindre les deux bouts",
    "Jules Thomas",
    5,
  ),
  a(
    "Société",
    "La précarité ne s’arrête pas une fois qu’on a trouvé un emploi",
    "Richard Partington",
    5,
  ),
  a(
    "Société",
    "La crise d'emploi des jeunes : faut-il investir davantage dans la prochaine génération ?",
    "Richard Partington, Kiran Stacey et Aletha Adu",
    6,
  ),
  a(
    "Société",
    "Le logement insalubre compromet la réussite scolaire des enfants",
    "Jessica Murray",
    5,
  ),
  a(
    "Société",
    "	Les coupes dans les aides au handicap risquent d’aggraver la précarité des jeunes",
    "Patrick Butler",
    5,
  ),
  a(
    "Société",
    "La crise du logement freine la construction de nouvelles habitations au Royaume-Uni",
    "Non indiqué",
    5,
  ),
  a(
    "Société",
    "La pauvreté des enfants : les Britanniques attendent davantage de leur gouvernement",
    "Non indiqué",
    4,
  ),
  a(
    "Société",
    "À New York, la bataille contre les propriétaires relance le débat sur le droit au logement",
    "Non indiqué",
    5,
  ),
  a(
    "Société",
    "La hausse du salaire minimum relance les inquiétudes sur les bas salaires",
    "Bastien Scordia",
    4,
  ),

  // 12 de Technologies
  a(
    "Technologies",
    "L’IA : les Européens doivent s’entendre pour rester dans la course",
    "Philippe Jacqué",
    3,
  ),
  a(
    "Technologies",
    "	Les assistants IA exploitent-ils nos vulnérabilités ?",
    "Alexandre Piquard",
    3,
  ),
  a(
    "Technologies",
    "L’IA bouleverse les règles de la cybersécurité",
    "Non indiqué",
    5,
  ),
  a(
    "Technologies",
    "Les data centers deviennent un enjeu énergétique majeur",
    "Alexandre Piquard, Benjamin Martinez et Gaëlle Sutton",
    5,
  ),
  a(
    "Technologies",
    "L’Europe doit-elle construire sa propre voie vers l’espace ?",
    "Olivier Pinaud",
    5,
  ),
  a(
    "Technologies",
    "OVHcloud veut devenir un acteur majeur de l’intelligence artificielle",
    "Alexandre Piquard",
    5,
  ),
  a(
    "Technologies",
    "	Mistral lance Vibe Desktop, son agent IA pour Mac et Windows",
    "Non indiqué",
    5,
  ),
  a(
    "Technologies",
    "Les cyberattaques deviennent plus accessibles grâce à l’IA",
    "Non indiqué",
    5,
  ),
  a(
    "Technologies",
    "GTA VI : les nouvelles technologies qui transforment l’expérience de jeu",
    "Non indiqué",
    5,
  ),
  a(
    "Technologies",
    "Un iPhone photographie une aurore polaire depuis la Station spatiale internationale",
    "Non indiqué",
    3,
  ),
  a(
    "Technologies",
    "La technologie de Sony promet de rendre No Man’s Sky encore plus beau sur PS5",
    "Non indiqué",
    4,
  ),
  a(
    "Technologies",
    "Des cryptographes s’organisent face aux risques liés aux progrès de l’IA",
    "Non indiqué",
    4,
  ),
];
