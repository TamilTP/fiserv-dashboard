import { inject, Injectable, signal } from "@angular/core";
import { AuditLog } from '../../shared/models/auditlog.model'

@Injectable({
    providedIn: 'root'
})
export class AuditLogService {

    private _logs = signal<AuditLog[]>([])
    readonly logs = this._logs;
    
    log(message: string): void {
        const entry = {
            message: message,
            timestamp: Date.now()
        }
        this._logs.update(
            logs => [
              entry,
              ...logs
            ]
          );
    }

}