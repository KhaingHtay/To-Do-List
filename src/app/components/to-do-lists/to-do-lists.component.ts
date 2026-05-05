import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TaskService } from '../../services/task.service';
import { NotificationService } from '../../services/notification.service';
import { Task } from '../../models/task.model';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-to-do-lists',
  imports: [FormsModule, CommonModule],
  standalone: true,
  templateUrl: './to-do-lists.component.html',
  styleUrls: ['./to-do-lists.component.css'],
})
export class ToDoListsComponent implements OnInit {
  showForm = true;
  tasks$: Observable<Task[]> | undefined;

  constructor(
    private taskService: TaskService,
    private notificationService: NotificationService
  ) {}

  postFormValues = {
    title: '',
    summary: '',
  };

  ngOnInit(): void {
    this.showForm = true;
    this.postFormValues = { title: '', summary: '' };
    this.loadTasks();
  }

  loadTasks() {
    this.tasks$ = this.taskService.getPendingTasks();
  }

  toggleForm() {
    this.showForm = !this.showForm;
    if (!this.showForm) {
      this.cancelForm();
    }
  }

  cancelForm() {
    this.postFormValues = { title: '', summary: '' };
  }

  onSubmitPost(form: any) {
    if (form.invalid) return;

    const { title, summary } = form.value;
    
    // Add new task to global service state
    this.taskService.addTask(title, summary).then(() => {
      this.loadTasks(); // Refresh tasks if needed
    }).catch(err => {
      console.error('Error adding task:', err);
    });

    // Reset local form styling
    this.cancelForm();
    form.resetForm();
  }

  async onDelete(taskId: string) {
    if (await this.notificationService.confirm('Are you sure you want to delete this list?')) {
      this.taskService.deleteTask(taskId);
    }
  }
}
