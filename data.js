// Preise in Cent. Grundlage: Preislisten Adventmarkt 2026 (Getränke und Speisen).
export const categories = [
  { id: 'alle', name: 'Alle' },
  { id: 'warm', name: 'Heiß' },
  { id: 'kalt', name: 'Kalt' },
  { id: 'speisen', name: 'Speisen' },
  { id: 'geschenke', name: 'Geschenke' }
];

export const articles = [
  // Heißgetränke · Häferl · € 2,00 Pfand
  { id: 'kinderpunsch', name: 'Kinderpunsch', category: 'warm', price: 350, pfand: 200, note: 'Häferl' },
  { id: 'punsch', name: 'Punsch', category: 'warm', price: 400, pfand: 200, note: 'Häferl' },
  { id: 'gluehmost', name: 'Glühmost', category: 'warm', price: 400, pfand: 200, note: 'Häferl' },

  // Kaltgetränke · € 1,00 Pfand (außer Bier)
  { id: 'bier', name: 'Bier 0,33 l', category: 'kalt', price: 350, pfand: 0, note: 'Flasche' },
  { id: 'alkoholfrei', name: 'Alkoholfrei', category: 'kalt', price: 300, pfand: 100, note: 'Flasche' },
  { id: 'alkoholfrei-dose', name: 'Alkoholfreie Dose', category: 'kalt', price: 250, pfand: 100, note: 'Dose' },
  { id: 'mineral', name: 'Mineral', category: 'kalt', price: 200, pfand: 100, note: 'Flasche' },
  { id: 'redbull', name: 'Red Bull', category: 'kalt', price: 350, pfand: 100, note: 'Dose' },

  // Speisen
  { id: 'leberkaes', name: 'Leberkässemmel', category: 'speisen', price: 400, pfand: 0, note: 'normal' },
  { id: 'leberkaes-kaese', name: 'Leberkässemmel Käse', category: 'speisen', price: 400, pfand: 0, note: 'mit Käse' },
  { id: 'leberkaes-chili', name: 'Leberkässemmel Chili', category: 'speisen', price: 400, pfand: 0, note: 'mit Chili' },
  { id: 'raclettebrot', name: 'Raclettebrot', category: 'speisen', price: 400, pfand: 0, note: 'mit Toppings' },
  { id: 'kuchen', name: 'Kuchen', category: 'speisen', price: 200, pfand: 0, note: 'Stück' },

  // Geschenkartikel
  { id: 'mandeln', name: 'Gebrannte Mandeln', category: 'geschenke', price: 400, pfand: 0, note: '¼ kg' },
  { id: 'likoer-klein', name: 'Glitzerlikör', category: 'geschenke', price: 400, pfand: 0, note: 'kleine Flasche' },
  { id: 'likoer-gross', name: 'Glitzerlikör', category: 'geschenke', price: 600, pfand: 0, note: 'große Flasche' }
];
