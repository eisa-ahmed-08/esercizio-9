import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-intestazione',
  styleUrl: './intestazione.css',
  templateUrl: './intestazione.html',
})
export class Intestazione {
nomeFestival: string;
edizione: number;

constructor() {
  this.nomeFestival = 'Galvani music festival';
  this.edizione = 27;
}
}
