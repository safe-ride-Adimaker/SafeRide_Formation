// ===== 1. LES QUESTIONS =====
// module : numéro du module (1, 2 ou 3)
// bonne  : position de la bonne réponse (0 = première, 1 = deuxième, 2 = troisième)
const questions = [
  { module: 1, texte: "Pour qui le casque est-il obligatoire à vélo ?",
    reponses: ["Pour tout le monde", "Pour les moins de 12 ans", "Seulement hors agglomération"], bonne: 1,
    explication: "Il est obligatoire avant 12 ans, et recommandé ensuite." },
  { module: 1, texte: "Le frein arrière du vélo partagé ne serre presque plus. Que fais-tu ?",
    reponses: ["Je pars, le frein avant suffit", "Je roule plus lentement", "Je prends un autre vélo et je signale le défaut"], bonne: 2,
    explication: "Deux freins en bon état sont obligatoires. Signaler évite un accident au suivant." },
  { module: 1, texte: "De quelle couleur est le feu arrière ?",
    reponses: ["Rouge, sans clignoter", "Rouge clignotant", "Orange"], bonne: 0,
    explication: "Le feu arrière est rouge et non clignotant. Le feu avant est jaune ou blanc." },
  { module: 1, texte: "À quelle distance doit-on entendre ta sonnette ?",
    reponses: ["10 mètres", "25 mètres", "50 mètres"], bonne: 2,
    explication: "Elle doit s'entendre à 50 mètres au moins." },

  { module: 2, texte: "À quelle distance des voitures garées faut-il rouler ?",
    reponses: ["Environ 1 mètre", "Le plus près possible", "30 centimètres"], bonne: 0,
    explication: "Un mètre laisse la place à une portière qui s'ouvre." },
  { module: 2, texte: "La rue est pleine de voitures. Peux-tu rouler sur le trottoir ?",
    reponses: ["Oui, à faible vitesse", "Oui, s'il n'y a pas de piéton", "Non, je descends et je marche à côté du vélo"], bonne: 2,
    explication: "C'est interdit à partir de 8 ans, sauf marquage spécifique. L'amende peut être de 135 €." },
  { module: 2, texte: "Un seul écouteur, dans une seule oreille : autorisé ?",
    reponses: ["Oui, si le son est faible", "Non", "Oui, en ville seulement"], bonne: 1,
    explication: "Un seul écouteur suffit à être en infraction : 135 € d'amende." },
  { module: 2, texte: "Tu veux tourner à gauche. Que fais-tu d'abord ?",
    reponses: ["Je tends le bras et je tourne aussitôt", "Je regarde derrière moi, puis je tends le bras", "Je sonne"], bonne: 1,
    explication: "Regarde d'abord si tu as la place, puis préviens les autres." },

  { module: 3, texte: "Un camion est arrêté au feu, clignotant à droite. Où te places-tu ?",
    reponses: ["À sa droite, le long du trottoir", "Derrière lui, à distance", "Collé à sa roue avant"], bonne: 1,
    explication: "S'il tourne, il peut te percuter sans t'avoir vu. Derrière, tu es à l'abri." },
  { module: 3, texte: "Où le gilet rétroréfléchissant est-il obligatoire la nuit ?",
    reponses: ["Hors agglomération", "Partout", "Nulle part"], bonne: 0,
    explication: "Il est obligatoire hors agglomération, la nuit ou si la visibilité est insuffisante." },
  { module: 3, texte: "En ville, quel espace une voiture doit-elle laisser en te dépassant ?",
    reponses: ["50 centimètres", "1 mètre au moins", "Il n'y a pas de règle"], bonne: 1,
    explication: "Un mètre en agglomération, 1,50 mètre hors agglomération." },
  { module: 3, texte: "Un cycliste est à terre sur la route. Que fais-tu en premier ?",
    reponses: ["Je le relève", "Je déplace son vélo", "Je protège la zone sans me mettre en danger"], bonne: 2,
    explication: "Protéger, alerter, secourir, dans cet ordre. On ne déplace pas un blessé, sauf danger immédiat." }
];

// ===== 2. LES VARIABLES =====
let score = 0;         // nombre de bonnes réponses
let nbReponses = 0;    // nombre de questions déjà répondues

// ===== 3. AFFICHER UNE QUESTION =====
function afficherQuestion(question) {
  const bloc = document.createElement("div");
  bloc.className = "question";

  const titre = document.createElement("p");
  titre.textContent = question.texte;
  bloc.appendChild(titre);

  // Un bouton par réponse
  for (let i = 0; i < question.reponses.length; i++) {
    const bouton = document.createElement("button");
    bouton.textContent = question.reponses[i];
    bouton.addEventListener("click", function () {
      repondre(question, i, bloc);
    });
    bloc.appendChild(bouton);
  }

  // On ajoute la question dans le quiz de son module (quiz1, quiz2 ou quiz3)
  document.getElementById("quiz" + question.module).appendChild(bloc);
}

// ===== 4. QUAND ON CLIQUE SUR UNE RÉPONSE =====
function repondre(question, choix, bloc) {
  const boutons = bloc.querySelectorAll("button");

  // On bloque les boutons pour ne répondre qu'une fois
  for (const bouton of boutons) {
    bouton.disabled = true;
  }
  boutons[question.bonne].className = "juste";

  const correction = document.createElement("p");
  if (choix === question.bonne) {
    score = score + 1;
    correction.textContent = "Bonne réponse. " + question.explication;
  } else {
    boutons[choix].className = "faux";
    correction.textContent = "Pas tout à fait. " + question.explication;
  }
  correction.setAttribute("role", "status"); // lu par les lecteurs d'écran
  bloc.appendChild(correction);

  nbReponses = nbReponses + 1;
  afficherScore();
}

// ===== 5. AFFICHER LE SCORE =====
function afficherScore() {
  const message = document.getElementById("message");
  document.getElementById("note").textContent = score + " / " + questions.length;

  if (nbReponses < questions.length) {
    message.textContent = "Encore " + (questions.length - nbReponses) + " question(s) pour terminer la formation.";
  } else {
    if (score >= 10) {
      message.textContent = "Bravo, tu connais l'essentiel. Garde ces réflexes à chaque trajet.";
    } else {
      message.textContent = "Formation terminée. Relis les modules et réessaie pour atteindre 10 bonnes réponses.";
    }
    compterFormationTerminee();
  }
}

// ===== 6. COMPTER LES FORMATIONS TERMINÉES (GoatCounter) =====
function compterFormationTerminee() {
  // Si GoatCounter est bloqué (bloqueur de publicité), on ne fait rien
  if (window.goatcounter && window.goatcounter.count) {
    window.goatcounter.count({ path: "formation-terminee", title: "Formation terminée", event: true });
  }
}

// ===== 7. LE VÉLO INTERACTIF =====
for (const point of document.querySelectorAll(".velo button")) {
  point.addEventListener("click", function () {
    document.getElementById("point-titre").textContent = point.getAttribute("aria-label");
    document.getElementById("point-texte").textContent = point.dataset.texte;
    point.className = "vu";
  });
}

// ===== 8. DÉMARRAGE =====
document.getElementById("recommencer").addEventListener("click", function () {
  window.scrollTo(0, 0);
  location.reload();
});

for (const question of questions) {
  afficherQuestion(question);
}
