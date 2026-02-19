
import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core'
import { tap } from 'rxjs';
import { AuthService } from '../auth/auth.service'
import { AuditLogService } from '../services/auditlog.service';
export const authInterceptor: HttpInterceptorFn = ( req: any, next: any) =>{
    const auth = inject(AuthService);
    const audit = inject(AuditLogService)
    const token = auth.token();

    const authReq = req.clone({
        setHeaders: { Authorization : `Bearer ${token}` }
    })

    return next(authReq).pipe(
        tap({
            next: ()=>{
                audit.log('Success')
            },
            error: ()=>{
                audit.log('Failed')
            }
        })
    )

}