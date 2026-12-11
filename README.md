# MAKII pour ordinateur

Le maki saute à travers Madagascar, maintenant sur Windows, Mac et Linux.

## Télécharger

Liens directs (toujours la dernière version) :

| Système | Lien |
|---|---|
| **Windows 10/11** (la plupart des PC) | [MAKII-Windows-Setup.exe](https://github.com/Ranjasonsafidy/MAKII-ordi/releases/latest/download/MAKII-Windows-Setup.exe) |
| Windows sans installation | [MAKII-Windows-Portable.exe](https://github.com/Ranjasonsafidy/MAKII-ordi/releases/latest/download/MAKII-Windows-Portable.exe) |
| Windows ARM (Surface Pro X, Snapdragon) | [MAKII-Windows-ARM64-Setup.exe](https://github.com/Ranjasonsafidy/MAKII-ordi/releases/latest/download/MAKII-Windows-ARM64-Setup.exe) |
| Windows 32 bits | [MAKII-Windows-32bit-Setup.exe](https://github.com/Ranjasonsafidy/MAKII-ordi/releases/latest/download/MAKII-Windows-32bit-Setup.exe) |
| **Mac** (Intel et Apple Silicon) | [MAKII-Mac.dmg](https://github.com/Ranjasonsafidy/MAKII-ordi/releases/latest/download/MAKII-Mac.dmg) · [MAKII-Mac.zip](https://github.com/Ranjasonsafidy/MAKII-ordi/releases/latest/download/MAKII-Mac.zip) |
| **Linux** (toutes distributions) | [MAKII-Linux.AppImage](https://github.com/Ranjasonsafidy/MAKII-ordi/releases/latest/download/MAKII-Linux.AppImage) |
| Ubuntu, Debian, Mint | [MAKII-Linux.deb](https://github.com/Ranjasonsafidy/MAKII-ordi/releases/latest/download/MAKII-Linux.deb) |
| Fedora, openSUSE, Red Hat | [MAKII-Linux.rpm](https://github.com/Ranjasonsafidy/MAKII-ordi/releases/latest/download/MAKII-Linux.rpm) |
| Linux archive | [MAKII-Linux.tar.gz](https://github.com/Ranjasonsafidy/MAKII-ordi/releases/latest/download/MAKII-Linux.tar.gz) |
| Linux ARM (Raspberry Pi 4/5) | [AppImage](https://github.com/Ranjasonsafidy/MAKII-ordi/releases/latest/download/MAKII-Linux-arm64.AppImage) · [deb](https://github.com/Ranjasonsafidy/MAKII-ordi/releases/latest/download/MAKII-Linux-arm64.deb) |
| **Tout en un seul fichier** | [MAKII-Tout.zip](https://github.com/Ranjasonsafidy/MAKII-ordi/releases/latest/download/MAKII-Tout.zip) |

## Installer

### Windows
1. Ouvrez `MAKII-Windows-Setup.exe`.
2. Si l'écran bleu « Windows a protégé votre ordinateur » apparaît : cliquez **Informations complémentaires**, puis **Exécuter quand même**.
   (Ce message s'affiche pour toute nouvelle application qui n'a pas encore de certificat de signature ; MAKII ne contient rien de dangereux.)
3. Suivez l'installation : MAKII apparaît sur le bureau et dans le menu Démarrer.

### Mac
1. Ouvrez `MAKII-Mac.dmg` et glissez **MAKII** dans **Applications**.
2. Première ouverture : **clic droit** (ou Ctrl+clic) sur MAKII › **Ouvrir** › **Ouvrir**.
   Sur macOS 15 et plus : Réglages Système › Confidentialité et sécurité › en bas, **Ouvrir quand même**.
3. Si macOS dit que l'app est « endommagée » : ouvrez Terminal et tapez `xattr -cr /Applications/MAKII.app`.

### Linux
- **AppImage** : `chmod +x MAKII-Linux.AppImage && ./MAKII-Linux.AppImage`
  (sur Ubuntu 22.04+ il faut parfois `sudo apt install libfuse2`).
- **Ubuntu / Debian** : `sudo apt install ./MAKII-Linux.deb`
- **Fedora** : `sudo dnf install ./MAKII-Linux.rpm`

## Jouer
Espace ou clic = sauter · ← → = tourner la caméra · molette = zoom · P = pause · F11 = plein écran.

© 2026 Toly R.S. Tous droits réservés.
