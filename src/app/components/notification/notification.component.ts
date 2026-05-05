import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NotificationService } from '../../services/notification.service';

@Component({
  selector: 'app-notification',
  standalone: true,
  imports: [CommonModule],
  template: `
    <!-- Confirmation Dialog -->
    <div *ngIf="notificationService.confirm$ | async as confirmData" class="confirm-overlay">
      <div class="confirm-card">
        <h3>Confirmation</h3>
        <p>{{ confirmData.message }}</p>
        <div class="confirm-actions">
          <button class="btn btn-secondary" (click)="notificationService.closeConfirm(false, confirmData.resolve)">Cancel</button>
          <button class="btn btn-strawberry-danger" (click)="notificationService.closeConfirm(true, confirmData.resolve)">Remove</button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .confirm-overlay {
      position: fixed;
      top: 0; left: 0; width: 100%; height: 100%;
      background: rgba(0,0,0,0.5);
      display: flex;
      justify-content: center;
      align-items: center;
      z-index: 10001;
      backdrop-filter: blur(4px);
    }
    .confirm-card {
      background: white;
      padding: 25px;
      border-radius: 15px;
      width: 90%;
      max-width: 400px;
      text-align: center;
      border: 2px solid #ffb7c5;
      box-shadow: 0 10px 25px rgba(0,0,0,0.2);
    }
    .confirm-card h3 { color: #ff8fa3; margin-bottom: 15px; }
    .confirm-actions {
      display: flex;
      justify-content: center;
      gap: 15px;
      margin-top: 20px;
    }
    .btn-strawberry-danger {
      background-color: #ff8fa3;
      color: white;
      border: none;
    }
    .btn-strawberry-danger:hover { background-color: #ff758f; }

    @keyframes slideIn {
      from { transform: translateX(100%); opacity: 0; }
      to { transform: translateX(0); opacity: 1; }
    }
  `]
})
export class NotificationComponent {
  constructor(public notificationService: NotificationService) {}
}
