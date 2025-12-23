import { Component, Input } from '@angular/core';
import { Pokemon } from '../../interfaces/pokemon';

@Component({
  selector: 'app-foto-pokemon',
  imports: [],
  templateUrl: './foto-pokemon.html',
  styleUrl: './foto-pokemon.scss',
})
export class FotoPokemon {
  @Input() pokemon?: Pokemon;
}
