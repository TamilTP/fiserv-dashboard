import { AuthService } from "@/core/auth/auth.service";
import { Transaction } from "@/shared/models/transaction.model";
import { CommonModule } from "@angular/common";
import { ChangeDetectionStrategy, Component, inject, signal } from "@angular/core";
import { TransactionStore } from "../../core/state/transaction.store";
import { AuditSidebarComponent } from "../audit-sidebar/audit-sidebar.component";
import { TransactionDetailComponent } from "../transaction-details/transaction-detail.component";

@Component({
    selector: 'app-transaction-table',
    standalone: true,
    imports: [ CommonModule, TransactionDetailComponent, AuditSidebarComponent ],
    templateUrl: './transaction-table.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class TransactionTableComponent {
    private transactionStore = inject(TransactionStore);
    readonly transactions = this.transactionStore.transactions;
    public selectedTransaction = signal<Transaction | null>(null);
    private auth = inject(AuthService)
    public role = this.auth.role;

    onSelectTransaction(transaction: Transaction): void {
        this.selectedTransaction.set(
            transaction
          );  
    }
}