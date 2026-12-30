# Préversion privée de LES SOURCES

## État
La branche feature/les-sources-ramadan-1448 ne doit pas être fusionnée automatiquement. Aucun secret de préversion dans Git. Aucun lien vers LES SOURCES dans les menus publics.

## Configuration sur l'hébergement de préproduction
Utiliser de préférence la protection d'accès native de l'hébergeur sur le déploiement de cette branche, en HTTPS. En complément, le contrôle d'accès de l'application protège les routes LES SOURCES à la fois dans proxy.ts et dans la page serveur.
- LES_SOURCES_PUBLIC : laisser absente ou false sur tous les environnements jusqu'à autorisation explicite.
- LES_SOURCES_PREVIEW_PASSWORD : secret serveur, généré aléatoirement, au moins 24 caractères, uniquement dans les variables du déploiement de test.
- Identifiant du contrôle HTTP Basic : preview.
- Sans secret suffisant et sans autorisation publique, la route est masquée (404). Avec secret, elle nécessite une authentification ; les réponses privées interdisent la mise en cache et l'indexation.
- Ne pas utiliser de mot de passe partagé par mail ou chat, ne jamais mettre le secret dans le code, l'URL, une variable NEXT_PUBLIC ou le PDF.
- Le dépôt source est public : ne pas y déposer de ressources privées ni de contenus premium non publiés. Le contrôle des pages n'est pas la protection du dépôt lui-même et ne remplace pas les droits du Pack.

## Recette avant ouverture
1. Créer une préversion pour cette branche, avec l'hébergement existant. Ne pas modifier le déploiement de www.kunuz-adin-editions.com.
2. Tester les 17 adresses sur mobile/ordinateur ainsi que les variantes encodées, requêtes de navigation Next.js, paramètres, accès sans compte de préversion, mauvais mot de passe, 404, en-têtes sans cache. Ne pas exposer les médias privés dans public/.
3. Vérifier les modules, références, droits Pack et commandes en mode test. Préserver la boutique et les paiements en production.
4. Finaliser les destinations, préparer les QR avec le domaine pérenne, vérifier les scans sur épreuve ; ne pas réutiliser l'adresse temporaire de préproduction.
5. Le jour d'ouverture choisi par Ahmed : vérifier les pages et ressources, désactiver la protection de préversion pour l'environnement de production en activant explicitement LES_SOURCES_PUBLIC=true, retirer l'avis de brouillon et le noindex si approprié, ajouter le lien au menu public, tester la mise en ligne. Ne pas ouvrir automatiquement à une date estimée.
6. Prévoir un retour arrière : remettre LES_SOURCES_PUBLIC=false et supprimer le secret de production ; retirer les liens de navigation publics et vérifier la fermeture.

Il faut distinguer la recette de préversion (accès équipe) et le futur accès client Pack Cœur Vivant (droits liés au compte/commande ou code individuel).
