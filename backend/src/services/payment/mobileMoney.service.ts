/**
 * Mobile Money (MTN Cameroon) Payment Service
 */

import axios from 'axios';
import { mobileMoneyConfig, PaymentStatus } from '../../config/payments';
import { v4 as uuidv4 } from 'uuid';

export class MobileMoneyService {
  private apiClient = axios.create({
    baseURL: mobileMoneyConfig.apiUrl,
    headers: {
      'Authorization': `Bearer ${mobileMoneyConfig.apiKey}`,
      'X-Reference-Id': uuidv4(),
      'Content-Type': 'application/json',
    },
  });

  /**
   * Create Mobile Money payment
   */
  async createPayment(
    phoneNumber: string,
    amount: number,
    orderId: string,
    description: string
  ) {
    try {
      const referenceId = uuidv4();

      const response = await this.apiClient.post('/collection/v1_0/requesttopay', {
        externalId: referenceId,
        amount: amount.toString(),
        currency: 'XAF',
        payer: {
          partyIdType: 'MSISDN',
          partyId: phoneNumber,
        },
        payerMessage: description,
        payeeNote: 'Payment for Market listing',
      });

      return {
        transactionId: referenceId,
        reference: referenceId,
        status: 'pending',
        instructions: `Please send XAF ${amount} to the provided account`,
        expiresAt: new Date(Date.now() + 5 * 60 * 1000),
      };
    } catch (error) {
      console.error('Mobile Money payment creation failed:', error);
      throw new Error('Failed to create Mobile Money payment');
    }
  }

  /**
   * Check payment status
   */
  async checkPaymentStatus(referenceId: string) {
    try {
      const response = await this.apiClient.get(
        `/collection/v1_0/requesttopay/${referenceId}`
      );

      const status = response.data.status;

      if (status === 'SUCCESSFUL') {
        return { status: 'completed' };
      } else if (status === 'FAILED') {
        return { status: 'failed', error: response.data.reason };
      }

      return { status: 'pending' };
    } catch (error) {
      console.error('Mobile Money status check failed:', error);
      throw error;
    }
  }
}

export default new MobileMoneyService();