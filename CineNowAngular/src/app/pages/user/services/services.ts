import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './services.html',
  styleUrls: ['./services.css']
})
export class ServicesComponent {

  services = [
    {
      id: 1,
      title: 'Movie Ticket Booking',
      description:
        'Easily book movie tickets online with real-time seat selection and instant confirmation.',
      icon: '🎟️',
    },
    {
      id: 2,
      title: 'Exclusive Offers',
      description:
        'Enjoy discounts, cashback, and special deals on your favorite movies.',
      icon: '💸',
    },
    {
      id: 3,
      title: 'Food & Beverages',
      description:
        'Pre-order snacks and drinks while booking tickets to enjoy a hassle-free movie experience.',
      icon: '🍿',
    },
    {
      id: 4,
      title: 'Nearby Theatres',
      description:
        'Find theatres near you with the best shows and seat availability.',
      icon: '📍',
    },
    {
      id: 5,
      title: '24/7 Support',
      description:
        'Our support team is available around the clock to help you anytime.',
      icon: '📞',
    },
  ];

}
