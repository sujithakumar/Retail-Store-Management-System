import { Component } from '@angular/core';
import { DashboardCards } from '../dashboard-cards/dashboard-cards';

@Component({
  imports: [DashboardCards],
  selector: 'app-dashboard',
  styleUrl: './dashboard.css',
  templateUrl: './dashboard.html',
})
export class Dashboard {}
