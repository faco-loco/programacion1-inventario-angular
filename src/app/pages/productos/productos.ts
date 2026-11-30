import { Component } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Producto {
  id: number;
  nombre: string;
  categoria: string;
  precio: number;
  stock: number;
}

@Component({
  selector: 'app-productos',
  imports: [FormsModule, CurrencyPipe],
  templateUrl: './productos.html',
  styleUrl: './productos.css',
})
export class Productos {
  // ---------- DATOS ----------
  categorias: string[] = ['Computadoras', 'Periféricos', 'Accesorios'];

  productos: Producto[] = [
    { id: 1, nombre: 'Mouse', categoria: 'Periféricos', precio: 15, stock: 8 },
    { id: 2, nombre: 'Teclado', categoria: 'Periféricos', precio: 28, stock: 3 },
    { id: 3, nombre: 'Laptop Lenovo IdeaPad', categoria: 'Computadoras', precio: 650, stock: 5 },
    { id: 4, nombre: 'PC de escritorio', categoria: 'Computadoras', precio: 820, stock: 2 },
    { id: 5, nombre: 'Monitor 24 pulgadas', categoria: 'Periféricos', precio: 140, stock: 6 },
    { id: 6, nombre: 'Impresora multifunción', categoria: 'Periféricos', precio: 120, stock: 0 },
    { id: 7, nombre: 'Webcam HD', categoria: 'Periféricos', precio: 35, stock: 4 },
    { id: 8, nombre: 'Audífonos', categoria: 'Accesorios', precio: 22, stock: 12 },
    { id: 9, nombre: 'Cable HDMI', categoria: 'Accesorios', precio: 6, stock: 40 },
    { id: 10, nombre: 'Mochila para laptop', categoria: 'Accesorios', precio: 30, stock: 9 },
    { id: 11, nombre: 'Memoria USB 64 GB', categoria: 'Accesorios', precio: 9, stock: 0 },
    { id: 12, nombre: 'Disco duro externo', categoria: 'Accesorios', precio: 55, stock: 7 },
    { id: 13, nombre: 'Laptop HP', categoria: 'Computadoras', precio: 720, stock: 1 },
    { id: 14, nombre: 'Mousepad', categoria: 'Accesorios', precio: 8, stock: 25 },
    { id: 15, nombre: 'Parlantes', categoria: 'Periféricos', precio: 25, stock: 10 },
  ];
  
  // ---------- CAMPOS DEL FORMULARIO ----------
  nombre = '';
  categoria = 'Computadoras';
  precio: number | null = null;
  stock: number | null = null;
  idEditando: number | null = null; // null = agregando; con número = editando

  // ---------- BÚSQUEDA, FILTRO Y MENSAJES ----------
  idBuscado: number | null = null;
  productoEncontrado: Producto | null = null;
  filtro = '';
  mensaje = '';
  mensajeEsError = false;
  
  // ---------- VALIDACIÓN ----------
  // Devuelve el texto del error, o '' si todo está bien
  validar(): string {
    if (this.nombre.trim() === '') {
      return 'El nombre no puede estar vacío.';
    }
    if (!this.categorias.includes(this.categoria)) {
      return 'Elige una categoría válida.';
    }
    if (this.precio === null || isNaN(this.precio) || this.precio <= 0) {
      return 'El precio debe ser mayor que 0.';
    }
    if (this.stock === null || !Number.isInteger(this.stock) || this.stock < 0) {
      return 'El stock debe ser un número entero mayor o igual que 0.';
    }
    return '';
  }
  
  // ---------- CRUD ----------
  // ID nuevo: el mayor que existe + 1 (así nunca se repite)
  siguienteId(): number {
    let mayor = 0;
    for (const p of this.productos) {
      if (p.id > mayor) {
        mayor = p.id;
      }
    }
    return mayor + 1;
  }

  // Agregar (Create)
  agregarProducto() {
    const error = this.validar();
    if (error !== '') {
      this.mostrarMensaje(error, true);
      return;
    }

    const nuevo: Producto = {
      id: this.siguienteId(),
      nombre: this.nombre.trim(),
      categoria: this.categoria,
      precio: Number(this.precio),
      stock: Number(this.stock),
    };
    this.productos.push(nuevo);
    this.limpiarFormulario();
    this.mostrarMensaje(`Producto "${nuevo.nombre}" agregado con ID ${nuevo.id}.`, false);
  }

  // ---------- AUXILIARES ----------
  limpiarFormulario() {
    this.nombre = '';
    this.categoria = 'Computadoras';
    this.precio = null;
    this.stock = null;
  }

  mostrarMensaje(texto: string, esError: boolean) {
    this.mensaje = texto;
    this.mensajeEsError = esError;
  }
  
