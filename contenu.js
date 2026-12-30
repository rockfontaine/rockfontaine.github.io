// Tout ce qui change d'une année à l'autre est ici.
const FESTIVAL = {
  date: "2027-07-17",
  // Programme 2027 : tant que la liste est vide, le site annonce que la programmation se prépare.
  // Une ligne par groupe : { heure: "15h00", nom: "Nom du groupe", style: "Reprises rock" },
  programme: [
  ],
  // Formulaire Google des groupes qui veulent jouer (bouton « Proposer son groupe »).
  formulaireGroupes: "https://docs.google.com/forms/d/e/1FAIpQLSfvBR1ayjo6TR8NWgdezzkbsQ6GPq4YLCEoMzSFJUkhRP2-oQ/viewform",
  // Formulaire Google des bénévoles (bouton « Devenir bénévole »).
  formulaireBenevoles: "https://docs.google.com/forms/d/e/1FAIpQLSc0Jbdxt62kcau6JRcRlVBZ_xewZVurrwE-Gi5Ed3rRHqnYtg/viewform",
  // Adresse du siège affichée dans les mentions légales. Rien ne s'affiche tant qu'elle est vide.
  siege: "17 rue Haute, 60570 Mortefontaine-en-Thelle",
};

// photo = nom du fichier de couverture dans photos/, r = sa largeur divisée par sa hauteur.
// Un groupe sans photo s'affiche en simple ligne, avec son heure et son style.
// nb = nombre de photos du groupe : photos/next-2026.jpg, puis next-2026-2.jpg, next-2026-3.jpg, etc.
// affiche = image de l'affiche de l'année, à la racine du site.
const EDITIONS = [
  { annee: 2026, affiche: "affiche-2026.jpg", texte: "Samedi 18 juillet 2026, huit groupes de 15h à la nuit.", groupes: [
    { heure: "15h00", nom: "Chris", style: "Reprises et compos folk", photo: "chris-2026", r: .667, nb: 4 },
    { heure: "16h05", nom: "Dolicrâne", style: "Reprises rock 90/2000's", photo: "dolicrane-2026", r: 2, nb: 7 },
    { heure: "17h10", nom: "Revenge", style: "Cover rock, hard rock", photo: "revenge-2026", r: 1.5, nb: 5 },
    { heure: "18h15", nom: "Hi Teddy", style: "Reprises rock acoustique et saxo", photo: "hi-teddy-2026", r: 1.5, nb: 5 },
    { heure: "19h20", nom: "Wind Of Panic", style: "Pop-rock des 70's à aujourd'hui", photo: "wind-of-panic-2026", r: 1.5, nb: 3 },
    { heure: "20h25", nom: "Next", style: "Funk, soul, pop", photo: "next-2026", r: .667, nb: 6 },
    { heure: "21h30", nom: "Les Zatypics", style: "Pop rock française et internationale", photo: "les-zatypics-2026", r: 1.5, nb: 5 },
    { heure: "22h35", nom: "Train Station", style: "Cover rock des 60's aux 80's", photo: "train-station-2026", r: 1.5, nb: 7 },
  ]},
  { annee: 2025, affiche: "affiche-2025.jpg", texte: "Samedi 19 juillet 2025, la première, avec six groupes.", groupes: [
    { heure: "16h00", nom: "Chris", style: "Compos et reprises folk", photo: "chris-2025", r: 1.5, nb: 4 },
    { heure: "16h40", nom: "Hi Teddy", style: "Reprises rock acoustique", photo: "hi-teddy-2025", r: 1.5, nb: 4 },
    { heure: "18h10", nom: "Sweet Decibels", style: "Reprises", photo: "sweet-decibels-2025", r: 1.5, nb: 5 },
    { heure: "19h10", nom: "Mad Khans", style: "Reprises rock 90-2000", photo: "mad-khans-2025", r: .667, nb: 8 },
    { heure: "20h30", nom: "Polly", style: "Cover Nirvana", photo: "polly-2025", r: 1.5, nb: 4 },
    { heure: "22h00", nom: "Train Station", style: "Cover rock 70-80", photo: "train-station-2025", r: 1.5, nb: 8 },
  ]},
];

// « Dernières nouvelles » : les posts Facebook recopiés à la main, le plus récent en premier.
// Le site montre les trois premiers. photo = image 500 × 375 à la racine du site, facultative.
const NOUVELLES = [
  { date: "2026-09-05", photo: "nouvelle-2026-09-05.jpg",
    texte: "Journée porte ouverte !",
    lien: "https://www.facebook.com/reel/1398900308303992/" },
  { date: "2026-07-17", photo: "nouvelle-2026-07-17.jpg",
    texte: "J-1 avant RockFontaine ! Demain, ça va être du lourd ! Une journée pleine de musique, d'énergie et de bons moments vous attend !",
    lien: "https://www.facebook.com/RockFontaine60/posts/pfbid08k6M9DQqYZPAU2JBGMPaQ6hC8P89hhdMDnHGQcxEdzxCJF3RSss8dC4H8rfTTRgPl" },
  { date: "2026-07-13", photo: "nouvelle-2026-07-13.jpg",
    texte: "J-4 ! Merci à l'école primaire de Mortefontaine-en-Thelle de nous prêter ces jeux d'extérieur pour que petits et grands puissent s'amuser entre les groupes !",
    lien: "https://www.facebook.com/RockFontaine60/posts/pfbid0Vx1xHfEgqsrJC6VgBXqNS4xjtumvd2UsbF5e1tmn7oyaaz7xv5BHx9fYyZBSCduKl" },
];

// « On parle de nous » : un court extrait par article, le plus récent en premier.
// lien : adresse de l'article en ligne, à laisser vide s'il n'y en a pas.
const PRESSE = [
  { media: "Le Parisien", date: "18 juillet 2025", auteur: "Rudy Cossec",
    titre: "« On bidouille ! » : du jardin à la salle communale, le festival RockFontaine lance sa première édition",
    extrait: "Un village de 1 000 habitants. Aucun commerce. Mais désormais un festival : RockFontaine.",
    lien: "" },
  { media: "Le journal de Mortefontaine", date: "2025", auteur: "",
    titre: "Retour sur… Rock'Fontaine",
    extrait: "Et quand les lumières se rallument enfin, les sourires et les regards complices disent tout : ce soir, on a vraiment vécu quelque chose de spécial.",
    lien: "" },
];
