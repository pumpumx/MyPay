import type { rechargeEvents, rechargeState } from '../type/recharge.type.ts'

export const Transitions: Record<rechargeState, Partial<Record<rechargeEvents, rechargeState>>> = {
  CREATE: { //Creates the payment window
    SEND_OTP: "OTP_SENT",
    CANCEL: "CANCELLED",
  },
  OTP_SENT: {
    VERIFY_OTP: "OTP_VERIFIED",
    OTP_TIMEOUT: "OTP_SENT",
    OTP_EXPIRED: "OTP_SENT",
    CANCEL: "CANCELLED"
  },
  OTP_VERIFIED: {
    INITIATE_PAYMENT: "PAYMENT_INITIATED",
    CANCEL: "CANCELLED"
  },
  PAYMENT_INITIATED: {
    PAYMENT_SUCCESS: "PAYMENT_SUCCESS",
    PAYMENT_FAILED: "PAYMENT_FAILED",
    PAYMENT_TIMEOUT: "PAYMENT_TIMEOUT"
  },
  PAYMENT_SUCCESS: {
    UPDATE_BALANCE: "BALANCE_UPDATED"
  },
  BALANCE_UPDATED: { //Terminal states are those state where no more transitions are possible
    //termianl
  },
  PAYMENT_FAILED: {
    //terimial state
  },
  PAYMENT_TIMEOUT: {
    //terminal
  },
  CANCELLED: {
    //Terminal , never try to repoen a state after terminal state
  },
}


export class MainWallet { //Initialise the main wallet once using singleton architecture
  wallet: number

  private static instance: MainWallet;

  constructor(initialBalance: number) {
    this.wallet = initialBalance;
  }

  static getInstance(initialBalance: number) {
    if (!this.instance) {
      this.instance = new MainWallet(initialBalance);
    }
    return this.instance;
  }

}
