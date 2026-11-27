import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <nav class="navbar">
      <a class="navbar-brand" routerLink="/tests">
        <span class="icon">🧪</span> Pathology Management System
      </a>
      <ul class="nav-links">
        <li><a routerLink="/tests" routerLinkActive="active">Test Master</a></li>
        <li><a routerLink="/orders" routerLinkActive="active">Test Orders</a></li>
        <li><a routerLink="/results" routerLinkActive="active">Result Entry</a></li>
      </ul>
    </nav>
    <router-outlet></router-outlet>
  `
})
export class AppComponent {
  title = 'Pathology Management System';
}
