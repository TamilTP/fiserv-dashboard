import { computed, inject, Injectable, signal } from "@angular/core";
import { Transaction, TransactionStatus } from "../../shared/models/transaction.model";
import { AuditLogService } from "../services/auditlog.service";

@Injectable({
    providedIn: 'root'
  })
export class TransactionStore {
    private _transactions = signal<Transaction[]>([]);
    public readonly transactions = this._transactions
    private auditService = inject(AuditLogService)
    private readonly processedIds = new Set<string>();
    public summary =  computed(()=>{
        const list = this._transactions();

        return {
            ACH: list.filter(
                tx => tx.type === 'ACH'
              ).length,
            WIRE: list.filter(
                tx => tx.type === 'WIRE'
            ).length,
            CARD: list.filter(
                tx => tx.type === 'CARD'
              ).length
        }
    })

    addTransaction(transaction: Transaction): void {
        if (this.processedIds.has(transaction.id)) {
            console.warn( `Duplicate transaction ignored: ${transaction.id}`);
            return;
        }
        this.processedIds.add(transaction.id);
        this._transactions.update(
            list=> [
                    transaction,
                    ...list  
            ]
        )
        this.auditService.log(`Transaction ${transaction.id.slice(0,10)} received via stream`);
    }

    addOptimisticTransaction(transaction: Transaction): void {
        if (this.processedIds.has(transaction.id)) {
            console.warn( `Duplicate transaction ignored: ${transaction.id}`);
            return;
        }
        this.processedIds.add(transaction.id);
        this._transactions.update(
            list=> [
                {
                    ...transaction,
                    status: 'PENDING'
                },
                ...list
            ]
        )
        this.auditService.log(`Transaction ${transaction.id.slice(0,10)} created (PENDING)`);
    }

    updateTransactionStatus(id: string, status: TransactionStatus): void {
        if (this.processedIds.has(id)) {
            console.warn( `Duplicate transaction ignored: ${id}`);
            return;
        }
        this.processedIds.add(id);
        this._transactions.update(
            list=> list.map((tx)=> tx.id === id ? { ...tx, status} : tx)
        )
        this.auditService.log(`Transaction ${id.slice(0,10)} updated (${status})`);
    }

    rollBackTransaction(id: string): void {
        this._transactions.update(
            list => list.filter((tx)=> tx.id !== id)
        )
        this.processedIds.delete(id);
    }
}