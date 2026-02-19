import { Role } from "@/shared/models/role.model";
import { Injectable, signal } from "@angular/core";

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private readonly _token = signal<string>('fiserv-user-123');
    public readonly token = this._token;
    private readonly _role  = signal<Role>('ADMIN');
    public readonly role = this._role;

    setRole(role: Role): void {
        this._role.set(role);
    }
}