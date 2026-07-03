# API Documentation - Market

## Base URL

http://localhost:5000/api

## Authentication

All endpoints except /auth/register and /auth/login require Bearer token

## Auth Endpoints

### Register
POST /auth/register

### Login
POST /auth/login

## Listing Endpoints

### Get Listings
GET /listings

### Create Listing
POST /listings

### Get Listing
GET /listings/:id

### Update Listing
PUT /listings/:id

### Delete Listing
DELETE /listings/:id

## Order Endpoints

### Create Order
POST /orders

### Get Order
GET /orders/:id

## Payment Endpoints

### Create Stripe Payment
POST /payments/stripe/create-intent

### Create Orange Money Payment
POST /payments/orange-money/create

### Create Mobile Money Payment
POST /payments/mobile-money/create
