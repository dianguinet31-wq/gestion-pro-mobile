# Gestion Pro Mobile

Application mobile professionnelle de gestion commerciale pour boutiques,
supermarches, grossistes et PME. Devise FCFA, interface en francais,
mode hors connexion.

## Modules
Tableau de bord, caisse POS, stock, dettes clients et fournisseurs separees,
factures/devis/recus, clients, fournisseurs, depenses et benefices,
rapports Excel/PDF, alertes, utilisateurs et roles, parametres entreprise,
sauvegarde et restauration.

## Comptes de demonstration
- admin / BAMAKO (administrateur)
- gestionnaire / 1234
- caissier / 1234
- vendeur / 1234

## Technologie
Capacitor : un seul code, vraie application Android (APK/AAB) et iOS.
- www/ : interface mobile
- capacitor.config.json : identite de l application (com.gestionpro.app)
- scripts/make_assets.py : icone et ecran de demarrage
- .github/workflows/build-android.yml : GitHub fabrique l APK automatiquement

## Fabriquer l APK Android
1. Pousser ce projet sur GitHub (branche main).
2. Onglet Actions > Build Android APK (demarre tout seul).
3. Quand c est vert, telecharger l artefact gestion-pro-apk.
4. Decompresser et installer app-debug.apk sur un telephone Android.

## Developper en local
    npm install
    npx cap add android
    npx cap add ios
    npx cap sync
    npx cap open android

iOS : ouvrir le projet dans Xcode sur un Mac. Publication App Store :
compte Apple Developer requis.