  // ---------- CRUD: BUSCAR Y EDITAR ----------
  // Buscar por ID (Read): devuelve el producto o undefined si no existe
  obtenerPorId(id: number): Producto | undefined {
    return this.productos.find((p) => p.id === id);
  }

  // Botón "Buscar"
  buscarPorId() {
    if (this.idBuscado === null) {
      this.productoEncontrado = null;
      this.mostrarMensaje('Escribe un ID para buscar.', true);
      return;
    }

    const encontrado = this.obtenerPorId(this.idBuscado);
    if (encontrado) {
      this.productoEncontrado = encontrado;
      this.mostrarMensaje(`Producto con ID ${this.idBuscado} encontrado.`, false);
    } else {
      this.productoEncontrado = null;
      this.mostrarMensaje(`No existe un producto con ID ${this.idBuscado}.`, true);
    }
  }

  // Editar, paso 1: pasar los datos del producto al formulario
  editarProducto(id: number) {
    const producto = this.obtenerPorId(id);
    if (!producto) {
      return;
    }
    this.idEditando = producto.id;
    this.nombre = producto.nombre;
    this.categoria = producto.categoria;
    this.precio = producto.precio;
    this.stock = producto.stock;
    this.mensaje = '';
  }

  // Editar, paso 2 (Update): validar y guardar los cambios
  guardarEdicion() {
    const error = this.validar();
    if (error !== '') {
      this.mostrarMensaje(error, true);
      return;
    }
    if (this.idEditando === null) {
      return;
    }

    const producto = this.obtenerPorId(this.idEditando);
    if (!producto) {
      this.mostrarMensaje('El producto que intentas editar ya no existe.', true);
      this.cancelarEdicion();
      return;
    }

    producto.nombre = this.nombre.trim();
    producto.categoria = this.categoria;
    producto.precio = Number(this.precio);
    producto.stock = Number(this.stock);

    this.mostrarMensaje(`Producto con ID ${producto.id} actualizado.`, false);
    this.cancelarEdicion();
  }

  cancelarEdicion() {
    this.idEditando = null;
    this.limpiarFormulario();
  }
  
  // ---------- CRUD: ELIMINAR ----------
  // Eliminar (Delete): busca la posición, pide confirmación y lo quita
  eliminarProducto(id: number) {
    const posicion = this.productos.findIndex((p) => p.id === id);
    if (posicion === -1) {
      this.mostrarMensaje(`No existe un producto con ID ${id}.`, true);
      return;
    }

    const producto = this.productos[posicion];
    const confirmado = confirm(`¿Seguro que quieres eliminar "${producto.nombre}"?`);
    if (!confirmado) {
      return;
    }

    this.productos.splice(posicion, 1);

    if (this.idEditando === id) {
      this.cancelarEdicion();
    }
    if (this.productoEncontrado?.id === id) {
      this.productoEncontrado = null;
    }
    this.mostrarMensaje(`Producto "${producto.nombre}" eliminado.`, false);
  }
  
  // ---------- INDICADORES (se recalculan solos cuando cambian los datos) ----------
  get totalProductos(): number {
    return this.productos.length;
  }

  get unidadesEnExistencia(): number {
    let total = 0;
    for (const p of this.productos) {
      total += p.stock;
    }
    return total;
  }

  get valorInventario(): number {
    let total = 0;
    for (const p of this.productos) {
      total += p.precio * p.stock;
    }
    return total;
  }

  get precioMaximo(): number {
    let maximo = 0;
    for (const p of this.productos) {
      if (p.precio > maximo) {
        maximo = p.precio;
      }
    }
    return maximo;
  }

  get cantidadStockBajo(): number {
    let cantidad = 0;
    for (const p of this.productos) {
      if (p.stock > 0 && p.stock < 5) {
        cantidad++;
      }
    }
    return cantidad;
  }

  get cantidadAgotados(): number {
    let cantidad = 0;
    for (const p of this.productos) {
      if (p.stock === 0) {
        cantidad++;
      }
    }
    return cantidad;
  }
  
  // ---------- FILTRO ----------
  // Lo que muestra la tabla: todos, o solo los que coinciden con el filtro
  get productosFiltrados(): Producto[] {
    const texto = this.normalizar(this.filtro.trim());
    if (texto === '') {
      return this.productos;
    }
    return this.productos.filter(
      (p) => this.normalizar(p.nombre).includes(texto) || this.normalizar(p.categoria).includes(texto),
    );
  }

  // Minúsculas y sin tildes: "perifericos" encuentra "Periféricos"
  private normalizar(texto: string): string {
    return texto
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  }
}