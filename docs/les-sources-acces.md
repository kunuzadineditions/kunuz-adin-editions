# LES SOURCES — Accès mixte et préparation de la mise en ligne

## Statut
Branche de préparation uniquement. Ne pas fusionner ni déployer avant validation éditoriale et technique. Les pages sont des maquettes navigables non indexables, pas des ressources religieuses finalisées. Le paiement, les comptes et les droits en production ne sont pas modifiés.

## Contrat des URL permanentes
- /les-sources : bibliothèque
- /les-sources/ramadan-1448 : sommaire de l'édition
- /les-sources/ramadan-1448/01 à /14 : modules
- /les-sources/ramadan-1448/references : références complètes
- Une URL inconnue renvoie une 404. Les liens ne dépendent pas du titre des modules.
- Ne pas supprimer ni recycler ces URL dans une prochaine édition.

## Accès validé par Ahmed
Le socle d'enseignement, les preuves, leurs références et leurs explications nécessaires à la compréhension sont ouverts sans compte. Les audios, films, quiz et fiches complémentaires inclus dans le Pack Cœur Vivant sont réservés aux bénéficiaires, sans abonnement.

### Achat sur le site
Le dépôt contient déjà Stripe Checkout (app/api/checkout/route.ts), un webhook Stripe signé (app/api/webhook/route.ts) et un client Supabase (lib/supabase.ts). Le code inspecté ne suffit pas à démontrer l’existence d'un compte client opérationnel ni à déterminer tous les identifiants des offres du Pack. Vérifier les flux complets et les références Stripe exactes avant toute modification.
1. Créer ou réutiliser un compte client à email vérifié (Supabase Auth, de préférence lien de connexion à usage unique).
2. Une fois le paiement confirmé côté serveur, identifier précisément la référence Pack à l'aide d'une liste autorisée de produits/prix. Ne pas déduire le droit d'un montant, d'une description libre ou d'une URL de succès.
3. Enregistrer un droit durable et idempotent lié à la commande et au compte. Pour une commande invitée, rattacher après vérification de l'email et de la commande ; ne pas créer un droit sur la simple saisie d'un email.
4. Traiter les remboursements et annulations selon la politique commerciale validée, sans modifier la logique de paiement existante.

### Achat externe (TikTok Shop, librairie, vente directe)
1. Créer un code aléatoire individuel par Pack vendu, dans un espace administratif protégé.
2. En base, ne stocker qu'une empreinte cryptographique du code (idéalement HMAC avec secret serveur), l'origine de vente et son statut. Afficher le code complet uniquement à la génération, sans le mettre dans Git, les journaux ou les URL.
3. Le lecteur se connecte au même compte vérifié puis soumet son code via POST. Contrôler et limiter les tentatives ; réponse générique pour les codes invalides.
4. Transaction atomique : marquer le code utilisé et attribuer le droit à ce même compte une seule fois. Prévoir une récupération administrative auditée et la gestion du remboursement, sans réactiver automatiquement un code diffusé.
5. Le lecteur retrouve ensuite ses contenus via son compte, sans ressaisir le code. Un QR imprimé dans le livret ne contient jamais un code individuel.

## Modèle de données à préparer dans Supabase
- Entitlements : user_id, scope, source, source_ref unique, granted_at, revoked_at.
- Activation_codes : id, code_digest unique, scope, source_ref, created_at, redeemed_by, redeemed_at, disabled_at.
- Événements de paiement traités : stripe_event_id unique, suivi d'idempotence.
- RLS ; accès d'administration via serveur uniquement. Ne jamais exposer service_role au navigateur.
- Les documents, audios et vidéos réservés sont stockés en espace privé ; vérifier le droit côté serveur avant chaque remise de contenu ou URL temporaire signée. Pas de protection uniquement CSS/JavaScript.
- Aucun registre de péchés, confidences ou pratiques religieuses personnelles. Les fiches de réflexion peuvent rester locales ou imprimables.

## Contrôles avant ouverture
- Construire le projet et vérifier les 17 routes (bibliothèque, sommaire, 14 modules, références), puis 404 et liens de navigation.
- Tester sur mobile et desktop, avec la charte du site, sans compte.
- Vérifier les textes du Qur’ān (traduction Muhammad Hamidullah et droit de diffusion), les références des hadiths et les explications des oulémas ; validation des points de jurisprudence par un savant compétent.
- Tester en préproduction les paiements Stripe, double livraison de webhook, paiement non éligible, remboursement, code valide/incorrect/déjà utilisé, deux tentatives simultanées, déconnexion et accès direct à une ressource réservée.
- Aucun moyen de paiement réel, aucune migration de production ni envoi de codes tant que les tests n’ont pas été validés.
- Publier uniquement après accord du propriétaire. À ce moment seulement, générer les QR au domaine existant, tester scans Android/iPhone et sur épreuve A6, intégrer au PDF corrigé.
