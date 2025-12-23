import { Component, EventEmitter, Input, OnChanges, Output } from '@angular/core';
import { TarjetaPokemon } from '../tarjeta-pokemon/tarjeta-pokemon';
import { Pokemon } from '../../interfaces/pokemon';
import { PokemonService } from '../../services/pokemon';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-tarjeta-detalle',
  imports: [TarjetaPokemon, NgClass],
  templateUrl: './tarjeta-detalle.html',
  styleUrl: './tarjeta-detalle.scss',
})
export class TarjetaDetalle implements OnChanges {
  @Input() pokemon?: Pokemon;
  @Input() abierto: boolean = false;
  @Output() clicked = new EventEmitter();
  descripcion: string = '';

  constructor(private pokemonService: PokemonService) {}

  ngOnChanges(): void {
    if (this.pokemon) {
      this.pokemonService.getDescripcion(this.pokemon.id).then((res) => {
        this.descripcion = res;
      });
    }
  }
}
