

import { Component, OnInit } from '@angular/core';
import { Libro } from '../../interfaces/libro.model';
import { LibroService } from '../../services/libro.service';
import { Router, RouterLink } from '@angular/router';

import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-lista-libros',
  standalone: true,

  imports: [CommonModule, RouterLink],
  templateUrl: './lista-libros.html',
  styleUrls: ['./lista-libros.css']
})
export class ListaLibrosComponent implements OnInit {
  libros: Libro[] = [];

  constructor(
    private libroService: LibroService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.cargarLibros();
  }

  cargarLibros(): void {
    this.libroService.obtenerLibros().subscribe({
      next: (data) => {
        this.libros = data;
      },
      error: (err) => {
        console.error('Error al cargar los libros:', err);
      }
    });
  }

  editarLibro(id: number): void {
    this.router.navigate(['/libros/editar', id]);
  }

  eliminarLibro(id: number): void {
    if (confirm('¿Está seguro de que desea eliminar este libro?')) {
      this.libroService.eliminarLibro(id).subscribe({
        next: () => {
          alert('Libro eliminado correctamente.');
          this.cargarLibros();
        },
        error: (err) => {
          console.error('Error al eliminar:', err);
          alert('Error al eliminar el libro.');
        }
      });
    }
  }
}
