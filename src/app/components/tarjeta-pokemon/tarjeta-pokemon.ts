import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { Resultado } from '../../interfaces/pokeapi';
import { TitleCasePipe, NgClass } from '@angular/common';
import { Pokemon } from '../../interfaces/pokemon';

@Component({
  selector: 'app-tarjeta-pokemon',
  imports: [TitleCasePipe, NgClass],
  templateUrl: './tarjeta-pokemon.html',
  styleUrl: './tarjeta-pokemon.scss',
})
export class TarjetaPokemon implements OnChanges {
  @Input() data?: Resultado;
  @Input() seleccionado: boolean = false;
  @Input() fullData?: Pokemon;
  @Output() clickeado = new EventEmitter<string>();
  id: string = '0';

  ngOnChanges(changes: SimpleChanges): void {
    this.extraerInformacion();
  }

  extraerInformacion() {
    if (this.data && this.data.url !== '') {
      const segments = this.data.url.split('/');
      this.id = segments[segments.length - 2];
      return;
    }

    if (this.fullData) {
      this.id = this.fullData.id.toString();
      this.data = {
        name: this.fullData.name,
        url: '',
      };
      return;
    }
  }
}
