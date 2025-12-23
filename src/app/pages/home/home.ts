import { Component, OnInit } from '@angular/core';
import { FotoPokemon } from '../../components/foto-pokemon/foto-pokemon';
import { TarjetaPokemon } from '../../components/tarjeta-pokemon/tarjeta-pokemon';
import { PokemonService } from '../../services/pokemon';
import { Resultado } from '../../interfaces/pokeapi';
import { Pokemon as Pokemon } from '../../interfaces/pokemon';
import { TarjetaDetalle } from '../../components/tarjeta-detalle/tarjeta-detalle';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [FotoPokemon, TarjetaPokemon, TarjetaDetalle, NgClass],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit {
  listaPokemon: Resultado[] = [];
  page: number = 1;
  cargando: boolean = false;
  pokemonSeleccionado?: Pokemon;
  detalle: boolean = false;

  constructor(private pokemonService: PokemonService) {}

  ngOnInit(): void {
    this.CargarLista();
    this.pokemonService.getById('1');
  }

  onScroll(e: any) {
    if (this.cargando) return;

    const scrollPosition = e.target.scrollTop + e.target.clientHeight;
    const scrollHeight = e.target.scrollHeight;

    if (scrollPosition + 5 >= scrollHeight) {
      this.CargarLista();
    }
  }

  async CargarLista() {
    if (this.cargando) return;

    this.cargando = true;
    this.listaPokemon = [...this.listaPokemon, ...(await this.pokemonService.getByPage(this.page))];
    this.cargando = false;
    this.page++;
  }

  async tarjetaSeleccionada(id: string) {
    if (this.pokemonSeleccionado && id === this.pokemonSeleccionado.id.toString()) {
      return this.cambiarEstadoDetalle();
    }
    this.pokemonSeleccionado = await this.pokemonService.getById(id);
  }

  cambiarEstadoDetalle() {
    if (this.pokemonSeleccionado) this.detalle = !this.detalle;
  }
}
