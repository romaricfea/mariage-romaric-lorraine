# Mettre le site en ligne (GitHub + Vercel)

Comptez 15 minutes, sur un ordinateur. Tout est gratuit.

## Ce que contient le dossier

- `index.html` : la page
- `style.css` : les couleurs et la mise en forme
- `script.js` : **vos textes sont tout en haut**, dans le bloc `CONFIG`
- `photos/` : `accueil.jpg` (grande photo), `galerie-1.jpg` à `galerie-5.jpg`, `apercu.jpg` (image affichée quand on partage le lien)

Pour changer une photo, remplacez le fichier par le vôtre **en gardant le même nom**.

## Étape 1 : mettre les fichiers sur GitHub

1. Créez un compte gratuit sur **github.com** (bouton *Sign up*).
2. En haut à droite, cliquez sur **+** puis **New repository**.
3. Nom : `mariage-lorraine-romaric`. Laissez *Public* coché. Cliquez sur **Create repository**.
4. Sur la page suivante, cliquez sur le lien **uploading an existing file**.
5. Ouvrez le dossier `site-mariage` sur votre ordinateur, sélectionnez **tout son contenu** (index.html, style.css, script.js, le dossier photos…) et glissez-le dans la fenêtre. Ne glissez pas le dossier `site-mariage` lui-même : `index.html` doit être à la racine.
6. Attendez la fin du chargement, puis cliquez sur **Commit changes** en bas.

## Étape 2 : publier avec Vercel

1. Allez sur **vercel.com** et cliquez sur **Sign Up**. Choisissez le plan gratuit (*Hobby*) et **Continue with GitHub**.
2. Autorisez Vercel à accéder à votre compte GitHub.
3. Cliquez sur **Add New…** puis **Project**.
4. Dans la liste, trouvez `mariage-lorraine-romaric` et cliquez sur **Import**.
5. Ne changez aucun réglage (*Framework Preset* : *Other*). Cliquez sur **Deploy**.
6. Après environ une minute, Vercel affiche votre lien, du type `https://mariage-lorraine-romaric.vercel.app`. C'est ce lien que vous envoyez à vos invités.

## Étape 3 : soigner l'aperçu sur WhatsApp

Pour que la photo s'affiche quand vous partagez le lien :

1. Sur GitHub, ouvrez `index.html` et cliquez sur le crayon (*Edit*).
2. Trouvez la ligne `<meta property="og:image" content="photos/apercu.jpg">`.
3. Remplacez `photos/apercu.jpg` par votre lien complet, par exemple `https://mariage-lorraine-romaric.vercel.app/photos/apercu.jpg`.
4. Cliquez sur **Commit changes**. Vercel remet le site à jour tout seul en une minute.

## Modifier le site plus tard

- **Un texte, un horaire, le hashtag** : sur GitHub, ouvrez `script.js`, cliquez sur le crayon, modifiez le bloc `CONFIG` en haut, puis **Commit changes**.
- **Une photo** : ouvrez le dossier `photos` sur GitHub, **Add file** puis **Upload files**, déposez la nouvelle photo avec le même nom, puis **Commit changes**.

Chaque modification enregistrée sur GitHub est mise en ligne automatiquement par Vercel, au même lien.

## Plus simple encore : Netlify Drop

Si vous ne voulez pas de compte GitHub : allez sur **app.netlify.com/drop**, glissez le dossier `site-mariage` entier dans la page, et Netlify vous donne un lien. Créez un compte gratuit Netlify pour garder le site en ligne. Pour le modifier, il faudra à nouveau glisser le dossier.

## À vérifier avant d'envoyer le lien

- Les horaires 09h30, 11h30 et 18h00 du programme sont des propositions (seuls 10h00 et 14h00 sont confirmés).
- Le hashtag `#RomaricEtLorraine2027` et le texte de la tenue sont des propositions.
- La galerie utilise vos trois photos (Akan, Dida, Yacouba) et deux recadrages : vous pouvez en ajouter jusqu'à 6.
- Faites un essai du bouton « Répondre à l'invitation » : la réponse doit arriver sur votre WhatsApp.
