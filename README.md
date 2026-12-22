# FMBusiness

> **Projet en cours de développement** : FMBusiness est une vitrine web tech en évolution. De nouvelles fonctionnalités, améliorations et produits sont ajoutés régulièrement.

FMBusiness est une boutique digitale basée en Angola pour présenter des téléphones, tablettes, accessoires et équipements électroniques. Le catalogue permet aux visiteurs de rechercher des produits, de filtrer les catégories et de passer commande directement via WhatsApp Business.

## Fonctionnalités

- Catalogue de produits en Anglais, Français et Portugais
- Recherche par produit, marque, description ou référence
- Filtrage par catégorie
- Affichage des prix en Kwanzas (Kz) et en Dollars américains (USD)
- Indication du stock disponible ou limité
- Commande directe sur WhatsApp avec le détail du produit
- Interface responsive adaptée aux ordinateurs, tablettes et mobiles
- Liens vers les réseaux sociaux

## Aperçu

L'application présente un catalogue regroupant notamment :

- iPhone et smartphones Android
- Tablettes
- Chargeurs et powerbanks
- Cables et coques de protection
- Ecouteurs, enceintes et montres connectées

## Technologies

- HTML5
- CSS3
- JavaScript vanilla
- WhatsApp API via liens `wa.me`

## Utilisation locale

Le projet ne nécessite pas de build ni de dépendance.

1. Cloner le dépôt :

```bash
git clone https://github.com/bienvni/Fmbusiness.git
cd Fmbusiness
```

2. Ouvrir `index.html` directement dans un navigateur, ou lancer un serveur local :

```bash
python3 -m http.server 8000
```

3. Accéder à `http://localhost:8000`.

## Structure du projet

```text
.
├── index.html                 # Structure principale de la page
├── style.css                  # Mise en page et responsive design
├── script.js                  # Catalogue, langues, filtres et liens WhatsApp
├── logo-fmbusiness.png        # Logo de la marque
├── imagegeminiheaders.jpg     # Image principale du hero
├── baladeuretaiprods.jpg      # Visuel produits audio
├── tabletteettelephone.jpg    # Visuel telephones et tablettes
└── powerbank.jpg              # Visuel chargeurs et accessoires
```

## Configuration

Les paramètres principaux se trouvent dans `script.js` :

- `WHATSAPP_NUMBER` : numéro WhatsApp Business avec l'indicatif pays
- `UI_TEXT` : traductions Portugais, Français et Anglais
- `CATEGORIES` : catégories du catalogue
- `PRODUCTS` : produits, prix, stock et descriptions

Pour modifier les prix, les images ou les informations des produits, il suffit d'éditer les objets du tableau `PRODUCTS` dans `script.js`.

## Feuille de route

FMBusiness reste un projet actif. Les prochaines améliorations pourront inclure :

- Gestion dynamique du stock
- Ajout de nouvelles catégories et produits
- Systeme de paiement en ligne
- Tableau de bord administrateur
- Connexion a une base de donnees
- Versions PWA ou application mobile
- Deploiement d'une API de catalogue
- Optimisation SEO et suivi analytics

## Statut

**En cours d'exploitation et de développement continu.**

Les prix, disponibilités et contenus peuvent évoluer.

## Auteur

FMBusiness

Projet maintenu par Bienvni.
