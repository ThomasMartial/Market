/**
 * Orange Money (Cameroon) Payment Service
 */

import axios from 'axios';
import { orangeMoneyConfig, PaymentStatus } from '../../config/payments';

export class OrangeMoneyService {
  private apiClient = axios.create({
    baseURL: orangeMoneyConfig.apiUrl,
    headers: {
      'Authorization': `Bearer ${orangeMoneyConfig.apiKey}`,
      'Content-Type': 'application/json',
    },
  });

  /**
   * Create Orange Money payment
   */
  async createPayment(
    phoneNumber: string,
    amount: number,
    orderId: string,
    description: string
  ) {
    try {
      const response = await this.apiClient.post('/payments/create', {
        merchant_id: orangeMoneyConfig.merchantId,
        phone_number: phoneNumber,
        amount: amount,
        currency: 'XAF',
        order_id: orderId,
        description: description,
      });

      return {
        transactionId: response.data.transaction_id,
        reference: response.data.reference,
        status: 'pending',
        instructions: 'User will receive USSD prompt on their phone',
      };
    } catch (error) {
      console.error('Orange Money payment creation failed:', error);
      throw new Error('Failed to create Orange Money payment');
    }
  }

  /**
   * Check payment status
   */
  async checkPaymentStatus(transactionId: string) {
    try {
      const response = await this.apiClient.get(
        `/payments/${transactionId}/status`
      );

      const status = response.data.status;

      if (status === 'completed') {
        return { status: 'completed' };
      } else if (status === 'failed') {
        return { status: 'failed', error: response.data.error_message };
      }

      return { status: status };
    } catch (error) {
      console.error('Orange Money status check failed:', error);
      throw error;
    }
  }
}

export default new OrangeMoneyService();