import { Routes } from '@angular/router';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'register',
    pathMatch: 'full'
  },

  {
    path: 'home-page',
    loadComponent: () =>
      import('./pages/user/home-page/home-page')
        .then(m => m.HomePageComponent)
  },

  {
    path: 'login',
    loadComponent: () =>
      import('./pages/user/login/login')
        .then(m => m.LoginComponent)
  },

  {
    path: 'register',
    loadComponent: () =>
      import('./pages/user/register/register')
        .then(m => m.RegisterComponent)
  },

  {
    path: 'book-movie',
    loadComponent: () =>
      import('./pages/user/book-movie/book-movie')
        .then(m => m.BookMovieComponent)
  },

  {
    path: 'contact-us',
    loadComponent: () =>
      import('./pages/user/contact-us/contact-us')
        .then(m => m.ContactUsComponent)
  },

  {
  path: 'movie-detail/:name',
  loadComponent: () =>
    import('./pages/user/movie-detail/movie-detail')
      .then(m => m.MovieDetailComponent)
  },

  {
    path: 'my-booking',
    loadComponent: () =>
      import('./pages/user/my-booking/my-booking')
        .then(m => m.MyBookingComponent)
  },

  {
    path: 'seats',
    loadComponent: () =>
      import('./pages/user/seats/seats')
        .then(m => m.SeatsComponent)
  },

  {
    path: 'services',
    loadComponent: () =>
      import('./pages/user/services/services')
        .then(m => m.ServicesComponent)
  },

  {
    path: 'admin/add-movie',
    loadComponent: () =>
      import('./pages/admin/add-movies/add-movies')
        .then(m => m.AddMovieComponent)
  },

  {
    path: 'admin/update-movie',
    loadComponent: () =>
      import('./pages/admin/update-movies/update-movies')
        .then(m => m.UpdateMoviesComponent)
  }
];
