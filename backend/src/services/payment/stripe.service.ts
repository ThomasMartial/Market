/**
 * Stripe Payment Service
 */

import { stripeClient, PaymentStatus } from '../../config/payments';

export class StripePaymentService {
  /**
   * Create a payment intent for Stripe
   */
  async createPaymentIntent(
    amount: number,
    currency: string,
    metadata: Record<string, string>
  ) {
    try {
      const paymentIntent = await stripeClient.paymentIntents.create({
        amount: Math.round(amount * 100),
        currency: currency.toLowerCase(),
        metadata,
        automatic_payment_methods: {
          enabled: true,
        },
      });

      return {
        clientSecret: paymentIntent.client_secret,
        paymentIntentId: paymentIntent.id,
      };
    } catch (error) {
      console.error('Stripe payment intent creation failed:', error);
      throw error;
    }
  }

  /**
   * Confirm payment
   */
  async confirmPayment(paymentIntentId: string) {
    try {
      const paymentIntent = await stripeClient.paymentIntents.retrieve(
        paymentIntentId
      );

      if (paymentIntent.status === 'succeeded') {
        return {
          status: PaymentStatus.COMPLETED,
          transactionId: paymentIntent.id,
          amount: paymentIntent.amount / 100,
        };
      }

      return {
        status: PaymentStatus.FAILED,
        error: 'Payment not completed',
      };
    } catch (error) {
      console.error('Stripe payment confirmation failed:', error);
      throw error;
    }
  }
}

export default new StripePaymentService();