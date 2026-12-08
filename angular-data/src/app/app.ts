import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Intestazione } from './intestazione/intestazione';
import { LineUp } from './line-up/line-up';
import { PiedePagina } from './piede-pagina/piede-pagina';
@Component({
  imports: [RouterOutlet, Intestazione, LineUp, PiedePagina],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('angular-data');
}
