# Inventario de productos con Angular

**Estudiante:** Francisco Xavier Pástor Ortega
**Asignatura:** Programación 1 · Universidad Central del Ecuador

## Descripción
Es na plicación web en Angular para gestionar un inventario de productos.
Esta permite listar, agregar, buscar por ID, editar y eliminar productos, con validaciones,
indicadores del inventario y filtro por nombre o categoría.
Los datos viven en un arreglo local de 15 objetos y este no usa base de datos,
así que al recargar la página siempre vuelven a los valores iniciales.

## Requisitos
- Node.js y npm
- Angular CLI: `npm install -g @angular/cli`

## Cómo ejecutarlo
```bash
npm install
ng serve
```
Luego se debe abrir `http://localhost:4200` en el navegador.

## Instrucciones de uso
1. Se debe revisar los **indicadores**: total de productos, unidades en existencia, valor del inventario, precio máximo, productos con stock bajo y agotados.
2. En el **listado**, la columna Estado muestra *Agotado* (stock = 0) o *Stock bajo* (0 < stock < 5).
3. Se usa el **filtro** para buscar por nombre o categoría.
4. **Agregar:** este llena el formulario y despues se pulsa "Agregar producto".
5. **Buscar por ID:** aqui se escribe un ID y luego hay que pulsar "Buscar".
6. **Editar:** se presiona "Editar" en una fila, se cambian los datos y luego oprimir "Guardar cambios".
7. **Eliminar:** presionar "Eliminar" y este se confirma en la ventana.

## Reglas de validación
- Nombre: el nombre no puede estar vacío.
- Categoría: Computadoras, Periféricos o Accesorios.
- Precio: debe ser mayor que 0.
- Stock: es entero mayor o igual que 0.

## Capturas

### Pantalla principal
![Pantalla principal](capturas/principal.png)

### Crear un producto válido
![Agregar producto](capturas/agregar.png)

### Validación: el precio negativo es rechazado
![Error de validación](capturas/negativo.png)

### Modificar el stock
![Editar producto](capturas/modificar.png)

### Eliminar un producto
![Eliminar producto](capturas/eliminar.png)

### Buscar producto existente e inexistente
![Buscar por ID](capturas/producto_existente.png)
![Buscar por ID](capturas/producto_inexistente.png)

### Indicadores actualizados
![Indicadores](capturas/indicadores.png)