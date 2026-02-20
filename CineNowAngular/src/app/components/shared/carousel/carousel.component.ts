import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-carousel',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './carousel.component.html',
  styleUrls: ['./carousel.component.css']
})
export class CarouselComponent implements OnInit, OnDestroy {

  currentIndex = 0;
  intervalId: any;

  images: string[] = [
    'https://i.ytimg.com/vi/XTSewtmCGTo/maxresdefault.jpg',
    'https://i.ytimg.com/vi/PnoF-tAxnQw/maxresdefault.jpg',
    '/assets/images/p1.jpg'
  ];

  constructor(private router: Router) {}

  ngOnInit(): void {

    this.startAutoSlide();

  }

  ngOnDestroy(): void {

    if (this.intervalId) {
      clearInterval(this.intervalId);
    }

  }

  // ✅ CHANGE ONLY HERE → 5000 ms
  startAutoSlide(): void {

    this.intervalId = setInterval(() => {

      this.currentIndex =
        (this.currentIndex + 1) % this.images.length;

    }, 5000); // 🔥 5 seconds

  }

  goToSlide(index: number): void {

    this.currentIndex = index;

  }

  goToExplore(): void {

    this.router.navigateByUrl('/services');

  }

}
