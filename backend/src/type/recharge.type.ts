//Building a recharge wallet system
export type rechargeState =
  "CREATE" | "OTP_SENT" | "OTP_VERIFIED" | "PAYMENT_INITIATED" | "PAYMENT_SUCCESS" | "PAYMENT_FAILED" | "BALANCE_UPDATED" | "CANCELLED"


//These are the events that will initiate change in states
export type rechargeEvents = "SEND_OTP" | "VERIFY_OTP" | "INITIATE_PAYMENT" | "PAYMENT_SUCCESS" | "PAYMENT_FAILURE" | "UPDATE_BALANCE" | "CANCEL"




