import { AuditLogService } from "@/core/services/auditlog.service";
import { CommonModule } from "@angular/common";
import { ChangeDetectionStrategy, Component, inject } from "@angular/core";


@Component({
    selector: 'app-audit-sidebar',
    standalone: true,
    imports: [ CommonModule ],
    templateUrl: './audit-sidebar.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class AuditSidebarComponent {
    private audit = inject(AuditLogService);
    readonly auditlogs = this.audit.logs;
}