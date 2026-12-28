# SPIN Global — Comptoir International

Projet attribué à **Karim El Brirchi**.

## Contenu

- `index.html` : page d'accueil commerciale, catalogue configuré, formulaire scouts et Comptoir.
- `apps/` : P7iconnect, Quantum Pro, Crypto / Cal1, AEGIS 277, Stratégie 47 et Terminal TS47.
- `site-config.js` : catalogue et coordonnées publiques à compléter.
- `sales.js` : rendu du catalogue et préparation des demandes de contact.
- `mentions-legales.html`, `conditions-vente.html`, `confidentialite.html` : modèles incomplets à personnaliser avant toute vente.
- `.github/workflows/pages.yml` : publication automatique par GitHub Pages à chaque push sur `main`.
- `publish.ps1` : assistant PowerShell pour pousser le dossier après création du dépôt vide `elbrirchi47-cmd/spin-global`.

## Ce qui fonctionne réellement

- Les pages sont statiques, consultables par navigateur et mobiles.
- Les modules qui le prévoient lisent des cotations publiques ou consultent une blockchain via des API publiques.
- Le Comptoir peut demander à MetaMask un transfert ETH réel. Il est limité à Ethereum Mainnet et chaque transfert doit être confirmé dans MetaMask.
- Stratégie 47 peut interroger Blockstream en lecture seule pour vérifier un TXID Bitcoin, à condition que le propriétaire saisisse une adresse qu'il contrôle. Les données de vente restent toutefois locales à ce navigateur.
- Les liens Stripe Payment Links / PayPal peuvent être ajoutés au catalogue après création dans le compte du vendeur.

## Ce qui n'est PAS un service réel

- Aucun moteur ne passe d'ordre de trading sur Binance ou un autre exchange.
- Le minage TS47 est une simulation locale, ne mine aucun coin et ne rapporte aucun revenu.
- Les portefeuilles des modules qui ne sont pas connectés à MetaMask sont des profils de démonstration, pas des wallets crypto.
- Les soldes USDC/UVE, les contrats escrow, récompenses, signatures et blockchains internes ne sont pas des actifs ni des transactions on-chain.
- Le formulaire de contact ne transmet pas les données à un serveur. Il ouvre un brouillon e-mail ou copie les données.
- GitHub Pages ne fournit pas de backend, de base de données, de sessions privées ni de coffre de secrets.

## Activer le catalogue commercial

1. Ouvre `site-config.js`.
2. Remplis `contactEmail` et, si nécessaire, `whatsappNumber` (le bouton WhatsApp apparaîtra dans le bandeau).
3. Complète `legal` avec les informations exactes du vendeur.
4. Ajoute chaque offre dans `offers` avec `active: true`, un titre exact, une description exacte, un prix TTC et un véritable lien HTTPS hébergé par Stripe ou PayPal.
5. Complète les mentions légales, CGV et confidentialité et fais vérifier leur conformité avant ouverture des ventes.
6. Ne mets aucun secret API ou clé privée dans ce fichier : il est public.

Exemple d'offre (remplace les valeurs par une offre réelle) :

```js
{
  id: "service-001",
  active: true,
  title: "Nom exact du service",
  category: "Service numérique",
  description: "Ce qui est réellement fourni au client.",
  priceLabel: "29,00 € TTC",
  paymentUrl: "https://buy.stripe.com/TON_LIEN_REEL"
}
```

Stripe documente la création et le partage de Payment Links ; un lien de paiement hébergé permet de recevoir le paiement sans intégrer de secret dans la page : https://docs.stripe.com/payment-links/share?locale=fr-FR

## Publier sur GitHub Pages

Le compte GitHub connecté détecté pour cette session est `elbrirchi47-cmd`. Aucun dépôt n'existait dans la liste accessible au moment de la préparation. Crée d'abord un dépôt public nommé `spin-global` sur GitHub, vide (sans README généré).

Depuis PowerShell, dans le dossier décompressé :

```powershell
git init
git branch -M main
git add .
git commit -m "Initial SPIN Global site"
git remote add origin https://github.com/elbrirchi47-cmd/spin-global.git
git push -u origin main
```

Puis dans GitHub : **Settings → Pages → Build and deployment → Source : GitHub Actions**. Le workflow présent dans `.github/workflows/pages.yml` publiera le site sur :

`https://elbrirchi47-cmd.github.io/spin-global/`

Si le dépôt est créé sous un autre nom, adapte les liens absolus dans `robots.txt` et `sitemap.xml`.

## Renforcer le compte GitHub

- Active la double authentification dans les paramètres de sécurité GitHub.
- Vérifie l'adresse e-mail du compte et conserve les codes de récupération hors ligne.
- Ne communique jamais ton mot de passe ni un Personal Access Token.
- N'ajoute aucun secret dans `index.html`, `site-config.js` ou dans un dépôt public.
- Vérifie régulièrement les alertes Dependabot.
- Dans Settings → Pages, sélectionne GitHub Actions ; active l'application stricte de HTTPS lorsque l'option est disponible.

## Architecture de production recommandée

Pour des ventes et paiements véritablement gérés par la plateforme, ajoute ensuite un backend hébergé séparément (API, base de données, authentification, journal de commandes, webhooks Stripe/PayPal et contrôles antifraude). Les clés secrètes restent côté serveur. Les pages actuelles constituent la vitrine et les outils navigateur, pas un processeur de paiement ni une plateforme de courtage.
