# 🗄️ Database Schema - Market

## Entity Relationship Diagram

```
User (1) ──────────────┬─────── (N) Listing
         ├────────────(N) Order
         ├────────────(N) Review
         ├────────────(N) Message
         └──��─────────(N) Payment

Listing (1) ──────────────┬─────── (N) Image
            ├────────────(N) Order
            └────────────(N) Review

Order (1) ─────────────┬────────── (1) Payment
          └────────────(N) Message

Category (1) ──────────────────── (N) Listing
```

## Core Tables

### User Table
- id (PK)
- email, username (unique)
- password (hashed)
- firstName, lastName
- avatar, bio
- phoneNumber, address
- isSeller (boolean)
- sellerRating, sellerReviewCount
- emailVerified (boolean)
- googleId, facebookId (OAuth)
- currency, language (preferences)
- createdAt, updatedAt
- lastLogin

### Category Table
- id (PK)
- name (unique)
- slug (unique)
- description
- icon, image
- parentId (FK - self-referencing)
- createdAt, updatedAt

### Listing Table
- id (PK)
- userId (FK)
- categoryId (FK)
- title, description
- price, currency
- status (active, sold, inactive, suspended)
- condition (new, like-new, good, fair, poor)
- location, city, country
- latitude, longitude
- views, rating, reviewCount
- createdAt, updatedAt, expiresAt

### Image Table
- id (PK)
- listingId (FK)
- url
- altText
- order, isPrimary (boolean)
- createdAt

### Order Table
- id (PK)
- buyerId (FK)
- sellerId (FK)
- listingId (FK)
- quantity
- totalPrice, currency
- status (pending, confirmed, shipped, delivered, cancelled)
- shippingAddress, shippingCity, shippingCountry
- trackingNumber
- estimatedDelivery
- createdAt, updatedAt, confirmedAt, shippedAt, deliveredAt

### Payment Table
- id (PK)
- orderId (FK, unique)
- userId (FK)
- amount, currency
- method (stripe, paypal, orange-money, mobile-money)
- status (pending, processing, completed, failed, refunded)
- transactionId (unique)
- providerReference
- paymentMethodId
- metadata (JSON)
- failureReason
- createdAt, updatedAt, completedAt, refundedAt

### Review Table
- id (PK)
- listingId (FK)
- reviewerId (FK)
- revieweeId (FK)
- orderId (FK, unique)
- rating (1-5)
- title, comment
- sellerRating, itemAccuracy, communication (1-5)
- helpful, unhelpful
- verified (boolean)
- createdAt, updatedAt

### Message Table
- id (PK)
- senderId (FK)
- recipientId (FK)
- orderId (FK, nullable)
- conversationId
- content
- attachments (array)
- isRead (boolean)
- readAt
- createdAt

### Notification Table
- id (PK)
- userId (FK)
- type (order_placed, order_shipped, message, rating, etc)
- title, description
- relatedId
- isRead (boolean)
- readAt
- createdAt

### Report Table
- id (PK)
- reporterId (FK)
- reportedUserId (FK, nullable)
- listingId (FK, nullable)
- reason (spam, fraud, inappropriate, etc)
- description
- evidence (array)
- status (pending, investigating, resolved, dismissed)
- resolvedBy, resolution, resolutionNotes
- createdAt, resolvedAt

## Indexes

### Critical Indexes
- User: email, username, isSeller
- Listing: userId, categoryId, status, createdAt
- Order: buyerId, sellerId, status
- Payment: orderId, status, transactionId
- Message: senderId, recipientId, createdAt

### Full-text Search
- Listing: title, description (PostgreSQL FTS)

## Caching Strategy

- User profiles: 1 hour TTL
- Listings: 30 minutes TTL
- Categories: 24 hours TTL
- Messages: Real-time (no cache)
- Search results: 5 minutes TTL