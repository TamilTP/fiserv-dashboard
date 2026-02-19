import { ZardCardComponent } from "@/shared/ui/card";
import { CommonModule } from "@angular/common";
import { ChangeDetectionStrategy, Component, inject } from "@angular/core";
import { TransactionStore } from "../../core/state/transaction.store";

@Component({
    selector: 'app-summary-panel',
    standalone: true,
    imports: [CommonModule, ZardCardComponent],
    templateUrl: './summary-panel.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class SummaryPanelComponent {
    private transactionStore = inject(TransactionStore);
    public summary = this.transactionStore.summary;
}