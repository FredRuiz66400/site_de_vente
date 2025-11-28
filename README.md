# LuxeShop - Backend API Documentation

## 🚀 Démarrage rapide

### Prérequis

- Docker et Docker Compose installés
- Port 80, 3306, et 8080 disponibles

### Installation

1. **Démarrer les services Docker**

```bash
cd "/home/makiavel/Documents/site de vente"
docker compose up -d --build
```

2. **Vérifier que les conteneurs sont actifs**

```bash
docker compose ps
```

3. **Accéder aux services**

- **Site web + API** : http://localhost
- **phpMyAdmin** : http://localhost:8080
  - Serveur : `mysql`
  - Utilisateur : `root`
  - Mot de passe : `root_password`
- **MySQL direct** : localhost:3306
  - Base de données : `luxeshop_db`
  - Utilisateur : `luxeshop_user`
  - Mot de passe : `luxeshop_password`

### Arrêter les services

```bash
docker compose down
```

### Supprimer les données (reset complet)

```bash
docker compose down -v
```

---

## 📡 API Endpoints

### Base URL

```
http://localhost/api
```

### Products

#### GET /api/products/read.php

Récupérer tous les produits

**Réponse :**

```json
{
  "success": true,
  "count": 6,
  "data": [
    {
      "id": 1,
      "name": "Montre Élégance",
      "price": 249.0,
      "category": "accessories",
      "description": "...",
      "image": "https://...",
      "stock": 15,
      "created_at": "2024-01-01 12:00:00"
    }
  ]
}
```

#### GET /api/products/read.php?id=1

Récupérer un produit spécifique

#### GET /api/products/read.php?category=electronics

Filtrer par catégorie (electronics, fashion, accessories)

#### POST /api/products/create.php

Créer un nouveau produit (admin)

**Body :**

```json
{
  "name": "Nouveau Produit",
  "price": 99.99,
  "category": "electronics",
  "description": "Description du produit",
  "image": "https://...",
  "stock": 10
}
```

---

### Orders

#### POST /api/orders/create.php

Créer une nouvelle commande

**Body :**

```json
{
  "customer_name": "Jean Dupont",
  "customer_email": "jean@example.com",
  "customer_phone": "+33 6 12 34 56 78",
  "total": 428.0,
  "items": [
    {
      "product_id": 1,
      "quantity": 1,
      "price": 249.0
    },
    {
      "product_id": 2,
      "quantity": 1,
      "price": 179.0
    }
  ]
}
```

**Réponse :**

```json
{
  "success": true,
  "message": "Order created successfully.",
  "order_id": 1
}
```

---

### Users

#### POST /api/users/register.php

Inscription d'un nouvel utilisateur

**Body :**

```json
{
  "name": "Jean Dupont",
  "email": "jean@example.com",
  "password": "motdepasse123"
}
```

#### POST /api/users/login.php

Connexion utilisateur

**Body :**

```json
{
  "email": "jean@example.com",
  "password": "motdepasse123"
}
```

**Réponse :**

```json
{
  "success": true,
  "message": "Login successful.",
  "user": {
    "id": 1,
    "name": "Jean Dupont",
    "email": "jean@example.com"
  }
}
```

---

## 🧪 Tests avec cURL

### Récupérer tous les produits

```bash
curl http://localhost/api/products/read.php
```

### Récupérer un produit spécifique

```bash
curl http://localhost/api/products/read.php?id=1
```

### Créer une commande

```bash
curl -X POST http://localhost/api/orders/create.php \
  -H "Content-Type: application/json" \
  -d '{
    "customer_name": "Test User",
    "customer_email": "test@example.com",
    "customer_phone": "+33 6 12 34 56 78",
    "total": 249.00,
    "items": [
      {
        "product_id": 1,
        "quantity": 1,
        "price": 249.00
      }
    ]
  }'
```

### S'inscrire

```bash
curl -X POST http://localhost/api/users/register.php \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Nouveau User",
    "email": "nouveau@example.com",
    "password": "password123"
  }'
```

### Se connecter

```bash
curl -X POST http://localhost/api/users/login.php \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@luxeshop.fr",
    "password": "password123"
  }'
```

---

## 🗄️ Structure de la base de données

### Table `products`

- `id` : INT (Primary Key)
- `name` : VARCHAR(255)
- `price` : DECIMAL(10,2)
- `category` : VARCHAR(100)
- `description` : TEXT
- `image` : VARCHAR(500)
- `stock` : INT
- `created_at` : TIMESTAMP

### Table `users`

- `id` : INT (Primary Key)
- `name` : VARCHAR(255)
- `email` : VARCHAR(255) (Unique)
- `password` : VARCHAR(255) (Hashed)
- `created_at` : TIMESTAMP

### Table `orders`

- `id` : INT (Primary Key)
- `user_id` : INT (Foreign Key)
- `customer_name` : VARCHAR(255)
- `customer_email` : VARCHAR(255)
- `customer_phone` : VARCHAR(50)
- `total` : DECIMAL(10,2)
- `status` : VARCHAR(50)
- `created_at` : TIMESTAMP

### Table `order_items`

- `id` : INT (Primary Key)
- `order_id` : INT (Foreign Key)
- `product_id` : INT (Foreign Key)
- `quantity` : INT
- `price` : DECIMAL(10,2)

---

## 🔧 Dépannage

### Les conteneurs ne démarrent pas

```bash
docker compose logs
```

### Réinitialiser la base de données

```bash
docker compose down -v
docker compose up -d
```

### Accéder au conteneur PHP

```bash
docker exec -it luxeshop-php bash
```

### Accéder au conteneur MySQL

```bash
docker exec -it luxeshop-mysql mysql -u root -p
# Mot de passe: root_password
```

### Vérifier les logs d'un service spécifique

```bash
docker compose logs php-apache
docker compose logs mysql
docker compose logs phpmyadmin
```

---

## 📁 Structure du projet

```
site de vente/
├── api/
│   ├── config/
│   │   ├── database.php      # Configuration DB
│   │   └── cors.php           # Configuration CORS
│   ├── models/
│   │   ├── Product.php        # Modèle Product
│   │   ├── User.php           # Modèle User
│   │   └── Order.php          # Modèle Order
│   ├── products/
│   │   ├── read.php           # GET products
│   │   └── create.php         # POST product
│   ├── orders/
│   │   └── create.php         # POST order
│   └── users/
│       ├── register.php       # POST register
│       └── login.php          # POST login
├── database/
│   └── init.sql               # Script d'initialisation
├── docker-compose.yml         # Configuration Docker
├── Dockerfile                 # Image PHP personnalisée
├── index.html                 # Frontend
├── boutique.js                # JavaScript frontend
└── style.css                  # Styles CSS
```

---

## 🔐 Sécurité

- ✅ Mots de passe hashés avec bcrypt
- ✅ Requêtes préparées (protection SQL injection)
- ✅ Validation des données
- ✅ CORS configuré
- ⚠️ **Pour la production** :
  - Changer tous les mots de passe
  - Configurer CORS pour domaines spécifiques
  - Ajouter authentification JWT
  - Activer HTTPS

---

## 📝 Données de test

**Utilisateur admin :**

- Email : `admin@luxeshop.fr`
- Mot de passe : `password123`

**6 produits** sont pré-chargés dans la base de données.
