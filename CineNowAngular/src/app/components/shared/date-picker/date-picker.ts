import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-date-picker',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './date-picker.html',
  styleUrls: ['./date-picker.css']
})
export class DatePickerComponent {

  @Input() selectedDate!: string;

  @Output() dateChange = new EventEmitter<string>();

  onDateChange(event: Event) {
    const input = event.target as HTMLInputElement;
    this.dateChange.emit(input.value);
  }
}
