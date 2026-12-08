import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-piede-pagina',
  styleUrl: './piede-pagina.css',
  templateUrl: './piede-pagina.html',
})
export class PiedePagina {
luogo: string;
sponsor: string;
constructor() {
  this.luogo = 'milano';
  this.sponsor = 'anastasia', 'ahmed', 'tartarugaa';
}
}
