/* METANOIA · réglages de la page de collecte. LE SEUL fichier à modifier. */
window.METANOIA_CONFIG = {
  objectif: 200000,          // objectif 2027, en euros
  palier: 100000,            // 1re étape, marquée sur la jauge (0 pour l'enlever)

  /* Compteur : à mettre à jour avec le total reçu (Stripe + PayPal). À 0, la page dit « La collecte est ouverte ». */
  collecte: { montant: 0, donateurs: 0 },

  paiement: {
    mode: "liens",           // "liens" (liens de paiement Stripe / PayPal) ou "api" (adresse de serveur qui renvoie { url })

    /* Un lien de paiement Stripe par montant : le donateur arrive sur Stripe avec le bon montant. */
    stripe_montants: {
      "50": "https://donate.stripe.com/28EfZhcwJge55am5Xxbsc02",
      "100": "https://donate.stripe.com/28E7sL40d8LD8myeu3bsc03",
      "250": "https://donate.stripe.com/eVq8wPgMZ1jbeKWdpZbsc04",
      "500": "https://donate.stripe.com/aFa5kDeER7HzgT40Ddbsc05",
      "1000": "https://donate.stripe.com/9B69ATgMZ2nf0U6eu3bsc06",
      "2000": "https://donate.stripe.com/dRm14n40d0f77iu2Llbsc07"
    },
    /* Lien Stripe « le client choisit le montant » : sert pour « Autre montant » (et pour tout montant sans lien). */
    stripe_unique: "https://donate.stripe.com/cNibJ1bsF5zr9qCfy7bsc01",
    /* Don mensuel : un lien par montant (seuls ces montants s'affichent en « Tous les mois »), ou vide pour cacher « Tous les mois ». */
    stripe_mensuel: {
      "50": "https://donate.stripe.com/9B614n8gt3rj7iu0Ddbsc08",
      "100": "https://donate.stripe.com/3cI3cv2W91jb5amgCbbsc09",
      "250": "https://donate.stripe.com/8x24gz7cp3rjfP0eu3bsc0a"
    },
    /* Bouton ou lien de don PayPal de Parole et Vie (paypal.com/donate/?hosted_button_id=…). Vide = bouton PayPal caché. */
    paypal: "",
    api: ""
  },

  contact: "paroleetvie28150@gmail.com" // adresse mail pour les églises, entreprises, fondations
};
