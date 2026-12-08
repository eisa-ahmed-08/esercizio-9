import { Component  } from '@angular/core';
import { BandCard } from '../band-card/band-card';
@Component({
  imports: [BandCard],
  selector: 'app-line-up',
  styleUrl: './line-up.css',
  templateUrl: './line-up.html',
})
export class LineUp {
band: string[];
constructor() {
this.band = ['mimi', 'momo', 'mama', 'meme', 'mumu'];
}
}
