import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { SignInComponent } from './components/sign-in/sign-in.component';
import { SignUpComponent } from './components/sign-up/sign-up.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { ForgotPasswordComponent } from './components/forgot-password/forgot-password.component';
import { VerifyEmailComponent } from './components/verify-email/verify-email.component';

import { AuthGuard } from './shared/guard/auth.guard';
import { ToDoListsComponent } from './components/to-do-lists/to-do-lists.component';
import { ThingsToDoComponent } from './components/things-to-do/things-to-do.component';
import { CompletedTasksComponent } from './components/completed-tasks/completed-tasks.component';
import { SettingsComponent } from './components/settings/settings.component';

const routes: Routes = [
  { path: '', redirectTo: '/sign-in', pathMatch: 'full' },
  { path: 'sign-in', component: SignInComponent },
  { path: 'register-user', component: SignUpComponent },
  { 
    path: 'dashboard', 
    component: DashboardComponent, 
    canActivate: [AuthGuard],
    children: [
      { path: 'to-do-lists', component: ToDoListsComponent },
      { path: 'things-to-do', component: ThingsToDoComponent },
      { path: 'complete-tasks', component: CompletedTasksComponent },
      { path: 'settings', component: SettingsComponent },
      { path: '', redirectTo: 'to-do-lists', pathMatch: 'full' }
    ]
  },
  { path: 'forgot-password', component: ForgotPasswordComponent },
  { path: 'verify-email-address', component: VerifyEmailComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
