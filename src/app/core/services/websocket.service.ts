import { Injectable } from "@angular/core";
import { Transaction, TransactionType } from "../../shared/models/transaction.model";
import { TransactionStore } from "../state/transaction.store";

@Injectable({ providedIn: 'root' })

export class WebSocketService {
    public intervalID: any;
    constructor(
        private store: TransactionStore
      ) {}

      start(): void {
        this.intervalID = setInterval(()=>{
            const transaction = this.generateTransaction();
            this.store.addTransaction(transaction);
        }, 500)
      }
  
      stop(): void {
        if (this.intervalID) clearInterval(this.intervalID);
    }

    // Generate mock transaction
    private generateTransaction(): Transaction {
        return {
            id: crypto.randomUUID(),
            type: this.randomType(),
            amount: Number(
                (Math.random() * 10000)
                .toFixed(2)
            ),
            status: 'SUCCESS',
            timestamp: new Date(Date.now()),
            description:
                'Streaming transaction'
        };
    }
    
    private randomType(): TransactionType {
        const types: TransactionType[] = ['ACH', 'WIRE', 'CARD'];
        return types[
        Math.floor(
            Math.random() *
            types.length
        )
        ];
  }
}