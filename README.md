# Portfolio Elhadj Diallo

Site portfolio en React + Vite + Tailwind. Aucune base de données : tout le contenu est dans des fichiers du projet.

## Ajouter une application, une astuce ou un tutoriel

1. Sur GitHub, ouvre le dossier `src/posts/`.
2. Ouvre `_modele.md`, copie son contenu, puis **Add file › Create new file**.
3. Nomme le fichier en minuscules avec des tirets, par exemple `appli-conges.md`. Ce nom devient l'adresse : `/ressources/appli-conges`.
4. Colle le modèle, remplis les champs du haut (`title`, `type`, `tag`, `excerpt`, `date`), mets `draft: false`, écris le contenu en dessous.
5. **Commit changes**. Cloudflare remet le site à jour tout seul en une à deux minutes.

**Version anglaise (facultative)** : crée un fichier du même nom dans `src/posts/en/` avec seulement `title`, `excerpt` et le texte en anglais. Sans ce fichier, la version anglaise du site affiche le contenu en français avec un petit message.

`type` accepte `application`, `astuce` ou `tutoriel`. Pour une image, dépose-la dans `public/images/` puis écris `cover: /images/nom-du-fichier.png`.

## Modifier le texte du site

Tout le texte du site est dans `src/content.ts`, en deux blocs : `fr` (français) et `en` (anglais). Quand tu modifies une phrase dans l'un, pense à la modifier dans l'autre.
Le visiteur change de langue avec le bouton FR | EN ; un lien direct vers la version anglaise : `https://elhadj-diallo.pages.dev/?lang=en`.

Les informations communes (e-mail, LinkedIn, photo, CV) sont dans `links`, en haut du fichier. `cvUrlEn` permet d'ajouter un CV en anglais.
C'est aussi là que tu renseignes :

- `linkedin` : l'adresse de ton profil LinkedIn ;
- `photoUrl` : ta photo, déposée dans `public/` (ex. `/photo.jpg`) ;
- `cvUrl` : ton CV en PDF, déposé dans `public/` (ex. `/cv-elhadj-diallo.pdf`) ;
- `imageUrl` des projets personnels : leurs captures d'écran.

Un champ laissé vide masque simplement le bouton ou l'image correspondant.

Deux sections n'apparaissent que lorsque tu les remplis dans `src/content.ts` :

- `certifications` : tes certifications Microsoft (PL-900, PL-200…), avec le lien vers ton badge Microsoft Learn ;
- `testimonials` : des recommandations réelles, par exemple copiées depuis LinkedIn (avec l'accord de leur auteur).

Le bloc « En ce moment » (`now`) et la disponibilité (`availability`) se mettent à jour au même endroit.

## Mise en ligne sur Cloudflare Pages (une seule fois)

1. **GitHub** : crée un dépôt (ex. `portfolio`) et envoie-y ce dossier :
   ```
   git init
   git add .
   git commit -m "Portfolio"
   git branch -M main
   git remote add origin https://github.com/TON-COMPTE/portfolio.git
   git push -u origin main
   ```
2. **Cloudflare** : Workers & Pages › Create › Pages › Connect to Git, choisis le dépôt.
3. Réglages du build :
   - Framework preset : **Vite** (ou None)
   - Build command : `npm run build`
   - Build output directory : `dist`
4. **Save and Deploy**. Le site est en ligne sur `xxx.pages.dev`.

Ensuite, chaque modification poussée sur `main` redéploie automatiquement le site.

## Nom de domaine

Dans le projet Pages : **Custom domains › Set up a custom domain**, puis saisis ton domaine (ex. `elhadjsaidoudiallo.fr`).
Si le domaine est acheté chez Cloudflare, la configuration DNS est automatique ; sinon, Cloudflare indique l'enregistrement à ajouter chez ton registrar.

## En local

```
npm install
npm run dev
```
