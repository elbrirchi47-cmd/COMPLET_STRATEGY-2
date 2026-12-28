/*
 * CONFIGURATION PUBLIQUE DE SPIN GLOBAL
 * Ce fichier est téléchargé par tous les visiteurs : n'y place JAMAIS de secret,
 * clé API, mot de passe, seed phrase ou clé privée.
 * Renseigne tes liens de paiement hébergés (Stripe Payment Links / PayPal) et tes coordonnées.
 */
window.SPIN_CONFIG = {
  brand: "SPIN GLOBAL",
  owner: "Karim El Brirchi",
  contactEmail: "",
  whatsappNumber: "", // chiffres internationaux uniquement, sans + ni espaces
  legal: {
    legalName: "",
    legalStatus: "",
    siret: "",
    address: "",
    publicationDirector: "Karim El Brirchi",
    mediatorName: "",
    mediatorUrl: ""
  },
  offers: [
    // Exemple à dupliquer puis à activer après fixation du prix, description et conditions.
    // { id: "offre-001", active: true, title: "Nom réel de l'offre", category: "Service", description: "Description exacte", priceLabel: "29,00 € TTC", paymentUrl: "https://buy.stripe.com/...." }
  ]
};
