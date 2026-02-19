import { Transaction } from "@/shared/models/transaction.model";
import { CommonModule } from "@angular/common";
import { ChangeDetectionStrategy, Component, input } from "@angular/core";

@Component({

    selector: 'app-transaction-detail',
    standalone: true,
    imports: [ CommonModule ],
    templateUrl: './transaction-detail.component.html', 
    changeDetection: ChangeDetectionStrategy.OnPush
  
  })
  export class TransactionDetailComponent {

    public transaction = input<Transaction | null>(null)

}