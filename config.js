/* METANOIA · réglages de la page de collecte. LE SEUL fichier à modifier. */
window.METANOIA_CONFIG = {
  objectif: 200000,          // objectif 2027, en euros
  palier: 100000,            // 1re étape, marquée sur la jauge (0 pour l'enlever)

  /* Compteur : à mettre à jour avec le total reçu (Stripe + PayPal). À 0, la page dit « La collecte est ouverte ». */
  collecte: { montant: 0, donateurs: 0 },

  paiement: {
    mode: "liens",           // "liens" (liens de paiement Stripe / PayPal) ou "api" (adresse de serveur qui renvoie { url })

    /* Un lien de paiement Stripe par montant : le donateur arrive sur Stripe avec le bon montant. */
    stripe_montants: { "50": "", "100": "", "250": "", "500": "", "1000": "", "2000": "" },
    /* Lien Stripe « le client choisit le montant » : sert pour « Autre montant » (et pour tout montant sans lien). */
    stripe_unique: "",
    /* Don mensuel (facultatif) : un lien par montant, ou laisser vide pour cacher « Tous les mois ». */
    stripe_mensuel: "",
    /* Bouton ou lien de don PayPal de Parole et Vie (paypal.com/donate/?hosted_button_id=…). */
    paypal: "",
    api: ""
  },

  contact: ""                // adresse mail pour les églises, entreprises, fondations
};
