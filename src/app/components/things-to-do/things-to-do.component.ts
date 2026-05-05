import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TaskService } from '../../services/task.service';
import { NotificationService } from '../../services/notification.service';
import { Task } from '../../models/task.model';
import { Observable } from 'rxjs';

import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-things-to-do',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './things-to-do.component.html',
  styleUrls: ['./things-to-do.component.css']
})
export class ThingsToDoComponent implements OnInit {
  pendingTasks$: Observable<Task[]> | undefined;
  editingTaskId: string | null = null;
  editTitle: string = '';
  editSummary: string = '';

  constructor(
    private taskService: TaskService,
    private notificationService: NotificationService
  ) {}

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks(): void {
    this.pendingTasks$ = this.taskService.getPendingTasks();
  }

  async onComplete(taskId: string): Promise<void> {
    await this.taskService.markAsComplete(taskId);
    this.loadTasks();
  }

  async onDelete(taskId: string): Promise<void> {
    if (await this.notificationService.confirm('Are you sure you want to delete this task?')) {
      await this.taskService.deleteTask(taskId);
      this.loadTasks();
    }
  }

  onEdit(task: Task): void {
    this.editingTaskId = task.id || null;
    this.editTitle = task.title;
    this.editSummary = task.summary;
  }

  onCancelEdit(): void {
    this.editingTaskId = null;
    this.editTitle = '';
    this.editSummary = '';
  }

  async onSaveEdit(): Promise<void> {
    if (this.editingTaskId) {
      const updates = {
        title: this.editTitle,
        summary: this.editSummary
      };
      await this.taskService.updateTask(this.editingTaskId, updates);
      this.onCancelEdit();
      this.loadTasks();
    }
  }
}
