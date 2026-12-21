# PowerDocu Viewer v__VERSION__

Transforme un export [PowerDocu](https://github.com/modery/PowerDocu) en documentation technique navigable et uniforme.

**Version en ligne, sans installation :** __HOME_URL__ (le ZIP est lu dans votre navigateur, rien n'est envoyé).

## Nouveau : directement depuis l'export de la solution

Dans la version en ligne (__HOME_URL__), déposez le ZIP exporté depuis Power Apps › Solutions : la documentation est générée sans PowerDocu (applications, écrans et formules, flux et étapes, tables Dataverse, variables, références de connexion, contrôle qualité) et s'exporte en **Word**, **PDF** ou **HTML hors ligne**, pour toute la solution ou un seul élément.

Ce script reste utile pour restyler un export PowerDocu existant.

## Ce que fait l'outil

- **Toutes les pages PowerDocu restylées** de façon homogène : même police, mêmes titres, tableaux lisibles et défilants, code, valeurs mises en évidence, thème clair ou sombre.
- **Arborescence classée** : solution (sections, variables d'environnement, rôles, choix), applications canvas (pages, écrans, sources de données), applications pilotées par modèle, flux cloud (pages et actions), flux de bureau, agents Copilot Studio (rubriques, connaissances), modèles IA, flux de processus métier, dataflows, tables Dataverse, maquettes de formulaires, ressources web et diagrammes.
- **Sources de données et connecteurs par catégorie**, détectés automatiquement : Dataverse (tables, choix, vues), SharePoint, Excel, Outlook, Office 365 Utilisateurs, Power Automate, Approbations, Teams, OneDrive, SQL Server… et tout autre connecteur trouvé dans l'export.
- **Aucune page omise** : ce qui n'entre dans aucune catégorie apparaît sous « Autres pages ».
- **Recherche** dans l'arborescence et dans les titres de toutes les pages (touche `/`).
- **Documentation à télécharger** depuis la version en ligne : un ZIP avec les pages restylées et `viewer.html`, consultable hors ligne.
- **Français / anglais** : bouton FR | EN dans la barre du haut.
- **Diagrammes zoomables** (molette, glisser, touches + et -), liens partageables, boutons précédent / suivant, affichage mobile.

## Prérequis

- Python 3.8 ou plus récent ([python.org](https://www.python.org/downloads/) — cochez « Add Python to PATH »).
- Aucune dépendance à installer.

## Mode opératoire

1. Dans PowerDocu, documentez votre solution en choisissant le format **HTML**.
2. Glissez le **ZIP** ou le **dossier** de l'export sur `GenererViewer.bat`.
   - Ou en ligne de commande : `python powerdocu_viewer.py "C:\Exports\Solution_MaSolution.zip" --open`
3. La documentation s'ouvre dans le navigateur. Ensuite, double-cliquez sur `viewer.html` dans le dossier de l'export.

## Bon à savoir

- Le script **modifie les pages en place** : il ajoute dans chaque page un lien vers `_viewer/pdv-theme.css` et `_viewer/pdv-page.js`. Les pages restent lisibles sans le viewer. Faites une copie de l'export si vous voulez garder l'original intact.
- **Relançable sans risque** : une nouvelle exécution remplace proprement l'ancienne mise en forme (y compris celle de la version 1).
- `viewer.html` doit rester **dans le dossier de l'export**. Pour publier la documentation sur un serveur, copiez tout le dossier.
- Pour la partager sans installation, compressez le dossier et déposez-le dans la version en ligne.

## Dépannage

| Message | Solution |
|---|---|
| Python n'est pas reconnu | Réinstallez Python en cochant « Add Python to PATH », ou utilisez la version en ligne. |
| Ne ressemble pas à un export PowerDocu | Vérifiez que la documentation est au format HTML (fichier `solution-*.html` ou dossiers `AppDoc …`, `FlowDoc …`). |
| Pages vides dans le viewer | `viewer.html` a été déplacé : remettez-le à la racine de l'export. |

Créé par Elhadj Diallo — __HOME_URL__
