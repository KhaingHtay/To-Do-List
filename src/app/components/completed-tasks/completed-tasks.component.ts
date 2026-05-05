import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TaskService } from '../../services/task.service';
import { NotificationService } from '../../services/notification.service';
import { Task } from '../../models/task.model';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-completed-tasks',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './completed-tasks.component.html',
  styleUrls: ['./completed-tasks.component.css']
})
export class CompletedTasksComponent implements OnInit {
  completedTasks$: Observable<Task[]> | undefined;

  constructor(
    private taskService: TaskService,
    private notificationService: NotificationService
  ) {}

  ngOnInit(): void {
    this.completedTasks$ = this.taskService.getCompletedTasks();
  }

  async onDelete(taskId: string): Promise<void> {
    if (await this.notificationService.confirm('Are you sure you want to remove this?')) {
      this.taskService.deleteTask(taskId);
    }
  }
}
