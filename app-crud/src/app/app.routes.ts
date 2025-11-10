import { Routes } from '@angular/router';
import { ListaLibrosComponent } from './pages/lista-libros/lista-libros';
import { FormularioLibroComponent } from './pages/formulario-libro/formulario-libro';

// Define tus rutas CRUD aquí
export const routes: Routes = [
  // Ruta principal: muestra la lista de libros
  { path: 'libros', component: ListaLibrosComponent },

  // Ruta para crear un nuevo libro
  { path: 'libros/nuevo', component: FormularioLibroComponent },

  // Ruta para editar un libro existente (requiere el ID)
  { path: 'libros/editar/:id', component: FormularioLibroComponent },

  // Redirige la ruta vacía (/) a la lista de libros
  { path: '', redirectTo: 'libros', pathMatch: 'full' },

  // Manejo de error 404
  { path: '**', redirectTo: 'libros' }
];
