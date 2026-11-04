# Modulr Aircall Import

Projet indépendant pour importer un appel Aircall depuis une fiche client Modulr et créer une note normalisée dans Modulr.

## Workflow

1. Ouvrir une fiche client Modulr.
2. Cliquer sur `Récupérer un appel Aircall`.
3. Le userscript relève les numéros visibles sur la fiche.
4. Le backend recherche les appels Aircall récents correspondant à ces numéros via `raw_digits`.
5. S'il y a plusieurs appels, l'utilisateur choisit le bon.
6. Le backend fournit les métadonnées Aircall et les données IA disponibles.
7. Le userscript crée une note Modulr via `TasksManage.php` avec `event_type=195`.

## Format de note

`Contact téléphonique (JJ/MM/AAAA) - Collaborateur`

Contenu structuré : date/heure, sens entrant/sortant, numéro, durée, résumé, qualité/score, sentiment, sujets et actions à entreprendre.

## Sécurité

Les identifiants Aircall ne doivent jamais être placés dans le userscript. Ils restent côté serveur dans les variables d'environnement.

## Fichiers

- `modulr-aircall-import.user.js` : bouton Modulr, choix de l'appel et création de la note.
- `server.js` : bridge sécurisé vers Aircall.
- `.env.example` : variables nécessaires.
- `package.json` : dépendances Node.js.

## Données Aircall

Le rapprochement utilise `raw_digits`, recommandé par Aircall comme clé de recherche du correspondant externe. Les événements Conversation Intelligence (`summary.created`, `topics.created`, `action_item.created`, etc.) peuvent alimenter le backend. Les évaluations QA sont récupérables avec `GET /v1/calls/:call_id/evaluations`.

<!-- LTOA-INSTALLATION-START -->
## Liens d'installation et de mise à jour

Liens publics vérifiés sans connexion GitHub le 4 novembre 2026. Partager le lien « Installer » du script souhaité.

| Fichier | Version | Installation / `@downloadURL` | `@updateURL` |
|---|---|---|---|
| `modulr-aircall-import.user.js` | 1.2.2 | [Installer](https://raw.githubusercontent.com/BiggerThanTheMall/modulr-aircall-import/main/modulr-aircall-import.user.js) | [Vérifier la version](https://raw.githubusercontent.com/BiggerThanTheMall/modulr-aircall-import/main/modulr-aircall-import.user.js) |

### Si le lien affiche du code au lieu d'ouvrir l'installation

Dans Tampermonkey : **Tableau de bord → Utilitaires → Importer depuis une URL**. Coller le lien « Installer » ci-dessus, lancer l'import puis confirmer l'installation ou la mise à jour. Cette méthode permet l'import même si le navigateur ne reconnaît pas automatiquement un lien `.user.js`.

### Mises à jour automatiques

Les adresses indiquées sont présentes dans l'en-tête des fichiers et restent fixes. Dans les paramètres Tampermonkey, activer les vérifications de mise à jour et choisir une fréquence régulière. Vérifier aussi que la recherche de mises à jour est autorisée pour le script concerné. Une vérification manuelle permet de tester sans attendre la prochaine vérification planifiée.

Une modification du code sur GitHub doit être accompagnée d'une augmentation de `@version` pour être reconnue comme une nouvelle version. Un commit seul ne suffit pas. Si une installation conserve une ancienne adresse, importer une fois le lien actuel dans le script existant. Ne pas supprimer le script pour conserver ses réglages.

Documentation officielle : [import depuis une URL](https://www.tampermonkey.net/faq.php?q=Q106), [version du script](https://www.tampermonkey.net/documentation.php?q=version), [adresses de mise à jour](https://www.tampermonkey.net/documentation.php?q=update_url).
<!-- LTOA-INSTALLATION-END -->
