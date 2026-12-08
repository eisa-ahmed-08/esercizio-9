import { Component, Input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-band-card',
  styleUrl: './band-card.css',
  templateUrl: './band-card.html',
})
export class BandCard {
  @Input() band = '';
}
