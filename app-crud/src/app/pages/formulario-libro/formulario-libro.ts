// En src/app/pages/formulario-libro/formulario-libro.ts

import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { LibroService } from '../../services/libro.service';
import { Libro } from '../../interfaces/libro.model';
import { HttpClientModule } from '@angular/common/http'; // Asegura la disponibilidad del cliente HTTP

@Component({
  selector: 'app-formulario-libro',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, HttpClientModule],
  templateUrl: './formulario-libro.html',
  styleUrls: ['./formulario-libro.css']
})
// 🛑 CORRECCIÓN 1: Nombre de clase consistente
export class FormularioLibroComponent implements OnInit {

  libroForm!: FormGroup;
  esEdicion: boolean = false;
  libroId: number | null = null;
  tituloPagina: string = 'Crear Nuevo Libro';

  // 🛑 CORRECCIÓN 3: Variables para gestionar el modal de mensajes
  mensajeEstado: string | null = null;
  mostrarModal: boolean = false;

  constructor(
    private fb: FormBuilder,
    private libroService: LibroService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.libroForm = this.fb.group({
      id: [null],
      titulo: ['', [Validators.required, Validators.minLength(3)]],
      autor: ['', Validators.required],
      genero: ['', Validators.required],
      publicacion: [null, [
        Validators.required,
        Validators.min(1000),
        Validators.max(new Date().getFullYear())
      ]],
      disponible: [true, Validators.required],
    });

    this.route.params.subscribe(params => {
      // 🛑 CORRECCIÓN 2: Convertir string de la URL a number
      const idParam = params['id'];
      if (idParam) {
        this.libroId = +idParam;
        this.esEdicion = true;
        this.tituloPagina = 'Editar Libro Existente';
        this.cargarDatosLibro(this.libroId);
      }
    });
  }

  cargarDatosLibro(id: number): void {
    this.libroService.obtenerLibro(id).subscribe({
      next: (libro) => {
        this.libroForm.patchValue(libro);
      },
      error: (err) => {
        console.error('Error al cargar datos del libro:', err);
        this.mostrarMensaje('Error al cargar datos del libro. Regresando a la lista.');
        this.router.navigate(['/libros']);
      }
    });
  }

  // Método que se llama al enviar el formulario
  onSubmit(): void {
    if (this.libroForm.invalid) {
      this.libroForm.markAllAsTouched();
      this.mostrarMensaje('Por favor, complete todos los campos requeridos y corrija los errores.');
      return;
    }

    const libroData: Libro = this.libroForm.value;

    // Si estamos creando, eliminamos el id para que el json-server lo asigne
    if (!this.esEdicion) {
        delete libroData.id;
    }

    if (this.esEdicion && this.libroId) {
      // Caso de Edición (U: Update)
      this.libroService.actualizarLibro(this.libroId, libroData).subscribe({
        next: () => {
          this.mostrarMensaje('Libro actualizado correctamente.');
          this.router.navigate(['/libros']);
        },
        error: (err) => {
          console.error('Error al actualizar:', err);
          this.mostrarMensaje('Error al actualizar el libro.');
        }
      });
    } else {
      // Caso de Creación (C: Create)
      this.libroService.crearLibro(libroData).subscribe({
        next: () => {
          this.mostrarMensaje('Libro creado correctamente.');
          this.router.navigate(['/libros']);
        },
        error: (err) => {
          console.error('Error al crear:', err);
          this.mostrarMensaje('Error al crear el libro.');
        }
      });
    }
  }

  // 🛑 Nuevas funciones para manejar el modal (reemplazo de alert)
  mostrarMensaje(mensaje: string): void {
    this.mensajeEstado = mensaje;
    this.mostrarModal = true;
  }

  cerrarModal(): void {
    this.mostrarModal = false;
    this.mensajeEstado = null;
  }

  get f() {
    // Aseguramos que libroForm exista antes de acceder a controls
    return this.libroForm.controls;
  }
}
