import { Role } from "@/shared/models/role.model";
import { inject } from "@angular/core";
import { CanActivateFn } from "@angular/router";
import { AuthService } from "../auth/auth.service";


export const roleGuard = (expectedRole: Role): CanActivateFn =>{

    return ()=>{
        const auth = inject(AuthService);
        const currentRole = auth.role();
        return currentRole === expectedRole;
    }
}