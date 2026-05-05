import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Task } from '../models/task.model';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private apiUrl = 'https://http-request-179d1-default-rtdb.asia-southeast1.firebasedatabase.app/posts.json';

  constructor(private http: HttpClient) {}

  // Get all tasks that are NOT completed
  getPendingTasks(): Observable<Task[]> {
    return this.http.get<{ [key: string]: Task }>(this.apiUrl).pipe(
      map(responseData => {
        const tasksArray: Task[] = [];
        for (const key in responseData) {
          if (responseData.hasOwnProperty(key)) {
            const task = { ...responseData[key], id: key };
            if (!task.isCompleted) {
              tasksArray.push(task);
            }
          }
        }
        // Sort by createdAt descending (assuming it's a timestamp or ISO string)
        return tasksArray.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      })
    );
  }

  // Get all completed tasks
  getCompletedTasks(): Observable<Task[]> {
    return this.http.get<{ [key: string]: Task }>(this.apiUrl).pipe(
      map(responseData => {
        const tasksArray: Task[] = [];
        for (const key in responseData) {
          if (responseData.hasOwnProperty(key)) {
            const task = { ...responseData[key], id: key };
            if (task.isCompleted) {
              tasksArray.push(task);
            }
          }
        }
        return tasksArray.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      })
    );
  }

  addTask(title: string, summary: string): Promise<any> {
    const newTask: Omit<Task, 'id'> = {
      title,
      summary,
      isCompleted: false,
      createdAt: new Date().toISOString()
    };
    return this.http.post(this.apiUrl, newTask).toPromise();
  }

  markAsComplete(id: string): Promise<any> {
    const updateUrl = `https://http-request-179d1-default-rtdb.asia-southeast1.firebasedatabase.app/posts/${id}.json`;
    return this.http.patch(updateUrl, { isCompleted: true }).toPromise();
  }

  deleteTask(id: string): Promise<any> {
    const deleteUrl = `https://http-request-179d1-default-rtdb.asia-southeast1.firebasedatabase.app/posts/${id}.json`;
    return this.http.delete(deleteUrl).toPromise();
  }

  updateTask(id: string, updates: Partial<Task>): Promise<any> {
    const updateUrl = `https://http-request-179d1-default-rtdb.asia-southeast1.firebasedatabase.app/posts/${id}.json`;
    return this.http.patch(updateUrl, updates).toPromise();
  }
}

