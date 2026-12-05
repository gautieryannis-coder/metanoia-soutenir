/* METANOIA — réglages de la page de collecte.
   C'est le SEUL fichier à modifier pour brancher les paiements et mettre le compteur à jour.
   Rien d'autre à toucher dans index.html. */
window.METANOIA_CONFIG = {
  objectif: 200000,                 // objectif 2027, en euros

  // Compteur : montant déjà reçu (Stripe + PayPal + virements) et nombre de donateurs.
  // À 0, la page affiche « La collecte est ouverte » au lieu d'un montant.
  collecte: { montant: 0, donateurs: 0 },

  paiement: {
    // "liens" : les boutons ouvrent les liens ci-dessous.
    // "api"   : le bouton carte appelle l'adresse "api" (POST { montant, mensuel, source }) qui renvoie { url }.
    mode: "liens",
    // Lien de paiement Stripe de Parole et Vie, montant au choix du donateur.
    // Si le lien contient {montant} (en euros) ou {centimes}, la page y met le montant choisi.
    stripe_unique: "",
    stripe_mensuel: "",             // vide = pas de bouton « Tous les mois »
    // Lien de don PayPal de Parole et Vie ({montant} remplacé s'il est présent).
    paypal: "",
    api: ""
  },

  // Adresse mail affichée pour les églises, entreprises et fondations (vide = masquée).
  contact: ""
};
