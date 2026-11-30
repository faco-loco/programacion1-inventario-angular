import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  titulo = 'Inventario de productos';
  descripcion = 'Aplicación web para gestionar productos: agregar, buscar, editar y eliminar.';
  mostrarAyuda = false;

  // Función que se ejecuta al hacer clic en el botón del menú
  alternarAyuda() {
    this.mostrarAyuda = !this.mostrarAyuda;
  }
}