# 🛍️ Market - Plateforme Mondiale de Vente et Achat

Une plateforme e-commerce complète et moderne, inspirée de Leboncoin et Vinted, permettant aux utilisateurs du monde entier de vendre et acheter des articles.

## 📋 Table des matières

- [Vue d'ensemble](#vue-densemble)
- [Fonctionnalités](#fonctionnalités)
- [Stack Technologique](#stack-technologique)
- [Architecture](#architecture)
- [Installation](#installation)
- [Documentation](#documentation)
- [Moyens de Paiement](#moyens-de-paiement)

---

## 🎯 Vue d'ensemble

**Market** est une plateforme marketplace globale qui permet :
- ✅ Les utilisateurs de **vendre** leurs articles
- ✅ Les utilisateurs d'**acheter** des articles
- ✅ Gérer les **annonces** (créer, modifier, supprimer)
- ✅ **Chercher et filtrer** les articles
- ✅ **Communiquer** entre acheteurs et vendeurs
- ✅ **Payer de manière sécurisée** avec plusieurs moyens
- ✅ **Noter et évaluer** les transactions

---

## ✨ Fonctionnalités Principales

### Pour les Vendeurs
- 📝 Créer et gérer des annonces
- 📸 Uploader des photos/vidéos
- 💰 Définir les prix
- 📦 Gérer l'inventaire
- 📊 Tableau de bord vendeur
- ⭐ Voir ses avis et ratings

### Pour les Acheteurs
- 🔍 Recherche avancée
- 🏷️ Filtres (prix, catégorie, localisation, etc.)
- 💬 Messagerie avec vendeurs
- 🛒 Panier et wishlist
- 💳 Paiement sécurisé
- 📮 Suivi des commandes
- ⭐ Noter les vendeurs

### Pour l'Admin
- 👥 Gestion des utilisateurs
- 📋 Modération des annonces
- 💵 Gestion des transactions
- 📊 Analytics et statistiques
- 🚩 Gestion des signalements

---

## 🛠️ Stack Technologique

### Frontend
- **Framework**: React 18 + Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS + Shadcn/UI
- **State Management**: Redux Toolkit / Zustand
- **Real-time**: Socket.io
- **Forms**: React Hook Form + Zod
- **API Client**: Axios + React Query

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js / Next.js API Routes
- **Language**: TypeScript
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Authentication**: JWT + OAuth2
- **Payment**: Stripe SDK, PayPal SDK, Orange Money API, Mobile Money API
- **Storage**: AWS S3 / Cloudinary (images)
- **Real-time**: Socket.io
- **Validation**: Joi / Zod

### Infrastructure
- **Frontend Hosting**: Vercel
- **Backend Hosting**: Railway / Render / Heroku
- **Database**: Supabase / Railway PostgreSQL
- **CDN**: Cloudflare
- **Email**: SendGrid / Mailgun
- **SMS**: Twilio

### DevOps & CI/CD
- **Version Control**: Git + GitHub
- **CI/CD**: GitHub Actions
- **Containerization**: Docker
- **Monitoring**: Sentry / LogRocket
- **Testing**: Jest + Vitest + Cypress

---

## 🏗️ Architecture

### Architecture Globale

```
┌─────────────────┐
│   Frontend      │
│  (React/Next)   │
└────────┬────────┘
         │
         │ HTTP/WebSocket
         │
┌────────▼────────────────┐
│    Backend API          │
│  (Node.js/Express)      │
└────────┬─────────────────┘
         │
    ┌────┴────┬──────────┬───────────┐
    │          │          │           │
┌───▼──┐  ┌───▼─┐  ┌────▼──┐  ┌────▼────┐
│  DB  │  │Cache│  │Storage│  │Services │
│  PG  │  │Redis│  │  S3   │  │ Payment │
└──────┘  └─────┘  └───────┘  └─────────┘
```

### Modules Principaux

1. **Authentication Module**
   - Registration / Login
   - OAuth (Google, Facebook)
   - JWT Token Management
   - Password Reset

2. **User Module**
   - Profile Management
   - Seller Profile
   - Verification
   - Ratings & Reviews

3. **Listing Module**
   - Create/Edit/Delete Listings
   - Image Upload
   - Search & Filter
   - Categories

4. **Messaging Module**
   - Real-time Chat
   - Notifications
   - Message History

5. **Payment Module**
   - Stripe Integration
   - PayPal Integration
   - Orange Money Integration
   - Mobile Money Integration
   - Order Management

6. **Analytics Module**
   - User Behavior Tracking
   - Sales Analytics
   - Dashboard Metrics

---

## 💳 Moyens de Paiement Supportés

### Paiements Internationaux
1. **Stripe** - Cartes de crédit/débit (Visa, Mastercard, Amex)
2. **PayPal** - Portefeuille électronique global

### Paiements Locaux (Cameroun & Afrique)
3. **Orange Money Cameroon** - Portefeuille mobile Orange
4. **Mobile Money Cameroon** - Portefeuille mobile MTN

### Architecture Paiement Multi-Devises
- Support multidevises (USD, EUR, XAF, etc.)
- Conversion automatique des taux
- Transactions sécurisées et conformes PCI-DSS

---

## 📁 Structure du Projet

```
market/
├── frontend/                 # Application React/Next.js
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── hooks/
│   │   ├── store/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── types/
│   │   └── styles/
│   ├── .env.local
│   ├── next.config.js
│   ├── tailwind.config.js
│   └── package.json
│
├── backend/                  # API Node.js/Express
│   ├── src/
│   │   ├── routes/
│   │   ├── controllers/
│   │   ├── services/
│   │   ├── models/
│   │   ├── middleware/
│   │   ├── utils/
│   │   ├── config/
│   │   └── app.ts
│   ├── prisma/
│   │   └── schema.prisma
│   ├── .env
│   ├── docker-compose.yml
│   ├── Dockerfile
│   └── package.json
│
├── docs/                     # Documentation
│   ├── ARCHITECTURE.md
│   ├── API.md
│   ├── DATABASE.md
│   ├── SETUP.md
│   └── DEPLOYMENT.md
│
├── .github/
│   └── workflows/           # CI/CD Workflows
│       ├── test.yml
│       ├── build.yml
│       └── deploy.yml
│
├── docker-compose.yml       # Services locaux
├── .gitignore
└── README.md
```

---

## 🚀 Installation Rapide

### Prérequis
- Node.js 18+
- PostgreSQL 14+
- Git
- npm ou yarn

### Setup Local

```bash
# Cloner le repository
git clone https://github.com/ThomasMartial/Market.git
cd Market

# Backend
cd backend
npm install
cp .env.example .env
npm run db:migrate
npm run dev

# Frontend (dans un autre terminal)
cd frontend
npm install
npm run dev
```

Accédez à http://localhost:3000

---

## 📚 Documentation Complète

Voir les documents détaillés :
- [Architecture Détaillée](./docs/ARCHITECTURE.md)
- [API Documentation](./docs/API.md)
- [Database Schema](./docs/DATABASE.md)
- [Setup Guide](./docs/SETUP.md)
- [Deployment Guide](./docs/DEPLOYMENT.md)

---

## 🔐 Sécurité

- ✅ HTTPS/TLS
- ✅ JWT Authentication
- ✅ CORS Configuration
- ✅ Rate Limiting
- ✅ Input Validation
- ✅ SQL Injection Protection (Prisma ORM)
- ✅ XSS Protection
- ✅ CSRF Protection
- ✅ PCI-DSS Compliance (Paiements)

---

## 📝 Licence

MIT License - voir LICENSE.md

---

## 👥 Contribution

Les contributions sont bienvenues ! Pour contribuer :
1. Fork le repository
2. Créer une branche (`git checkout -b feature/AmazingFeature`)
3. Commit les changements (`git commit -m 'Add AmazingFeature'`)
4. Push la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

---

## 📧 Support

Pour toute question ou problème :
- Ouvrir une Issue sur GitHub
- Email: support@market.app
- Discord: [Lien Community]

---

**Made with ❤️ by ThomasMartial**
