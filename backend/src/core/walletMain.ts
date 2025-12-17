import type {rechargeEvents, rechargeState} from '../type/recharge.type.ts' 

const Transitions:Record<rechargeState , Partial<Record<rechargeEvents,rechargeState>>> = 
    :{
        SEND_OTP: "OTP_SENT",
        CANCEL:"CANCELLED",
    },
    OTP_SENT:{
        VERIFY_OTP:"OTP_VERIFIED",
        CANCEL:"CANCELLED"
  }
}


class MainWallet {
    wallet:number

    private static instance;

    constructor(initialBalance:number){
        this.wallet = number;
    }

    static getInstance(initialBalance:string){
        if(!instance){
            this.instance = new MainWallet(initialBalance);
        }
        return this.instance;
    }

}
