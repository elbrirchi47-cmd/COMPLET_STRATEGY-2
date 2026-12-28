# Sécurité — SPIN Global

## Règles à respecter

- Ne jamais committer de phrase de récupération, clé privée, clé API, mot de passe, fichier `.env` ou jeton d'accès.
- `site-config.js` est public : il ne doit contenir que des coordonnées et des URL de paiement publiques.
- Les clés Stripe, PayPal, exchange ou RPC privées doivent rester dans un backend / gestionnaire de secrets, jamais dans le navigateur ou dans GitHub Pages.
- Les transferts ETH depuis le Comptoir sont signés par MetaMask, sur Ethereum Mainnet uniquement, après confirmation explicite ; vérifie toujours l'adresse et le montant dans ton portefeuille.
- Les soldes, transactions, wallets, gains, PnL, contrats, chaînes et récompenses des modules de laboratoire sont locaux / simulés.
- Les états en `localStorage` peuvent être modifiés par l'utilisateur : ils ne constituent pas une base fiable de commandes, de comptes ou de preuves comptables.

## Publication

- Active la double authentification GitHub.
- Utilise un dépôt public sans secrets ; n'importe quel fichier commité devient publiquement lisible.
- Laisse les permissions du workflow Pages au minimum (`contents: read`, `pages: write`, `id-token: write`).
- Les actions du workflow sont épinglées à des SHA de commit.
- Vérifie les alertes Dependabot et les paramètres de sécurité du dépôt.

## Limitation CSP à connaître

Les blocs `<script>` intégrés sont autorisés par empreinte SHA-256. Les anciens modules utilisent toutefois des attributs d'événement HTML (`onclick`) générés à la volée ; la politique contient donc `script-src-attr 'unsafe-inline'` pour préserver leur fonctionnement. C'est un compromis de compatibilité, pas une CSP maximale. Pour une sécurité renforcée, il faudra convertir ces gestionnaires en `addEventListener` / délégation d'événements puis retirer cette exception.
