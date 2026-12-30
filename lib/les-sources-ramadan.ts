// Permanent thematic paths. Preserve existing QR destinations when new editions appear.
export const EDITION_PATH = "/les-sources/ramadan";
export const EDITION_ISBN = "9782489151022";
export const chapters = [
  {
    "id": "01",
    "title": "Pourquoi Allah nous a-t-Il prescrit le jeûne ?",
    "theme": "La finalité du jeûne et la taqwā.",
    "reference": "Al-Baqarah, 2:183"
  },
  {
    "id": "02",
    "title": "Une terre qui sait recevoir",
    "theme": "La parabole des trois terres et la préparation du cœur.",
    "reference": "Al-Bukhārī, 79"
  },
  {
    "id": "03",
    "title": "Pour qui accomplis-tu tes œuvres ?",
    "theme": "L’intention, la sincérité et les bonnes actions.",
    "reference": "Al-Bukhārī, 1"
  },
  {
    "id": "04",
    "title": "Le jeûne est un bouclier",
    "theme": "Le comportement, les paroles et les droits des autres.",
    "reference": "Al-Bukhārī, 1894"
  },
  {
    "id": "05",
    "title": "Ne désespère jamais de la miséricorde d’Allah",
    "theme": "Le repentir et la réparation des torts.",
    "reference": "Az-Zumar, 39:53–54"
  },
  {
    "id": "06",
    "title": "La Salât, avant toute œuvre surérogatoire",
    "theme": "La place des obligations et la préservation des Salât.",
    "reference": "Muslim, 233c"
  },
  {
    "id": "07",
    "title": "Le Qur’ān, un guide pour ta vie",
    "theme": "Apprendre, comprendre et mettre en pratique.",
    "reference": "Al-Baqarah, 2:185"
  },
  {
    "id": "08",
    "title": "La patience, bien au-delà de la faim",
    "theme": "La patience dans l’obéissance, face aux interdits et dans les épreuves.",
    "reference": "Al-Baqarah, 2:153"
  },
  {
    "id": "09",
    "title": "Le dhikr et les douʿāʾ",
    "theme": "L’évocation et l’invocation au quotidien.",
    "reference": "Al-Aḥzāb, 33:41"
  },
  {
    "id": "10",
    "title": "Les œuvres que personne ne voit",
    "theme": "La générosité, la discrétion et les ṣadaqāt.",
    "reference": "Al-Baqarah, 2:271"
  },
  {
    "id": "11",
    "title": "Lorsque Ramadan approche de sa fin",
    "theme": "Les dix dernières nuits et les adorations selon ses capacités.",
    "reference": "Al-Bukhārī, 2024"
  },
  {
    "id": "12",
    "title": "Une nuit meilleure que mille mois",
    "theme": "Laylat al-Qadr et la recherche du pardon.",
    "reference": "Al-Qadr, 97:1–5"
  },
  {
    "id": "13",
    "title": "Terminer Ramadan dans la reconnaissance",
    "theme": "La zakāt al-fiṭr, l’īd et les six jours de Shawwāl.",
    "reference": "Muslim, 1164a"
  },
  {
    "id": "14",
    "title": "Et maintenant ?",
    "theme": "Poursuivre les bonnes habitudes après Ramadan.",
    "reference": "Al-Bukhārī, 6464"
  }
] as const;
export type Chapter = (typeof chapters)[number];
export const chapterHref = (id: Chapter["id"]) => `${EDITION_PATH}/${id}`;
export const referencesHref = `${EDITION_PATH}/references`;
