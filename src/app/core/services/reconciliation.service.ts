import { Transaction } from "@/shared/models/transaction.model";
import { inject, Injectable } from "@angular/core";
import { TransactionStore } from "../state/transaction.store";

@Injectable({
    providedIn: 'root'
})
export class ReconciliationService {

    private transanctionStore = inject(TransactionStore);

    submitTransaction(transaction: Transaction): void {
        this.transanctionStore.addOptimisticTransaction(transaction);
        setTimeout(()=>{
            const success =  Math.random() > 0.3;
            if (success){
                this.transanctionStore.updateTransactionStatus(
                    transaction.id,
                    'SUCCESS'
                )
            } else {
                this.transanctionStore.rollBackTransaction(transaction.id)
            }
        }, 3000)
    }
}