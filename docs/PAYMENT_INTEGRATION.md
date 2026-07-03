# 💳 Payment Integration Guide - Market

Complete guide for integrating Stripe, PayPal, Orange Money, and Mobile Money.

## Stripe Integration

### Setup
1. Create Stripe Account at https://stripe.com
2. Get API keys from Dashboard
3. Add to .env:
   - STRIPE_SECRET_KEY=sk_test_xxx
   - STRIPE_PUBLISHABLE_KEY=pk_test_xxx
   - STRIPE_WEBHOOK_SECRET=whsec_xxx

### Frontend Flow
- Use @stripe/react-stripe-js
- Create PaymentIntent on backend
- Confirm with card details
- Handle webhook callback

### Test Cards
- Success: 4242 4242 4242 4242
- Requires Auth: 4000 0025 0000 3155
- Declined: 4000 0000 0000 0002

---

## PayPal Integration

### Setup
1. Create PayPal Developer Account
2. Create app and get credentials
3. Add to .env:
   - PAYPAL_MODE=sandbox
   - PAYPAL_CLIENT_ID=xxx
   - PAYPAL_SECRET=xxx

### Payment Flow
- Create payment via PayPal API
- Redirect user to PayPal
- Handle return URL
- Execute payment on backend

---

## Orange Money (Cameroon)

### Setup
1. Register with Orange Cameroon
2. Get API credentials and merchant ID
3. Add to .env:
   - ORANGE_MONEY_API_KEY=xxx
   - ORANGE_MONEY_MERCHANT_ID=xxx
   - ORANGE_MONEY_API_URL=https://api.orange.com

### Payment Flow
- POST /api/payments/orange-money/create
- User receives USSD prompt
- Dial code (typically *144#)
- Callback confirms payment

---

## Mobile Money (Cameroon - MTN)

### Setup
1. Register with MTN Cameroon
2. Get API credentials and merchant ID
3. Add to .env:
   - MOBILE_MONEY_API_KEY=xxx
   - MOBILE_MONEY_MERCHANT_ID=xxx
   - MOBILE_MONEY_API_URL=https://api.mtn.com

### Payment Flow
- POST /api/payments/mobile-money/create
- Generate payment reference
- User initiates transfer
- Frontend polls for status
- Callback confirms payment

---

## Security Practices

1. Never log sensitive data (card numbers, API keys)
2. Use HTTPS for all communications
3. Validate webhook signatures
4. Store tokens, not raw cards
5. Implement PCI-DSS compliance
6. Rate limit payment endpoints
7. Monitor failed payments
8. Alert on suspicious activity

---

## Testing Checklist

- [ ] Stripe payment flow
- [ ] PayPal payment flow
- [ ] Orange Money payment flow
- [ ] Mobile Money payment flow
- [ ] Refund processing
- [ ] Webhook handling
- [ ] Error scenarios
- [ ] Multi-currency support