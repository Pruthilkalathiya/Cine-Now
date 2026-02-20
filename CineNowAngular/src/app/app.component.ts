import { Component, OnInit } from '@angular/core';
import { RouterOutlet, Router, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { filter } from 'rxjs/operators';
import { NavbarComponent } from './components/shared/navbar/navbar';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, NavbarComponent],
  template: `
    <app-navbar *ngIf="!hideNavbar"></app-navbar>

    <router-outlet></router-outlet>
  `
})
export class AppComponent implements OnInit {

  hideNavbar = false;

  constructor(private router: Router) {}

  ngOnInit() {
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: any) => {
        this.hideNavbar =
          event.urlAfterRedirects.includes('/login') ||
          event.urlAfterRedirects.includes('/register');
      });
  }
}
