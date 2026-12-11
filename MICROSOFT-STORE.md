# MAKII sur le Microsoft Store : pas à pas

Dans le Store, Microsoft signe l'application lui-même : plus d'écran bleu SmartScreen.

## 1. Créer le compte développeur (gratuit pour un particulier)
1. Va sur https://storedeveloper.microsoft.com et clique **Commencer** (compte individuel).
2. Connecte-toi avec ton compte Microsoft, remplis ton nom, ton pays, ton adresse.
3. Vérification d'identité : une pièce d'identité et un selfie (fait par toi, sur le site de Microsoft).
   Ça prend de quelques heures à quelques jours.

## 2. Réserver le nom « MAKII »
1. Partner Center (https://partner.microsoft.com/dashboard/apps-and-games/overview) › **Nouveau produit** › **Application MSIX ou PWA**.
2. Nom : `MAKII` › **Réserver le nom du produit**.

## 3. Me donner (ou mettre dans GitHub) les 3 valeurs d'identité
Dans Partner Center › MAKII › **Gestion des produits › Identité du produit**, copie :

| Partner Center | Variable GitHub |
|---|---|
| Package/Identity/Name (ex. `12345TolyRS.MAKII`) | `STORE_IDENTITY_NAME` |
| Package/Identity/Publisher (ex. `CN=1A2B3C4D-…`) | `STORE_PUBLISHER` |
| Package/Properties/PublisherDisplayName (ex. `Toly R.S`) | `STORE_PUBLISHER_DISPLAY_NAME` |

Ce ne sont pas des mots de passe : tu peux me les coller dans la conversation et je les mets dans GitHub.
(Ou toi-même : dépôt MAKII-ordi › Settings › Secrets and variables › Actions › onglet **Variables**.)

## 4. Construire le paquet Store
GitHub › MAKII-ordi › **Actions › MAKII Microsoft Store › Run workflow**.
À la fin, télécharge **MAKII-Microsoft-Store** (Artifacts) : il contient `MAKII-Store-x64.appx` et `MAKII-Store-arm64.appx`.

## 5. Soumettre
Dans Partner Center › MAKII › **Commencer la soumission** :
- **Tarification** : Gratuit · tous les marchés.
- **Propriétés** : catégorie **Jeux › Action et aventure** (ou Famille et enfants) · politique de confidentialité : l'adresse de ta page PRIVACY.
- **Classification par âge** : questionnaire IARC, mêmes réponses que pour Google Play (PEGI 3).
- **Packages** : glisse les deux fichiers `.appx`.
  L'avertissement sur `runFullTrust` est normal pour une app Electron (« Restricted capability »).
  Justification à écrire : *MAKII is a desktop game built with Electron; runFullTrust is required to run the game executable.*
- **Fiche du Store** : description (reprends celle de Google Play), captures d'écran (au moins une, 1366×768 ou plus), logo.
- **Envoyer pour certification**. Réponse en général sous 1 à 3 jours.

## 6. Lien pour le site web
Une fois publiée, l'app a une adresse du type `https://apps.microsoft.com/detail/9XXXXXXXXXXX`.
Mets ce lien sur le bouton **Windows** du site ; garde le lien GitHub `.exe` en second choix (« télécharger sans le Store »).
