// En src/app/app.ts

import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router'; // <-- Añade RouterLink

@Component({
  selector: 'app-root',
  standalone: true,
  // 🛑 IMPORTACIONES CLAVE: RouterOutlet para cargar páginas, RouterLink para los enlaces del menú
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.html', // Usará el archivo app.html
  styleUrls: ['./app.css'] // Si tienes un archivo CSS para la raíz
})
export class AppComponent {
  title = 'Mi Gestión de Libros';
}
