/**
 * Payment Gateway Configuration
 * Supports: Stripe, PayPal, Orange Money, Mobile Money
 */

import Stripe from 'stripe';

// Stripe Configuration
export const stripeClient = new Stripe(
  process.env.STRIPE_SECRET_KEY || '',
  {
    apiVersion: '2023-10-16',
    typescript: true,
  }
);

// Orange Money Configuration (Cameroon)
export const orangeMoneyConfig = {
  apiKey: process.env.ORANGE_MONEY_API_KEY || '',
  merchantId: process.env.ORANGE_MONEY_MERCHANT_ID || '',
  apiUrl: process.env.ORANGE_MONEY_API_URL || 'https://api.orange.com',
  environment: process.env.NODE_ENV === 'production' ? 'production' : 'sandbox',
};

// Mobile Money Configuration (Cameroon - MTN)
export const mobileMoneyConfig = {
  apiKey: process.env.MOBILE_MONEY_API_KEY || '',
  merchantId: process.env.MOBILE_MONEY_MERCHANT_ID || '',
  apiUrl: process.env.MOBILE_MONEY_API_URL || 'https://api.mtn.com',
  environment: process.env.NODE_ENV === 'production' ? 'production' : 'sandbox',
};

// Payment Methods
export enum PaymentMethod {
  STRIPE = 'stripe',
  PAYPAL = 'paypal',
  ORANGE_MONEY = 'orange-money',
  MOBILE_MONEY = 'mobile-money',
}

// Supported Currencies
export enum Currency {
  USD = 'USD',
  EUR = 'EUR',
  XAF = 'XAF',
  GBP = 'GBP',
}

// Payment Status
export enum PaymentStatus {
  PENDING = 'pending',
  PROCESSING = 'processing',
  COMPLETED = 'completed',
  FAILED = 'failed',
  REFUNDED = 'refunded',
}

export default {
  stripe: stripeClient,
  orangeMoney: orangeMoneyConfig,
  mobileMoney: mobileMoneyConfig,
};