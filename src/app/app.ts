import { Component, inject, OnInit, signal } from '@angular/core';
import { SummaryPanelComponent } from './components/summary/summary-panel.component';
import { TransactionTableComponent } from './components/transaction-table/transaction-table.component';
import { AuthService } from './core/auth/auth.service';
import { PostHttpService } from './core/http-services/posts-http.service';
import { ReconciliationService } from './core/services/reconciliation.service';
import { WebSocketService } from './core/services/websocket.service';
import { Role } from './shared/models/role.model';
import { ZardButtonComponent } from './shared/ui/button';
import { ZardTableBodyComponent, ZardTableComponent, ZardTableHeaderComponent } from './shared/ui/table/table.component';

@Component({
  selector: 'app-root',
  imports: [SummaryPanelComponent, TransactionTableComponent, ZardButtonComponent, ZardTableComponent, ZardTableBodyComponent, ZardTableHeaderComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit{
  protected readonly title = signal('fiserv-dashboard');
  private webSocket = inject(WebSocketService)
  private reconciliationService = inject(ReconciliationService)
  private httpPost = inject(PostHttpService);
  private auth = inject(AuthService);
  public role = this.auth.role;
  ngOnInit() {
    this.webSocket.start();
  }

  submitTransaction() {
    this.reconciliationService.submitTransaction({
      id: crypto.randomUUID(), 
      type: 'ACH',
      amount: 500,
      status: 'PENDING',
      timestamp: new Date(Date.now()),
      description: 'Manual test transaction'
    })
  }

  getPost() {
      this.httpPost.getPosts().subscribe();
  }

  changeRole(role: Role): void {
    this.auth.setRole(role)
  }
}
