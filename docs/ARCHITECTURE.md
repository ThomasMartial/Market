# 🏗️ Architecture Détaillée - Market

## Table des matières
1. [Architecture Globale](#architecture-globale)
2. [Architecture Backend](#architecture-backend)
3. [Architecture Frontend](#architecture-frontend)
4. [Flux de Données](#flux-de-données)
5. [Intégration Paiements](#intégration-paiements)
6. [Sécurité](#sécurité)

---

## Architecture Globale

### Diagramme Général

```
┌──────────────────────────────────────────────────────────────┐
│                         CLIENT LAYER                          │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │         React/Next.js Frontend Application              │ │
│  │  - Single Page Application (SPA)                        │ │
│  │  - Responsive Design (Mobile First)                     │ │
│  │  - Real-time Updates (WebSocket)                        │ │
│  └─────────────────────────────────────────────────────────┘ │
└────────────────────────┬─────────────────────────────────────┘
                         │ HTTPS / WebSocket
                         │
┌────────────────────────▼─────────────────────────────────────┐
│                     API GATEWAY LAYER                         │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │    Express.js / Next.js API Routes                      │ │
│  │  - Request Validation & Rate Limiting                   │ │
│  │  - Authentication Middleware                            │ │
│  │  - CORS Configuration                                   │ │
│  └─────────────────────────────────────────────────────────┘ │
└────────────────────────┬─────────────────────────────────────┘
                         │
        ┌────────────────┼────────────────┐
        │                │                │
        ▼                ▼                ▼
   ┌─────────┐      ┌─────────┐     ┌──────────┐
   │  Auth   │      │Business │     │ Payment  │
   │ Service │      │ Service │     │ Service  │
   └────┬────┘      └────┬────┘     └────┬─────┘
        │                │              │
        └────────────────┼──────────────┘
                         │
        ┌────────────────┼────────────────┬──────────────┐
        │                │                │              │
        ▼                ▼                ▼              ▼
   ┌─────────┐      ┌─────────┐    ┌──────────┐    ┌────────┐
   │PostgreSQL│      │ Redis   │    │AWS S3 /  │    │External│
   │Database  │      │ Cache   │    │Cloudinary│    │Services│
   └──────────┘      └─────────┘    └──────────┘    └────────┘
```

---

## Architecture Backend

### Structure en Couches

```
┌─────────────────────────────────────────────┐
│         Presentation Layer                   │
│  - Express Routes / Next.js API Routes       │
│  - Request/Response Handling                 │
└────────────────┬────────────────────────────┘
                 │
┌─────────────────▼────────────────────────────┐
│         Business Logic Layer                  │
│  - Controllers                               │
│  - Services                                  │
│  - Domain Models                             │
└────────────────┬────────────────────────────┘
                 │
┌─────────────────▼────────────────────────────┐
│         Data Access Layer                     │
│  - Prisma ORM                                │
│  - Repository Pattern                        │
│  - Database Queries                          │
└────────────────┬────────────────────────────┘
                 │
┌─────────────────▼────────────────────────────┐
│         Database & External Services          │
│  - PostgreSQL                                │
│  - Redis Cache                               │
│  - Payment Gateways                          │
│  - File Storage (S3)                         │
└──────────────────────────────────────────────┘
```

### Modules Backend

#### 1. Authentication Module
```
routes/auth.ts
├── POST /auth/register
├── POST /auth/login
├── POST /auth/logout
├── POST /auth/refresh-token
├── POST /auth/forgot-password
├── POST /auth/reset-password
└── POST /auth/verify-email
```

#### 2. User Module
```
routes/users.ts
├── GET /users/:id (profile)
├── PUT /users/:id (update profile)
├── POST /users/:id/avatar (upload avatar)
├── GET /users/:id/listings (user listings)
├── GET /users/:id/ratings (user ratings)
└── POST /users/:id/seller-profile (become seller)
```

#### 3. Listing Module
```
routes/listings.ts
├── POST /listings (create listing)
├── GET /listings (list all)
├── GET /listings/:id (get details)
├── PUT /listings/:id (update)
├── DELETE /listings/:id (delete)
├── POST /listings/:id/images (upload images)
├── POST /listings/:id/search (advanced search)
└── GET /listings/category/:category
```

#### 4. Order Module
```
routes/orders.ts
├── POST /orders (create order)
├── GET /orders/:id (get order details)
├── PUT /orders/:id (update order status)
├── GET /orders/user/:userId (user orders)
└── POST /orders/:id/cancel (cancel order)
```

#### 5. Payment Module
```
routes/payments.ts
├── POST /payments/stripe/create-intent
├── POST /payments/stripe/webhook
├── POST /payments/paypal/create
├── POST /payments/paypal/approve
├── POST /payments/orange-money/create
├── POST /payments/mobile-money/create
└── GET /payments/:id (get payment status)
```

#### 6. Messaging Module
```
routes/messages.ts
├── POST /messages (send message)
├── GET /messages/conversation/:conversationId
├── GET /messages/user/:userId (user conversations)
└── WS: /socket.io (real-time chat)
```

---

## Architecture Frontend

### Structure en Composants

```
src/
├── components/
│   ├── common/
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   ├── Sidebar.tsx
│   │   └── LoadingSpinner.tsx
│   │
│   ├── auth/
│   │   ├── LoginForm.tsx
│   │   ├── RegisterForm.tsx
│   │   └── AuthGuard.tsx
│   │
│   ├── listings/
│   │   ├── ListingCard.tsx
│   │   ├── ListingGrid.tsx
│   │   ├── ListingDetail.tsx
│   │   └── CreateListing.tsx
│   │
│   ├── payment/
│   │   ├── PaymentForm.tsx
│   │   ├── StripeCheckout.tsx
│   │   ├── OrangeMoneyCheckout.tsx
│   │   └── MobileMoneyCheckout.tsx
│   │
│   └── chat/
│       ├── ChatWindow.tsx
│       ├── MessageList.tsx
│       └── ChatInput.tsx
│
├── pages/
│   ├── _app.tsx (App wrapper)
│   ├── index.tsx (Home)
│   ├── auth/
│   │   ├── login.tsx
│   │   ├── register.tsx
│   │   └── forgot-password.tsx
│   ├── listings/
│   │   ├── index.tsx
│   │   ├── [id].tsx (detail)
│   │   ├── create.tsx
│   │   └── edit/[id].tsx
│   ├── dashboard/
│   │   ├── index.tsx
│   │   ├── seller.tsx
│   │   ├── orders.tsx
│   │   └── settings.tsx
│   └── checkout/
│       └── [id].tsx
│
├── hooks/
│   ├── useAuth.ts
│   ├── useListings.ts
│   ├── usePayment.ts
│   ├── useMessages.ts
│   └── useLocalStorage.ts
│
├── services/
│   ├── api.ts (Axios config)
│   ├── authService.ts
│   ├── listingService.ts
│   ├── paymentService.ts
│   ├── orderService.ts
│   └── messageService.ts
│
├── store/ (Redux/Zustand)
│   ├── slices/
│   │   ├── authSlice.ts
│   │   ├── listingSlice.ts
│   │   ├── orderSlice.ts
│   │   └── uiSlice.ts
│   └── index.ts
│
├── types/
│   ├── User.ts
│   ├── Listing.ts
│   ├── Order.ts
│   ├── Payment.ts
│   └── Message.ts
│
└── utils/
    ├── formatters.ts
    ├── validators.ts
    └── constants.ts
```

---

## Flux de Données

### Flux d'Authentification

```
1. User submits login form
        ↓
2. Frontend validates input
        ↓
3. POST /api/auth/login
        ↓
4. Backend validates credentials
        ↓
5. Generate JWT token + Refresh token
        ↓
6. Store tokens in httpOnly cookies
        ↓
7. Return user data to frontend
        ↓
8. Frontend stores in Redux/Zustand
        ↓
9. Redirect to dashboard
```

### Flux de Création d'Annonce

```
1. Seller fills listing form + images
        ↓
2. Upload images to S3/Cloudinary
        ↓
3. POST /api/listings (with image URLs)
        ↓
4. Backend creates listing in DB
        ↓
5. Cache updated via Redis
        ↓
6. Real-time notification via WebSocket
        ↓
7. Listing visible to all users
        ↓
8. Redirect to listing detail page
```

### Flux de Paiement

```
1. User clicks "Buy Now"
        ↓
2. Create order (pending)
        ↓
3. Choose payment method
        ↓
4a. Stripe:
    - Create payment intent
    - Load Stripe form
    - User enters card details
    - Webhook confirms payment
    
4b. PayPal:
    - Redirect to PayPal
    - User authorizes
    - Return to app
    - Webhook confirms
    
4c. Orange Money:
    - Generate USSD code
    - User dials code
    - Payment gateway confirms
    
4d. Mobile Money:
    - Generate reference
    - User initiates transfer
    - Webhook confirms
        ↓
5. Update order status to "paid"
        ↓
6. Send confirmation emails
        ↓
7. Seller notified
        ↓
8. Order processing begins
```