import { Injectable } from '@angular/core';
import { Subject, Observable } from 'rxjs';

export interface Notification {
  message: string;
  type: 'success' | 'error';
}

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private confirmSubject = new Subject<{ message: string, resolve: (result: boolean) => void } | null>();
  confirm$ = this.confirmSubject.asObservable();

  confirm(message: string): Promise<boolean> {
    return new Promise((resolve) => {
      this.confirmSubject.next({ message, resolve });
    });
  }

  closeConfirm(result: boolean, resolve: (result: boolean) => void) {
    this.confirmSubject.next(null);
    resolve(result);
  }
}
