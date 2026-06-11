This file is a merged representation of a subset of the codebase, containing specifically included files and files not matching ignore patterns, combined into a single document by Repomix.

# File Summary

## Purpose
This file contains a packed representation of a subset of the repository's contents that is considered the most important context.
It is designed to be easily consumable by AI systems for analysis, code review,
or other automated processes.

## File Format
The content is organized as follows:
1. This summary section
2. Repository information
3. Directory structure
4. Repository files (if enabled)
5. Multiple file entries, each consisting of:
  a. A header with the file path (## File: path/to/file)
  b. The full contents of the file in a code block

## Usage Guidelines
- This file should be treated as read-only. Any changes should be made to the
  original repository files, not this packed version.
- When processing this file, use the file path to distinguish
  between different files in the repository.
- Be aware that this file may contain sensitive information. Handle it with
  the same level of security as you would the original repository.

## Notes
- Some files may have been excluded based on .gitignore rules and Repomix's configuration
- Binary files are not included in this packed representation. Please refer to the Repository Structure section for a complete list of file paths, including binary files
- Only files matching these patterns are included: src/**/*, angular.json, package.json, tsconfig*.json
- Files matching these patterns are excluded: node_modules, dist, .angular, coverage, *.log, repomix-output.*, repomix-*.xml
- Files matching patterns in .gitignore are excluded
- Files matching default ignore patterns are excluded
- Files are sorted by Git change count (files with more changes are at the bottom)

# Directory Structure
```
angular.json
package.json
src/app/app.config.ts
src/app/app.css
src/app/app.html
src/app/app.routes.ts
src/app/app.spec.ts
src/app/app.ts
src/app/core/guards/auth.guard.ts
src/app/core/interceptors/jwt.interceptor.ts
src/app/core/services/api.service.ts
src/app/core/services/auth.service.ts
src/app/core/services/colaboracion.service.ts
src/app/core/services/documento.service.ts
src/app/core/services/nlp.service.ts
src/app/core/services/privilegios.service.ts
src/app/features/analitica/analitica.component.css
src/app/features/analitica/analitica.component.html
src/app/features/analitica/analitica.component.ts
src/app/features/analitica/analitica.routes.ts
src/app/features/auth/auth.routes.ts
src/app/features/auth/login/login.component.css
src/app/features/auth/login/login.component.html
src/app/features/auth/login/login.component.ts
src/app/features/auth/register/register.component.css
src/app/features/auth/register/register.component.html
src/app/features/auth/register/register.component.ts
src/app/features/dashboard/admin-dashboard/admin-dashboard.component.css
src/app/features/dashboard/admin-dashboard/admin-dashboard.component.html
src/app/features/dashboard/admin-dashboard/admin-dashboard.component.ts
src/app/features/dashboard/cliente-dashboard/cliente-dashboard.component.css
src/app/features/dashboard/cliente-dashboard/cliente-dashboard.component.html
src/app/features/dashboard/cliente-dashboard/cliente-dashboard.component.ts
src/app/features/dashboard/dashboard.routes.ts
src/app/features/dashboard/funcionario-dashboard/funcionario-dashboard.component.css
src/app/features/dashboard/funcionario-dashboard/funcionario-dashboard.component.html
src/app/features/dashboard/funcionario-dashboard/funcionario-dashboard.component.ts
src/app/features/departamentos/departamentos.component.ts
src/app/features/departamentos/departamentos.routes.ts
src/app/features/documentos/documentos.routes.ts
src/app/features/documentos/lista-documentos/lista-documentos.component.css
src/app/features/documentos/lista-documentos/lista-documentos.component.html
src/app/features/documentos/lista-documentos/lista-documentos.component.ts
src/app/features/documentos/upload-documento/upload-documento.component.css
src/app/features/documentos/upload-documento/upload-documento.component.html
src/app/features/documentos/upload-documento/upload-documento.component.ts
src/app/features/monitor/monitor.component.css
src/app/features/monitor/monitor.component.html
src/app/features/monitor/monitor.component.ts
src/app/features/monitor/monitor.routes.ts
src/app/features/perfil/perfil.component.css
src/app/features/perfil/perfil.component.html
src/app/features/perfil/perfil.component.ts
src/app/features/perfil/perfil.routes.ts
src/app/features/politicas/politica-diagramador/politica-diagramador.component.css
src/app/features/politicas/politica-diagramador/politica-diagramador.component.html
src/app/features/politicas/politica-diagramador/politica-diagramador.component.ts
src/app/features/politicas/politica-form/politica-form.component.css
src/app/features/politicas/politica-form/politica-form.component.html
src/app/features/politicas/politica-form/politica-form.component.ts
src/app/features/politicas/politica-ver/politica-ver.component.ts
src/app/features/politicas/politicas-list/politicas-list.component.css
src/app/features/politicas/politicas-list/politicas-list.component.html
src/app/features/politicas/politicas-list/politicas-list.component.ts
src/app/features/politicas/politicas.routes.ts
src/app/features/tramites/tramite-iniciar/tramite-iniciar.component.css
src/app/features/tramites/tramite-iniciar/tramite-iniciar.component.html
src/app/features/tramites/tramite-iniciar/tramite-iniciar.component.ts
src/app/features/tramites/tramite-seguimiento/tramite-seguimiento.component.css
src/app/features/tramites/tramite-seguimiento/tramite-seguimiento.component.html
src/app/features/tramites/tramite-seguimiento/tramite-seguimiento.component.ts
src/app/features/tramites/tramites.routes.ts
src/app/features/usuarios/usuarios.component.css
src/app/features/usuarios/usuarios.component.html
src/app/features/usuarios/usuarios.component.ts
src/app/features/usuarios/usuarios.routes.ts
src/app/layout/layout.component.ts
src/app/shared/components/audio-recorder/audio-recorder.component.css
src/app/shared/components/audio-recorder/audio-recorder.component.html
src/app/shared/components/audio-recorder/audio-recorder.component.ts
src/app/shared/components/navbar/navbar.component.css
src/app/shared/components/navbar/navbar.component.html
src/app/shared/components/navbar/navbar.component.ts
src/app/shared/components/sidebar/sidebar.component.css
src/app/shared/components/sidebar/sidebar.component.html
src/app/shared/components/sidebar/sidebar.component.ts
src/app/shared/models/index.ts
src/environments/environment.development.ts
src/environments/environment.ts
src/index.html
src/main.ts
src/styles.css
tsconfig.app.json
tsconfig.json
tsconfig.spec.json
```

# Files

## File: angular.json
```json
{
  "$schema": "./node_modules/@angular/cli/lib/config/schema.json",
  "version": 1,
  "cli": {
    "packageManager": "npm",
    "analytics": false
  },
  "newProjectRoot": "projects",
  "projects": {
    "tramites-frontend": {
      "projectType": "application",
      "schematics": {},
      "root": "",
      "sourceRoot": "src",
      "prefix": "app",
      "architect": {
        "build": {
          "builder": "@angular/build:application",
          "options": {
            "browser": "src/main.ts",
            "tsConfig": "tsconfig.app.json",
            "scripts": [],
            "assets": [
              {
                "glob": "**/*",
                "input": "public"
              }
            ],
            "styles": [
              "src/styles.css"
            ]
          },
          "configurations": {
            "production": {
              "budgets": [
                {
                  "type": "initial",
                  "maximumWarning": "2mb",
                  "maximumError": "5MB"
                },
                {
                  "type": "anyComponentStyle",
                  "maximumWarning": "10kB",
                  "maximumError": "20kB"
                }
              ],
              "outputHashing": "all"
            },
            "development": {
              "optimization": false,
              "extractLicenses": false,
              "sourceMap": true,
              "fileReplacements": [
                {
                  "replace": "src/environments/environment.ts",
                  "with": "src/environments/environment.development.ts"
                }
              ]
            }
          },
          "defaultConfiguration": "production"
        },
        "serve": {
          "builder": "@angular/build:dev-server",
          "configurations": {
            "production": {
              "buildTarget": "tramites-frontend:build:production"
            },
            "development": {
              "buildTarget": "tramites-frontend:build:development"
            }
          },
          "defaultConfiguration": "development"
        },
        "test": {
          "builder": "@angular/build:unit-test"
        }
      }
    }
  }
}
```

## File: package.json
```json
{
  "name": "tramites-frontend",
  "version": "0.0.0",
  "scripts": {
    "ng": "ng",
    "start": "ng serve",
    "build": "ng build",
    "watch": "ng build --watch --configuration development",
    "test": "ng test"
  },
  "private": true,
  "packageManager": "npm@11.6.0",
  "dependencies": {
    "@angular/common": "^21.2.0",
    "@angular/compiler": "^21.2.0",
    "@angular/core": "^21.2.0",
    "@angular/forms": "^21.2.0",
    "@angular/platform-browser": "^21.2.0",
    "@angular/router": "^21.2.0",
    "@stomp/stompjs": "^7.3.0",
    "html2canvas": "^1.4.1",
    "jspdf": "^4.2.1",
    "rxjs": "~7.8.0",
    "sockjs-client": "^1.6.1",
    "tslib": "^2.3.0"
  },
  "devDependencies": {
    "@angular/build": "^21.2.7",
    "@angular/cli": "^21.2.7",
    "@angular/compiler-cli": "^21.2.0",
    "@types/html2canvas": "^0.5.35",
    "@types/sockjs-client": "^1.5.4",
    "jsdom": "^28.0.0",
    "prettier": "^3.8.1",
    "typescript": "~5.9.2",
    "vitest": "^4.0.8"
  }
}
```

## File: src/app/app.config.ts
```typescript
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { routes } from './app.routes';
import { jwtInterceptor } from './core/interceptors/jwt.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withComponentInputBinding()),
    provideHttpClient(withInterceptors([jwtInterceptor]))
  ]
};
```

## File: src/app/app.css
```css

```

## File: src/app/app.html
```html
<!-- * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * -->
<!-- * * * * * * * * * * * The content below * * * * * * * * * * * -->
<!-- * * * * * * * * * * is only a placeholder * * * * * * * * * * -->
<!-- * * * * * * * * * * and can be replaced.  * * * * * * * * * * -->
<!-- * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * -->
<!-- * * * * * * * * * Delete the template below * * * * * * * * * -->
<!-- * * * * * * * to get started with your project! * * * * * * * -->
<!-- * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * -->

<style>
  :host {
    --bright-blue: oklch(51.01% 0.274 263.83);
    --electric-violet: oklch(53.18% 0.28 296.97);
    --french-violet: oklch(47.66% 0.246 305.88);
    --vivid-pink: oklch(69.02% 0.277 332.77);
    --hot-red: oklch(61.42% 0.238 15.34);
    --orange-red: oklch(63.32% 0.24 31.68);

    --gray-900: oklch(19.37% 0.006 300.98);
    --gray-700: oklch(36.98% 0.014 302.71);
    --gray-400: oklch(70.9% 0.015 304.04);

    --red-to-pink-to-purple-vertical-gradient: linear-gradient(
      180deg,
      var(--orange-red) 0%,
      var(--vivid-pink) 50%,
      var(--electric-violet) 100%
    );

    --red-to-pink-to-purple-horizontal-gradient: linear-gradient(
      90deg,
      var(--orange-red) 0%,
      var(--vivid-pink) 50%,
      var(--electric-violet) 100%
    );

    --pill-accent: var(--bright-blue);

    font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
      Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji",
      "Segoe UI Symbol";
    box-sizing: border-box;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    display: block;
    height: 100dvh;
  }

  h1 {
    font-size: 3.125rem;
    color: var(--gray-900);
    font-weight: 500;
    line-height: 100%;
    letter-spacing: -0.125rem;
    margin: 0;
    font-family: "Inter Tight", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
      Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji",
      "Segoe UI Symbol";
  }

  p {
    margin: 0;
    color: var(--gray-700);
  }

  main {
    width: 100%;
    min-height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 1rem;
    box-sizing: inherit;
    position: relative;
  }

  .angular-logo {
    max-width: 9.2rem;
  }

  .content {
    display: flex;
    justify-content: space-around;
    width: 100%;
    max-width: 700px;
    margin-bottom: 3rem;
  }

  .content h1 {
    margin-top: 1.75rem;
  }

  .content p {
    margin-top: 1.5rem;
  }

  .divider {
    width: 1px;
    background: var(--red-to-pink-to-purple-vertical-gradient);
    margin-inline: 0.5rem;
  }

  .pill-group {
    display: flex;
    flex-direction: column;
    align-items: start;
    flex-wrap: wrap;
    gap: 1.25rem;
  }

  .pill {
    display: flex;
    align-items: center;
    --pill-accent: var(--bright-blue);
    background: color-mix(in srgb, var(--pill-accent) 5%, transparent);
    color: var(--pill-accent);
    padding-inline: 0.75rem;
    padding-block: 0.375rem;
    border-radius: 2.75rem;
    border: 0;
    transition: background 0.3s ease;
    font-family: var(--inter-font);
    font-size: 0.875rem;
    font-style: normal;
    font-weight: 500;
    line-height: 1.4rem;
    letter-spacing: -0.00875rem;
    text-decoration: none;
    white-space: nowrap;
  }

  .pill:hover {
    background: color-mix(in srgb, var(--pill-accent) 15%, transparent);
  }

  .pill-group .pill:nth-child(6n + 1) {
    --pill-accent: var(--bright-blue);
  }
  .pill-group .pill:nth-child(6n + 2) {
    --pill-accent: var(--electric-violet);
  }
  .pill-group .pill:nth-child(6n + 3) {
    --pill-accent: var(--french-violet);
  }

  .pill-group .pill:nth-child(6n + 4),
  .pill-group .pill:nth-child(6n + 5),
  .pill-group .pill:nth-child(6n + 6) {
    --pill-accent: var(--hot-red);
  }

  .pill-group svg {
    margin-inline-start: 0.25rem;
  }

  .social-links {
    display: flex;
    align-items: center;
    gap: 0.73rem;
    margin-top: 1.5rem;
  }

  .social-links path {
    transition: fill 0.3s ease;
    fill: var(--gray-400);
  }

  .social-links a:hover svg path {
    fill: var(--gray-900);
  }

  @media screen and (max-width: 650px) {
    .content {
      flex-direction: column;
      width: max-content;
    }

    .divider {
      height: 1px;
      width: 100%;
      background: var(--red-to-pink-to-purple-horizontal-gradient);
      margin-block: 1.5rem;
    }
  }
</style>

<main class="main">
  <div class="content">
    <div class="left-side">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 982 239"
        fill="none"
        class="angular-logo"
      >
        <g clip-path="url(#a)">
          <path
            fill="url(#b)"
            d="M388.676 191.625h30.849L363.31 31.828h-35.758l-56.215 159.797h30.848l13.174-39.356h60.061l13.256 39.356Zm-65.461-62.675 21.602-64.311h1.227l21.602 64.311h-44.431Zm126.831-7.527v70.202h-28.23V71.839h27.002v20.374h1.392c2.782-6.71 7.2-12.028 13.255-15.956 6.056-3.927 13.584-5.89 22.503-5.89 8.264 0 15.465 1.8 21.684 5.318 6.137 3.518 10.964 8.673 14.319 15.382 3.437 6.71 5.074 14.81 4.992 24.383v76.175h-28.23v-71.92c0-8.019-2.046-14.237-6.219-18.819-4.173-4.5-9.819-6.791-17.102-6.791-4.91 0-9.328 1.063-13.174 3.272-3.846 2.128-6.792 5.237-9.001 9.328-2.046 4.009-3.191 8.918-3.191 14.728ZM589.233 239c-10.147 0-18.82-1.391-26.103-4.091-7.282-2.7-13.092-6.382-17.511-10.964-4.418-4.582-7.528-9.655-9.164-15.219l25.448-6.136c1.145 2.372 2.782 4.663 4.991 6.954 2.209 2.291 5.155 4.255 8.837 5.81 3.683 1.554 8.428 2.291 14.074 2.291 8.019 0 14.647-1.964 19.884-5.81 5.237-3.845 7.856-10.227 7.856-19.064v-22.665h-1.391c-1.473 2.946-3.601 5.892-6.383 9.001-2.782 3.109-6.464 5.645-10.965 7.691-4.582 2.046-10.228 3.109-17.101 3.109-9.165 0-17.511-2.209-25.039-6.545-7.446-4.337-13.42-10.883-17.757-19.474-4.418-8.673-6.628-19.473-6.628-32.565 0-13.091 2.21-24.301 6.628-33.383 4.419-9.082 10.311-15.955 17.839-20.7 7.528-4.746 15.874-7.037 25.039-7.037 7.037 0 12.846 1.145 17.347 3.518 4.582 2.373 8.182 5.236 10.883 8.51 2.7 3.272 4.746 6.382 6.137 9.327h1.554v-19.8h27.821v121.749c0 10.228-2.454 18.737-7.364 25.447-4.91 6.709-11.538 11.7-20.048 15.055-8.509 3.355-18.165 4.991-28.884 4.991Zm.245-71.266c5.974 0 11.047-1.473 15.302-4.337 4.173-2.945 7.446-7.118 9.573-12.519 2.21-5.482 3.274-12.027 3.274-19.637 0-7.609-1.064-14.155-3.274-19.8-2.127-5.646-5.318-10.064-9.491-13.255-4.174-3.11-9.329-4.746-15.384-4.746s-11.537 1.636-15.792 4.91c-4.173 3.272-7.365 7.772-9.492 13.418-2.128 5.727-3.191 12.191-3.191 19.392 0 7.2 1.063 13.745 3.273 19.228 2.127 5.482 5.318 9.736 9.573 12.764 4.174 3.027 9.41 4.582 15.629 4.582Zm141.56-26.51V71.839h28.23v119.786h-27.412v-21.273h-1.227c-2.7 6.709-7.119 12.191-13.338 16.446-6.137 4.255-13.747 6.382-22.748 6.382-7.855 0-14.81-1.718-20.783-5.237-5.974-3.518-10.72-8.591-14.075-15.382-3.355-6.709-5.073-14.891-5.073-24.464V71.839h28.312v71.921c0 7.609 2.046 13.664 6.219 18.083 4.173 4.5 9.655 6.709 16.365 6.709 4.173 0 8.183-.982 12.111-3.028 3.927-2.045 7.118-5.072 9.655-9.082 2.537-4.091 3.764-9.164 3.764-15.218Zm65.707-109.395v159.796h-28.23V31.828h28.23Zm44.841 162.169c-7.61 0-14.402-1.391-20.457-4.091-6.055-2.7-10.883-6.791-14.32-12.109-3.518-5.319-5.237-11.946-5.237-19.801 0-6.791 1.228-12.355 3.765-16.773 2.536-4.419 5.891-7.937 10.228-10.637 4.337-2.618 9.164-4.664 14.647-6.055 5.4-1.391 11.046-2.373 16.856-3.027 7.037-.737 12.683-1.391 17.102-1.964 4.337-.573 7.528-1.555 9.574-2.782 1.963-1.309 3.027-3.273 3.027-5.973v-.491c0-5.891-1.718-10.391-5.237-13.664-3.518-3.191-8.51-4.828-15.056-4.828-6.955 0-12.356 1.473-16.447 4.5-4.009 3.028-6.71 6.546-8.183 10.719l-26.348-3.764c2.046-7.282 5.483-13.336 10.31-18.328 4.746-4.909 10.638-8.59 17.511-11.045 6.955-2.455 14.565-3.682 22.912-3.682 5.809 0 11.537.654 17.265 2.045s10.965 3.6 15.711 6.71c4.746 3.109 8.51 7.282 11.455 12.6 2.864 5.318 4.337 11.946 4.337 19.883v80.184h-27.166v-16.446h-.9c-1.719 3.355-4.092 6.464-7.201 9.328-3.109 2.864-6.955 5.237-11.619 6.955-4.828 1.718-10.229 2.536-16.529 2.536Zm7.364-20.701c5.646 0 10.556-1.145 14.729-3.354 4.173-2.291 7.364-5.237 9.655-9.001 2.292-3.763 3.355-7.854 3.355-12.273v-14.155c-.9.737-2.373 1.391-4.5 2.046-2.128.654-4.419 1.145-7.037 1.636-2.619.491-5.155.9-7.692 1.227-2.537.328-4.746.655-6.628.901-4.173.572-8.019 1.472-11.292 2.781-3.355 1.31-5.973 3.11-7.855 5.401-1.964 2.291-2.864 5.318-2.864 8.918 0 5.237 1.882 9.164 5.728 11.782 3.682 2.782 8.51 4.091 14.401 4.091Zm64.643 18.328V71.839h27.412v19.965h1.227c2.21-6.955 5.974-12.274 11.292-16.038 5.319-3.763 11.456-5.645 18.329-5.645 1.555 0 3.355.082 5.237.163 1.964.164 3.601.328 4.91.573v25.938c-1.227-.41-3.109-.819-5.646-1.146a58.814 58.814 0 0 0-7.446-.49c-5.155 0-9.738 1.145-13.829 3.354-4.091 2.209-7.282 5.236-9.655 9.164-2.373 3.927-3.519 8.427-3.519 13.5v70.448h-28.312ZM222.077 39.192l-8.019 125.923L137.387 0l84.69 39.192Zm-53.105 162.825-57.933 33.056-57.934-33.056 11.783-28.556h92.301l11.783 28.556ZM111.039 62.675l30.357 73.803H80.681l30.358-73.803ZM7.937 165.115 0 39.192 84.69 0 7.937 165.115Z"
          />
          <path
            fill="url(#c)"
            d="M388.676 191.625h30.849L363.31 31.828h-35.758l-56.215 159.797h30.848l13.174-39.356h60.061l13.256 39.356Zm-65.461-62.675 21.602-64.311h1.227l21.602 64.311h-44.431Zm126.831-7.527v70.202h-28.23V71.839h27.002v20.374h1.392c2.782-6.71 7.2-12.028 13.255-15.956 6.056-3.927 13.584-5.89 22.503-5.89 8.264 0 15.465 1.8 21.684 5.318 6.137 3.518 10.964 8.673 14.319 15.382 3.437 6.71 5.074 14.81 4.992 24.383v76.175h-28.23v-71.92c0-8.019-2.046-14.237-6.219-18.819-4.173-4.5-9.819-6.791-17.102-6.791-4.91 0-9.328 1.063-13.174 3.272-3.846 2.128-6.792 5.237-9.001 9.328-2.046 4.009-3.191 8.918-3.191 14.728ZM589.233 239c-10.147 0-18.82-1.391-26.103-4.091-7.282-2.7-13.092-6.382-17.511-10.964-4.418-4.582-7.528-9.655-9.164-15.219l25.448-6.136c1.145 2.372 2.782 4.663 4.991 6.954 2.209 2.291 5.155 4.255 8.837 5.81 3.683 1.554 8.428 2.291 14.074 2.291 8.019 0 14.647-1.964 19.884-5.81 5.237-3.845 7.856-10.227 7.856-19.064v-22.665h-1.391c-1.473 2.946-3.601 5.892-6.383 9.001-2.782 3.109-6.464 5.645-10.965 7.691-4.582 2.046-10.228 3.109-17.101 3.109-9.165 0-17.511-2.209-25.039-6.545-7.446-4.337-13.42-10.883-17.757-19.474-4.418-8.673-6.628-19.473-6.628-32.565 0-13.091 2.21-24.301 6.628-33.383 4.419-9.082 10.311-15.955 17.839-20.7 7.528-4.746 15.874-7.037 25.039-7.037 7.037 0 12.846 1.145 17.347 3.518 4.582 2.373 8.182 5.236 10.883 8.51 2.7 3.272 4.746 6.382 6.137 9.327h1.554v-19.8h27.821v121.749c0 10.228-2.454 18.737-7.364 25.447-4.91 6.709-11.538 11.7-20.048 15.055-8.509 3.355-18.165 4.991-28.884 4.991Zm.245-71.266c5.974 0 11.047-1.473 15.302-4.337 4.173-2.945 7.446-7.118 9.573-12.519 2.21-5.482 3.274-12.027 3.274-19.637 0-7.609-1.064-14.155-3.274-19.8-2.127-5.646-5.318-10.064-9.491-13.255-4.174-3.11-9.329-4.746-15.384-4.746s-11.537 1.636-15.792 4.91c-4.173 3.272-7.365 7.772-9.492 13.418-2.128 5.727-3.191 12.191-3.191 19.392 0 7.2 1.063 13.745 3.273 19.228 2.127 5.482 5.318 9.736 9.573 12.764 4.174 3.027 9.41 4.582 15.629 4.582Zm141.56-26.51V71.839h28.23v119.786h-27.412v-21.273h-1.227c-2.7 6.709-7.119 12.191-13.338 16.446-6.137 4.255-13.747 6.382-22.748 6.382-7.855 0-14.81-1.718-20.783-5.237-5.974-3.518-10.72-8.591-14.075-15.382-3.355-6.709-5.073-14.891-5.073-24.464V71.839h28.312v71.921c0 7.609 2.046 13.664 6.219 18.083 4.173 4.5 9.655 6.709 16.365 6.709 4.173 0 8.183-.982 12.111-3.028 3.927-2.045 7.118-5.072 9.655-9.082 2.537-4.091 3.764-9.164 3.764-15.218Zm65.707-109.395v159.796h-28.23V31.828h28.23Zm44.841 162.169c-7.61 0-14.402-1.391-20.457-4.091-6.055-2.7-10.883-6.791-14.32-12.109-3.518-5.319-5.237-11.946-5.237-19.801 0-6.791 1.228-12.355 3.765-16.773 2.536-4.419 5.891-7.937 10.228-10.637 4.337-2.618 9.164-4.664 14.647-6.055 5.4-1.391 11.046-2.373 16.856-3.027 7.037-.737 12.683-1.391 17.102-1.964 4.337-.573 7.528-1.555 9.574-2.782 1.963-1.309 3.027-3.273 3.027-5.973v-.491c0-5.891-1.718-10.391-5.237-13.664-3.518-3.191-8.51-4.828-15.056-4.828-6.955 0-12.356 1.473-16.447 4.5-4.009 3.028-6.71 6.546-8.183 10.719l-26.348-3.764c2.046-7.282 5.483-13.336 10.31-18.328 4.746-4.909 10.638-8.59 17.511-11.045 6.955-2.455 14.565-3.682 22.912-3.682 5.809 0 11.537.654 17.265 2.045s10.965 3.6 15.711 6.71c4.746 3.109 8.51 7.282 11.455 12.6 2.864 5.318 4.337 11.946 4.337 19.883v80.184h-27.166v-16.446h-.9c-1.719 3.355-4.092 6.464-7.201 9.328-3.109 2.864-6.955 5.237-11.619 6.955-4.828 1.718-10.229 2.536-16.529 2.536Zm7.364-20.701c5.646 0 10.556-1.145 14.729-3.354 4.173-2.291 7.364-5.237 9.655-9.001 2.292-3.763 3.355-7.854 3.355-12.273v-14.155c-.9.737-2.373 1.391-4.5 2.046-2.128.654-4.419 1.145-7.037 1.636-2.619.491-5.155.9-7.692 1.227-2.537.328-4.746.655-6.628.901-4.173.572-8.019 1.472-11.292 2.781-3.355 1.31-5.973 3.11-7.855 5.401-1.964 2.291-2.864 5.318-2.864 8.918 0 5.237 1.882 9.164 5.728 11.782 3.682 2.782 8.51 4.091 14.401 4.091Zm64.643 18.328V71.839h27.412v19.965h1.227c2.21-6.955 5.974-12.274 11.292-16.038 5.319-3.763 11.456-5.645 18.329-5.645 1.555 0 3.355.082 5.237.163 1.964.164 3.601.328 4.91.573v25.938c-1.227-.41-3.109-.819-5.646-1.146a58.814 58.814 0 0 0-7.446-.49c-5.155 0-9.738 1.145-13.829 3.354-4.091 2.209-7.282 5.236-9.655 9.164-2.373 3.927-3.519 8.427-3.519 13.5v70.448h-28.312ZM222.077 39.192l-8.019 125.923L137.387 0l84.69 39.192Zm-53.105 162.825-57.933 33.056-57.934-33.056 11.783-28.556h92.301l11.783 28.556ZM111.039 62.675l30.357 73.803H80.681l30.358-73.803ZM7.937 165.115 0 39.192 84.69 0 7.937 165.115Z"
          />
        </g>
        <defs>
          <radialGradient
            id="c"
            cx="0"
            cy="0"
            r="1"
            gradientTransform="rotate(118.122 171.182 60.81) scale(205.794)"
            gradientUnits="userSpaceOnUse"
          >
            <stop stop-color="#FF41F8" />
            <stop offset=".707" stop-color="#FF41F8" stop-opacity=".5" />
            <stop offset="1" stop-color="#FF41F8" stop-opacity="0" />
          </radialGradient>
          <linearGradient
            id="b"
            x1="0"
            x2="982"
            y1="192"
            y2="192"
            gradientUnits="userSpaceOnUse"
          >
            <stop stop-color="#F0060B" />
            <stop offset="0" stop-color="#F0070C" />
            <stop offset=".526" stop-color="#CC26D5" />
            <stop offset="1" stop-color="#7702FF" />
          </linearGradient>
          <clipPath id="a"><path fill="#fff" d="M0 0h982v239H0z" /></clipPath>
        </defs>
      </svg>
      <h1>Hello, {{ title() }}</h1>
      <p>Congratulations! Your app is running. 🎉</p>
    </div>
    <div class="divider" role="separator" aria-label="Divider"></div>
    <div class="right-side">
      <div class="pill-group">
        @for (item of [
          { title: 'Explore the Docs', link: 'https://angular.dev' },
          { title: 'Learn with Tutorials', link: 'https://angular.dev/tutorials' },
          { title: 'Prompt and best practices for AI', link: 'https://angular.dev/ai/develop-with-ai'},
          { title: 'CLI Docs', link: 'https://angular.dev/tools/cli' },
          { title: 'Angular Language Service', link: 'https://angular.dev/tools/language-service' },
          { title: 'Angular DevTools', link: 'https://angular.dev/tools/devtools' },
        ]; track item.title) {
          <a
            class="pill"
            [href]="item.link"
            target="_blank"
            rel="noopener"
          >
            <span>{{ item.title }}</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              height="14"
              viewBox="0 -960 960 960"
              width="14"
              fill="currentColor"
            >
              <path
                d="M200-120q-33 0-56.5-23.5T120-200v-560q0-33 23.5-56.5T200-840h280v80H200v560h560v-280h80v280q0 33-23.5 56.5T760-120H200Zm188-212-56-56 372-372H560v-80h280v280h-80v-144L388-332Z"
              />
            </svg>
          </a>
        }
      </div>
      <div class="social-links">
        <a
          href="https://github.com/angular/angular"
          aria-label="Github"
          target="_blank"
          rel="noopener"
        >
          <svg
            width="25"
            height="24"
            viewBox="0 0 25 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            alt="Github"
          >
            <path
              d="M12.3047 0C5.50634 0 0 5.50942 0 12.3047C0 17.7423 3.52529 22.3535 8.41332 23.9787C9.02856 24.0946 9.25414 23.7142 9.25414 23.3871C9.25414 23.0949 9.24389 22.3207 9.23876 21.2953C5.81601 22.0377 5.09414 19.6444 5.09414 19.6444C4.53427 18.2243 3.72524 17.8449 3.72524 17.8449C2.61064 17.082 3.81137 17.0973 3.81137 17.0973C5.04697 17.1835 5.69604 18.3647 5.69604 18.3647C6.79321 20.2463 8.57636 19.7029 9.27978 19.3881C9.39052 18.5924 9.70736 18.0499 10.0591 17.7423C7.32641 17.4347 4.45429 16.3765 4.45429 11.6618C4.45429 10.3185 4.9311 9.22133 5.72065 8.36C5.58222 8.04931 5.16694 6.79833 5.82831 5.10337C5.82831 5.10337 6.85883 4.77319 9.2121 6.36459C10.1965 6.09082 11.2424 5.95546 12.2883 5.94931C13.3342 5.95546 14.3801 6.09082 15.3644 6.36459C17.7023 4.77319 18.7328 5.10337 18.7328 5.10337C19.3942 6.79833 18.9789 8.04931 18.8559 8.36C19.6403 9.22133 20.1171 10.3185 20.1171 11.6618C20.1171 16.3888 17.2409 17.4296 14.5031 17.7321C14.9338 18.1012 15.3337 18.8559 15.3337 20.0084C15.3337 21.6552 15.3183 22.978 15.3183 23.3779C15.3183 23.7009 15.5336 24.0854 16.1642 23.9623C21.0871 22.3484 24.6094 17.7341 24.6094 12.3047C24.6094 5.50942 19.0999 0 12.3047 0Z"
            />
          </svg>
        </a>
        <a
          href="https://x.com/angular"
          aria-label="X"
          target="_blank"
          rel="noopener"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            alt="X"
          >
            <path
              d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"
            />
          </svg>
        </a>
        <a
          href="https://www.youtube.com/channel/UCbn1OgGei-DV7aSRo_HaAiw"
          aria-label="Youtube"
          target="_blank"
          rel="noopener"
        >
          <svg
            width="29"
            height="20"
            viewBox="0 0 29 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            alt="Youtube"
          >
            <path
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M27.4896 1.52422C27.9301 1.96749 28.2463 2.51866 28.4068 3.12258C29.0004 5.35161 29.0004 10 29.0004 10C29.0004 10 29.0004 14.6484 28.4068 16.8774C28.2463 17.4813 27.9301 18.0325 27.4896 18.4758C27.0492 18.9191 26.5 19.2389 25.8972 19.4032C23.6778 20 14.8068 20 14.8068 20C14.8068 20 5.93586 20 3.71651 19.4032C3.11363 19.2389 2.56449 18.9191 2.12405 18.4758C1.68361 18.0325 1.36732 17.4813 1.20683 16.8774C0.613281 14.6484 0.613281 10 0.613281 10C0.613281 10 0.613281 5.35161 1.20683 3.12258C1.36732 2.51866 1.68361 1.96749 2.12405 1.52422C2.56449 1.08095 3.11363 0.76113 3.71651 0.596774C5.93586 0 14.8068 0 14.8068 0C14.8068 0 23.6778 0 25.8972 0.596774C26.5 0.76113 27.0492 1.08095 27.4896 1.52422ZM19.3229 10L11.9036 5.77905V14.221L19.3229 10Z"
            />
          </svg>
        </a>
      </div>
    </div>
  </div>
</main>

<!-- * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * -->
<!-- * * * * * * * * * * * The content above * * * * * * * * * * * * -->
<!-- * * * * * * * * * * is only a placeholder * * * * * * * * * * * -->
<!-- * * * * * * * * * * and can be replaced.  * * * * * * * * * * * -->
<!-- * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * -->
<!-- * * * * * * * * * * End of Placeholder  * * * * * * * * * * * * -->
<!-- * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * -->


<router-outlet />
```

## File: src/app/app.routes.ts
```typescript
import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },

  {
    path: 'auth',
    loadChildren: () => import('./features/auth/auth.routes').then(m => m.AUTH_ROUTES)
  },

  {
    path: 'dashboard',
    canActivate: [authGuard],
    loadComponent: () => import('./layout/layout.component').then(m => m.LayoutComponent),
    loadChildren: () => import('./features/dashboard/dashboard.routes').then(m => m.DASHBOARD_ROUTES)
  },

  {
    path: 'politicas/compartido/:token',
    loadComponent: () => import('./features/politicas/politica-ver/politica-ver.component')
      .then(m => m.PoliticaVerComponent)
  },

  {
    path: 'politicas',
    canActivate: [authGuard],
    loadComponent: () => import('./layout/layout.component').then(m => m.LayoutComponent),
    loadChildren: () => import('./features/politicas/politicas.routes').then(m => m.POLITICAS_ROUTES)
  },

  {
    path: 'tramites',
    canActivate: [authGuard],
    loadComponent: () => import('./layout/layout.component').then(m => m.LayoutComponent),
    loadChildren: () => import('./features/tramites/tramites.routes').then(m => m.TRAMITES_ROUTES)
  },

  {
    path: 'monitor',
    canActivate: [authGuard],
    loadComponent: () => import('./layout/layout.component').then(m => m.LayoutComponent),
    loadChildren: () => import('./features/monitor/monitor.routes').then(m => m.MONITOR_ROUTES)
  },

  {
    path: 'departamentos',
    canActivate: [authGuard],
    loadComponent: () => import('./layout/layout.component').then(m => m.LayoutComponent),
    loadChildren: () => import('./features/departamentos/departamentos.routes').then(m => m.DEPARTAMENTOS_ROUTES)
  },

  {
    path: 'usuarios',
    canActivate: [authGuard],
    loadComponent: () => import('./layout/layout.component').then(m => m.LayoutComponent),
    loadChildren: () => import('./features/usuarios/usuarios.routes').then(m => m.USUARIOS_ROUTES)
  },

  {
    path: 'perfil',
    canActivate: [authGuard],
    loadComponent: () => import('./layout/layout.component')
      .then(m => m.LayoutComponent),
    loadChildren: () => import('./features/perfil/perfil.routes')
      .then(m => m.PERFIL_ROUTES)
  },

  {
    path: 'analitica',
    canActivate: [authGuard],
    loadComponent: () => import('./layout/layout.component').then(m => m.LayoutComponent),
    loadChildren: () => import('./features/analitica/analitica.routes').then(m => m.ANALITICA_ROUTES)
  },

  {
    path: 'documentos',
    canActivate: [authGuard],
    loadComponent: () => import('./layout/layout.component').then(m => m.LayoutComponent),
    loadChildren: () => import('./features/documentos/documentos.routes').then(m => m.DOCUMENTOS_ROUTES)
  },

  { path: '**', redirectTo: '/dashboard' }
];
```

## File: src/app/app.spec.ts
```typescript
import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render title', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Hello, tramites-frontend');
  });
});
```

## File: src/app/app.ts
```typescript
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  template: `<router-outlet />`
})
export class App {}
```

## File: src/app/core/guards/auth.guard.ts
```typescript
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (route, state) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  if (auth.isAuthenticated()) return true;

  router.navigate(['/auth/login'], { queryParams: { returnUrl: state.url } });
  return false;
};

export const roleGuard = (roles: string[]): CanActivateFn => {
  return () => {
    const auth = inject(AuthService);
    const router = inject(Router);

    if (!auth.isAuthenticated()) {
      router.navigate(['/auth/login']);
      return false;
    }

    const userRole = auth.getUserRole();
    if (userRole && roles.includes(userRole)) return true;

    router.navigate(['/dashboard']);
    return false;
  };
};
```

## File: src/app/core/interceptors/jwt.interceptor.ts
```typescript
import { HttpInterceptorFn } from '@angular/common/http';

export const jwtInterceptor: HttpInterceptorFn = (req, next) => {
  const token = localStorage.getItem('token');
  if (token) {
    req = req.clone({
      setHeaders: { Authorization: `Bearer ${token}` }
    });
  }
  return next(req);
};
```

## File: src/app/core/services/api.service.ts
```typescript
import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private http = inject(HttpClient);
  private baseUrl = environment.apiUrl;

  get<T>(path: string, params?: Record<string, string | number>): Observable<T> {
    let httpParams = new HttpParams();
    if (params) {
      Object.entries(params).forEach(([k, v]) => httpParams = httpParams.set(k, String(v)));
    }
    return this.http.get<T>(`${this.baseUrl}${path}`, { params: httpParams });
  }

  post<T>(path: string, body: unknown): Observable<T> {
    return this.http.post<T>(`${this.baseUrl}${path}`, body);
  }

  put<T>(path: string, body: unknown): Observable<T> {
    return this.http.put<T>(`${this.baseUrl}${path}`, body);
  }

  patch<T>(path: string, body: unknown): Observable<T> {
    return this.http.patch<T>(`${this.baseUrl}${path}`, body);
  }

  delete<T>(path: string): Observable<T> {
    return this.http.delete<T>(`${this.baseUrl}${path}`);
  }

  getAnalitica(): Observable<any> {
    return this.http.get(`${this.baseUrl}/analitica`);
  }

  consultarIA(texto: string, contexto?: string): Observable<any> {
    return this.http.post(`${environment.iaUrl}/api/ia/consulta`, { texto, contexto });
  }

  generarReporte(datos: any): Observable<any> {
    return this.http.post(`${environment.iaUrl}/api/ia/generar-reporte`, datos);
  }

  predecirTiempoTF(body: { orden: number; num_campos: number; hora: number; dia: number }) {
    return this.http.post<any>(`${environment.iaUrl}/api/ia/tensorflow/predecir-tiempo`, body);
  }

  detectarAnomaliaTF(body: { tiempo_actual: number; tiempo_esperado: number }) {
    return this.http.post<any>(`${environment.iaUrl}/api/ia/tensorflow/detectar-anomalia`, body);
  }

  predecirExitoTF(body: { orden_actual: number; total_actividades: number; completadas: number }) {
    return this.http.post<any>(`${environment.iaUrl}/api/ia/tensorflow/predecir-exito`, body);
  }
}
```

## File: src/app/core/services/auth.service.ts
```typescript
import { Injectable, inject, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { tap } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import { AuthRequest, RegisterRequest, Usuario } from '../../shared/models';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);
  private readonly baseUrl = `${environment.apiUrl}/auth`;

  private _currentUser = signal<Usuario | null>(this.loadUserFromStorage());
  readonly currentUser = this._currentUser.asReadonly();
  readonly isLoggedIn = computed(() => this._currentUser() !== null);

  login(credentials: { username: string; password: string }) {
    return this.http.post<any>(`${this.baseUrl}/login`, credentials).pipe(
      tap((res) => {
        const usuario: Usuario = {
          id: res.id,
          username: res.username,
          email: res.email,
          roles: res.roles.map((r: string) => r.replace('ROLE_', '')),
          activo: true,
        };
        localStorage.setItem('token', res.token);
        localStorage.setItem('user', JSON.stringify(usuario));
        this._currentUser.set(usuario);
      }),
    );
  }

  register(data: RegisterRequest) {
    return this.http.post<any>(`${this.baseUrl}/register`, data).pipe(
      tap((res) => {
        const usuario: Usuario = {
          id: res.id,
          username: res.username,
          email: res.email,
          roles: res.roles.map((r: string) =>r.replace('ROLE_', '')),
          activo: true,
        };
        localStorage.setItem('token', res.token);
        localStorage.setItem('user', JSON.stringify(usuario));
        this._currentUser.set(usuario);
      }),
    );
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this._currentUser.set(null);
    this.router.navigate(['/auth/login']);
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem('token') && this._currentUser() !== null;
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  getUserRole(): string | null {
    return this._currentUser()?.roles?.[0] ?? null;
  }

  private loadUserFromStorage(): Usuario | null {
    try {
      const raw = localStorage.getItem('user');
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }
}
```

## File: src/app/core/services/colaboracion.service.ts
```typescript
import { Injectable, inject, signal } from '@angular/core';
import { Client, IMessage } from '@stomp/stompjs';
import { Subject } from 'rxjs';
import { AuthService } from './auth.service';
import { ApiService } from './api.service';
import { environment } from '../../../environments/environment';
import SockJS from 'sockjs-client';

@Injectable({ providedIn: 'root' })
export class ColaboracionService {
  private auth = inject(AuthService);
  private api = inject(ApiService);
  private client: Client | null = null;

  connected = signal(false);
  cambios$ = new Subject<any>();

  get username(): string {
    return this.auth.currentUser()?.username ?? '';
  }

  conectar(politicaId: string) {
    this.desconectar();
    const token = this.auth.getToken();
    const wsBase = environment.apiUrl.replace('/api', '');

    this.client = new Client({
      webSocketFactory: () => new SockJS(`${wsBase}/ws`),
      connectHeaders: token ? { Authorization: `Bearer ${token}` } : {},
      onConnect: () => {
        this.connected.set(true);
        this.client!.subscribe(`/topic/colaboracion/${politicaId}`, msg => {
          try { this.cambios$.next(JSON.parse(msg.body)); } catch {}
        });
      },
      onDisconnect: () => this.connected.set(false),
      onStompError: () => this.connected.set(false),
      reconnectDelay: 5000,
    });
    this.client.activate();
  }

  publicar(politicaId: string, data: any) {
    if (!this.client?.connected) return;
    this.client.publish({
      destination: `/app/colaboracion/${politicaId}/cambio`,
      body: JSON.stringify(data),
    });
  }

  generarToken(politicaId: string) {
    return this.api.post<{ token: string }>(`/politicas/${politicaId}/compartir`, {});
  }

  obtenerPorToken(token: string) {
    return this.api.get<any>(`/politicas/compartido/${token}`);
  }

  desconectar() {
    this.client?.deactivate();
    this.client = null;
    this.connected.set(false);
  }
}
```

## File: src/app/core/services/documento.service.ts
```typescript
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { Documento } from '../../shared/models';

@Injectable({ providedIn: 'root' })
export class DocumentoService {
  private api = inject(ApiService);

  upload(file: File, politicaId?: string, tramiteId?: string, actividadId?: string): Observable<Documento> {
    const form = new FormData();
    form.append('file', file);
    if (politicaId) form.append('politicaId', politicaId);
    if (tramiteId) form.append('tramiteId', tramiteId);
    if (actividadId) form.append('actividadId', actividadId);
    return this.api.post<Documento>('/documentos/upload', form);
  }

  getAll(): Observable<Documento[]> {
    return this.api.get<Documento[]>('/documentos');
  }

  getByPolitica(politicaId: string): Observable<Documento[]> {
    return this.api.get<Documento[]>(`/documentos/politica/${politicaId}`);
  }

  getByTramite(tramiteId: string): Observable<Documento[]> {
    return this.api.get<Documento[]>(`/documentos/tramite/${tramiteId}`);
  }

  getByActividad(actividadId: string): Observable<Documento[]> {
    return this.api.get<Documento[]>(`/documentos/actividad/${actividadId}`);
  }

  eliminar(id: string): Observable<void> {
    return this.api.delete<void>(`/documentos/${id}`);
  }
}
```

## File: src/app/core/services/nlp.service.ts
```typescript
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface CampoSugerido {
  nombre: string;
  etiqueta: string;
  tipo: string;
  requerido: boolean;
  placeholder?: string;
}

export interface RecomendacionPolitica {
  politica_id: string;
  politica_nombre: string;
  confianza: number;
  razon: string;
}

@Injectable({ providedIn: 'root' })
export class NlpService {
  private http = inject(HttpClient);
  private baseUrl = environment.iaUrl;

  sugerirFormulario(descripcion: string): Observable<{ campos: CampoSugerido[] }> {
    return this.http.post<{ campos: CampoSugerido[] }>(
      `${this.baseUrl}/api/ia/sugerir-formulario`,
      { descripcion }
    );
  }

  recomendarPolitica(descripcion: string, politicas: any[]): Observable<RecomendacionPolitica> {
    return this.http.post<RecomendacionPolitica>(
      `${this.baseUrl}/api/ia/recomendar-politica`,
      { descripcion, politicas }
    );
  }

  audioAFormulario(audioBlob: Blob, filename: string): Observable<{ transcripcion: string; campos: CampoSugerido[] }> {
    const fd = new FormData();
    fd.append('file', audioBlob, filename);
    return this.http.post<{ transcripcion: string; campos: CampoSugerido[] }>(
      `${this.baseUrl}/api/ia/audio-formulario`,
      fd
    );
  }
}
```

## File: src/app/core/services/privilegios.service.ts
```typescript
import { Injectable, inject } from '@angular/core';
import { AuthService } from './auth.service';
import { PrivilegiosPN } from '../../shared/models';

@Injectable({ providedIn: 'root' })
export class PrivilegiosService {
  private auth = inject(AuthService);

  private defaultPrivilegios: PrivilegiosPN = {
    verDocumentos: ['ADMIN', 'FUNCIONARIO', 'CLIENTE'],
    subirDocumentos: ['ADMIN', 'FUNCIONARIO'],
    eliminarDocumentos: ['ADMIN'],
    aprobar: ['ADMIN'],
  };

  puede(accion: keyof PrivilegiosPN, privilegios?: PrivilegiosPN): boolean {
    const rol = this.auth.getUserRole() ?? '';
    const config = privilegios ?? this.defaultPrivilegios;
    return config[accion]?.includes(rol) ?? false;
  }
}
```

## File: src/app/features/analitica/analitica.component.css
```css
.analitica-page { padding:24px; max-width:1100px; margin:0 auto; }

.page-header { margin-bottom:24px; }
.page-header h1 { color:#1a237e; font-size:1.6rem; margin:0; }

/* Loading */
.loading-wrap { display:flex; flex-direction:column; align-items:center; gap:12px; padding:60px 0; color:#888; }
.spinner { width:36px; height:36px; border:3px solid #e0e0e0; border-top-color:#1a237e; border-radius:50%; animation:spin 0.8s linear infinite; }
@keyframes spin { to { transform:rotate(360deg); } }
.error-card { background:#ffebee; color:#c62828; padding:16px 20px; border-radius:10px; font-size:0.95rem; }

/* KPI row */
.kpi-row { display:grid; grid-template-columns:repeat(4, 1fr); gap:16px; margin-bottom:20px; }
@media(max-width:800px) { .kpi-row { grid-template-columns:repeat(2,1fr); } }
.kpi-card { background:#fff; border-radius:12px; padding:20px 24px; box-shadow:0 2px 8px rgba(0,0,0,0.08); display:flex; flex-direction:column; gap:8px; border-left:4px solid #c5cae9; }
.kpi-card.accent-blue { border-left-color:#3b82f6; }
.kpi-card.accent-green { border-left-color:#22c55e; }
.kpi-label { font-size:0.8rem; color:#777; font-weight:500; text-transform:uppercase; letter-spacing:0.5px; }
.kpi-value { font-size:2.2rem; font-weight:700; color:#1a237e; line-height:1; }
.kpi-value small { font-size:1rem; font-weight:400; color:#666; }

/* Charts row */
.charts-row { display:grid; grid-template-columns:1fr 1fr; gap:16px; margin-bottom:20px; }
@media(max-width:700px) { .charts-row { grid-template-columns:1fr; } }

.chart-card { background:#fff; border-radius:12px; padding:20px 24px; box-shadow:0 2px 8px rgba(0,0,0,0.08); }
.chart-wide { margin-bottom:20px; }
.chart-card h2 { margin:0 0 18px; color:#1a237e; font-size:1rem; font-weight:600; }
.subtitle { font-size:0.8rem; color:#888; font-weight:400; }

/* Bars */
.bar-list { display:flex; flex-direction:column; gap:10px; }
.bar-row { display:flex; align-items:center; gap:10px; }
.bar-label { font-size:0.8rem; color:#555; width:110px; flex-shrink:0; font-weight:500; }
.depto-label { width:180px; display:flex; flex-direction:column; gap:2px; }
.bar-track { flex:1; background:#f0f0f0; border-radius:4px; height:20px; overflow:hidden; }
.bar-fill { height:100%; border-radius:4px; transition:width 0.4s ease; min-width:2px; }
.depto-fill { background:#5c6bc0; }
.depto-fill.top-bar { background:#ef4444; }
.bar-count { font-size:0.82rem; font-weight:600; color:#333; width:32px; text-align:right; flex-shrink:0; }

/* Cuello de botella badge */
.badge-top { font-size:0.65rem; background:#fff3e0; color:#e65100; border:1px solid #ffcc80; border-radius:4px; padding:1px 5px; font-weight:600; }
.tf-section { margin-top: 1.5rem; }
.tf-loading { color: #6b7280; font-size: 14px; }
.tf-cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; margin-top: 1rem; }
.tf-card { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 1.25rem; display: flex; flex-direction: column; align-items: center; text-align: center; gap: 0.4rem; }
.tf-icon { font-size: 2rem; }
.tf-label { font-size: 13px; color: #6b7280; font-weight: 500; text-transform: uppercase; letter-spacing: 0.04em; }
.tf-value { font-size: 1.75rem; font-weight: 700; color: #1e293b; }
.tf-value small { font-size: 1rem; font-weight: 400; color: #6b7280; margin-left: 2px; }
.tf-sub { font-size: 12px; color: #94a3b8; max-width: 200px; line-height: 1.4; }
.tf-na { font-size: 1rem; color: #94a3b8; }
.tf-tiempo { border-top: 3px solid #3b82f6; }
.tf-anomalia-alerta { border-top: 3px solid #ef4444; background: #fff5f5; }
.tf-anomalia-ok { border-top: 3px solid #22c55e; }
.tf-exito { border-top: 3px solid #8b5cf6; }
```

## File: src/app/features/analitica/analitica.component.html
```html
<div class="analitica-page">
  <div class="page-header">
    <h1>📊 Analítica y Cuellos de Botella</h1>
  </div>

  @if (loading()) {
    <div class="loading-wrap">
      <div class="spinner"></div>
      <p>Cargando datos...</p>
    </div>
  } @else if (error()) {
    <div class="error-card">{{ error() }}</div>
  } @else if (data(); as d) {

    <!-- FILA 1: KPIs -->
    <div class="kpi-row">
      <div class="kpi-card">
        <span class="kpi-label">Total Trámites</span>
        <span class="kpi-value">{{ d.totalTramites }}</span>
      </div>
      <div class="kpi-card accent-blue">
        <span class="kpi-label">Últimos 7 días</span>
        <span class="kpi-value">{{ d.tramitesUltimos7Dias }}</span>
      </div>
      <div class="kpi-card">
        <span class="kpi-label">Total Actividades</span>
        <span class="kpi-value">{{ d.totalActividades }}</span>
      </div>
      <div class="kpi-card accent-green">
        <span class="kpi-label">Duración Promedio</span>
        <span class="kpi-value">{{ d.duracionPromedioHoras | number:'1.1-1' }} <small>horas</small></span>
      </div>
    </div>

    <!-- FILA 2: Estados -->
    <div class="charts-row">

      <div class="chart-card">
        <h2>Trámites por Estado</h2>
        <div class="bar-list">
          @for (entry of entries(d.tramitesPorEstado); track entry[0]) {
            <div class="bar-row">
              <span class="bar-label">{{ entry[0] }}</span>
              <div class="bar-track">
                <div class="bar-fill"
                     [style.width.%]="barWidth(entry[1], maxValue(d.tramitesPorEstado))"
                     [style.background]="estadoColores[entry[0]] ?? '#9ca3af'">
                </div>
              </div>
              <span class="bar-count">{{ entry[1] }}</span>
            </div>
          }
        </div>
      </div>

      <div class="chart-card">
        <h2>Actividades por Estado</h2>
        <div class="bar-list">
          @for (entry of entries(d.actividadesPorEstado); track entry[0]) {
            <div class="bar-row">
              <span class="bar-label">{{ entry[0] }}</span>
              <div class="bar-track">
                <div class="bar-fill"
                     [style.width.%]="barWidth(entry[1], maxValue(d.actividadesPorEstado))"
                     [style.background]="estadoColores[entry[0]] ?? '#9ca3af'">
                </div>
              </div>
              <span class="bar-count">{{ entry[1] }}</span>
            </div>
          }
        </div>
      </div>

    </div>

    <!-- FILA 3: Departamentos (cuellos de botella) -->
    <div class="chart-card chart-wide">
      <h2>🚧 Actividades por Departamento <span class="subtitle">— mayor carga = posible cuello de botella</span></h2>
      <div class="bar-list">
        @for (entry of departamentosCuello(d.actividadesPorDepartamento); track entry[0]; let i = $index) {
          <div class="bar-row">
            <span class="bar-label depto-label">
              @if (i === 0) { <span class="badge-top">⚠ Mayor carga</span> }
              {{ entry[0] }}
            </span>
            <div class="bar-track">
              <div class="bar-fill depto-fill"
                   [style.width.%]="barWidth(entry[1], maxValue(d.actividadesPorDepartamento))"
                   [class.top-bar]="i === 0">
              </div>
            </div>
            <span class="bar-count">{{ entry[1] }}</span>
          </div>
        }
      </div>
    </div>

    <!-- FILA 4: Motor TensorFlow -->
    <div class="chart-card chart-wide tf-section">
      <h2>🤖 Motor TensorFlow — Predicciones IA</h2>
      @if (loadingTF()) {
        <p class="tf-loading">Calculando predicciones...</p>
      } @else {
        <div class="tf-cards">
          <!-- Tiempo estimado -->
          <div class="tf-card tf-tiempo">
            <div class="tf-icon">⏱️</div>
            <div class="tf-label">Tiempo estimado</div>
            @if (tfTiempo(); as t) {
              <div class="tf-value">{{ t.tiempo_estimado_horas | number:'1.1-1' }} <small>horas</small></div>
              <div class="tf-sub">por actividad promedio</div>
            } @else {
              <div class="tf-value tf-na">N/D</div>
            }
          </div>
          <!-- Anomalía -->
          <div class="tf-card" [class.tf-anomalia-alerta]="tfAnomalia()?.es_anomalia" [class.tf-anomalia-ok]="!tfAnomalia()?.es_anomalia">
            <div class="tf-icon">{{ tfAnomalia()?.es_anomalia ? '🚨' : '✅' }}</div>
            <div class="tf-label">Detección de anomalías</div>
            @if (tfAnomalia(); as a) {
              <div class="tf-value">{{ a.es_anomalia ? 'Anomalía detectada' : 'Sin anomalías' }}</div>
              <div class="tf-sub">Score: {{ a.score | number:'1.1-1' }} — {{ a.mensaje }}</div>
            } @else {
              <div class="tf-value tf-na">N/D</div>
            }
          </div>
          <!-- Probabilidad de éxito -->
          <div class="tf-card tf-exito">
            <div class="tf-icon">🎯</div>
            <div class="tf-label">Probabilidad de éxito</div>
            @if (tfExito(); as e) {
              <div class="tf-value">{{ (e.probabilidad * 100) | number:'1.0-0' }}<small>%</small></div>
              <div class="tf-sub">{{ e.recomendacion }}</div>
            } @else {
              <div class="tf-value tf-na">N/D</div>
            }
          </div>
        </div>
      }
    </div>

  }
</div>
```

## File: src/app/features/analitica/analitica.component.ts
```typescript
import { Component, inject, signal, OnInit } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { ApiService } from '../../core/services/api.service';
import { forkJoin } from 'rxjs';
import { catchError, of } from 'rxjs';

interface Analitica {
  totalTramites: number;
  tramitesPorEstado: Record<string, number>;
  totalActividades: number;
  actividadesPorEstado: Record<string, number>;
  actividadesPorDepartamento: Record<string, number>;
  duracionPromedioHoras: number;
  tramitesUltimos7Dias: number;
}

interface TFTiempo { tiempo_estimado_horas: number; }
interface TFAnomalia { es_anomalia: boolean; score: number; mensaje: string; }
interface TFExito { probabilidad: number; recomendacion: string; }

@Component({
  selector: 'app-analitica',
  standalone: true,
  imports: [DecimalPipe],
  templateUrl: './analitica.component.html',
  styleUrl: './analitica.component.css'
})
export class AnaliticaComponent implements OnInit {
  private api = inject(ApiService);

  loading = signal(true);
  error = signal('');
  data = signal<Analitica | null>(null);
  tfTiempo = signal<TFTiempo | null>(null);
  tfAnomalia = signal<TFAnomalia | null>(null);
  tfExito = signal<TFExito | null>(null);
  loadingTF = signal(true);

  readonly estadoColores: Record<string, string> = {
    PENDIENTE:   '#f59e0b',
    EN_PROCESO:  '#3b82f6',
    COMPLETADO:  '#22c55e',
    RECHAZADO:   '#ef4444',
    CANCELADO:   '#9ca3af',
    OMITIDO:     '#9ca3af',
  };

  ngOnInit() {
    this.api.getAnalitica().subscribe({
      next: (res: any) => {
        this.data.set(res);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Error al cargar analítica. Verifica que tienes permisos de administrador.');
        this.loading.set(false);
      }
    });

    forkJoin({
      tiempo: this.api.predecirTiempoTF({ orden: 2, num_campos: 3, hora: new Date().getHours(), dia: new Date().getDay() }).pipe(catchError(() => of(null))),
      anomalia: this.api.detectarAnomaliaTF({ tiempo_actual: this.data()?.duracionPromedioHoras ?? 4, tiempo_esperado: 4 }).pipe(catchError(() => of(null))),
      exito: this.api.predecirExitoTF({ orden_actual: 2, total_actividades: 4, completadas: this.data()?.totalActividades ?? 0 }).pipe(catchError(() => of(null)))
    }).subscribe(results => {
      if (results.tiempo) this.tfTiempo.set(results.tiempo as TFTiempo);
      if (results.anomalia) this.tfAnomalia.set(results.anomalia as TFAnomalia);
      if (results.exito) this.tfExito.set(results.exito as TFExito);
      this.loadingTF.set(false);
    });
  }

  entries(obj: Record<string, number> | undefined): [string, number][] {
    if (!obj) return [];
    return Object.entries(obj);
  }

  maxValue(obj: Record<string, number> | undefined): number {
    if (!obj) return 1;
    return Math.max(...Object.values(obj), 1);
  }

  barWidth(value: number, max: number): number {
    return Math.round((value / max) * 100);
  }

  departamentosCuello(obj: Record<string, number> | undefined): [string, number][] {
    if (!obj) return [];
    return Object.entries(obj).sort((a, b) => b[1] - a[1]);
  }
}
```

## File: src/app/features/analitica/analitica.routes.ts
```typescript
import { Routes } from '@angular/router';
import { authGuard } from '../../core/guards/auth.guard';

export const ANALITICA_ROUTES: Routes = [
  {
    path: '',
    canActivate: [authGuard],
    loadComponent: () => import('./analitica.component').then(m => m.AnaliticaComponent)
  }
];
```

## File: src/app/features/auth/auth.routes.ts
```typescript
import { Routes } from '@angular/router';

export const AUTH_ROUTES: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  {
    path: 'login',
    loadComponent: () => import('./login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'register',
    loadComponent: () => import('./register/register.component').then(m => m.RegisterComponent)
  }
];
```

## File: src/app/features/auth/login/login.component.css
```css
.auth-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #e8eaf6;
}

.auth-card {
  background: #fff;
  padding: 2.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 16px rgba(0,0,0,0.12);
  width: 100%;
  max-width: 400px;
}

.auth-card h2 {
  margin: 0 0 1.5rem;
  color: #1a237e;
  font-size: 1.5rem;
  text-align: center;
}

.form-group {
  margin-bottom: 1rem;
}

.form-group label {
  display: block;
  margin-bottom: 4px;
  font-size: 0.875rem;
  color: #424242;
  font-weight: 500;
}

.form-group input {
  width: 100%;
  padding: 0.5rem 0.75rem;
  border: 1px solid #bdbdbd;
  border-radius: 4px;
  font-size: 0.9rem;
  box-sizing: border-box;
  transition: border-color 0.2s;
}

.form-group input:focus {
  outline: none;
  border-color: #3949ab;
}

.btn-primary {
  width: 100%;
  padding: 0.65rem;
  background: #1a237e;
  color: #fff;
  border: none;
  border-radius: 4px;
  font-size: 1rem;
  cursor: pointer;
  margin-top: 0.5rem;
  transition: background 0.2s;
}

.btn-primary:hover:not(:disabled) {
  background: #283593;
}

.btn-primary:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.error-msg {
  color: #c62828;
  font-size: 0.85rem;
  margin: 0.5rem 0;
}

.auth-link {
  text-align: center;
  margin-top: 1.25rem;
  font-size: 0.875rem;
  color: #616161;
}

.auth-link a {
  color: #1a237e;
  font-weight: 600;
}
```

## File: src/app/features/auth/login/login.component.html
```html
<div class="auth-container">
  <div class="auth-card">
    <h2>Iniciar Sesión</h2>
    <form (ngSubmit)="submit()" #f="ngForm">
      <div class="form-group">
        <label>Nombre de usuario</label>
        <input type="text" [(ngModel)]="username" name="username" required placeholder="juanperez" />
      </div>
      <div class="form-group">
        <label>Contraseña</label>
        <input type="password" [(ngModel)]="password" name="password" required placeholder="••••••••" />
      </div>
      @if (error()) {
        <p class="error-msg">{{ error() }}</p>
      }
      <button type="submit" class="btn-primary" [disabled]="loading()">
        {{ loading() ? 'Ingresando...' : 'Ingresar' }}
      </button>
    </form>
    <p class="auth-link">
      ¿No tienes cuenta? <a routerLink="/auth/register">Regístrate</a>
    </p>
  </div>
</div>
```

## File: src/app/features/auth/login/login.component.ts
```typescript
import { Component, inject, signal, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent implements OnInit {
  private auth = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  username = '';
  password = '';
  error = signal('');
  loading = signal(false);
  private returnUrl = '/dashboard';

  ngOnInit() {
    this.returnUrl = this.route.snapshot.queryParamMap.get('returnUrl') ?? '/dashboard';
  }

  submit() {
    this.error.set('');
    this.loading.set(true);
    this.auth.login({ username: this.username, password: this.password }).subscribe({
      next: () => {
        this.router.navigate([this.returnUrl]);
      },
      error: (err) => {
        this.error.set(err.error?.mensaje ?? 'Credenciales incorrectas');
        this.loading.set(false);
      },
    });
  }
}
```

## File: src/app/features/auth/register/register.component.css
```css
.auth-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #e8eaf6;
}

.auth-card {
  background: #fff;
  padding: 2.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 16px rgba(0,0,0,0.12);
  width: 100%;
  max-width: 420px;
}

.auth-card h2 {
  margin: 0 0 1.5rem;
  color: #1a237e;
  font-size: 1.5rem;
  text-align: center;
}

.form-group {
  margin-bottom: 1rem;
}

.form-group label {
  display: block;
  margin-bottom: 4px;
  font-size: 0.875rem;
  color: #424242;
  font-weight: 500;
}

.form-group input,
.form-group select {
  width: 100%;
  padding: 0.5rem 0.75rem;
  border: 1px solid #bdbdbd;
  border-radius: 4px;
  font-size: 0.9rem;
  box-sizing: border-box;
  transition: border-color 0.2s;
}

.form-group input:focus,
.form-group select:focus {
  outline: none;
  border-color: #3949ab;
}

.btn-primary {
  width: 100%;
  padding: 0.65rem;
  background: #1a237e;
  color: #fff;
  border: none;
  border-radius: 4px;
  font-size: 1rem;
  cursor: pointer;
  margin-top: 0.5rem;
  transition: background 0.2s;
}

.btn-primary:hover:not(:disabled) { background: #283593; }
.btn-primary:disabled { opacity: 0.6; cursor: not-allowed; }

.error-msg {
  color: #c62828;
  font-size: 0.85rem;
  margin: 0.5rem 0;
}

.auth-link {
  text-align: center;
  margin-top: 1.25rem;
  font-size: 0.875rem;
  color: #616161;
}

.auth-link a { color: #1a237e; font-weight: 600; }
```

## File: src/app/features/auth/register/register.component.html
```html
<div class="auth-container">
  <div class="auth-card">
    <h2>Crear Cuenta</h2>
    <form (ngSubmit)="submit()" #f="ngForm">
      <div class="form-group">
        <label>Nombre de usuario</label>
        <input type="text" [(ngModel)]="username" name="username" required placeholder="juanperez" />
      </div>
      <div class="form-group">
        <label>Correo electrónico</label>
        <input type="email" [(ngModel)]="email" name="email" required placeholder="correo@ejemplo.com" />
      </div>
      <div class="form-group">
        <label>Contraseña</label>
        <input type="password" [(ngModel)]="password" name="password" required minlength="6" placeholder="••••••••" />
      </div>
      @if (error()) {
        <p class="error-msg">{{ error() }}</p>
      }
      <button type="submit" class="btn-primary" [disabled]="loading()">
        {{ loading() ? 'Registrando...' : 'Registrarse' }}
      </button>
    </form>
    <p class="auth-link">
      ¿Ya tienes cuenta? <a routerLink="/auth/login">Iniciar sesión</a>
    </p>
  </div>
</div>
```

## File: src/app/features/auth/register/register.component.ts
```typescript
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
@Component({
  selector: 'app-register',
  imports: [FormsModule, RouterLink],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  private auth = inject(AuthService);
  private router = inject(Router);

  username = '';
  email = '';
  password = '';
  error = signal('');
  loading = signal(false);

  submit() {
    this.error.set('');
    this.loading.set(true);
    this.auth.register({ username: this.username, email: this.email, password: this.password }).subscribe({
      next: () => this.router.navigate(['/dashboard']),
      error: (err) => {
        this.error.set(err.error?.mensaje ?? 'Error al registrar');
        this.loading.set(false);
      }
    });
  }
}
```

## File: src/app/features/dashboard/admin-dashboard/admin-dashboard.component.css
```css
.dashboard { padding: 2rem; }
h1 { color: #1a237e; margin-bottom: 1.5rem; }
.stats-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 1rem; margin-bottom: 2rem; }
.stat-card { background: #fff; border-radius: 8px; padding: 1.5rem; box-shadow: 0 1px 6px rgba(0,0,0,0.1); display: flex; flex-direction: column; gap: 0.5rem; border-left: 4px solid #3949ab; }
.stat-card.warning { border-left-color: #f57c00; }
.stat-card.success { border-left-color: #388e3c; }
.stat-label { font-size: 0.8rem; color: #757575; text-transform: uppercase; letter-spacing: 0.5px; }
.stat-value { font-size: 2rem; font-weight: 700; color: #212121; }
.quick-links { background: #fff; border-radius: 8px; padding: 1.5rem; box-shadow: 0 1px 6px rgba(0,0,0,0.1); }
.quick-links h3 { margin: 0 0 1rem; color: #424242; }
.quick-links a { display: inline-block; margin: 0.25rem 0.5rem 0.25rem 0; background: #e8eaf6; color: #1a237e; padding: 0.4rem 1rem; border-radius: 4px; text-decoration: none; font-size: 0.875rem; }
.quick-links a:hover { background: #c5cae9; }
.section-usuarios { margin-top: 2rem; }
.section-usuarios h2 { color: #1a237e; margin-bottom: 1rem; }
.table { width: 100%; border-collapse: collapse; background: #fff; border-radius: 8px; overflow: hidden; box-shadow: 0 1px 6px rgba(0,0,0,0.1); }
.table th { background: #f5f5f5; padding: 0.75rem 1rem; text-align: left; font-weight: 600; color: #616161; font-size: 0.8rem; text-transform: uppercase; }
.table td { padding: 0.75rem 1rem; border-bottom: 1px solid #f0f0f0; font-size: 0.875rem; }
.actions { display: flex; gap: 0.5rem; }
.btn-sm { padding: 3px 10px; border: none; border-radius: 4px; cursor: pointer; font-size: 0.8rem; background: #e8eaf6; color: #1a237e; }
.btn-cancel { background: #f5f5f5; color: #555; }
.table select { padding: 4px 8px; border: 1px solid #ddd; border-radius: 4px; font-size: 0.875rem; }
.error-msg { color: #c62828; }
.empty { color: #9e9e9e; }
```

## File: src/app/features/dashboard/admin-dashboard/admin-dashboard.component.html
```html
<div class="dashboard">
  <h1>Panel Administrador</h1>
  <div class="stats-grid">
    <div class="stat-card">
      <span class="stat-label">Total Usuarios</span>
      <span class="stat-value">{{ totalUsuarios() }}</span>
    </div>
    <div class="stat-card">
      <span class="stat-label">Total Trámites</span>
      <span class="stat-value">{{ totalTramites() }}</span>
    </div>
    <div class="stat-card warning">
      <span class="stat-label">Pendientes</span>
      <span class="stat-value">{{ tramitesPendientes() }}</span>
    </div>
    <div class="stat-card success">
      <span class="stat-label">Finalizados</span>
      <span class="stat-value">{{ tramitesFinalizados() }}</span>
    </div>
  </div>
  <div class="quick-links">
    <h3>Accesos rápidos</h3>
    <a href="/politicas">Gestionar Políticas</a>
    <a href="/tramites">Ver Trámites</a>
    <a href="/monitor">Monitor de Actividad</a>
    <a href="/departamentos">Gestionar Departamentos</a>
    <a href="/usuarios">Gestionar Usuarios</a>
  </div>

  <div class="section-usuarios">
    <h2>Usuarios</h2>
    @if (errorUsuarios()) { <p class="error-msg">{{ errorUsuarios() }}</p> }
    @if (usuarios().length === 0) {
      <p class="empty">No hay usuarios registrados.</p>
    } @else {
      <table class="table">
        <thead>
          <tr>
            <th>Usuario</th>
            <th>Email</th>
            <th>Roles</th>
            <th>Departamento</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          @for (u of usuarios(); track u.id) {
            <tr>
              <td>{{ u.username }}</td>
              <td>{{ u.email }}</td>
              <td>{{ u.roles.join(', ') }}</td>
              <td>
                @if (asignandoDeptoUserId === u.id) {
                  <select [(ngModel)]="deptoSeleccionado">
                    <option value="">— Sin departamento —</option>
                    @for (d of departamentos(); track d.id) {
                      <option [value]="d.id">{{ d.nombre }}</option>
                    }
                  </select>
                } @else {
                  {{ getNombreDepto(u.departamentoId) }}
                }
              </td>
              <td class="actions">
                @if (asignandoDeptoUserId === u.id) {
                  <button class="btn-sm" (click)="guardarDepartamento(u.id)">Guardar</button>
                  <button class="btn-sm btn-cancel" (click)="cancelarAsignacion()">Cancelar</button>
                } @else {
                  <button class="btn-sm" (click)="iniciarAsignacion(u)">Asignar Depto.</button>
                }
              </td>
            </tr>
          }
        </tbody>
      </table>
    }
  </div>
</div>
```

## File: src/app/features/dashboard/admin-dashboard/admin-dashboard.component.ts
```typescript
import { Component, inject, signal, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../../core/services/api.service';
import { Usuario, Departamento } from '../../../shared/models';

@Component({
  selector: 'app-admin-dashboard',
  imports: [FormsModule],
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.css'
})
export class AdminDashboardComponent implements OnInit {
  private api = inject(ApiService);

  totalUsuarios = signal(0);
  totalTramites = signal(0);
  tramitesPendientes = signal(0);
  tramitesFinalizados = signal(0);

  usuarios = signal<Usuario[]>([]);
  departamentos = signal<Departamento[]>([]);
  asignandoDeptoUserId: string | null = null;
  deptoSeleccionado = '';
  errorUsuarios = signal('');

  ngOnInit() {
    this.api.get<number>('/usuarios/count').subscribe({ next: v => this.totalUsuarios.set(v), error: () => {} });
    this.api.get<number>('/tramites/count').subscribe({ next: v => this.totalTramites.set(v), error: () => {} });
    this.api.get<number>('/tramites/count?estado=PENDIENTE').subscribe({ next: v => this.tramitesPendientes.set(v), error: () => {} });
    this.api.get<number>('/tramites/count?estado=FINALIZADO').subscribe({ next: v => this.tramitesFinalizados.set(v), error: () => {} });
    this.loadUsuarios();
    this.api.get<Departamento[]>('/departamentos').subscribe({ next: d => this.departamentos.set(d), error: () => {} });
  }

  loadUsuarios() {
    this.api.get<Usuario[]>('/usuarios').subscribe({
      next: u => this.usuarios.set(u.filter(x => x.roles.includes('ROLE_FUNCIONARIO'))),
      error: () => this.errorUsuarios.set('Error al cargar usuarios')
    });
  }

  iniciarAsignacion(usuario: Usuario) {
    this.asignandoDeptoUserId = usuario.id;
    this.deptoSeleccionado = usuario.departamentoId ?? '';
  }

  cancelarAsignacion() {
    this.asignandoDeptoUserId = null;
    this.deptoSeleccionado = '';
  }

  guardarDepartamento(userId: string) {
    const usuario = this.usuarios().find(u => u.id === userId);
    if (!usuario) return;
    this.api.put<Usuario>(`/usuarios/${userId}`, {
      email: usuario.email,
      roles: usuario.roles,
      activo: usuario.activo,
      departamentoId: this.deptoSeleccionado || null
    }).subscribe({
      next: () => { this.cancelarAsignacion(); this.loadUsuarios(); },
      error: () => this.errorUsuarios.set('Error al asignar departamento')
    });
  }

  getNombreDepto(id: string | undefined): string {
    if (!id) return '—';
    return this.departamentos().find(d => d.id === id)?.nombre ?? id;
  }
}
```

## File: src/app/features/dashboard/cliente-dashboard/cliente-dashboard.component.css
```css
.dashboard { padding: 2rem; }
h1 { color: #1a237e; margin-bottom: 1rem; }
.action-bar { margin-bottom: 1.5rem; }
.btn-primary { background: #1a237e; color: #fff; padding: 0.6rem 1.25rem; border-radius: 4px; text-decoration: none; font-size: 0.9rem; }
.btn-primary:hover { background: #283593; }
.section { background: #fff; border-radius: 8px; padding: 1.5rem; box-shadow: 0 1px 6px rgba(0,0,0,0.1); }
.section h3 { margin: 0 0 1rem; color: #424242; }
.table { width: 100%; border-collapse: collapse; font-size: 0.9rem; }
.table th { background: #f5f5f5; padding: 0.6rem 0.75rem; text-align: left; font-weight: 600; color: #616161; }
.table td { padding: 0.6rem 0.75rem; border-bottom: 1px solid #f0f0f0; }
.badge { padding: 2px 8px; border-radius: 12px; font-size: 0.75rem; font-weight: 600; }
.badge-pendiente { background: #fff3e0; color: #e65100; }
.badge-en_proceso { background: #e3f2fd; color: #1565c0; }
.badge-aprobado { background: #e8f5e9; color: #2e7d32; }
.badge-rechazado { background: #fce4ec; color: #b71c1c; }
.badge-finalizado { background: #f3e5f5; color: #6a1b9a; }
.empty { color: #9e9e9e; }
.ver-mas { display: inline-block; margin-top: 1rem; color: #1a237e; font-size: 0.875rem; }
```

## File: src/app/features/dashboard/cliente-dashboard/cliente-dashboard.component.html
```html
<div class="dashboard">
  <h1>Panel Cliente</h1>
  <div class="action-bar">
    <a routerLink="/tramites/iniciar" class="btn-primary">+ Iniciar nuevo trámite</a>
  </div>
  <div class="section">
    <h3>Mis Trámites Recientes</h3>
    @if (loading()) {
      <p>Cargando...</p>
    } @else if (misTramites().length === 0) {
      <p class="empty">No has iniciado ningún trámite aún.</p>
    } @else {
      <table class="table">
        <thead>
          <tr><th>ID</th><th>Tipo</th><th>Estado</th><th>Fecha</th></tr>
        </thead>
        <tbody>
          @for (t of misTramites(); track t.id) {
            <tr>
              <td>#{{ t.id }}</td>
              <td>{{ t.titulo }}</td>
              <td><span class="badge badge-{{ t.estado.toLowerCase() }}">{{ t.estado }}</span></td>
              <td>{{ t.fechaInicio | slice:0:10 }}</td>
            </tr>
          }
        </tbody>
      </table>
      <a routerLink="/tramites" class="ver-mas">Ver todos mis trámites →</a>
    }
  </div>
</div>
```

## File: src/app/features/dashboard/cliente-dashboard/cliente-dashboard.component.ts
```typescript
import { Component, inject, signal, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SlicePipe } from '@angular/common';
import { ApiService } from '../../../core/services/api.service';
import { Tramite, PageResponse } from '../../../shared/models';

@Component({
  selector: 'app-cliente-dashboard',
  imports: [RouterLink, SlicePipe],
  templateUrl: './cliente-dashboard.component.html',
  styleUrl: './cliente-dashboard.component.css'
})
export class ClienteDashboardComponent implements OnInit {
  private api = inject(ApiService);

  misTramites = signal<Tramite[]>([]);
  loading = signal(true);

  ngOnInit() {
    this.api.get<PageResponse<Tramite>>('/tramites/mis-tramites', { page: 0, size: 5 }).subscribe({
      next: res => { this.misTramites.set(res.content); this.loading.set(false); },
      error: () => this.loading.set(false)
    });
  }
}
```

## File: src/app/features/dashboard/dashboard.routes.ts
```typescript
import { Routes } from '@angular/router';
import { authGuard, roleGuard } from '../../core/guards/auth.guard';
import { inject } from '@angular/core';
import { AuthService } from '../../core/services/auth.service';

export const DASHBOARD_ROUTES: Routes = [
  {
    path: '',
    canActivate: [authGuard],
    children: [
      {
        path: 'admin',
        canActivate: [roleGuard(['ADMIN'])],
        loadComponent: () =>
          import('./admin-dashboard/admin-dashboard.component').then(
            (m) => m.AdminDashboardComponent,
          ),
      },
      {
        path: 'funcionario',
        canActivate: [roleGuard(['FUNCIONARIO'])],
        loadComponent: () =>
          import('./funcionario-dashboard/funcionario-dashboard.component').then(
            (m) => m.FuncionarioDashboardComponent,
          ),
      },
      {
        path: 'cliente',
        canActivate: [roleGuard(['CLIENTE'])],
        loadComponent: () =>
          import('./cliente-dashboard/cliente-dashboard.component').then(
            (m) => m.ClienteDashboardComponent,
          ),
      },
      {
        path: '',
        loadComponent: () =>
          import('./admin-dashboard/admin-dashboard.component').then(
            (m) => m.AdminDashboardComponent,
          ),
        canMatch: [() => inject(AuthService).getUserRole() === 'ADMIN'],
      },
      {
        path: '',
        loadComponent: () =>
          import('./funcionario-dashboard/funcionario-dashboard.component').then(
            (m) => m.FuncionarioDashboardComponent,
          ),
        canMatch: [() => inject(AuthService).getUserRole() === 'FUNCIONARIO'],
      },
      { path: '', redirectTo: 'cliente', pathMatch: 'full' },
    ],
  },
];
```

## File: src/app/features/dashboard/funcionario-dashboard/funcionario-dashboard.component.css
```css
.dashboard { padding: 2rem; }
h1 { color: #1a237e; margin-bottom: 1.5rem; }

.stats-row { display: flex; gap: 1rem; margin-bottom: 2rem; flex-wrap: wrap; }
.stat-card { background: #fff; border-radius: 8px; padding: 1.5rem 2rem; box-shadow: 0 1px 6px rgba(0,0,0,0.1); border-left: 4px solid #3949ab; display: flex; flex-direction: column; gap: 0.5rem; min-width: 180px; }
.stat-card.border-red  { border-left-color: #ef4444; }
.stat-card.border-blue { border-left-color: #3b82f6; }
.stat-label { font-size: 0.78rem; color: #757575; text-transform: uppercase; letter-spacing: 0.4px; font-weight: 500; }
.stat-value { font-size: 2rem; font-weight: 700; color: #212121; }

.section { background: #fff; border-radius: 8px; padding: 1.5rem; box-shadow: 0 1px 6px rgba(0,0,0,0.1); }
.section-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; }
.section-header h3 { margin: 0; color: #424242; }
.section-header a { color: #1a237e; font-size: 0.875rem; text-decoration: none; }
.section-header a:hover { text-decoration: underline; }

.act-list { display: flex; flex-direction: column; gap: 8px; }
.act-row { display: flex; align-items: center; gap: 12px; padding: 10px 12px; border-radius: 6px; background: #f9f9f9; border: 1px solid #f0f0f0; }
.act-info { flex: 1; display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.act-nombre { font-size: 0.9rem; font-weight: 500; color: #212121; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.act-tramite { font-size: 0.78rem; color: #888; }

.badge { padding: 3px 10px; border-radius: 12px; font-size: 0.72rem; font-weight: 600; white-space: nowrap; flex-shrink: 0; }
.badge-pendiente { background: #fff3e0; color: #e65100; }
.badge-enproceso  { background: #e3f2fd; color: #1565c0; }

.btn-ver { flex-shrink: 0; padding: 4px 12px; background: #e8eaf6; color: #1a237e; border-radius: 4px; font-size: 0.8rem; font-weight: 500; text-decoration: none; }
.btn-ver:hover { background: #c5cae9; }

.empty { color: #9e9e9e; font-size: 0.9rem; }
```

## File: src/app/features/dashboard/funcionario-dashboard/funcionario-dashboard.component.html
```html
<div class="dashboard">
  <h1>Panel Funcionario</h1>

  <div class="stats-row">
    <div class="stat-card border-red">
      <span class="stat-label">Mis Actividades Pendientes</span>
      <span class="stat-value">{{ pendientes() }}</span>
    </div>
    <div class="stat-card border-blue">
      <span class="stat-label">En Proceso</span>
      <span class="stat-value">{{ enProceso() }}</span>
    </div>
  </div>

  <div class="section">
    <div class="section-header">
      <h3>Últimas actividades pendientes</h3>
      <a routerLink="/monitor">Ver todas</a>
    </div>

    @if (loading()) {
      <p>Cargando...</p>
    } @else if (actividadesRecientes().length === 0) {
      <p class="empty">No hay actividades pendientes.</p>
    } @else {
      <div class="act-list">
        @for (a of actividadesRecientes(); track a.id) {
          <div class="act-row">
            <div class="act-info">
              <span class="act-nombre">{{ a.nombre ?? 'Actividad #' + a.id }}</span>
              <span class="act-tramite">Trámite #{{ a.tramiteId }}</span>
            </div>
            <span class="badge" [class.badge-pendiente]="a.estado === 'PENDIENTE'"
                                [class.badge-enproceso]="a.estado === 'EN_PROCESO'">
              {{ a.estado === 'EN_PROCESO' ? 'EN PROCESO' : a.estado }}
            </span>
            <a routerLink="/monitor" class="btn-ver">Ver</a>
          </div>
        }
      </div>
    }
  </div>
</div>
```

## File: src/app/features/dashboard/funcionario-dashboard/funcionario-dashboard.component.ts
```typescript
import { Component, inject, signal, OnInit, OnDestroy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../../core/services/api.service';

@Component({
  selector: 'app-funcionario-dashboard',
  imports: [RouterLink],
  templateUrl: './funcionario-dashboard.component.html',
  styleUrl: './funcionario-dashboard.component.css'
})
export class FuncionarioDashboardComponent implements OnInit, OnDestroy {
  private api = inject(ApiService);

  pendientes = signal(0);
  enProceso = signal(0);
  actividadesRecientes = signal<any[]>([]);
  loading = signal(true);
  private _refreshInterval: any;

  ngOnInit() { this.load(); this._refreshInterval = setInterval(() => this.load(true), 10000); }
  ngOnDestroy() { if (this._refreshInterval) clearInterval(this._refreshInterval); }

  private load(silencioso = false) {
    this.api.get<any>('/monitor/mis-actividades', { page: 0, size: 100 }).subscribe({
      next: res => {
        const todas: any[] = Array.isArray(res) ? res : (res.content ?? []);
        this.pendientes.set(todas.filter(a => a.estado === 'PENDIENTE').length);
        this.enProceso.set(todas.filter(a => a.estado === 'EN_PROCESO').length);
        const activas = todas
          .filter(a => a.estado === 'PENDIENTE' || a.estado === 'EN_PROCESO')
          .slice(0, 5);
        this.actividadesRecientes.set(activas);
        if (!silencioso) this.loading.set(false);
      },
      error: () => { if (!silencioso) this.loading.set(false); }
    });
  }
}
```

## File: src/app/features/departamentos/departamentos.component.ts
```typescript
import { Component, inject, signal, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/services/api.service';
import { Departamento } from '../../shared/models';

@Component({
  selector: 'app-departamentos',
  imports: [FormsModule],
  template: `
<div class="page">
  <div class="page-header">
    <h1>Gestión de Departamentos</h1>
    <button class="btn-primary" (click)="mostrarForm.set(true)">+ Nuevo Departamento</button>
  </div>

  @if (mostrarForm()) {
    <div class="form-card">
      <h3>{{ editando ? 'Editar' : 'Nuevo' }} Departamento</h3>
      <div class="form-group">
        <label>Nombre</label>
        <input type="text" [(ngModel)]="formNombre" placeholder="Ej: Atención al Cliente"/>
      </div>
      <div class="form-group">
        <label>Descripción</label>
        <input type="text" [(ngModel)]="formDesc" placeholder="Descripción del departamento"/>
      </div>
      <div class="form-actions">
        <button class="btn-primary" (click)="guardar()">Guardar</button>
        <button class="btn-secondary" (click)="cancelar()">Cancelar</button>
      </div>
    </div>
  }

  @if (error()) { <p class="error-msg">{{ error() }}</p> }

  @if (departamentos().length === 0) {
    <p class="empty">No hay departamentos registrados.</p>
  } @else {
    <table class="table">
      <thead>
        <tr><th>Nombre</th><th>Descripción</th><th>Acciones</th></tr>
      </thead>
      <tbody>
        @for (d of departamentos(); track d.id) {
          <tr>
            <td><strong>{{ d.nombre }}</strong></td>
            <td>{{ d.descripcion }}</td>
            <td class="actions">
              <button class="btn-sm" (click)="editar(d)">Editar</button>
              <button class="btn-sm btn-danger" (click)="eliminar(d.id)">Eliminar</button>
            </td>
          </tr>
        }
      </tbody>
    </table>
  }
</div>
  `,
  styles: [`
.page { padding: 2rem; }
.page-header { display:flex; justify-content:space-between; align-items:center; margin-bottom:1.5rem; }
.page-header h1 { margin:0; color:#1a237e; }
.btn-primary { background:#1a237e; color:#fff; padding:0.5rem 1.25rem; border:none; border-radius:4px; cursor:pointer; }
.btn-secondary { background:#f5f5f5; color:#333; padding:0.5rem 1.25rem; border:1px solid #ddd; border-radius:4px; cursor:pointer; }
.form-card { background:#fff; border:1px solid #e0e0e0; border-radius:8px; padding:1.5rem; margin-bottom:1.5rem; }
.form-card h3 { margin:0 0 1rem; color:#1a237e; }
.form-group { margin-bottom:1rem; }
.form-group label { display:block; font-size:13px; color:#555; margin-bottom:4px; }
.form-group input { width:100%; padding:8px; border:1px solid #ddd; border-radius:4px; font-size:14px; }
.form-actions { display:flex; gap:8px; }
.table { width:100%; border-collapse:collapse; background:#fff; border-radius:8px; overflow:hidden; box-shadow:0 1px 6px rgba(0,0,0,0.1); }
.table th { background:#f5f5f5; padding:0.75rem 1rem; text-align:left; font-weight:600; color:#616161; }
.table td { padding:0.75rem 1rem; border-bottom:1px solid #f0f0f0; }
.actions { display:flex; gap:0.5rem; }
.btn-sm { padding:3px 10px; border:none; border-radius:4px; cursor:pointer; font-size:0.8rem; background:#e8eaf6; color:#1a237e; }
.btn-danger { background:#ffebee; color:#c62828; }
.error-msg { color:#c62828; }
.empty { color:#9e9e9e; }
  `]
})
export class DepartamentosComponent implements OnInit {
  private api = inject(ApiService);

  departamentos = signal<Departamento[]>([]);
  mostrarForm = signal(false);
  error = signal('');
  editando: string | null = null;
  formNombre = '';
  formDesc = '';

  ngOnInit() { this.load(); }

  load() {
    this.api.get<Departamento[]>('/departamentos').subscribe({
      next: deps => this.departamentos.set(deps),
      error: () => this.error.set('Error al cargar departamentos')
    });
  }

  editar(d: Departamento) {
    this.editando = d.id;
    this.formNombre = d.nombre;
    this.formDesc = d.descripcion;
    this.mostrarForm.set(true);
  }

  cancelar() {
    this.editando = null;
    this.formNombre = '';
    this.formDesc = '';
    this.mostrarForm.set(false);
  }

  guardar() {
    if (!this.formNombre.trim()) { this.error.set('El nombre es obligatorio'); return; }
    const body = { nombre: this.formNombre, descripcion: this.formDesc };
    const req = this.editando
      ? this.api.put<Departamento>(`/departamentos/${this.editando}`, body)
      : this.api.post<Departamento>('/departamentos', body);
    req.subscribe({
      next: () => { this.cancelar(); this.load(); },
      error: err => this.error.set(err.error?.mensaje ?? 'Error al guardar')
    });
  }

  eliminar(id: string) {
    if (!confirm('¿Eliminar este departamento?')) return;
    this.api.delete<void>(`/departamentos/${id}`).subscribe({
      next: () => this.load(),
      error: () => this.error.set('Error al eliminar')
    });
  }
}
```

## File: src/app/features/departamentos/departamentos.routes.ts
```typescript
import { Routes } from '@angular/router';
import { authGuard, roleGuard } from '../../core/guards/auth.guard';

export const DEPARTAMENTOS_ROUTES: Routes = [
  {
    path: '',
    canActivate: [authGuard, roleGuard(['ADMIN'])],
    loadComponent: () => import('./departamentos.component').then(m => m.DepartamentosComponent)
  }
];
```

## File: src/app/features/documentos/documentos.routes.ts
```typescript
import { Routes } from '@angular/router';

export const DOCUMENTOS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./lista-documentos/lista-documentos.component')
      .then(m => m.ListaDocumentosComponent)
  },
  {
    path: 'upload',
    loadComponent: () => import('./upload-documento/upload-documento.component')
      .then(m => m.UploadDocumentoComponent)
  }
];
```

## File: src/app/features/documentos/lista-documentos/lista-documentos.component.css
```css
.search-panel {
  display: flex;
  gap: 0.75rem;
  align-items: center;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
}

.search-panel select,
.search-panel input {
  padding: 0.5rem 0.75rem;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 0.9rem;
}

.search-panel input {
  flex: 1;
  min-width: 200px;
}

.btn-ver { background:#e8eaf6; color:#1a237e; border:1px solid #c5cae9; }
.btn-ver:hover { background:#c5cae9; }
.visor-overlay { position:fixed; inset:0; background:rgba(0,0,0,0.7); z-index:1000; display:flex; align-items:center; justify-content:center; padding:16px; }
.visor-modal { background:#fff; border-radius:12px; width:90vw; max-width:960px; height:88vh; display:flex; flex-direction:column; overflow:hidden; box-shadow:0 8px 40px rgba(0,0,0,0.3); }
.visor-header { display:flex; align-items:center; justify-content:space-between; padding:12px 20px; background:#1a237e; color:#fff; flex-shrink:0; }
.visor-nombre { font-size:14px; font-weight:600; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; max-width:60%; }
.visor-close { background:rgba(255,255,255,0.15); border:1px solid rgba(255,255,255,0.3); color:#fff; width:28px; height:28px; border-radius:50%; cursor:pointer; font-size:14px; display:flex; align-items:center; justify-content:center; }
.visor-close:hover { background:rgba(255,255,255,0.3); }
.visor-body { flex:1; overflow:hidden; display:flex; align-items:center; justify-content:center; background:#f5f5f5; }
.visor-iframe { width:100%; height:100%; border:none; }
.visor-img { max-width:100%; max-height:100%; object-fit:contain; padding:16px; }
.visor-no-preview { display:flex; flex-direction:column; align-items:center; justify-content:center; gap:8px; color:#666; font-size:14px; }

.vista-tabs { display:flex; gap:8px; margin-bottom:16px; }
.vista-tab { padding:7px 16px; border:1px solid #c5cae9; border-radius:6px; background:#fff; color:#555; cursor:pointer; font-size:13px; transition:all 0.15s; }
.vista-tab.active { background:#1a237e; color:#fff; border-color:#1a237e; font-weight:600; }
.vista-tab:hover:not(.active) { background:#f0f4ff; color:#1a237e; }

.jerarquia { display:flex; flex-direction:column; gap:8px; }
.pol-item { border:1px solid #e0e0e0; border-radius:8px; overflow:hidden; }
.pol-header { display:flex; align-items:center; gap:10px; padding:12px 16px; background:#f8f9ff; cursor:pointer; transition:background 0.15s; user-select:none; }
.pol-header:hover { background:#e8eaf6; }
.pol-toggle { font-size:11px; color:#666; width:12px; }
.pol-icon { font-size:16px; }
.pol-nombre { font-weight:600; font-size:14px; color:#1a237e; flex:1; }
.pol-badge { padding:2px 8px; border-radius:10px; font-size:11px; font-weight:500; background:#ffebee; color:#c62828; }
.pol-badge.activa { background:#e8f5e9; color:#2e7d32; }
.pol-body { padding:8px 12px 12px 32px; display:flex; flex-direction:column; gap:6px; }
.empty-nodos { font-size:12px; color:#999; padding:8px 0; }

.nodo-item { border:1px solid #e8eaf6; border-radius:6px; overflow:hidden; }
.nodo-header { display:flex; align-items:center; gap:8px; padding:9px 12px; background:#fff; cursor:pointer; transition:background 0.15s; user-select:none; }
.nodo-header:hover { background:#f5f5f5; }
.nodo-toggle { font-size:10px; color:#888; width:10px; }
.nodo-icon { font-size:13px; }
.nodo-nombre { font-size:13px; color:#333; flex:1; }
.docs-count { padding:1px 7px; background:#e8eaf6; color:#1a237e; border-radius:10px; font-size:11px; font-weight:500; }

.nodo-docs { padding:8px 12px 10px 28px; display:flex; flex-direction:column; gap:6px; background:#fafafa; }
.loading-docs { font-size:12px; color:#999; }
.empty-docs { font-size:12px; color:#999; }
.doc-row { display:flex; align-items:center; gap:8px; padding:6px 10px; background:#fff; border-radius:5px; border:1px solid #eee; }
.doc-icon { font-size:14px; }
.doc-nombre { font-size:13px; color:#333; flex:1; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.doc-meta { font-size:11px; color:#999; white-space:nowrap; }
.doc-actions { display:flex; gap:4px; }
```

## File: src/app/features/documentos/lista-documentos/lista-documentos.component.html
```html
<div class="page">
  <div class="page-header">
    <h1>Gestión Documental</h1>
    <a routerLink="upload" class="btn-primary">+ Subir Documento</a>
  </div>

  <div class="vista-tabs">
    <button class="vista-tab" [class.active]="vistaActiva === 'lista'"
            (click)="cambiarVista('lista')">
      📄 Lista general
    </button>
    <button class="vista-tab" [class.active]="vistaActiva === 'jerarquica'"
            (click)="cambiarVista('jerarquica')">
      🗂 Por Política y Nodo
    </button>
  </div>

  @if (vistaActiva === 'lista') {
    <div class="search-panel">
      <select [(ngModel)]="tipoContexto">
        <option value="politica">Política</option>
        <option value="tramite">Trámite</option>
        <option value="actividad">Actividad</option>
      </select>
      <input
        type="text"
        [(ngModel)]="contextoId"
        placeholder="ID del contexto"
        (keyup.enter)="buscar()"
      />
      <button class="btn-primary" (click)="buscar()">Buscar</button>
    </div>

    @if (error()) {
      <p class="error-msg">{{ error() }}</p>
    }

    @if (loading()) {
      <p>Cargando...</p>
    } @else {
      @if (documentos().length === 0) {
        <p class="empty">No hay documentos.</p>
      } @else {
        <table class="table">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Tipo</th>
              <th>Tamaño</th>
              <th>Fecha</th>
              <th>Subido por</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            @for (doc of documentos(); track doc.id) {
              <tr>
                <td>{{ doc.nombre }}</td>
                <td>{{ doc.tipo }}</td>
                <td>{{ formatSize(doc.size) }}</td>
                <td>{{ doc.fechaSubida | date:'dd/MM/yyyy HH:mm' }}</td>
                <td>{{ doc.subidoPor }}</td>
                <td class="actions">
                  <button class="btn-sm btn-ver" (click)="verDoc(doc)">👁 Ver</button>
                  <a [href]="doc.url" target="_blank" rel="noopener" class="btn-sm">⬇ Descargar</a>
                  <button class="btn-sm btn-danger" (click)="eliminar(doc)">Eliminar</button>
                </td>
              </tr>
            }
          </tbody>
        </table>
      }
    }
  }

  @if (vistaActiva === 'jerarquica') {
    @if (cargandoJerarquia()) {
      <p>Cargando políticas...</p>
    } @else if (politicas().length === 0) {
      <p class="empty">No hay políticas disponibles.</p>
    } @else {
      <div class="jerarquia">
        @for (pol of politicas(); track pol.id) {
          <div class="pol-item">
            <div class="pol-header" (click)="togglePolitica(pol.id, pol.diagramJson)">
              <span class="pol-toggle">{{ politicaAbierta() === pol.id ? '▼' : '▶' }}</span>
              <span class="pol-icon">📋</span>
              <span class="pol-nombre">{{ pol.nombre }}</span>
              <span class="pol-badge" [class.activa]="pol.activa">
                {{ pol.activa ? 'Activa' : 'Inactiva' }}
              </span>
            </div>

            @if (politicaAbierta() === pol.id) {
              <div class="pol-body">
                @if (getNodosDePolitica(pol.id).length === 0) {
                  <p class="empty-nodos">Sin actividades con documentos</p>
                } @else {
                  @for (nodo of getNodosDePolitica(pol.id); track nodo.id) {
                    <div class="nodo-item">
                      <div class="nodo-header" (click)="toggleActividad(nodo.id)">
                        <span class="nodo-toggle">{{ actividadAbierta() === nodo.id ? '▼' : '▶' }}</span>
                        <span class="nodo-icon">🔵</span>
                        <span class="nodo-nombre">{{ nodo.label }}</span>
                        @if (docsNodo()[nodo.id]?.length) {
                          <span class="docs-count">{{ docsNodo()[nodo.id].length }} doc(s)</span>
                        }
                      </div>

                      @if (actividadAbierta() === nodo.id) {
                        <div class="nodo-docs">
                          @if (!docsNodo()[nodo.id]) {
                            <p class="loading-docs">Cargando...</p>
                          } @else if (docsNodo()[nodo.id].length === 0) {
                            <p class="empty-docs">Sin documentos adjuntos</p>
                          } @else {
                            @for (doc of docsNodo()[nodo.id]; track doc.id) {
                              <div class="doc-row">
                                <span class="doc-icon">
                                  @if (esPDF(doc)) { 📕 }
                                  @else if (esImagen(doc)) { 🖼 }
                                  @else { 📄 }
                                </span>
                                <span class="doc-nombre">{{ doc.nombre }}</span>
                                <span class="doc-meta">{{ doc.subidoPor }} · {{ doc.fechaSubida | date:'dd/MM/yy' }}</span>
                                <div class="doc-actions">
                                  <button class="btn-sm btn-ver" (click)="verDoc(doc)">👁 Ver</button>
                                  <a [href]="doc.url" target="_blank" class="btn-sm">⬇</a>
                                  <button class="btn-sm btn-danger" (click)="eliminar(doc)">✕</button>
                                </div>
                              </div>
                            }
                          }
                        </div>
                      }
                    </div>
                  }
                }
              </div>
            }
          </div>
        }
      </div>
    }
  }

  @if (docVisor()) {
    <div class="visor-overlay" (click)="cerrarVisor()">
      <div class="visor-modal" (click)="$event.stopPropagation()">
        <div class="visor-header">
          <span class="visor-nombre">{{ docVisor()!.nombre }}</span>
          <div style="display:flex;gap:8px;align-items:center">
            <a [href]="docVisor()!.url" target="_blank" class="btn-sm">⬇ Descargar</a>
            <button class="visor-close" (click)="cerrarVisor()">✕</button>
          </div>
        </div>
        <div class="visor-body">
          @if (esPDF(docVisor()!)) {
            <iframe [src]="getSafeUrl(docVisor()!.url)" class="visor-iframe" frameborder="0"></iframe>
          } @else if (esImagen(docVisor()!)) {
            <img [src]="docVisor()!.url" class="visor-img" [alt]="docVisor()!.nombre"/>
          } @else {
            <div class="visor-no-preview">
              <span>📄 Vista previa no disponible para este tipo de archivo</span>
              <a [href]="docVisor()!.url" target="_blank" class="btn-primary" style="margin-top:16px">
                ⬇ Descargar para ver
              </a>
            </div>
          }
        </div>
      </div>
    </div>
  }
</div>
```

## File: src/app/features/documentos/lista-documentos/lista-documentos.component.ts
```typescript
import { Component, inject, signal, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { DocumentoService } from '../../../core/services/documento.service';
import { Documento } from '../../../shared/models';
import { ApiService } from '../../../core/services/api.service';
import { forkJoin, of } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Component({
  selector: 'app-lista-documentos',
  imports: [RouterLink, FormsModule, DatePipe],
  templateUrl: './lista-documentos.component.html',
  styleUrl: './lista-documentos.component.css',
})
export class ListaDocumentosComponent implements OnInit {
  private docService = inject(DocumentoService);
  private sanitizer = inject(DomSanitizer);
  private api = inject(ApiService);

  documentos = signal<Documento[]>([]);
  loading = signal(false);
  error = signal('');
  docVisor = signal<Documento | null>(null);

  tipoContexto: 'politica' | 'tramite' | 'actividad' = 'politica';
  contextoId = '';

  vistaActiva: 'lista' | 'jerarquica' = 'lista';
  politicas = signal<any[]>([]);
  politicaAbierta = signal<string | null>(null);
  actividadAbierta = signal<string | null>(null);
  docsNodo = signal<Record<string, Documento[]>>({});
  cargandoJerarquia = signal(false);
  nodosPorPolitica = signal<Record<string, any[]>>({});

  ngOnInit() {
    this.cargar(this.docService.getAll());
  }

  buscar() {
    const id = this.contextoId.trim();
    const obs$ = id
      ? (this.tipoContexto === 'politica'
          ? this.docService.getByPolitica(id)
          : this.tipoContexto === 'tramite'
            ? this.docService.getByTramite(id)
            : this.docService.getByActividad(id))
      : this.docService.getAll();
    this.cargar(obs$);
  }

  private cargar(obs$: ReturnType<typeof this.docService.getAll>) {
    this.loading.set(true);
    this.error.set('');
    obs$.subscribe({
      next: (docs) => {
        this.documentos.set(docs);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Error al cargar documentos');
        this.loading.set(false);
      },
    });
  }

  getSafeUrl(url: string): SafeResourceUrl { return this.sanitizer.bypassSecurityTrustResourceUrl(url); }

  verDoc(doc: Documento) { this.docVisor.set(doc); }
  cerrarVisor() { this.docVisor.set(null); }
  esPDF(doc: Documento) { return doc.tipo?.includes('pdf') || doc.nombre?.endsWith('.pdf'); }
  esImagen(doc: Documento) { return doc.tipo?.startsWith('image/') || /\.(png|jpg|jpeg|gif|webp|svg)$/i.test(doc.nombre); }

  eliminar(doc: Documento) {
    if (!confirm(`¿Eliminar "${doc.nombre}"?`)) return;
    this.docService.eliminar(doc.id).subscribe({
      next: () => this.documentos.update(list => list.filter(d => d.id !== doc.id)),
      error: () => this.error.set('Error al eliminar el documento'),
    });
  }

  formatSize(bytes: number): string {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  cargarVistaJerarquica(): void {
    this.cargandoJerarquia.set(true);
    this.api.get<any[]>('/politicas').subscribe({
      next: pols => {
        this.politicas.set(pols);
        this.cargandoJerarquia.set(false);
      },
      error: () => this.cargandoJerarquia.set(false)
    });
  }

  togglePolitica(politicaId: string, diagramJson?: string): void {
    if (this.politicaAbierta() === politicaId) {
      this.politicaAbierta.set(null);
      return;
    }
    this.politicaAbierta.set(politicaId);
    this.actividadAbierta.set(null);

    if (diagramJson) {
      try {
        const data = JSON.parse(diagramJson);
        const nodos = (data.nodes ?? []).filter((n: any) => n.type === 'actividad');
        this.nodosPorPolitica.update(m => ({ ...m, [politicaId]: nodos }));
      } catch {
        this.nodosPorPolitica.update(m => ({ ...m, [politicaId]: [] }));
      }
    }
  }

  toggleActividad(nodoId: string): void {
    if (this.actividadAbierta() === nodoId) {
      this.actividadAbierta.set(null);
      return;
    }
    this.actividadAbierta.set(nodoId);
    if (!this.docsNodo()[nodoId]) {
      this.docService.getByActividad(nodoId).subscribe({
        next: docs => this.docsNodo.update(m => ({ ...m, [nodoId]: docs })),
        error: () => this.docsNodo.update(m => ({ ...m, [nodoId]: [] }))
      });
    }
  }

  getNodosDePolitica(politicaId: string): any[] {
    return this.nodosPorPolitica()[politicaId] ?? [];
  }

  getDocsNodo(nodoId: string): Documento[] {
    return this.docsNodo()[nodoId] ?? [];
  }

  cambiarVista(vista: 'lista' | 'jerarquica'): void {
    this.vistaActiva = vista;
    if (vista === 'jerarquica' && this.politicas().length === 0) {
      this.cargarVistaJerarquica();
    }
  }
}
```

## File: src/app/features/documentos/upload-documento/upload-documento.component.css
```css
.upload-form {
  max-width: 600px;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.drop-zone {
  border: 2px dashed #d1d5db;
  border-radius: 8px;
  padding: 2.5rem 1.5rem;
  text-align: center;
  cursor: pointer;
  transition: border-color 0.2s, background 0.2s;
  background: #fafafa;
  color: #6b7280;
}

.drop-zone:hover,
.drop-zone.drag-over {
  border-color: #6366f1;
  background: #f0f0ff;
}

.drop-zone .link {
  color: #6366f1;
  text-decoration: underline;
  cursor: pointer;
}

.file-info {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  color: #111827;
}

.file-info span {
  font-size: 0.85rem;
  color: #6b7280;
}

.field-group {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.field-group label {
  font-size: 0.875rem;
  font-weight: 500;
  color: #374151;
}

.field-group select,
.field-group input {
  padding: 0.5rem 0.75rem;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 0.9rem;
}

.success-msg {
  padding: 1rem 1.25rem;
  background: #d1fae5;
  color: #065f46;
  border-radius: 8px;
  font-weight: 500;
  max-width: 600px;
}
```

## File: src/app/features/documentos/upload-documento/upload-documento.component.html
```html
<div class="page">
  <div class="page-header">
    <h1>Subir Documento</h1>
    <a routerLink="/documentos" class="btn-sm">Volver</a>
  </div>

  @if (exito()) {
    <div class="success-msg">Documento subido correctamente. Redirigiendo...</div>
  } @else {
    <div class="upload-form">
      <div
        class="drop-zone"
        [class.drag-over]="dragOver"
        (dragover)="onDragOver($event)"
        (dragleave)="onDragLeave()"
        (drop)="onDrop($event)"
        (click)="fileInput.click()"
      >
        @if (archivo) {
          <p class="file-info">
            <strong>{{ archivo.name }}</strong>
            <span>{{ formatSize(archivo.size) }}</span>
          </p>
        } @else {
          <p>Arrastra un archivo aquí o <span class="link">haz clic para seleccionar</span></p>
        }
        <input #fileInput type="file" hidden (change)="onFileChange($event)" />
      </div>

      <div class="field-group">
        <label>Contexto</label>
        <select [(ngModel)]="tipoContexto">
          <option value="libre">Sin contexto (libre)</option>
          <option value="politica">Política</option>
          <option value="tramite">Trámite</option>
          <option value="actividad">Actividad</option>
        </select>
      </div>

      @if (tipoContexto !== 'libre') {
        <div class="field-group">
          <label>ID de {{ getTipoLabel() }}</label>
          <input type="text" [(ngModel)]="contextoId" [placeholder]="'ID de ' + getTipoLabel()" />
        </div>
      }

      @if (error()) {
        <p class="error-msg">{{ error() }}</p>
      }

      <button class="btn-primary" [disabled]="!archivo || loading()" (click)="subir()">
        @if (loading()) { Subiendo... } @else { Subir Documento }
      </button>
    </div>
  }
</div>
```

## File: src/app/features/documentos/upload-documento/upload-documento.component.ts
```typescript
import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { DocumentoService } from '../../../core/services/documento.service';

@Component({
  selector: 'app-upload-documento',
  imports: [RouterLink, FormsModule],
  templateUrl: './upload-documento.component.html',
  styleUrl: './upload-documento.component.css',
})
export class UploadDocumentoComponent {
  private docService = inject(DocumentoService);
  private router = inject(Router);

  archivo: File | null = null;
  tipoContexto: 'libre' | 'politica' | 'tramite' | 'actividad' = 'libre';
  contextoId = '';
  dragOver = false;

  loading = signal(false);
  error = signal('');
  exito = signal(false);

  onDragOver(e: DragEvent) {
    e.preventDefault();
    this.dragOver = true;
  }

  onDragLeave() {
    this.dragOver = false;
  }

  onDrop(e: DragEvent) {
    e.preventDefault();
    this.dragOver = false;
    const file = e.dataTransfer?.files[0];
    if (file) this.archivo = file;
  }

  onFileChange(e: Event) {
    const input = e.target as HTMLInputElement;
    this.archivo = input.files?.[0] ?? null;
  }

  getTipoLabel(): string {
    const labels: Record<string, string> = {
      politica: 'Política',
      tramite: 'Trámite',
      actividad: 'Actividad',
    };
    return labels[this.tipoContexto] ?? this.tipoContexto;
  }

  subir() {
    if (!this.archivo) return;

    const id = this.contextoId.trim() || undefined;
    const politicaId = this.tipoContexto === 'politica' ? id : undefined;
    const tramiteId = this.tipoContexto === 'tramite' ? id : undefined;
    const actividadId = this.tipoContexto === 'actividad' ? id : undefined;

    this.loading.set(true);
    this.error.set('');

    this.docService.upload(this.archivo, politicaId, tramiteId, actividadId).subscribe({
      next: () => {
        this.loading.set(false);
        this.exito.set(true);
        setTimeout(() => this.router.navigate(['/documentos']), 1500);
      },
      error: () => {
        this.loading.set(false);
        this.error.set('Error al subir el archivo. Intenta de nuevo.');
      },
    });
  }

  formatSize(bytes: number): string {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }
}
```

## File: src/app/features/monitor/monitor.component.css
```css
.page { padding: 24px; }
.page-header { display:flex; justify-content:space-between; align-items:center; margin-bottom:20px; }
.page-header h1 { color:#1a237e; font-size:1.6rem; margin:0; }
.ws-status { display:flex; align-items:center; gap:6px; font-size:0.85rem; color:#666; }
.dot { width:8px; height:8px; border-radius:50%; background:#ccc; }
.dot.online { background:#4caf50; }

.cards-grid { display:grid; grid-template-columns:repeat(auto-fill, minmax(280px,1fr)); gap:16px; }

.actividad-card { background:#fff; border-radius:10px; box-shadow:0 2px 6px rgba(0,0,0,0.1); cursor:pointer; transition:transform 0.15s, box-shadow 0.15s; overflow:hidden; border-left:4px solid #ccc; }
.actividad-card:hover { transform:translateY(-2px); box-shadow:0 4px 12px rgba(0,0,0,0.15); }
.card-pendiente { border-left-color:#f44336; }
.card-en_proceso { border-left-color:#ff9800; }
.card-completado { border-left-color:#4caf50; }
.card-omitido { border-left-color:#9e9e9e; }

.card-header { display:flex; justify-content:space-between; align-items:flex-start; padding:12px 14px 6px; }
.card-nombre { font-weight:600; font-size:0.95rem; color:#1a237e; flex:1; }
.card-body { padding:0 14px 8px; }
.card-tramite { font-size:0.8rem; color:#888; margin:2px 0; }
.card-depto { font-size:0.82rem; color:#555; margin:2px 0; }
.card-form-hint { font-size:0.8rem; color:#7b1fa2; margin:4px 0; }
.card-footer { padding:8px 14px 12px; }

.badge { padding:3px 10px; border-radius:12px; font-size:0.75rem; font-weight:600; white-space:nowrap; }
.badge-pendiente { background:#ffebee; color:#c62828; }
.badge-proceso { background:#fff3e0; color:#e65100; }
.badge-completado { background:#e8f5e9; color:#2e7d32; }
.badge-omitido { background:#f5f5f5; color:#757575; }
.badge-default { background:#e3f2fd; color:#1565c0; }

.btn-atender { width:100%; padding:6px; background:#1a237e; color:#fff; border:none; border-radius:6px; cursor:pointer; font-size:0.85rem; }
.btn-atender:disabled { background:#e0e0e0; color:#9e9e9e; cursor:default; }

.empty-state { text-align:center; padding:60px; color:#888; font-size:1.1rem; }
.loading-msg { padding:40px; text-align:center; color:#888; }
.alert-error { background:#ffebee; color:#c62828; padding:10px 14px; border-radius:6px; margin-bottom:12px; font-size:0.85rem; }

/* MODAL */
.modal-overlay { position:fixed; inset:0; background:rgba(0,0,0,0.55); display:flex; align-items:center; justify-content:center; z-index:1000; padding:16px; }
.modal-atender { background:#fff; border-radius:12px; width:100%; max-width:560px; max-height:90vh; overflow-y:auto; display:flex; flex-direction:column; }
.modal-header { display:flex; justify-content:space-between; align-items:center; padding:20px 24px 12px; border-bottom:1px solid #eee; }
.modal-header h2 { margin:0; color:#1a237e; font-size:1.2rem; }
.btn-close { background:none; border:none; font-size:1.3rem; cursor:pointer; color:#666; }
.modal-meta { display:flex; gap:10px; align-items:center; padding:10px 24px; flex-wrap:wrap; }
.meta-depto { font-size:0.85rem; color:#555; }
.meta-tramite { font-size:0.8rem; color:#888; }
.modal-desc { padding:0 24px 8px; font-size:0.9rem; color:#555; }

.formulario-section { margin:0 24px 16px; background:#f5f7ff; border:1px solid #c5cae9; border-radius:8px; padding:16px; }
.formulario-section h3 { margin:0 0 14px; color:#1a237e; font-size:1rem; }
.sin-formulario { margin:0 24px 16px; padding:16px; background:#f9f9f9; border-radius:8px; color:#888; text-align:center; }

.form-group { margin-bottom:12px; }
.form-group label { display:block; font-size:0.85rem; color:#555; margin-bottom:4px; font-weight:500; }
.form-group input, .form-group select, .form-group textarea { width:100%; padding:8px 10px; border:1px solid #ddd; border-radius:6px; font-size:0.9rem; box-sizing:border-box; }
.valor-readonly { padding:8px 10px; background:#f5f5f5; border:1px solid #e0e0e0; border-radius:6px; font-size:0.9rem; color:#333; min-height:36px; }
.req { color:#c62828; margin-left:3px; }
.check-label { display:flex; align-items:center; gap:8px; cursor:pointer; margin-top:4px; }

.modal-actions { display:flex; justify-content:flex-end; gap:10px; padding:16px 24px; border-top:1px solid #eee; }
.btn-secondary { background:#e0e0e0; color:#333; border:none; padding:8px 18px; border-radius:6px; cursor:pointer; }
.btn-iniciar { background:#ff9800; color:#fff; border:none; padding:8px 18px; border-radius:6px; cursor:pointer; font-weight:500; }
.btn-completar { background:#1a237e; color:#fff; border:none; padding:8px 18px; border-radius:6px; cursor:pointer; font-weight:500; }

.datos-cliente-section { margin:0 24px 16px; background:#e8f5e9; border:1px solid #a5d6a7; border-radius:8px; padding:16px; }
.datos-cliente-section h3 { margin:0 0 12px; color:#2e7d32; font-size:0.95rem; }
.datos-cliente-grid { display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.dato-item { display:flex; flex-direction:column; gap:2px; }
.dato-label { font-size:0.75rem; color:#555; font-weight:600; text-transform:uppercase; }
.dato-valor { font-size:0.9rem; color:#1a1a1a; background:#fff; padding:5px 8px; border-radius:4px; border:1px solid #c8e6c9; }

.tramites-list { display:flex; flex-direction:column; gap:12px; }

.tramite-folder { background:#fff; border-radius:10px;
  box-shadow:0 2px 6px rgba(0,0,0,0.08); overflow:hidden;
  border-left:5px solid #ccc; }
.folder-pendiente { border-left-color:#f44336; }
.folder-proceso { border-left-color:#ff9800; }
.folder-completado { border-left-color:#4caf50; }

.folder-header { display:flex; justify-content:space-between;
  align-items:center; padding:14px 18px; cursor:pointer;
  background:#fafafa; transition:background 0.15s; }
.folder-header:hover { background:#f0f0f0; }

.folder-left { display:flex; align-items:center; gap:12px; }
.folder-icon { font-size:1.4rem; }
.folder-info { display:flex; flex-direction:column; gap:2px; }
.folder-title { font-weight:600; color:#1a237e; font-size:0.95rem; }
.folder-resumen { font-size:0.8rem; color:#888; }

.folder-right { display:flex; align-items:center; gap:12px; }
.folder-count { font-size:0.82rem; color:#666;
  background:#e8eaf6; padding:3px 10px; border-radius:12px; }
.folder-chevron { color:#888; font-size:0.8rem; }

.folder-cards { display:grid;
  grid-template-columns:repeat(auto-fill, minmax(240px,1fr));
  gap:12px; padding:12px 18px 16px;
  background:#f8f9ff; border-top:1px solid #e8eaf6; }

.solo-lectura-badge {
  font-size:0.82rem; color:#666;
  background:#f5f5f5; padding:6px 14px;
  border-radius:6px; border:1px solid #e0e0e0;
}

/* Sección documentos en modal */
.documentos-section { margin:0 24px 16px; background:#fff8e1; border:1px solid #ffe082; border-radius:8px; padding:14px 16px; }
.docs-modal-header { display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; }
.docs-modal-header h3 { margin:0; color:#795548; font-size:0.95rem; }
.btn-subir-doc { padding:5px 12px; background:#fff3e0; color:#795548; border:1px solid #ffe082; border-radius:5px; cursor:pointer; font-size:0.82rem; font-weight:500; }
.btn-subir-doc:hover:not(.disabled) { background:#ffe082; }
.btn-subir-doc.disabled { opacity:0.6; cursor:default; }
.docs-empty { font-size:0.85rem; color:#999; font-style:italic; margin:0; }
.doc-modal-item { display:flex; align-items:center; gap:8px; padding:6px 0; border-bottom:1px solid #fff3e0; font-size:0.85rem; }
.doc-modal-item:last-child { border-bottom:none; }
.doc-modal-nombre { flex:1; color:#333; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.btn-doc-descargar { color:#1565c0; text-decoration:none; font-size:0.82rem; white-space:nowrap; }
.btn-doc-eliminar { background:none; border:none; color:#c62828; font-size:1.1rem; cursor:pointer; padding:0 4px; line-height:1; flex-shrink:0; }

.btn-ver-doc { padding:2px 8px; font-size:11px; background:#e8eaf6; color:#1a237e; border:1px solid #c5cae9; border-radius:4px; cursor:pointer; }
.btn-ver-doc:hover { background:#c5cae9; }
.visor-overlay-mon { position:fixed; inset:0; background:rgba(0,0,0,0.7); z-index:2000; display:flex; align-items:center; justify-content:center; padding:16px; }
.visor-modal-mon { background:#fff; border-radius:12px; width:88vw; max-width:900px; height:86vh; display:flex; flex-direction:column; overflow:hidden; box-shadow:0 8px 40px rgba(0,0,0,0.3); }
.visor-header-mon { display:flex; align-items:center; justify-content:space-between; padding:10px 18px; background:#1a237e; color:#fff; flex-shrink:0; font-size:13px; font-weight:600; }
.btn-sm-mon { padding:3px 10px; background:rgba(255,255,255,0.15); color:#fff; border:1px solid rgba(255,255,255,0.3); border-radius:4px; text-decoration:none; font-size:12px; cursor:pointer; }
.visor-body-mon { flex:1; overflow:hidden; display:flex; align-items:center; justify-content:center; background:#f5f5f5; }

.btn-borrador { padding:8px 16px; background:#fff8e1; color:#f57f17; border:1px solid #ffe082; border-radius:6px; cursor:pointer; font-size:13px; font-weight:500; transition:background 0.15s; }
.btn-borrador:hover:not(:disabled) { background:#fff3cd; }
.btn-borrador:disabled { opacity:0.7; }
.badge-borrador { display:inline-flex; align-items:center; gap:4px; padding:2px 8px; background:#fff8e1; color:#f57f17; border:1px solid #ffe082; border-radius:10px; font-size:11px; font-weight:500; margin-left:8px; }

.historial-section { margin:12px 0 8px; border:1px solid #e8eaf6; border-radius:8px; overflow:hidden; }
.historial-titulo { padding:8px 14px; background:#e8eaf6; color:#1a237e; font-size:12px; font-weight:600; }
.historial-lista { padding:6px 10px; display:flex; flex-direction:column; gap:4px; max-height:150px; overflow-y:auto; }
.historial-entrada { display:flex; align-items:flex-start; gap:8px; padding:5px 6px; border-radius:5px; background:#fafafa; border:1px solid #f0f0f0; }
.hist-icono { font-size:14px; flex-shrink:0; margin-top:1px; }
.hist-info { display:flex; flex-direction:column; gap:2px; }
.hist-desc { font-size:12px; color:#333; }
.hist-meta { font-size:11px; color:#999; }
```

## File: src/app/features/monitor/monitor.component.html
```html
<div class="page">
  <div class="page-header">
    <h1>{{ auth.getUserRole() === 'ADMIN' ? 'Monitor de Actividades' : 'Mis Actividades' }}</h1>
  </div>

  @if (error()) { <div class="alert-error">{{ error() }}</div> }

  @if (loading()) {
    <p class="loading-msg">Cargando actividades...</p>
  } @else if (actividades().length === 0) {
    <div class="empty-state">
      <p>✅ No hay actividades pendientes en tu departamento.</p>
    </div>
  } @else {
    <div class="tramites-list">
      @for (tramiteId of getTramiteKeys(); track tramiteId) {
        @let acts = tramitesAgrupados().get(tramiteId)!;
        <div class="tramite-folder" [class]="getTramiteColorClass(acts)">
          <div class="folder-header" (click)="toggleTramite(tramiteId)">
            <div class="folder-left">
              <span class="folder-icon">
                {{ isTramiteExpandido(tramiteId) ? '📂' : '📁' }}
              </span>
              <div class="folder-info">
                <span class="folder-title">Trámite #{{ tramiteId.substring(0,8) }}...</span>
                <span class="folder-resumen">{{ getTramiteEstadoResumen(acts) }}</span>
              </div>
            </div>
            <div class="folder-right">
              <span class="folder-count">{{ acts.length }} actividades</span>
              <span class="folder-chevron">
                {{ isTramiteExpandido(tramiteId) ? '▲' : '▼' }}
              </span>
            </div>
          </div>

          @if (isTramiteExpandido(tramiteId)) {
            <div class="folder-cards">
              @for (a of acts; track a.id) {
                <div class="actividad-card" [class]="'card-' + a.estado?.toLowerCase()"
                     (click)="abrirActividad(a)">
                  <div class="card-header">
                    <span class="card-nombre">{{ a.nombre }}</span>
                    <span [class]="'badge ' + getEstadoClass(a.estado)">{{ a.estado }}</span>
                  </div>
                  <div class="card-body">
                    @if (a.nombreDepartamento) {
                      <p class="card-depto">📁 {{ a.nombreDepartamento }}</p>
                    }
                    @if (a.formularioDefinicion?.length > 0) {
                      <p class="card-form-hint">📋 {{ a.formularioDefinicion.length }} campo(s)</p>
                    }
                  </div>
                  <div class="card-footer">
                    <button class="btn-atender" [disabled]="a.estado === 'COMPLETADO'">
                      {{ a.estado === 'COMPLETADO' ? '✓ Completada' : 'Atender' }}
                    </button>
                  </div>
                </div>
              }
            </div>
          }
        </div>
      }
    </div>
  }
</div>

<!-- MODAL ATENDER ACTIVIDAD -->
@if (mostrarModal()) {
  <div class="modal-overlay" (click)="cerrarModal()">
    <div class="modal-atender" (click)="$event.stopPropagation()">
      @if (actividadSeleccionada(); as a) {
        <div class="modal-header">
          <h2>
            {{ a.nombre }}
            @if (tieneBorrador(a.id)) {
              <span class="badge-borrador">💾 Borrador guardado</span>
            }
          </h2>
          <button class="btn-close" (click)="cerrarModal()">✕</button>
        </div>

        <div class="modal-meta">
          <span [class]="'badge ' + getEstadoClass(a.estado)">{{ a.estado }}</span>
          <span class="meta-depto">📁 {{ a.nombreDepartamento || a.rolRequerido }}</span>
          <span class="meta-tramite">Trámite: #{{ a.tramiteId?.substring(0,8) }}...</span>
        </div>

        @if (a.descripcion) {
          <p class="modal-desc">{{ a.descripcion }}</p>
        }

        <!-- Datos del cliente (read-only) -->
        @if (getDatosCliente().length > 0) {
          <div class="datos-cliente-section">
            <h3>👤 Datos del solicitante</h3>
            <div class="datos-cliente-grid">
              @for (dato of getDatosCliente(); track dato.etiqueta) {
                <div class="dato-item">
                  <span class="dato-label">{{ dato.etiqueta }}</span>
                  <span class="dato-valor">{{ dato.valor }}</span>
                </div>
              }
            </div>
          </div>
        }

        @if (a.formularioDefinicion?.length > 0) {
          <div class="formulario-section">
            <h3>📋 {{ (a.estado === 'COMPLETADO' || a._soloLectura) ? 'Datos registrados' : 'Completar formulario' }}</h3>

            @for (campo of a.formularioDefinicion; track campo.id) {
              <div class="form-group">
                <label>
                  {{ campo.etiqueta }}
                  @if (campo.requerido) { <span class="req">*</span> }
                </label>

                @if (a.estado === 'COMPLETADO' || a._soloLectura) {
                  <div class="valor-readonly">
                    {{ datosFormulario[campo.id] !== '' && datosFormulario[campo.id] !== false && datosFormulario[campo.id] !== null && datosFormulario[campo.id] !== undefined ? datosFormulario[campo.id] : (a.datosFormulario?.[campo.id] ?? '—') }}
                  </div>
                } @else {
                  @if (campo.tipo === 'TEXT') {
                    <input type="text" [(ngModel)]="datosFormulario[campo.id]"
                           [placeholder]="campo.etiqueta" />
                  }
                  @if (campo.tipo === 'TEXTAREA') {
                    <textarea [(ngModel)]="datosFormulario[campo.id]" rows="3"></textarea>
                  }
                  @if (campo.tipo === 'NUMBER') {
                    <input type="number" [(ngModel)]="datosFormulario[campo.id]" />
                  }
                  @if (campo.tipo === 'DATE') {
                    <input type="date" [(ngModel)]="datosFormulario[campo.id]" />
                  }
                  @if (campo.tipo === 'SELECT') {
                    <select [(ngModel)]="datosFormulario[campo.id]">
                      <option value="">-- Seleccionar --</option>
                      @for (op of campo.opciones; track op) {
                        <option [value]="op">{{ op }}</option>
                      }
                    </select>
                  }
                  @if (campo.tipo === 'CHECKBOX') {
                    <input type="checkbox" [(ngModel)]="datosFormulario[campo.id]"
                           style="width:18px;height:18px;margin-top:6px;cursor:pointer;" />
                  }
                }
              </div>
            }
          </div>
        } @else {
          <div class="sin-formulario">
            <p>Esta actividad no requiere datos adicionales.</p>
          </div>
        }

        <!-- Documentos adjuntos a esta actividad -->
        <div class="documentos-section">
          <div class="docs-modal-header">
            <h3>📎 Documentos adjuntos</h3>
            @if (privSvc.puede('subirDocumentos', privilegiosActivos())) {
              <label class="btn-subir-doc" [class.disabled]="subiendoDoc()">
                {{ subiendoDoc() ? '⏳ Subiendo...' : '📎 Subir documento' }}
                <input type="file" hidden (change)="subirDocModal($event)" [disabled]="subiendoDoc()"/>
              </label>
            }
          </div>
          @if (docsModal().length === 0 && !subiendoDoc()) {
            <p class="docs-empty">Sin documentos adjuntos</p>
          }
          @for (doc of docsModal(); track doc.id) {
            <div class="doc-modal-item">
              <span class="doc-modal-nombre">{{ doc.nombre }}</span>
              <button class="btn-ver-doc" (click)="verDocModal(doc)">👁 Ver</button>
              <a [href]="doc.url" target="_blank" class="btn-doc-descargar">⬇ Descargar</a>
              @if (privSvc.puede('eliminarDocumentos', privilegiosActivos())) {
                <button (click)="eliminarDocModal(doc.id)" class="btn-doc-eliminar" title="Eliminar">×</button>
              }
            </div>
          }
        </div>

        @if (historialActividad().length > 0) {
          <div class="historial-section">
            <div class="historial-titulo">📋 Historial de cambios</div>
            <div class="historial-lista">
              @for (entrada of historialActividad(); track $index) {
                <div class="historial-entrada">
                  <span class="hist-icono">{{ iconoHistorial(entrada.tipo) }}</span>
                  <div class="hist-info">
                    <span class="hist-desc">{{ entrada.descripcion }}</span>
                    <span class="hist-meta">
                      {{ entrada.autorNombre }} ·
                      {{ entrada.fecha | date:'dd/MM/yyyy HH:mm' }}
                    </span>
                  </div>
                </div>
              }
            </div>
          </div>
        }

        @if (errorModal()) {
          <div class="alert-error">{{ errorModal() }}</div>
        }

        <div class="modal-actions">
          <button class="btn-secondary" (click)="cerrarModal()">Cerrar</button>
          @if (!a._soloLectura) {
            @if (a.estado === 'PENDIENTE') {
              <button class="btn-iniciar" (click)="iniciarActividad()">▶ Iniciar</button>
            }
            @if (a.estado === 'EN_PROCESO' || a.estado === 'PENDIENTE') {
              <button class="btn-borrador"
                      [disabled]="guardandoBorrador()"
                      (click)="guardarBorrador()">
                @if (guardandoBorrador()) { ⏳ Guardando... }
                @else if (borradorGuardado()) { ✅ Borrador guardado }
                @else { 💾 Guardar borrador }
              </button>
              <button class="btn-completar" (click)="completarActividad()">✓ Completar</button>
            }
          } @else {
            <span class="solo-lectura-badge">👁 Solo lectura</span>
          }
        </div>
      }
    </div>
  </div>
}

@if (docVisorModal()) {
  <div class="visor-overlay-mon" (click)="cerrarVisorModal()">
    <div class="visor-modal-mon" (click)="$event.stopPropagation()">
      <div class="visor-header-mon">
        <span>{{ docVisorModal()!.nombre }}</span>
        <div style="display:flex;gap:8px;align-items:center">
          <a [href]="docVisorModal()!.url" target="_blank" class="btn-sm-mon">⬇</a>
          <button (click)="cerrarVisorModal()" style="background:rgba(255,255,255,0.15);border:1px solid rgba(255,255,255,0.3);color:#fff;width:26px;height:26px;border-radius:50%;cursor:pointer;font-size:13px;">✕</button>
        </div>
      </div>
      <div class="visor-body-mon">
        @if (esPDF(docVisorModal()!)) {
          <iframe [src]="getSafeUrl(docVisorModal()!.url)" style="width:100%;height:100%;border:none;" frameborder="0"></iframe>
        } @else if (esImagen(docVisorModal()!)) {
          <img [src]="docVisorModal()!.url" style="max-width:100%;max-height:100%;object-fit:contain;padding:16px;" [alt]="docVisorModal()!.nombre"/>
        } @else {
          <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;color:#666;font-size:14px;">
            <span>📄 Vista previa no disponible</span>
            <a [href]="docVisorModal()!.url" target="_blank" class="btn-sm-mon">⬇ Descargar</a>
          </div>
        }
      </div>
    </div>
  </div>
}
```

## File: src/app/features/monitor/monitor.component.ts
```typescript
import { Component, inject, signal, OnInit, OnDestroy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/services/api.service';
import { AuthService } from '../../core/services/auth.service';
import { DatePipe } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { DocumentoService } from '../../core/services/documento.service';
import { PrivilegiosService } from '../../core/services/privilegios.service';
import { Documento } from '../../shared/models';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-monitor',
  imports: [FormsModule, DatePipe],
  templateUrl: './monitor.component.html',
  styleUrl: './monitor.component.css'
})
export class MonitorComponent implements OnInit, OnDestroy {
  private api = inject(ApiService);
  protected auth = inject(AuthService);
  private docService = inject(DocumentoService);
  private sanitizer = inject(DomSanitizer);
  protected privSvc = inject(PrivilegiosService);

  actividades = signal<any[]>([]);
  docsModal = signal<Documento[]>([]);
  subiendoDoc = signal(false);
  docVisorModal = signal<any | null>(null);
  privilegiosActivos = signal<any>(null);
  tramitesAgrupados = signal<Map<string, any[]>>(new Map());
  tramitesExpandidos = new Set<string>();
  actividadSeleccionada = signal<any | null>(null);
  tramiteSeleccionado = signal<any | null>(null);
  politicaPasos = signal<any[]>([]);
  loading = signal(true);
  loadingDetalle = signal(false);
  error = signal('');
  errorModal = signal('');
  connected = signal(false);
  mostrarModal = signal(false);
  etiquetasCliente = signal<Record<string, string>>({});
  datosFormulario: Record<string, any> = {};
  guardandoBorrador = signal(false);
  borradorGuardado = signal(false);
  historialActividad = signal<any[]>([]);

  private ws: WebSocket | null = null;
  private _refreshInterval: any;

  ngOnInit() {
    this.load();
    this.conectarWS();
    this._refreshInterval = setInterval(() => this.load(true), 10000);
  }

  ngOnDestroy() {
    if (this._refreshInterval) clearInterval(this._refreshInterval);
    if (this.ws) this.ws.close();
  }

  load(silencioso = false) {
    if (silencioso && this.mostrarModal()) return;
    if (!silencioso) { this.loading.set(true); this.error.set(''); }
    const esAdmin = this.auth.currentUser()?.roles?.includes('ADMIN') ?? false;
    const endpoint = esAdmin ? '/monitor/actividades' : '/monitor/mis-actividades';
    this.api.get<any>(endpoint).subscribe({
      next: res => {
        const content = Array.isArray(res) ? res : (res.content || []);
        this.actividades.set(content);
        this.agruparPorTramite(content);
        if (!silencioso) this.loading.set(false);
      },
      error: () => {
        if (!silencioso) { this.error.set('Error al cargar actividades'); this.loading.set(false); }
      }
    });
  }

  abrirActividad(actividad: any) {
    this.loadingDetalle.set(true);
    this.errorModal.set('');
    this.datosFormulario = {};
    this.tramiteSeleccionado.set(null);
    this.politicaPasos.set([]);
    this.etiquetasCliente.set({});
    this.docsModal.set([]);

    this.api.get<any>(`/actividades/${actividad.id}`).subscribe({
      next: detalle => {
        const yaCompletada = detalle.estado === 'COMPLETADO' ||
                             (detalle.datosFormulario &&
                              Object.keys(detalle.datosFormulario).length > 0);

        detalle.formularioDefinicion?.forEach((c: any) => {
          this.datosFormulario[c.id] = detalle.datosFormulario?.[c.id]
            ?? (c.tipo === 'CHECKBOX' ? false : '');
        });

        if (!yaCompletada) {
          const borradorRaw = localStorage.getItem(`borrador_actividad_${detalle.id}`);
          if (borradorRaw) {
            try {
              const borrador = JSON.parse(borradorRaw);
              Object.keys(borrador.datos ?? {}).forEach(k => {
                if (borrador.datos[k] !== '' && borrador.datos[k] !== null) {
                  this.datosFormulario[k] = borrador.datos[k];
                }
              });
              this.borradorGuardado.set(true);
              setTimeout(() => this.borradorGuardado.set(false), 2500);
            } catch {}
          }
        }

        detalle._soloLectura = yaCompletada;
        this.actividadSeleccionada.set(detalle);

        // Cargar historial
        this.api.get<any[]>(`/actividades/${detalle.id}/historial`).subscribe({
          next: h => this.historialActividad.set(h ?? []),
          error: () => this.historialActividad.set([])
        });

        this.api.get<any>(`/tramites/${detalle.tramiteId}`).subscribe({
          next: tramite => {
            this.tramiteSeleccionado.set(tramite);

            // Cargar docs propios + docs del diagramador (actividadId corto tipo "n1")
            this.docService.getByActividad(actividad.id).subscribe({
              next: docsPropios => {
                const politicaId = tramite.politicaId ?? null;
                if (politicaId) {
                  this.docService.getByPolitica(politicaId).subscribe({
                    next: docsPolitica => {
                      const docsNodo = docsPolitica.filter((d: any) =>
                        d.actividadId && d.actividadId.length < 10
                      );
                      this.docsModal.set([...docsPropios, ...docsNodo]);
                    },
                    error: () => { this.docsModal.set(docsPropios); }
                  });
                } else {
                  this.docsModal.set(docsPropios);
                }
              },
              error: () => {}
            });

            if (tramite.politicaId) {
              this.api.get<any>(`/politicas/${tramite.politicaId}`).subscribe({
                next: politica => {
                  const diagramData = politica.diagramJson ? JSON.parse(politica.diagramJson) : {};
                  this.privilegiosActivos.set(diagramData.privilegios ?? null);
                  this.politicaPasos.set(politica.pasos ?? []);
                  const mapa: Record<string, string> = {};
                  (politica.pasos ?? []).forEach((paso: any) => {
                    (paso.formulario ?? []).forEach((c: any) => {
                      mapa[c.id] = c.etiqueta ?? c.id;
                    });
                  });
                  this.etiquetasCliente.set(mapa);
                  this.loadingDetalle.set(false);
                  this.mostrarModal.set(true);
                },
                error: () => { this.loadingDetalle.set(false); this.mostrarModal.set(true); }
              });
            } else {
              this.loadingDetalle.set(false);
              this.mostrarModal.set(true);
            }
          },
          error: () => { this.loadingDetalle.set(false); this.mostrarModal.set(true); }
        });
      },
      error: () => { this.loadingDetalle.set(false); }
    });
  }

  cerrarModal() {
    this.mostrarModal.set(false);
    this.actividadSeleccionada.set(null);
    this.tramiteSeleccionado.set(null);
    this.politicaPasos.set([]);
    this.etiquetasCliente.set({});
    this.errorModal.set('');
    this.docsModal.set([]);
    this.subiendoDoc.set(false);
    this.privilegiosActivos.set(null);
    this.borradorGuardado.set(false);
    this.historialActividad.set([]);
  }

  subirDocModal(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    const a = this.actividadSeleccionada();
    if (!file || !a) return;
    this.subiendoDoc.set(true);
    this.docService.upload(file, undefined, a.tramiteId ?? undefined, a.id).subscribe({
      next: doc => { this.docsModal.update(docs => [...docs, doc]); this.subiendoDoc.set(false); },
      error: () => this.subiendoDoc.set(false),
    });
    (event.target as HTMLInputElement).value = '';
  }

  getSafeUrl(url: string): SafeResourceUrl { return this.sanitizer.bypassSecurityTrustResourceUrl(url); }

  verDocModal(doc: any) { this.docVisorModal.set(doc); }
  cerrarVisorModal() { this.docVisorModal.set(null); }
  esPDF(doc: any) { return doc.tipo?.includes('pdf') || doc.nombre?.endsWith('.pdf'); }
  esImagen(doc: any) { return doc.tipo?.startsWith('image/') || /\.(png|jpg|jpeg|gif|webp|svg)$/i.test(doc.nombre); }

  eliminarDocModal(docId: string): void {
    this.docService.eliminar(docId).subscribe({
      next: () => this.docsModal.update(docs => docs.filter(d => d.id !== docId)),
      error: () => {},
    });
  }

  getDatosCliente(): { etiqueta: string; valor: any }[] {
    const tramite = this.tramiteSeleccionado();
    const actividad = this.actividadSeleccionada();
    const fuente = tramite?.datos ?? tramite?.datosCliente ?? actividad?.datos;
    if (!fuente) return [];
    const mapa = this.etiquetasCliente();
    return Object.entries(fuente)
      .filter(([, valor]) => valor !== null && valor !== undefined && valor !== '')
      .map(([key, valor]) => ({ etiqueta: mapa[key] ?? key, valor }));
  }

  iniciarActividad() {
    const a = this.actividadSeleccionada();
    if (!a) return;
    const userId = this.auth.currentUser()?.id;
    this.api.patch<any>(`/actividades/${a.id}/iniciar`, { responsableId: userId }).subscribe({
      next: updated => {
        this.actividadSeleccionada.set(updated);
        this.load();
      },
      error: () => this.errorModal.set('Error al iniciar actividad')
    });
  }

  completarActividad() {
    const a = this.actividadSeleccionada();
    if (!a) return;
    if (a._soloLectura) {
      this.errorModal.set('Esta actividad ya fue completada y no puede modificarse.');
      return;
    }
    const camposRequeridos = a.formularioDefinicion?.filter((c: any) => c.requerido) ?? [];
    for (const campo of camposRequeridos) {
      const val = this.datosFormulario[campo.id];
      if (val === '' || val === null || val === undefined) {
        this.errorModal.set(`El campo "${campo.etiqueta}" es requerido`);
        return;
      }
    }
    this.errorModal.set('');
    this.api.patch<any>(`/actividades/${a.id}/formulario`, this.datosFormulario).subscribe({
      next: () => {
        this.eliminarBorrador(a.id);
        this.cerrarModal();
        this.load();
      },
      error: () => this.errorModal.set('Error al completar actividad')
    });
  }

  agruparPorTramite(actividades: any[]) {
    const mapa = new Map<string, any[]>();
    for (const a of actividades) {
      const key = a.tramiteId ?? 'sin-tramite';
      if (!mapa.has(key)) mapa.set(key, []);
      mapa.get(key)!.push(a);
    }
    mapa.forEach((acts, key) => {
      mapa.set(key, acts.sort((a, b) => (a.orden ?? 0) - (b.orden ?? 0)));
    });
    this.tramitesAgrupados.set(mapa);
  }

  getTramiteKeys(): string[] {
    return Array.from(this.tramitesAgrupados().keys());
  }

  toggleTramite(tramiteId: string) {
    if (this.tramitesExpandidos.has(tramiteId)) {
      this.tramitesExpandidos.delete(tramiteId);
    } else {
      this.tramitesExpandidos.add(tramiteId);
    }
  }

  isTramiteExpandido(tramiteId: string): boolean {
    return this.tramitesExpandidos.has(tramiteId);
  }

  getTramiteEstadoResumen(acts: any[]): string {
    const completadas = acts.filter(a => a.estado === 'COMPLETADO').length;
    const total = acts.length;
    return `${completadas}/${total} completadas`;
  }

  getTramiteColorClass(acts: any[]): string {
    const todasCompletadas = acts.every(a => a.estado === 'COMPLETADO');
    const hayEnProceso = acts.some(a => a.estado === 'EN_PROCESO');
    const hayPendiente = acts.some(a => a.estado === 'PENDIENTE');
    if (todasCompletadas) return 'folder-completado';
    if (hayEnProceso) return 'folder-proceso';
    if (hayPendiente) return 'folder-pendiente';
    return 'folder-default';
  }

  getEstadoClass(estado: string): string {
    switch (estado) {
      case 'PENDIENTE':  return 'badge-pendiente';
      case 'EN_PROCESO': return 'badge-proceso';
      case 'COMPLETADO': return 'badge-completado';
      case 'OMITIDO':    return 'badge-omitido';
      default:           return 'badge-default';
    }
  }

  guardarBorrador(): void {
    const a = this.actividadSeleccionada();
    if (!a || a._soloLectura) return;
    this.guardandoBorrador.set(true);
    const key = `borrador_actividad_${a.id}`;
    localStorage.setItem(key, JSON.stringify({
      datos: this.datosFormulario,
      fecha: new Date().toISOString()
    }));
    setTimeout(() => {
      this.guardandoBorrador.set(false);
      this.borradorGuardado.set(true);
      setTimeout(() => this.borradorGuardado.set(false), 2500);
    }, 400);
  }

  eliminarBorrador(id: string): void {
    localStorage.removeItem(`borrador_actividad_${id}`);
  }

  tieneBorrador(id: string): boolean {
    return !!localStorage.getItem(`borrador_actividad_${id}`);
  }

  iconoHistorial(tipo: string): string {
    const iconos: Record<string, string> = {
      'INICIADA': '▶️',
      'COMPLETADA': '✅',
      'FORMULARIO_GUARDADO': '💾',
      'DOCUMENTO_SUBIDO': '📎',
      'BORRADOR': '✏️',
    };
    return iconos[tipo] ?? '📋';
  }

  private conectarWS() {
    const token = this.auth.getToken();
    if (!token) return;
    try {
      this.ws = new WebSocket(`${environment.wsUrl}/monitor?token=${token}`);
      this.ws.onopen = () => this.connected.set(true);
      this.ws.onclose = () => this.connected.set(false);
      this.ws.onmessage = () => this.load();
    } catch { this.connected.set(false); }
  }
}
```

## File: src/app/features/monitor/monitor.routes.ts
```typescript
import { Routes } from '@angular/router';
import { authGuard, roleGuard } from '../../core/guards/auth.guard';

export const MONITOR_ROUTES: Routes = [
  {
    path: '',
    canActivate: [authGuard, roleGuard(['ADMIN', 'FUNCIONARIO'])],
    loadComponent: () => import('./monitor.component').then(m => m.MonitorComponent)
  }
];
```

## File: src/app/features/perfil/perfil.component.css
```css
.perfil-page { padding:32px 24px; max-width:600px; margin:0 auto; }
.perfil-hero { display:flex; align-items:center; gap:20px; margin-bottom:32px; padding:24px; background:#fff; border-radius:16px; box-shadow:0 2px 8px rgba(0,0,0,0.08); }
.avatar-large { width:72px; height:72px; border-radius:50%; background:#1a237e; color:#fff; display:flex; align-items:center; justify-content:center; font-size:2rem; font-weight:700; flex-shrink:0; }
.perfil-hero-info h1 { margin:0 0 6px; color:#1a237e; font-size:1.5rem; }
.rol-badge { background:#e8eaf6; color:#1a237e; padding:4px 12px; border-radius:12px; font-size:0.8rem; font-weight:600; text-transform:uppercase; }
.perfil-sections { display:flex; flex-direction:column; gap:8px; }
.perfil-section { background:#fff; border-radius:12px; box-shadow:0 1px 4px rgba(0,0,0,0.08); overflow:hidden; }
.section-header { display:flex; align-items:center; justify-content:space-between; padding:16px 20px; cursor:pointer; font-size:0.95rem; font-weight:500; color:#333; transition:background 0.15s; }
.section-header:hover { background:#f9f9f9; }
.section-header-right { display:flex; align-items:center; gap:12px; }
.section-value { font-size:0.85rem; color:#888; }
.section-chevron { font-size:10px; color:#999; }
.section-body { padding:0 20px 20px; border-top:1px solid #f0f0f0; }
.form-group { margin:16px 0 0; }
.form-group label { display:block; font-size:0.82rem; color:#666; margin-bottom:5px; font-weight:500; }
.form-group input { width:100%; padding:9px 12px; border:1px solid #ddd; border-radius:8px; font-size:0.9rem; box-sizing:border-box; transition:border-color 0.15s; }
.form-group input:focus { outline:none; border-color:#1a237e; }
.field-error { font-size:0.78rem; color:#c62828; margin-top:4px; display:block; }
.section-actions { display:flex; justify-content:flex-end; gap:10px; margin-top:16px; }
.btn-save { background:#1a237e; color:#fff; border:none; padding:8px 20px; border-radius:8px; cursor:pointer; font-size:0.9rem; }
.btn-save:hover { background:#283593; }
.btn-save:disabled { opacity:0.6; cursor:default; }
.btn-cancel { background:#f5f5f5; color:#666; border:none; padding:8px 16px; border-radius:8px; cursor:pointer; font-size:0.9rem; }
.alert-success { background:#e8f5e9; color:#2e7d32; padding:10px 14px; border-radius:8px; margin-top:12px; font-size:0.85rem; }
.alert-error { background:#ffebee; color:#c62828; padding:10px 14px; border-radius:8px; margin-top:12px; font-size:0.85rem; }
```

## File: src/app/features/perfil/perfil.component.html
```html
<div class="perfil-page">
  <div class="perfil-hero">
    <div class="avatar-large">
      {{ username.charAt(0).toUpperCase() }}
    </div>
    <div class="perfil-hero-info">
      <h1>{{ username }}</h1>
      <span class="rol-badge">{{ roles[0] }}</span>
    </div>
  </div>

  <div class="perfil-sections">

    <!-- Email Section -->
    <div class="perfil-section">
      <div class="section-header" (click)="toggleSeccion('email')">
        <span>📧 Email</span>
        <div class="section-header-right">
          <span class="section-value">{{ email }}</span>
          <span class="section-chevron">{{ seccionAbierta === 'email' ? '▲' : '▼' }}</span>
        </div>
      </div>
      @if (seccionAbierta === 'email') {
        <div class="section-body">
          <div class="form-group">
            <label>Nuevo email</label>
            <input type="email" [(ngModel)]="emailNuevo" [placeholder]="email"/>
          </div>
          @if (successInfo()) {
            <div class="alert-success">✅ {{ successInfo() }}</div>
          }
          @if (errorInfo()) {
            <div class="alert-error">{{ errorInfo() }}</div>
          }
          <div class="section-actions">
            <button class="btn-cancel" (click)="toggleSeccion(null)">Cancelar</button>
            <button class="btn-save" (click)="guardarEmail()" [disabled]="loading()">
              {{ loading() ? 'Guardando...' : 'Guardar' }}
            </button>
          </div>
        </div>
      }
    </div>

    <!-- Password Section -->
    <div class="perfil-section">
      <div class="section-header" (click)="toggleSeccion('password')">
        <span>🔒 Contraseña</span>
        <div class="section-header-right">
          <span class="section-value">••••••••</span>
          <span class="section-chevron">{{ seccionAbierta === 'password' ? '▲' : '▼' }}</span>
        </div>
      </div>
      @if (seccionAbierta === 'password') {
        <div class="section-body">
          <div class="form-group">
            <label>Nueva contraseña</label>
            <input type="password" [(ngModel)]="passwordNueva" placeholder="Mínimo 6 caracteres"/>
          </div>
          <div class="form-group">
            <label>Confirmar contraseña</label>
            <input type="password" [(ngModel)]="passwordConfirm" placeholder="Repite la contraseña"/>
            @if (passwordNueva && passwordConfirm && passwordNueva !== passwordConfirm) {
              <span class="field-error">Las contraseñas no coinciden</span>
            }
          </div>
          @if (successPassword()) {
            <div class="alert-success">✅ {{ successPassword() }}</div>
          }
          @if (errorPassword()) {
            <div class="alert-error">{{ errorPassword() }}</div>
          }
          <div class="section-actions">
            <button class="btn-cancel" (click)="toggleSeccion(null)">Cancelar</button>
            <button class="btn-save" (click)="cambiarPassword()" [disabled]="loadingPassword()">
              {{ loadingPassword() ? 'Cambiando...' : 'Cambiar contraseña' }}
            </button>
          </div>
        </div>
      }
    </div>

  </div>
</div>
```

## File: src/app/features/perfil/perfil.component.ts
```typescript
import { Component, inject, signal, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/services/api.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './perfil.component.html',
  styleUrl: './perfil.component.css'
})
export class PerfilComponent implements OnInit {
  private api = inject(ApiService);
  protected auth = inject(AuthService);

  loading = signal(false);
  loadingPassword = signal(false);
  successInfo = signal('');
  errorInfo = signal('');
  successPassword = signal('');
  errorPassword = signal('');

  email = '';
  emailNuevo = '';
  username = '';
  roles: string[] = [];

  passwordNueva = '';
  passwordConfirm = '';

  seccionAbierta: string | null = null;

  ngOnInit() {
    this.api.get<any>('/usuarios/me').subscribe({
      next: u => {
        this.username = u.username;
        this.email = u.email;
        this.roles = u.roles ?? [];
      },
      error: () => {
        const user = this.auth.currentUser();
        if (user) {
          this.username = user.username;
          this.email = user.email;
          this.roles = user.roles ?? [];
        }
      }
    });
  }

  toggleSeccion(seccion: string | null) {
    this.seccionAbierta = this.seccionAbierta === seccion ? null : seccion;
    this.successInfo.set('');
    this.errorInfo.set('');
    this.successPassword.set('');
    this.errorPassword.set('');
    if (seccion === 'email') this.emailNuevo = this.email;
    if (seccion === 'password') {
      this.passwordNueva = '';
      this.passwordConfirm = '';
    }
  }

  guardarEmail() {
    if (!this.emailNuevo.trim()) {
      this.errorInfo.set('El email es requerido');
      return;
    }
    this.loading.set(true);
    this.errorInfo.set('');
    this.successInfo.set('');
    this.api.put<any>('/usuarios/me', { email: this.emailNuevo }).subscribe({
      next: () => {
        this.email = this.emailNuevo;
        this.successInfo.set('Email actualizado correctamente');
        this.loading.set(false);
        setTimeout(() => this.toggleSeccion(null), 1500);
      },
      error: () => {
        this.errorInfo.set('Error al actualizar email');
        this.loading.set(false);
      }
    });
  }

  cambiarPassword() {
    if (!this.passwordNueva.trim()) {
      this.errorPassword.set('La nueva contraseña es requerida');
      return;
    }
    if (this.passwordNueva !== this.passwordConfirm) {
      this.errorPassword.set('Las contraseñas no coinciden');
      return;
    }
    if (this.passwordNueva.length < 6) {
      this.errorPassword.set('Mínimo 6 caracteres');
      return;
    }
    this.loadingPassword.set(true);
    this.errorPassword.set('');
    this.successPassword.set('');
    this.api.patch<void>('/usuarios/me/password', {
      nuevaPassword: this.passwordNueva
    }).subscribe({
      next: () => {
        this.successPassword.set('Contraseña actualizada correctamente');
        this.passwordNueva = '';
        this.passwordConfirm = '';
        this.loadingPassword.set(false);
        setTimeout(() => this.toggleSeccion(null), 1500);
      },
      error: () => {
        this.errorPassword.set('Error al cambiar contraseña');
        this.loadingPassword.set(false);
      }
    });
  }
}
```

## File: src/app/features/perfil/perfil.routes.ts
```typescript
import { Routes } from '@angular/router';
import { authGuard } from '../../core/guards/auth.guard';

export const PERFIL_ROUTES: Routes = [
  {
    path: '',
    canActivate: [authGuard],
    loadComponent: () => import('./perfil.component').then(m => m.PerfilComponent)
  }
];
```

## File: src/app/features/politicas/politica-diagramador/politica-diagramador.component.css
```css
.diagramador-page { display: flex; flex-direction: column; height: 100vh; overflow: hidden; }
.diagramador-header { display: flex; justify-content: space-between; align-items: center; padding: 0.75rem 1.5rem; background: #1a237e; color: #fff; gap: 1rem; }
.header-left { display: flex; align-items: center; gap: 1rem; }
.header-left h1 { font-size: 1.1rem; font-weight: 500; margin: 0; color: #fff; }
.btn-back { color: #fff; text-decoration: none; font-size: 0.9rem; opacity: 0.8; }
.btn-back:hover { opacity: 1; }
.header-right { display: flex; align-items: center; gap: 0.75rem; }
.nombre-input { padding: 0.4rem 0.75rem; border: 1px solid rgba(255,255,255,0.4); border-radius: 6px; background: rgba(255,255,255,0.15); color: #fff; font-size: 0.95rem; width: 250px; }
.nombre-input::placeholder { color: rgba(255,255,255,0.6); }
.btn-save { padding: 0.4rem 1.25rem; background: #fff; color: #1a237e; border: none; border-radius: 6px; font-weight: 500; cursor: pointer; font-size: 0.9rem; }
.btn-save:hover { background: #e8eaf6; }
.btn-save:disabled { opacity: 0.6; cursor: not-allowed; }
.error-bar { background: #ffebee; color: #c62828; padding: 0.5rem 1.5rem; font-size: 0.875rem; }
.desc-bar { display: flex; align-items: center; gap: 1rem; padding: 0.5rem 1.5rem; background: #f5f5f5; border-bottom: 1px solid #ddd; }
.desc-input { flex: 1; padding: 0.35rem 0.75rem; border: 1px solid #ddd; border-radius: 6px; font-size: 0.875rem; background: #fff; }
.activa-check { display: flex; align-items: center; gap: 0.4rem; font-size: 0.875rem; color: #555; white-space: nowrap; }
.canvas-container { flex: 1; overflow: hidden; }
.drawio-iframe { width: 100%; height: 100%; border: none; }
```

## File: src/app/features/politicas/politica-diagramador/politica-diagramador.component.html
```html
<div class="diagramador-page">
  <div class="diagramador-header">
    <div class="header-left">
      <a routerLink="/politicas" class="btn-back">← Volver</a>
      <h1>{{ isEdit ? 'Editar' : 'Nueva' }} Política de Negocio</h1>
    </div>
    <div class="header-right">
      <input type="text" [ngModel]="nombre()" (ngModelChange)="nombre.set($event)" placeholder="Nombre de la política" class="nombre-input"/>
      <button class="btn-save" (click)="guardar()" [disabled]="loading()">
        {{ loading() ? 'Guardando...' : 'Guardar Política' }}
      </button>
    </div>
  </div>
  @if (error()) {
    <div class="error-bar">{{ error() }}</div>
  }
  <div class="desc-bar">
    <input type="text" [ngModel]="descripcion()" (ngModelChange)="descripcion.set($event)" placeholder="Descripción de la política..." class="desc-input"/>
    <label class="activa-check">
      <input type="checkbox" [ngModel]="activa()" (ngModelChange)="activa.set($event)"/> Activa
    </label>
  </div>
  <div class="canvas-container">
    <iframe id="drawio-frame" [src]="drawioUrl" class="drawio-iframe" frameborder="0"></iframe>
  </div>
</div>
```

## File: src/app/features/politicas/politica-diagramador/politica-diagramador.component.ts
```typescript
import { Component, OnInit, AfterViewInit, OnDestroy, signal, inject, ElementRef, ViewChild, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../../core/services/api.service';
import { ColaboracionService } from '../../../core/services/colaboracion.service';
import { NlpService, CampoSugerido } from '../../../core/services/nlp.service';
import { AudioRecorderComponent } from '../../../shared/components/audio-recorder/audio-recorder.component';
import { DocumentoService } from '../../../core/services/documento.service';
import { Politica, Documento, PrivilegiosPN } from '../../../shared/models';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

interface DiagramLane {
  id: string;
  nombre: string;
  color: string;
  departamentoId?: string;
}

interface CampoFormulario {
  id: string;
  etiqueta: string;
  tipo: 'TEXT' | 'TEXTAREA' | 'NUMBER' | 'DATE' | 'SELECT' | 'CHECKBOX' | 'FILE';
  requerido: boolean;
  opciones?: string[];
}

interface DiagramNode {
  id: string;
  type: 'actividad' | 'decision' | 'inicio' | 'fin';
  label: string;
  x: number;
  y: number;
  lane: string; // lane id
  formulario?: CampoFormulario[];
  opciones?: string[];
}

interface DiagramConnection {
  from: string;
  to: string;
}

interface DiagramData {
  lanes: DiagramLane[];
  nodes: DiagramNode[];
  connections: DiagramConnection[];
}

const LANE_COLORS = [
  'rgba(227,242,253,0.4)',
  'rgba(232,245,233,0.4)',
  'rgba(255,248,225,0.4)',
  'rgba(243,229,245,0.4)',
  'rgba(255,235,238,0.4)',
  'rgba(224,247,250,0.4)',
];

const LANE_HEIGHT = 160;

@Component({
  selector: 'app-politica-diagramador',
  imports: [FormsModule, RouterLink, AudioRecorderComponent],
  template: `
<div class="diag-page">
  <div class="diag-header">
    <a routerLink="/politicas" class="btn-back">← Volver</a>
    <h1>{{ isEdit ? 'Editar' : 'Nueva' }} Política</h1>
    <input [(ngModel)]="nombre" placeholder="Nombre de la política" class="nombre-input"/>
    <button (click)="guardar()" [disabled]="loading()" class="btn-save">
      {{ loading() ? 'Guardando...' : 'Guardar Política' }}
    </button>
    <button class="btn-compartir-diag" (click)="abrirModalCompartir()">
      🔗 Compartir
    </button>
    @if (isColaborativo) {
      <div class="colab-bar">
        <span class="ws-dot-colab" [class.online]="colab.connected()"></span>
        <span style="font-size:12px;color:rgba(255,255,255,0.85)">
          {{ colab.connected() ? 'Colaboración activa' : 'Conectando...' }}
        </span>
        @for (c of colaboradoresActivos(); track c) {
          <span class="colab-chip">👤 {{ c }}</span>
        }
      </div>
    }
  </div>
  <div class="diag-desc">
    <input [(ngModel)]="descripcion" placeholder="Descripción..." class="desc-input"/>
    <label><input type="checkbox" [(ngModel)]="activa"/> Activa</label>
    <button class="btn-privilegios" (click)="mostrarPrivilegios.set(!mostrarPrivilegios())">
      🔒 Privilegios
    </button>
  </div>
  @if (mostrarPrivilegios()) {
    <div class="privilegios-panel">
      <div class="priv-header">
        <span>🔒 Control de Acceso a Documentos</span>
        <button class="priv-close" (click)="mostrarPrivilegios.set(false)">✕</button>
      </div>
      <div class="priv-body">
        @for (permiso of permisosConfig; track permiso.key) {
          <div class="priv-row">
            <span class="priv-label">{{ permiso.label }}</span>
            <div class="priv-checks">
              @for (rol of rolesDisponibles; track rol) {
                <label class="priv-check-label">
                  <input type="checkbox"
                         [checked]="tienePrivilegio(permiso.key, rol)"
                         (change)="togglePrivilegio(permiso.key, rol, $any($event.target).checked)"/>
                  {{ rol }}
                </label>
              }
            </div>
          </div>
        }
      </div>
    </div>
  }
  @if (error()) { <div class="error-bar">{{ error() }}</div> }
  <div class="diag-toolbar">
    <span>Agregar:</span>
    <button (click)="addNode('inicio')" class="tb-btn">Inicio</button>
    <button (click)="addNode('actividad')" class="tb-btn">Actividad</button>
    <button (click)="addNode('decision')" class="tb-btn">Decision</button>
    <button (click)="addNode('fin')" class="tb-btn">Fin</button>
    <button (click)="addLane()" class="tb-btn" style="margin-left:12px">+ Carril</button>
    <button (click)="toggleConnect()" [class.active]="connectMode" class="tb-btn" style="margin-left:12px">
      {{ connectMode ? 'Conectando... (clic en destino)' : 'Modo Conexion' }}
    </button>
    <button (click)="deleteSelected()" class="tb-btn danger" style="margin-left:8px">Eliminar</button>
    <div class="export-wrap" style="margin-left:12px">
      @if (exportando()) {
        <span class="tb-btn" style="cursor:default;opacity:0.7">⏳ Exportando...</span>
      } @else {
        <button class="tb-btn export-btn" (click)="exportMenuOpen.set(!exportMenuOpen())">
          ⬇ Exportar ▾
        </button>
        @if (exportMenuOpen()) {
          <div class="export-dropdown">
            <button class="export-option" (click)="exportarPNG()">🖼 PNG</button>
            <button class="export-option" (click)="exportarPDF()">📄 PDF</button>
          </div>
        }
      }
    </div>
    <button class="tb-btn ia-btn" (click)="abrirPanelIA()" style="margin-left:8px">
      🤖 IA
    </button>
    <span style="margin-left:auto;font-size:12px;color:#888">Pasos: {{ getActividades().length }}</span>
  </div>
  @if (mostrarPanelIA()) {
    <div class="ia-panel">
      <div class="ia-panel-header">
        <span>🤖 Asistente IA</span>
        <button class="ia-close" (click)="mostrarPanelIA.set(false)">✕</button>
      </div>
      <div class="ia-panel-body">
        <div class="ia-modo-selector">
          <button class="ia-modo-btn" [class.active]="modoIA() === 'generar'" (click)="modoIA.set('generar')">
            🆕 Generar nuevo diagrama
          </button>
          <button class="ia-modo-btn" [class.active]="modoIA() === 'editar'" (click)="modoIA.set('editar')">
            ✏️ Modificar diagrama actual
          </button>
        </div>
        <p class="ia-hint">
          @if (modoIA() === 'generar') { Describe el proceso y la IA generará un diagrama nuevo. }
          @else { Indica qué cambiar y la IA modificará el diagrama existente. }
        </p>
        <textarea
          [(ngModel)]="consultaIA"
          class="ia-textarea"
          rows="5"
          [placeholder]="modoIA() === 'generar'
            ? 'Ej: proceso de aprobación de facturas con revisión del contador'
            : 'Ej: agrega una actividad de verificación de identidad antes del pago'"
          [disabled]="cargandoIA()">
        </textarea>
        @if (iaExito()) {
          <div class="ia-success">✅ Elementos agregados al diagrama</div>
        }
        @if (iaError()) {
          <div class="ia-error">{{ iaError() }}</div>
        }
        <button class="ia-btn-generar" (click)="enviarConsultaIA()" [disabled]="cargandoIA() || !consultaIA.trim()">
          @if (cargandoIA()) {
            <span class="ia-spinner"></span> Generando...
          } @else {
            Generar elementos
          }
        </button>
      </div>
    </div>
  }
  <div class="diag-canvas-wrap" #canvasWrap>
    <div class="diag-canvas" #canvas [style.height.px]="canvasHeight()" [style.width.px]="canvasWidth()" (click)="onCanvasClick($event)">
      <svg class="svg-layer" #svgLayer [attr.height]="canvasHeight()" [attr.width]="canvasWidth()"></svg>
      @for (lane of lanes; track lane.id; let i = $index) {
        <div class="lane"
          [style.top.px]="getLaneDimensions()[i].top"
          [style.height.px]="getLaneDimensions()[i].height"
          [style.background]="lane.color">
          <div class="lane-label-wrap">
            @if (editingLaneId === lane.id) {
              <input class="lane-name-input" [(ngModel)]="lane.nombre"
                     (blur)="editingLaneId = null"
                     (keydown.enter)="editingLaneId = null" autofocus/>
              <select class="lane-depto-select" [(ngModel)]="lane.departamentoId">
                <option value="">Sin depto.</option>
                @for (d of departamentos(); track d.id) {
                  <option [value]="d.id">{{ d.nombre }}</option>
                }
              </select>
            } @else {
              <span class="lane-label" (click)="startEditLane(lane.id)">
                {{ lane.nombre }}
                @if (lane.departamentoId) {
                  <span class="lane-depto-badge">✓</span>
                } @else {
                  <span class="lane-depto-badge warn">!</span>
                }
              </span>
            }
            @if (lanes.length > 1) {
              <button class="lane-del" (click)="deleteLane(lane)" title="Eliminar carril">×</button>
            }
          </div>
        </div>
      }
      @for (node of nodes; track node.id) {
        <div
          [class]="'node node-' + node.type + (selected?.id === node.id ? ' selected' : '') + (connectFrom?.id === node.id ? ' connect-source' : '')"
          [style.left.px]="node.x"
          [style.top.px]="node.y"
          (mousedown)="onNodeMouseDown($event, node)"
          (click)="onNodeClick($event, node)">
          @if (node.type === 'decision') {
            <span class="decision-label">{{ node.label || '?' }}</span>
          } @else if (node.type !== 'inicio' && node.type !== 'fin') {
            {{ node.label }}
          }
        </div>
      }
    </div>
  </div>
  @if (selected && selected.type !== 'inicio' && selected.type !== 'fin') {
    <div class="drawer-overlay" (click)="onDrawerOverlayClick($event)"></div>
    <div class="node-drawer">
      <div class="drawer-header">
        <span class="drawer-title">
          @if (selected.type === 'actividad') { 📋 Actividad }
          @else if (selected.type === 'decision') { 🔀 Decisión }
        </span>
        <button class="drawer-close" (click)="selected = null">✕</button>
      </div>
      <div class="drawer-body">
      <div class="node-editor-top">
        <label>Etiqueta:</label>
        <input [(ngModel)]="selected.label"
               (ngModelChange)="onLabelChange()"
               class="label-input"/>
        <label>Carril:</label>
        <select [(ngModel)]="selected.lane" (ngModelChange)="moveNodeToLane(selected)" class="lane-select">
          @for (lane of lanes; track lane.id) {
            <option [value]="lane.id">{{ lane.nombre }}</option>
          }
        </select>
      </div>
      @if (selected.type === 'actividad') {
        <div class="formulario-editor">
          <div class="form-editor-header">
            <span>📋 Campos del formulario ({{ getFormulario().length }})</span>
            <div style="display:flex;gap:6px;align-items:center">
              <button (click)="toggleSugerirCamposIA()" class="btn-sugerir-ia">✨ Sugerir con IA</button>
              <app-audio-recorder (camposSugeridos)="onCamposSugeridosAudio($event)"></app-audio-recorder>
              <button (click)="addCampo()" class="btn-add-campo">+ Agregar campo</button>
            </div>
          </div>
          @if (mostrarSugerirCamposIA()) {
            <div class="ia-sugerir-panel">
              <div style="display:flex;gap:6px;align-items:center">
                <input [(ngModel)]="descripcionCamposIA"
                       placeholder="Describe la actividad (ej: solicitar documentos de identidad...)"
                       class="ia-sugerir-input"
                       [disabled]="cargandoCamposIA()"/>
                <button (click)="ejecutarSugerirCamposIA()"
                        [disabled]="cargandoCamposIA() || !descripcionCamposIA.trim()"
                        class="btn-sugerir-ejecutar">
                  @if (cargandoCamposIA()) { ⏳ } @else { Sugerir }
                </button>
              </div>
              @if (errorSugerirCamposIA()) {
                <div class="ia-sugerir-error">{{ errorSugerirCamposIA() }}</div>
              }
              @if (camposSugeridos().length > 0) {
                <div class="campos-sugeridos-lista">
                  <span class="campos-sugeridos-title">Clic para agregar al formulario:</span>
                  @for (cs of camposSugeridos(); track cs.nombre) {
                    <div class="campo-sugerido-row" (click)="agregarCampoSugerido(cs)">
                      <span class="campo-sug-etiqueta">{{ cs.etiqueta }}</span>
                      <span class="campo-sug-tipo">{{ cs.tipo }}</span>
                      @if (cs.requerido) { <span class="campo-sug-req">Req.</span> }
                      <span class="campo-sug-add">+ Agregar</span>
                    </div>
                  }
                </div>
              }
            </div>
          }
          @if (getFormulario().length === 0) {
            <span class="no-campos">Sin formulario — esta actividad no requiere datos</span>
          }
          @for (campo of getFormulario(); track campo.id; let ci = $index) {
            <div class="campo-row">
              <input [(ngModel)]="campo.etiqueta" placeholder="Etiqueta" class="campo-input"/>
              <select [(ngModel)]="campo.tipo" class="campo-select">
                <option value="TEXT">Texto</option>
                <option value="TEXTAREA">Texto largo</option>
                <option value="NUMBER">Número</option>
                <option value="DATE">Fecha</option>
                <option value="SELECT">Lista opciones</option>
                <option value="CHECKBOX">Checkbox</option>
                <option value="FILE">Archivo</option>
              </select>
              <label class="campo-req">
                <input type="checkbox" [(ngModel)]="campo.requerido"/> Req.
              </label>
              @if (campo.tipo === 'SELECT') {
                <input
                  [value]="campo.opciones?.join(',') ?? ''"
                  (change)="updateCampoOpciones(campo, $any($event.target).value)"
                  placeholder="op1,op2,op3" class="campo-opciones"/>
              }
              <button (click)="removeCampo(ci)" class="btn-del-campo">×</button>
            </div>
          }
        </div>
        <div class="docs-actividad-section">
          <div class="docs-act-header">
            <span>📎 Documentos de la actividad ({{ docsActividad().length }})</span>
            <label class="btn-adj-doc">
              📎 Adjuntar
              <input type="file" hidden (change)="subirDocActividad($event)" [disabled]="cargandoDocs()"/>
            </label>
          </div>
          @if (cargandoDocs()) { <span class="docs-loading">Cargando...</span> }
          @if (!cargandoDocs() && docsActividad().length === 0) {
            <span class="no-docs-act">Sin documentos adjuntos</span>
          }
          @for (doc of docsActividad(); track doc.id) {
            <div class="doc-act-row">
              <span class="doc-act-nombre">{{ doc.nombre }}</span>
              <a [href]="doc.url" target="_blank" class="btn-doc-dl" title="Descargar">⬇</a>
              <button (click)="eliminarDocActividad(doc.id)" class="btn-doc-del" title="Eliminar">×</button>
            </div>
          }
        </div>
      }
      @if (selected.type === 'decision') {
        <div class="formulario-editor">
          <div class="form-editor-header">
            <span>🔀 Opciones de decisión ({{ getOpciones().length }})</span>
            <button (click)="addOpcion()" class="btn-add-campo">+ Opción</button>
          </div>
          @for (op of getOpciones(); track $index; let oi = $index) {
            <div class="campo-row">
              <input [(ngModel)]="selected.opciones![oi]" placeholder="Opción" class="campo-input"/>
              <button (click)="removeOpcion(oi)" class="btn-del-campo">×</button>
            </div>
          }
        </div>
      }
      </div>
    </div>
  }
  @if (mostrarModalCompartir()) {
    <div class="modal-overlay-diag" (click)="mostrarModalCompartir.set(false)">
      <div class="modal-compartir-diag" (click)="$event.stopPropagation()">
        <h3>🔗 Compartir Política</h3>
        <div class="modo-options">
          <label class="modo-opt" [class.selected]="modoCompartir === 'READONLY'">
            <input type="radio" [(ngModel)]="modoCompartir" value="READONLY"/>
            👁 Solo lectura
          </label>
          <label class="modo-opt" [class.selected]="modoCompartir === 'COLABORATIVO'">
            <input type="radio" [(ngModel)]="modoCompartir" value="COLABORATIVO"/>
            ✏️ Colaborativo
          </label>
        </div>
        @if (errorCompartir()) {
          <div class="alert-error-diag">{{ errorCompartir() }}</div>
        }
        @if (!linkGenerado()) {
          <button class="btn-generar" (click)="generarLink()"
                  [disabled]="compartirLoading()">
            {{ compartirLoading() ? 'Generando...' : 'Generar Link' }}
          </button>
        } @else {
          <div class="link-box-diag">
            <input type="text" [value]="linkGenerado()" readonly class="link-input-diag"/>
            <button class="btn-copiar-diag" [class.copiado]="linkCopiado()"
                    (click)="copiarLink()">
              {{ linkCopiado() ? '✅ Copiado' : '📋 Copiar' }}
            </button>
          </div>
          @if (modoCompartir === 'COLABORATIVO') {
            <p class="link-hint-diag">✏️ Solo accesible para administradores.</p>
          } @else {
            <p class="link-hint-diag">👁 Cualquier usuario puede ver el diagrama.</p>
          }
        }
        <div class="modal-actions-diag">
          <button class="btn-cerrar-diag" (click)="mostrarModalCompartir.set(false)">
            Cerrar
          </button>
        </div>
      </div>
    </div>
  }
</div>
  `,
  styles: [`
.diag-page { display:flex; flex-direction:column; height:100vh; overflow:hidden; font-family:var(--font-sans); }
.diag-header { display:flex; align-items:center; gap:10px; padding:8px 16px; background:#1a237e; color:#fff; }
.diag-header h1 { font-size:15px; font-weight:500; margin:0; color:#fff; white-space:nowrap; }
.btn-back { color:#fff; text-decoration:none; font-size:13px; opacity:0.8; white-space:nowrap; }
.nombre-input { flex:1; padding:5px 10px; border:1px solid rgba(255,255,255,0.4); border-radius:6px; background:rgba(255,255,255,0.15); color:#fff; font-size:14px; }
.nombre-input::placeholder { color:rgba(255,255,255,0.5); }
.btn-save { padding:5px 16px; background:#fff; color:#1a237e; border:none; border-radius:6px; font-weight:500; cursor:pointer; white-space:nowrap; }
.diag-desc { display:flex; align-items:center; gap:12px; padding:6px 16px; background:#f5f5f5; border-bottom:1px solid #e0e0e0; font-size:13px; }
.desc-input { flex:1; padding:4px 8px; border:1px solid #ddd; border-radius:4px; font-size:13px; }
.error-bar { background:#ffebee; color:#c62828; padding:6px 16px; font-size:13px; }
.diag-toolbar { display:flex; align-items:center; gap:6px; padding:6px 16px; background:#fafafa; border-bottom:1px solid #e0e0e0; flex-wrap:wrap; }
.diag-toolbar span { font-size:12px; color:#666; }
.tb-btn { padding:4px 10px; font-size:12px; border:1px solid #ccc; border-radius:4px; cursor:pointer; background:#fff; }
.tb-btn:hover { background:#f0f0f0; }
.tb-btn.active { background:#1a237e; color:#fff; border-color:#1a237e; }
.tb-btn.danger { color:#c62828; border-color:#ef9a9a; }
.diag-canvas-wrap { flex:1; overflow:auto; background:#f8f8f8; min-height:0; }
.diag-canvas { position:relative; min-width:1100px; }
.svg-layer { position:absolute; top:0; left:0; width:100%; pointer-events:none; z-index:5; }
.lane { position:absolute; left:0; right:0; border-bottom:1px solid #ccc; box-sizing:border-box; }
.lane-label-wrap { position:absolute; left:0; top:0; width:90px; height:100%; display:flex; flex-direction:column; align-items:center; justify-content:center; border-right:1px solid #ccc; gap:4px; padding:4px; }
.lane-label { font-size:11px; font-weight:500; color:#444; text-align:center; cursor:pointer; word-break:break-word; }
.lane-label:hover { color:#1a237e; text-decoration:underline dotted; }
.lane-name-input { width:72px; font-size:11px; border:1px solid #9fa8da; border-radius:3px; padding:2px 4px; text-align:center; }
.lane-del { background:none; border:none; color:#bbb; font-size:14px; cursor:pointer; line-height:1; padding:0; }
.lane-del:hover { color:#c62828; }
.node { position:absolute; cursor:grab; user-select:none; display:flex; align-items:center; justify-content:center; text-align:center; font-size:11px; font-weight:500; z-index:10; }
.node:active { cursor:grabbing; }
.node.selected { outline:2px solid #1a237e; outline-offset:2px; }
.node.connect-source { outline:2px solid #ff9800; outline-offset:2px; }
.node-inicio { width:32px; height:32px; border-radius:50%; background:#333; color:#fff; }
.node-fin { width:32px; height:32px; border-radius:50%; background:#333; border:3px solid #000; }
.node-actividad { width:120px; height:44px; border-radius:8px; background:#fff; border:1.5px solid #1a237e; color:#0d2b8e; padding:4px 8px; word-break:break-word; }
.node-decision { width:56px; height:56px; background:#fff; border:1.5px solid #f57f17; transform:rotate(45deg); }
.decision-label { display:block; transform:rotate(-45deg); font-size:10px; color:#5d4037; }
.label-input { padding:3px 8px; border:1px solid #9fa8da; border-radius:4px; font-size:13px; width:200px; }
.lane-select { padding:3px 6px; border:1px solid #9fa8da; border-radius:4px; font-size:13px; }
.node-drawer { position:fixed; top:56px; right:0; width:380px; height:calc(100vh - 56px); background:#fff; border-left:2px solid #c5cae9; box-shadow:-4px 0 20px rgba(0,0,0,0.12); z-index:500; display:flex; flex-direction:column; animation:slideInRight 0.2s cubic-bezier(0.4,0,0.2,1); }
@keyframes slideInRight { from { transform:translateX(100%); opacity:0; } to { transform:translateX(0); opacity:1; } }
.drawer-overlay { position:fixed; inset:0; z-index:499; background:transparent; }
.drawer-header { display:flex; align-items:center; justify-content:space-between; padding:12px 16px; background:#1a237e; color:#fff; flex-shrink:0; }
.drawer-title { font-size:13px; font-weight:600; }
.drawer-close { background:rgba(255,255,255,0.15); border:1px solid rgba(255,255,255,0.3); color:#fff; width:26px; height:26px; border-radius:50%; cursor:pointer; font-size:13px; display:flex; align-items:center; justify-content:center; transition:background 0.15s; }
.drawer-close:hover { background:rgba(255,255,255,0.3); }
.drawer-body { flex:1; overflow-y:auto; padding:14px 16px; font-size:13px; display:flex; flex-direction:column; gap:12px; }
.node-editor-top { display:flex; flex-direction:column; gap:8px; margin-bottom:12px; }
.formulario-editor { background:#fff; border:1px solid #c5cae9; border-radius:6px; padding:8px; }
.form-editor-header { display:flex; align-items:center; justify-content:space-between; margin-bottom:6px; font-weight:500; font-size:12px; color:#1a237e; }
.btn-add-campo { padding:3px 10px; background:#1a237e; color:#fff; border:none; border-radius:4px; cursor:pointer; font-size:11px; }
.no-campos { font-size:11px; color:#999; font-style:italic; }
.campo-row { display:flex; align-items:center; gap:6px; margin-bottom:4px; flex-wrap:wrap; }
.campo-input { padding:3px 6px; border:1px solid #ddd; border-radius:4px; font-size:12px; width:140px; }
.campo-select { padding:3px 6px; border:1px solid #ddd; border-radius:4px; font-size:12px; }
.campo-req { font-size:11px; display:flex; align-items:center; gap:3px; white-space:nowrap; }
.campo-opciones { padding:3px 6px; border:1px solid #ddd; border-radius:4px; font-size:11px; width:120px; }
.btn-del-campo { background:none; border:none; color:#c62828; font-size:16px; cursor:pointer; padding:0 4px; line-height:1; }
.lane-depto-select { width:72px; font-size:10px; border:1px solid #9fa8da; border-radius:3px; padding:2px; margin-top:2px; }
.lane-depto-badge { font-size:9px; display:block; text-align:center; }
.lane-depto-badge.warn { color:#e65100; font-weight:700; }
.colab-bar { display:flex; align-items:center; gap:8px; margin-left:12px; }
.ws-dot-colab { width:8px; height:8px; border-radius:50%; background:#ccc; flex-shrink:0; }
.ws-dot-colab.online { background:#4caf50; }
.colab-chip { background:rgba(255,255,255,0.2); padding:2px 8px; border-radius:10px; font-size:11px; color:#fff; }
.btn-compartir-diag { padding:5px 14px; background:rgba(255,255,255,0.15); color:#fff; border:1px solid rgba(255,255,255,0.4); border-radius:6px; cursor:pointer; font-size:12px; }
.btn-compartir-diag:hover { background:rgba(255,255,255,0.25); }
.modal-overlay-diag { position:fixed; inset:0; background:rgba(0,0,0,0.55); display:flex; align-items:center; justify-content:center; z-index:2000; }
.modal-compartir-diag { background:#fff; padding:28px; border-radius:12px; width:460px; max-width:95vw; }
.modal-compartir-diag h3 { margin:0 0 18px; color:#1a237e; }
.modo-options { display:flex; flex-direction:column; gap:10px; margin-bottom:16px; }
.modo-opt { display:flex; align-items:center; gap:8px; padding:10px 14px; border:2px solid #e0e0e0; border-radius:8px; cursor:pointer; font-size:0.9rem; }
.modo-opt.selected { border-color:#1a237e; background:#e8eaf6; }
.btn-generar { width:100%; padding:10px; background:#1a237e; color:#fff; border:none; border-radius:6px; cursor:pointer; font-size:0.95rem; }
.btn-generar:disabled { opacity:0.6; cursor:default; }
.link-box-diag { display:flex; gap:8px; margin-bottom:8px; }
.link-input-diag { flex:1; padding:8px; border:1px solid #ddd; border-radius:6px; font-size:0.82rem; background:#f5f5f5; }
.btn-copiar-diag { background:#1a237e; color:#fff; border:none; padding:8px 14px; border-radius:6px; cursor:pointer; font-size:0.85rem; transition:background 0.2s; }
.btn-copiar-diag.copiado { background:#2e7d32; }
.link-hint-diag { font-size:0.8rem; color:#666; margin:4px 0 12px; }
.alert-error-diag { background:#ffebee; color:#c62828; padding:8px; border-radius:6px; margin-bottom:12px; font-size:0.85rem; }
.modal-actions-diag { display:flex; justify-content:flex-end; margin-top:12px; }
.btn-cerrar-diag { background:#e0e0e0; color:#333; border:none; padding:8px 18px; border-radius:6px; cursor:pointer; }
.export-wrap { position:relative; }
.export-btn { background:#fff; border:1px solid #ccc; }
.export-dropdown { position:absolute; top:calc(100% + 4px); left:0; background:#fff; border:1px solid #ddd; border-radius:6px; box-shadow:0 4px 12px rgba(0,0,0,0.12); z-index:100; min-width:110px; overflow:hidden; }
.export-option { display:block; width:100%; padding:8px 14px; font-size:12px; border:none; background:none; cursor:pointer; text-align:left; color:#333; }
.export-option:hover { background:#f5f5f5; }
.ia-btn { background:#e8eaf6; color:#1a237e; border-color:#9fa8da; font-weight:500; }
.ia-btn:hover { background:#c5cae9; }
.ia-panel { background:#e8eaf6; border-bottom:2px solid #c5cae9; padding:12px 16px; flex-shrink:0; }
.ia-panel-header { display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; font-weight:600; font-size:13px; color:#1a237e; }
.ia-close { background:none; border:none; font-size:16px; cursor:pointer; color:#666; line-height:1; padding:0 2px; }
.ia-close:hover { color:#c62828; }
.ia-panel-body { display:flex; flex-direction:column; gap:8px; }
.ia-hint { margin:0; font-size:11px; color:#666; }
.ia-textarea { width:100%; box-sizing:border-box; padding:8px 10px; border:1px solid #9fa8da; border-radius:6px; font-size:12px; font-family:inherit; resize:vertical; background:#fff; }
.ia-textarea:focus { outline:none; border-color:#1a237e; }
.ia-textarea:disabled { opacity:0.6; }
.ia-btn-generar { padding:8px 16px; background:#1a237e; color:#fff; border:none; border-radius:6px; cursor:pointer; font-size:12px; font-weight:500; display:flex; align-items:center; gap:6px; align-self:flex-start; }
.ia-btn-generar:disabled { opacity:0.55; cursor:default; }
.ia-btn-generar:hover:not(:disabled) { background:#283593; }
.ia-spinner { width:12px; height:12px; border:2px solid rgba(255,255,255,0.4); border-top-color:#fff; border-radius:50%; animation:spin 0.7s linear infinite; display:inline-block; }
@keyframes spin { to { transform:rotate(360deg); } }
.ia-success { background:#e8f5e9; color:#2e7d32; padding:6px 10px; border-radius:5px; font-size:11px; }
.ia-error   { background:#ffebee; color:#c62828; padding:6px 10px; border-radius:5px; font-size:11px; }
.ia-modo-selector { display:flex; gap:6px; margin-bottom:6px; }
.ia-modo-btn { flex:1; padding:5px 8px; font-size:11px; font-weight:500; border:1.5px solid #1a237e; border-radius:5px; cursor:pointer; background:#fff; color:#1a237e; transition:background 0.15s, color 0.15s; }
.ia-modo-btn:hover:not(.active) { background:#e8eaf6; }
.ia-modo-btn.active { background:#1a237e; color:#fff; }
.btn-sugerir-ia { padding:3px 8px; background:#e8eaf6; color:#1a237e; border:1px solid #9fa8da; border-radius:4px; cursor:pointer; font-size:11px; font-weight:500; white-space:nowrap; }
.btn-sugerir-ia:hover { background:#c5cae9; }
.ia-sugerir-panel { background:#f3f4fc; border:1px solid #c5cae9; border-radius:5px; padding:8px; margin:6px 0; display:flex; flex-direction:column; gap:6px; }
.ia-sugerir-input { flex:1; padding:4px 8px; border:1px solid #9fa8da; border-radius:4px; font-size:12px; font-family:inherit; }
.ia-sugerir-input:focus { outline:none; border-color:#1a237e; }
.btn-sugerir-ejecutar { padding:4px 10px; background:#1a237e; color:#fff; border:none; border-radius:4px; cursor:pointer; font-size:11px; white-space:nowrap; }
.btn-sugerir-ejecutar:disabled { opacity:0.55; cursor:default; }
.ia-sugerir-error { color:#c62828; font-size:11px; }
.campos-sugeridos-lista { display:flex; flex-direction:column; gap:4px; }
.campos-sugeridos-title { font-size:10px; color:#555; font-style:italic; }
.campo-sugerido-row { display:flex; align-items:center; gap:6px; padding:4px 8px; background:#fff; border:1px solid #c5cae9; border-radius:4px; cursor:pointer; font-size:11px; }
.campo-sugerido-row:hover { background:#e8eaf6; border-color:#1a237e; }
.campo-sug-etiqueta { font-weight:500; color:#1a237e; flex:1; }
.campo-sug-tipo { color:#757575; font-size:10px; background:#ede7f6; padding:1px 5px; border-radius:3px; }
.campo-sug-req { color:#c62828; font-size:10px; font-weight:600; }
.campo-sug-add { margin-left:auto; color:#388e3c; font-weight:500; font-size:10px; }
.docs-actividad-section { background:#fff8e1; border:1px solid #ffe082; border-radius:5px; padding:6px 8px; margin-top:6px; }
.docs-act-header { display:flex; align-items:center; justify-content:space-between; margin-bottom:4px; font-weight:500; font-size:11px; color:#795548; }
.btn-adj-doc { padding:2px 8px; background:#fff3e0; color:#795548; border:1px solid #ffe082; border-radius:4px; cursor:pointer; font-size:11px; }
.btn-adj-doc:hover { background:#ffe082; }
.docs-loading, .no-docs-act { font-size:11px; color:#999; font-style:italic; }
.doc-act-row { display:flex; align-items:center; gap:6px; padding:2px 0; font-size:11px; }
.doc-act-nombre { flex:1; color:#333; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; max-width:160px; }
.btn-doc-dl { color:#1565c0; text-decoration:none; font-size:13px; }
.btn-doc-del { background:none; border:none; color:#c62828; font-size:14px; cursor:pointer; padding:0 2px; line-height:1; }
.btn-privilegios { padding:4px 12px; background:#e8eaf6; color:#1a237e; border:1px solid #c5cae9; border-radius:5px; cursor:pointer; font-size:12px; font-weight:500; white-space:nowrap; }
.btn-privilegios:hover { background:#c5cae9; }
.privilegios-panel { background:#fff; border-bottom:2px solid #c5cae9; padding:12px 16px; flex-shrink:0; box-shadow:0 2px 8px rgba(0,0,0,0.08); }
.priv-header { display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; font-weight:600; font-size:13px; color:#1a237e; }
.priv-close { background:none; border:none; font-size:16px; cursor:pointer; color:#666; }
.priv-close:hover { color:#c62828; }
.priv-body { display:flex; flex-direction:column; gap:8px; }
.priv-row { display:flex; align-items:center; gap:12px; padding:6px 10px; background:#f8f9ff; border-radius:6px; border:1px solid #e8eaf6; }
.priv-label { font-size:12px; font-weight:500; color:#333; min-width:160px; }
.priv-checks { display:flex; gap:16px; }
.priv-check-label { display:flex; align-items:center; gap:5px; font-size:12px; color:#555; cursor:pointer; }
.priv-check-label input { cursor:pointer; }
  `]
})
export class PoliticaDiagramadorComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('svgLayer') svgLayerRef!: ElementRef<SVGElement>;
  @ViewChild('canvas') canvasRef!: ElementRef<HTMLDivElement>;

  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private api = inject(ApiService);
  protected colab = inject(ColaboracionService);
  private cdr = inject(ChangeDetectorRef);
  private nlp = inject(NlpService);
  private docService = inject(DocumentoService);

  readonly LANE_HEIGHT = LANE_HEIGHT;

  isEdit = false;
  isColaborativo = false;
  politicaId: string | null = null;
  nombre = '';
  descripcion = '';
  activa = true;
  privilegios: PrivilegiosPN = {
    verDocumentos: ['ADMIN', 'FUNCIONARIO', 'CLIENTE'],
    subirDocumentos: ['ADMIN', 'FUNCIONARIO'],
    eliminarDocumentos: ['ADMIN'],
    aprobar: ['ADMIN'],
  };
  mostrarPrivilegios = signal(false);
  readonly rolesDisponibles = ['ADMIN', 'FUNCIONARIO', 'CLIENTE'];
  readonly permisosConfig = [
    { key: 'verDocumentos',      label: '👁 Ver documentos' },
    { key: 'subirDocumentos',    label: '📤 Subir documentos' },
    { key: 'eliminarDocumentos', label: '🗑 Eliminar documentos' },
    { key: 'aprobar',            label: '✅ Aprobar/Completar' },
  ];
  loading = signal(false);
  error = signal('');
  departamentos = signal<{id:string, nombre:string}[]>([]);
  colaboradoresActivos = signal<string[]>([]);
  private sub?: any;

  mostrarModalCompartir = signal(false);
  modoCompartir = 'READONLY';
  linkGenerado = signal('');
  linkCopiado = signal(false);
  errorCompartir = signal('');
  compartirLoading = signal(false);

  lanes: DiagramLane[] = this.defaultLanes();
  nodes: DiagramNode[] = [];
  connections: DiagramConnection[] = [];
  selected: DiagramNode | null = null;
  connectMode = false;
  connectFrom: DiagramNode | null = null;
  editingLaneId: string | null = null;
  private nodeCounter = 0;
  private laneCounter = 3;

  getLaneDimensions(): { top: number; height: number }[] {
    const dims: { top: number; height: number }[] = [];
    let top = 0;
    for (const lane of this.lanes) {
      const inLane = this.nodes.filter(n => n.lane === lane.id);
      let height = LANE_HEIGHT;
      if (inLane.length > 0) {
        const maxBottom = Math.max(...inLane.map(n => n.y + this.getNodeH(n)));
        height = Math.max(LANE_HEIGHT, maxBottom - top + 40);
      }
      dims.push({ top, height });
      top += height;
    }
    return dims;
  }

  canvasHeight(): number {
    const dims = this.getLaneDimensions();
    return dims.reduce((sum, d) => sum + d.height, 0) || this.lanes.length * LANE_HEIGHT;
  }

  canvasWidth(): number {
    if (this.nodes.length === 0) return 1100;
    const maxX = Math.max(...this.nodes.map(n => n.x + this.getNodeW(n)));
    return Math.max(1100, maxX + 300);
  }

  defaultLanes(): DiagramLane[] {
    return [
      { id: 'lane0', nombre: 'Cliente', color: LANE_COLORS[0] },
      { id: 'lane1', nombre: 'Funcionario', color: LANE_COLORS[1] },
      { id: 'lane2', nombre: 'Administrador', color: LANE_COLORS[2] },
    ];
  }

  getLaneY(laneId: string): number {
    const idx = this.lanes.findIndex(l => l.id === laneId);
    if (idx < 0) return 0;
    return this.getLaneDimensions()[idx]?.top ?? 0;
  }

  getLaneFromY(y: number): string {
    const dims = this.getLaneDimensions();
    for (let i = 0; i < this.lanes.length; i++) {
      if (y < dims[i].top + dims[i].height) return this.lanes[i].id;
    }
    return this.lanes[this.lanes.length - 1]?.id ?? this.lanes[0].id;
  }

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit = true;
      this.politicaId = id;
      this.api.get<any>(`/politicas/${id}`).subscribe({
        next: p => {
          this.nombre = p.nombre;
          this.descripcion = p.descripcion || '';
          this.activa = p.activa;
          if (p.privilegios) { this.privilegios = p.privilegios; }
          if (p.diagramJson) {
            try {
              const data: DiagramData = JSON.parse(p.diagramJson);
              this.lanes = data.lanes?.length ? data.lanes : this.defaultLanes();
              this.lanes = this.lanes.map(l => ({ departamentoId: '', ...l }));
              this.laneCounter = this.lanes.length;
              this.nodes = data.nodes || [];
              this.connections = data.connections || [];
              this.nodeCounter = Math.max(...this.nodes.map(n => parseInt(n.id.replace('n','')) || 0), 0);
              if ((data as any).privilegios) { this.privilegios = (data as any).privilegios; }
              setTimeout(() => this.renderConnections(), 100);
            } catch {
              this.initDefaultDiagram();
            }
          } else {
            this.initDefaultDiagram();
          }

          const modo = this.route.snapshot.queryParamMap.get('modo')
            ?? (this.route.snapshot.url[0]?.path === 'colaborar' ? 'COLABORATIVO' : 'READONLY');

          if (modo === 'COLABORATIVO') {
            this.isColaborativo = true;
            this.colab.conectar(this.politicaId!);
            this.sub = this.colab.cambios$.subscribe(msg => {
              if (msg.autor && msg.autor === this.colab.username) return;

              if (msg.lanes) this.lanes = msg.lanes;

              if (msg.nodes) {
                const remoteNodes: DiagramNode[] = msg.nodes;
                remoteNodes.forEach((remoteNode: DiagramNode) => {
                  const local = this.nodes.find(n => n.id === remoteNode.id);
                  if (local) {
                    local.x = remoteNode.x;
                    local.y = remoteNode.y;
                    local.label = remoteNode.label;
                    local.lane = remoteNode.lane;
                    local.type = remoteNode.type;
                  } else {
                    this.nodes.push(remoteNode);
                  }
                });
                this.nodes = this.nodes.filter(n =>
                  remoteNodes.some((r: DiagramNode) => r.id === n.id)
                );
              }

              if (msg.connections) this.connections = msg.connections;

              this.renderConnections();
              this.cdr.detectChanges();
            });
          }
        }
      });
    } else {
      this.initDefaultDiagram();
    }
    this.api.get<any[]>('/departamentos').subscribe({
      next: d => this.departamentos.set(d.filter((x:any) => x.activo)),
      error: () => {}
    });
  }

  ngAfterViewInit() {
    setTimeout(() => this.renderConnections(), 200);
  }

  initDefaultDiagram() {
    this.lanes = this.defaultLanes();
    this.laneCounter = 3;
    this.addNodeAt('inicio', 110, 20, 'lane0', '');
    this.addNodeAt('actividad', 220, 18, 'lane0', 'Solicitar tramite');
    this.addNodeAt('actividad', 360, LANE_HEIGHT + 20, 'lane1', 'Revisar solicitud');
    this.addNodeAt('fin', 700, LANE_HEIGHT * 2 + 20, 'lane2', '');
    this.connections = [
      { from: this.nodes[0].id, to: this.nodes[1].id },
      { from: this.nodes[1].id, to: this.nodes[2].id },
      { from: this.nodes[2].id, to: this.nodes[3].id },
    ];
    setTimeout(() => this.renderConnections(), 100);
  }

  addNodeAt(type: DiagramNode['type'], x: number, y: number, lane: string, label: string): DiagramNode {
    this.nodeCounter++;
    const node: DiagramNode = { id: 'n' + this.nodeCounter, type, label, x, y, lane };
    if (type === 'decision') node.opciones = ['Sí', 'No'];
    this.nodes.push(node);
    return node;
  }

  addNode(type: DiagramNode['type']) {
    const defaultLane = this.lanes[1]?.id ?? this.lanes[0].id;
    const y = this.getLaneY(defaultLane) + 50;
    const x = 100 + this.nodes.length * 15;
    const label = type === 'actividad' ? 'Actividad ' + (this.nodeCounter + 1) : (type === 'decision' ? '?' : '');
    this.addNodeAt(type, x, y, defaultLane, label);
    setTimeout(() => this.renderConnections(), 50);
    if (this.isColaborativo) {
      setTimeout(() => this.colab.publicar(this.politicaId!, { lanes: this.lanes, nodes: this.nodes, connections: this.connections, autor: this.colab.username }), 100);
    }
  }

  addLane() {
    const colorIdx = this.laneCounter % LANE_COLORS.length;
    this.lanes = [...this.lanes, {
      id: 'lane' + this.laneCounter,
      nombre: 'Carril ' + (this.laneCounter + 1),
      color: LANE_COLORS[colorIdx],
    }];
    this.laneCounter++;
    setTimeout(() => this.renderConnections(), 50);
  }

  deleteLane(lane: DiagramLane) {
    if (this.lanes.length <= 1) return;
    const fallbackId = this.lanes.find(l => l.id !== lane.id)!.id;
    this.nodes = this.nodes.map(n => n.lane === lane.id ? { ...n, lane: fallbackId, y: this.getLaneY(fallbackId) + 50 } : n);
    this.lanes = this.lanes.filter(l => l.id !== lane.id);
    setTimeout(() => this.renderConnections(), 50);
  }

  startEditLane(laneId: string) {
    this.editingLaneId = laneId;
  }

  onNodeMouseDown(e: MouseEvent, node: DiagramNode) {
    if (this.connectMode) return;
    e.preventDefault();
    e.stopPropagation();
    const startX = e.clientX - node.x;
    const startY = e.clientY - node.y;
    let stableTop = 0;
    const stableDims: { id: string; top: number; height: number }[] = [];
    for (const lane of this.lanes) {
      const count = this.nodes.filter(n => n.id !== node.id && n.lane === lane.id).length;
      const height = Math.max(LANE_HEIGHT, count * 60 + 40);
      stableDims.push({ id: lane.id, top: stableTop, height });
      stableTop += height;
    }
    const getStableLaneFromY = (y: number): string => {
      for (const dim of stableDims) {
        if (y < dim.top + dim.height) return dim.id;
      }
      return stableDims[stableDims.length - 1].id;
    };
    let lastBroadcast = 0;
    const onMove = (ev: MouseEvent) => {
      node.x = ev.clientX - startX;
      node.y = ev.clientY - startY;
      node.lane = getStableLaneFromY(node.y);
      this.renderConnections();
      const now = Date.now();
      if (this.isColaborativo && now - lastBroadcast > 16) {
        lastBroadcast = now;
        this.colab.publicar(this.politicaId!, {
          lanes: this.lanes,
          nodes: this.nodes,
          connections: this.connections,
          autor: this.colab.username
        });
      }
    };
    const onUp = () => {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseup', onUp);
      this.renderConnections();
    };
    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseup', onUp);
  }

  onNodeClick(e: MouseEvent, node: DiagramNode) {
    e.stopPropagation();
    if (this.connectMode) {
      if (!this.connectFrom) {
        this.connectFrom = node;
      } else if (this.connectFrom.id !== node.id) {
        this.connections.push({ from: this.connectFrom.id, to: node.id });
        this.connectFrom = null;
        this.connectMode = false;
        this.renderConnections();
        if (this.isColaborativo) {
          this.colab.publicar(this.politicaId!, { lanes: this.lanes, nodes: this.nodes, connections: this.connections, autor: this.colab.username });
        }
      }
      return;
    }
    this.selected = node;
    if (node.type === 'actividad') {
      this.cargarDocsActividad(node.id);
    } else {
      this.docsActividad.set([]);
    }
  }

  onCanvasClick(e: MouseEvent) {
    this.selected = null;
    this.docsActividad.set([]);
    if (this.connectMode && this.connectFrom) this.connectFrom = null;
  }

  onDrawerOverlayClick(e: MouseEvent) {
    this.selected = null;
    this.docsActividad.set([]);
  }

  moveNodeToLane(node: DiagramNode) {
    node.y = this.getLaneY(node.lane) + 50;
    this.renderConnections();
  }

  toggleConnect() {
    this.connectMode = !this.connectMode;
    this.connectFrom = null;
  }

  deleteSelected() {
    if (!this.selected) return;
    this.connections = this.connections.filter(c => c.from !== this.selected!.id && c.to !== this.selected!.id);
    this.nodes = this.nodes.filter(n => n.id !== this.selected!.id);
    this.selected = null;
    this.renderConnections();
    if (this.isColaborativo) {
      this.colab.publicar(this.politicaId!, { lanes: this.lanes, nodes: this.nodes, connections: this.connections, autor: this.colab.username });
    }
  }

  onLabelChange(): void {
    this.renderConnections();
    if (this.isColaborativo) {
      this.colab.publicar(this.politicaId!, {
        lanes: this.lanes,
        nodes: this.nodes,
        connections: this.connections,
        autor: this.colab.username
      });
    }
  }

  getActividades(): DiagramNode[] {
    return this.nodes.filter(n => n.type === 'actividad' || n.type === 'decision');
  }

  getFormulario(): CampoFormulario[] {
    if (!this.selected) return [];
    if (!this.selected.formulario) this.selected.formulario = [];
    return this.selected.formulario;
  }

  addCampo(): void {
    if (!this.selected) return;
    if (!this.selected.formulario) this.selected.formulario = [];
    const newId = 'campo_' + Date.now();
    this.selected.formulario.push({
      id: newId, etiqueta: 'Nuevo campo',
      tipo: 'TEXT', requerido: false
    });
  }

  removeCampo(index: number): void {
    if (!this.selected?.formulario) return;
    this.selected.formulario.splice(index, 1);
  }

  updateCampoOpciones(campo: CampoFormulario, value: string): void {
    campo.opciones = value.split(',').map(s => s.trim()).filter(Boolean);
  }

  getOpciones(): string[] {
    if (!this.selected) return [];
    if (!this.selected.opciones) this.selected.opciones = ['Sí', 'No'];
    return this.selected.opciones;
  }

  addOpcion(): void {
    if (!this.selected) return;
    if (!this.selected.opciones) this.selected.opciones = ['Sí', 'No'];
    this.selected.opciones.push('Nueva opción');
  }

  removeOpcion(index: number): void {
    if (!this.selected?.opciones) return;
    this.selected.opciones.splice(index, 1);
  }

  renderConnections() {
    const svg = this.svgLayerRef?.nativeElement;
    if (!svg) return;
    svg.innerHTML = '<defs><marker id="arr" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0, 8 3, 0 6" fill="#1a237e"/></marker></defs>';
    this.connections.forEach(c => {
      const fn = this.nodes.find(n => n.id === c.from);
      const tn = this.nodes.find(n => n.id === c.to);
      if (!fn || !tn) return;
      const x1 = fn.x + this.getNodeW(fn) / 2, y1 = fn.y + this.getNodeH(fn) / 2;
      const x2 = tn.x + this.getNodeW(tn) / 2, y2 = tn.y + this.getNodeH(tn) / 2;
      const mx = (x1 + x2) / 2;
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', `M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}`);
      path.setAttribute('stroke', '#1a237e');
      path.setAttribute('stroke-width', '1.5');
      path.setAttribute('fill', 'none');
      path.setAttribute('marker-end', 'url(#arr)');
      svg.appendChild(path);
    });
  }

  getNodeW(n: DiagramNode): number {
    if (n.type === 'actividad') return 120;
    if (n.type === 'decision') return 56;
    return 32;
  }

  getNodeH(n: DiagramNode): number {
    if (n.type === 'actividad') return 44;
    if (n.type === 'decision') return 56;
    return 32;
  }

  guardar() {
    if (!this.nombre.trim()) { this.error.set('Ingresa un nombre'); return; }
    this.loading.set(true);
    this.error.set('');
    const actividades = this.getActividades();
    const pasos = actividades.map((n, i) => {
      const lane = this.lanes.find(l => l.id === n.lane);
      return {
        orden: i + 1,
        nombre: n.label || 'Paso ' + (i + 1),
        descripcion: n.label || '',
        rolRequerido: lane?.nombre ?? n.lane,
        departamentoId: lane?.departamentoId ?? null,
        nombreDepartamento: lane?.nombre ?? null,
        obligatorio: true,
        formulario: n.formulario ?? [],
      };
    });
    const body = {
      nombre: this.nombre,
      descripcion: this.descripcion,
      activa: this.activa,
      pasos,
      diagramJson: JSON.stringify({ lanes: this.lanes, nodes: this.nodes, connections: this.connections, privilegios: this.privilegios }),
    };
    const req = this.isEdit
      ? this.api.put<Politica>(`/politicas/${this.politicaId}`, body)
      : this.api.post<Politica>('/politicas', body);
    req.subscribe({
      next: saved => {
        if (this.isColaborativo && this.politicaId) {
          this.colab.publicar(this.politicaId, {
            lanes: this.lanes, nodes: this.nodes, connections: this.connections
          });
        }
        this.router.navigate(['/politicas']);
      },
      error: err => { this.error.set(err.error?.mensaje ?? 'Error al guardar'); this.loading.set(false); }
    });
  }

  abrirModalCompartir(): void {
    this.linkGenerado.set('');
    this.linkCopiado.set(false);
    this.errorCompartir.set('');
    this.modoCompartir = 'READONLY';
    this.mostrarModalCompartir.set(true);
  }

  generarLink(): void {
    if (!this.politicaId) return;
    this.compartirLoading.set(true);
    this.errorCompartir.set('');
    this.api.post<any>(`/politicas/${this.politicaId}/compartir`,
      { modo: this.modoCompartir }).subscribe({
      next: res => {
        const base = window.location.origin;
        if (this.modoCompartir === 'COLABORATIVO') {
          this.linkGenerado.set(`${base}/politicas/colaborar/${this.politicaId}`);
        } else {
          this.linkGenerado.set(`${base}/politicas/compartido/${res.token}`);
        }
        this.compartirLoading.set(false);
      },
      error: () => {
        this.errorCompartir.set('Error al generar link');
        this.compartirLoading.set(false);
      }
    });
  }

  copiarLink(): void {
    navigator.clipboard.writeText(this.linkGenerado()).then(() => {
      this.linkCopiado.set(true);
      setTimeout(() => this.linkCopiado.set(false), 2000);
    });
  }

  exportando = signal(false);
  exportMenuOpen = signal(false);

  async exportarPNG() {
    this.exportMenuOpen.set(false);
    this.exportando.set(true);
    try {
      const canvas = await html2canvas(this.canvasRef.nativeElement, {
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#f8f8f8',
        scale: 2,
      });
      const link = document.createElement('a');
      link.download = `${this.nombre || 'diagrama'}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } finally {
      this.exportando.set(false);
    }
  }

  async exportarPDF() {
    this.exportMenuOpen.set(false);
    this.exportando.set(true);
    try {
      const canvas = await html2canvas(this.canvasRef.nativeElement, {
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#f8f8f8',
        scale: 2,
      });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({ orientation: 'landscape', unit: 'px', compress: true });
      const pageW = pdf.internal.pageSize.getWidth();
      const pageH = pdf.internal.pageSize.getHeight();
      const ratio = Math.min(pageW / canvas.width, pageH / canvas.height);
      const imgW = canvas.width * ratio;
      const imgH = canvas.height * ratio;
      const offsetX = (pageW - imgW) / 2;
      const offsetY = (pageH - imgH) / 2;
      pdf.addImage(imgData, 'PNG', offsetX, offsetY, imgW, imgH);
      pdf.save(`${this.nombre || 'diagrama'}.pdf`);
    } finally {
      this.exportando.set(false);
    }
  }

  mostrarPanelIA = signal(false);
  consultaIA = '';
  cargandoIA = signal(false);
  iaExito = signal(false);
  iaError = signal('');
  departamentosDisponibles = signal<string[]>([]);
  modoIA = signal<'generar' | 'editar'>('generar');

  mostrarSugerirCamposIA = signal(false);
  descripcionCamposIA = '';
  cargandoCamposIA = signal(false);
  camposSugeridos = signal<CampoSugerido[]>([]);
  errorSugerirCamposIA = signal('');

  docsActividad = signal<Documento[]>([]);
  cargandoDocs = signal(false);

  abrirPanelIA(): void {
    this.mostrarPanelIA.update(v => !v);
    this.iaExito.set(false);
    this.iaError.set('');
    const nombres = this.departamentos().map(d => d.nombre);
    if (nombres.length > 0) {
      this.departamentosDisponibles.set(nombres);
    } else {
      this.api.get<any[]>('/departamentos').subscribe({
        next: d => this.departamentosDisponibles.set(
          d.filter((x: any) => x.activo).map((x: any) => x.nombre)
        ),
        error: () => {}
      });
    }
  }

  enviarConsultaIA(): void {
    if (!this.consultaIA.trim()) return;

    const esGenerar = this.modoIA() === 'generar';

    if (esGenerar && !confirm('¿Generar diagrama con IA? Esto reemplazará el diagrama actual.')) return;

    this.cargandoIA.set(true);
    this.iaExito.set(false);
    this.iaError.set('');

    let contexto: string;
    if (esGenerar) {
      contexto = `Usa EXACTAMENTE estos nombres para los swimlanes (son los departamentos reales del sistema): ${this.departamentosDisponibles().join(', ')}. Agrega también un swimlane "Cliente" para el solicitante. No uses otros nombres de swimlanes.`;
    } else {
      const diagramaActual = JSON.stringify({
        lanes: this.lanes,
        nodes: this.nodes.map(n => ({
          id: n.id, type: n.type, label: n.label,
          lane: n.lane, orden: this.nodes.indexOf(n) + 1
        })),
        connections: this.connections
      });
      contexto = `
DIAGRAMA ACTUAL (modifícalo según la instrucción del usuario):
${diagramaActual}

Departamentos disponibles: ${this.departamentosDisponibles().join(', ')}

INSTRUCCIONES:
- Devuelve el diagrama COMPLETO modificado, no solo los cambios
- Mantén los nodos existentes que no deban cambiar
- Puedes agregar, eliminar o modificar nodos según la instrucción
- Usa EXACTAMENTE los mismos nombres de swimlanes del diagrama actual
- Responde SOLO con el JSON válido, sin texto adicional
      `.trim();
    }

    this.api.consultarIA(this.consultaIA, contexto).subscribe({
      next: (res: any) => {
        const elementos: any[] = res.elementos ?? res.elements ?? [];
        const tipoMap: Record<string, DiagramNode['type']> = {
          inicio: 'inicio', accion: 'actividad', actividad: 'actividad',
          decision: 'decision', fin: 'fin'
        };

        this.nodes = [];
        this.lanes = [];
        this.connections = [];
        this.nodeCounter = 0;
        this.laneCounter = 0;

        const generatedIds: string[] = [];

        elementos.forEach((el: any) => {
          const type = tipoMap[el.tipo] ?? 'actividad';
          const carrilNombre: string = el.carril ?? el.lane ?? el.swimlane ?? 'Funcionario';
          let laneIndex = this.lanes.findIndex(l => l.nombre === carrilNombre);
          if (laneIndex === -1) {
            const colorIdx = this.laneCounter % LANE_COLORS.length;
            this.lanes = [...this.lanes, { id: 'lane' + this.laneCounter, nombre: carrilNombre, color: LANE_COLORS[colorIdx] }];
            this.laneCounter++;
            laneIndex = this.lanes.length - 1;
          }
          const lane = this.lanes[laneIndex];
          const orden: number = el.orden ?? (generatedIds.length + 1);
          const x = 250 + (orden - 1) * 220;
          const y = laneIndex * LANE_HEIGHT + LANE_HEIGHT / 2 - 20;
          const label: string = el.nombre ?? el.label ?? '';
          const node = this.addNodeAt(type, x, y, lane.id, label);
          generatedIds.push(node.id);
        });

        for (let i = 0; i < generatedIds.length - 1; i++) {
          this.connections.push({ from: generatedIds[i], to: generatedIds[i + 1] });
        }

        setTimeout(() => this.renderConnections(), 50);
        this.iaExito.set(true);
        this.consultaIA = '';
        this.cargandoIA.set(false);
        setTimeout(() => {
          this.mostrarPanelIA.set(false);
          this.iaExito.set(false);
        }, 1500);
      },
      error: (err: any) => {
        this.iaError.set(err?.error?.detail ?? err?.message ?? 'Error al consultar la IA');
        this.cargandoIA.set(false);
      }
    });
  }

  toggleSugerirCamposIA(): void {
    this.mostrarSugerirCamposIA.update(v => !v);
    this.camposSugeridos.set([]);
    this.errorSugerirCamposIA.set('');
    this.descripcionCamposIA = '';
  }

  ejecutarSugerirCamposIA(): void {
    if (!this.descripcionCamposIA.trim()) return;
    this.cargandoCamposIA.set(true);
    this.errorSugerirCamposIA.set('');
    this.camposSugeridos.set([]);
    this.nlp.sugerirFormulario(this.descripcionCamposIA).subscribe({
      next: res => {
        this.camposSugeridos.set(res.campos ?? []);
        this.cargandoCamposIA.set(false);
      },
      error: err => {
        this.errorSugerirCamposIA.set(err?.error?.detail ?? err?.message ?? 'Error al consultar IA');
        this.cargandoCamposIA.set(false);
      }
    });
  }

  agregarCampoSugerido(cs: CampoSugerido): void {
    if (!this.selected) return;
    if (!this.selected.formulario) this.selected.formulario = [];
    const tipoMap: Record<string, CampoFormulario['tipo']> = {
      text: 'TEXT', textarea: 'TEXTAREA', number: 'NUMBER',
      date: 'DATE', select: 'SELECT', checkbox: 'CHECKBOX', file: 'FILE',
    };
    const tipo: CampoFormulario['tipo'] = tipoMap[cs.tipo?.toLowerCase()] ?? (cs.tipo?.toUpperCase() as CampoFormulario['tipo']) ?? 'TEXT';
    this.selected.formulario.push({
      id: 'campo_' + Date.now() + '_' + Math.floor(Math.random() * 1000),
      etiqueta: cs.etiqueta,
      tipo,
      requerido: cs.requerido,
    });
  }

  onCamposSugeridosAudio(campos: CampoSugerido[]): void {
    campos.forEach(cs => this.agregarCampoSugerido(cs));
  }

  cargarDocsActividad(id: string): void {
    this.cargandoDocs.set(true);
    this.docsActividad.set([]);
    if (id) {
      this.docService.getByActividad(id).subscribe({
        next: docs => { this.docsActividad.set(docs); this.cargandoDocs.set(false); },
        error: () => { this.docsActividad.set([]); this.cargandoDocs.set(false); }
      });
    } else {
      this.docsActividad.set([]);
      this.cargandoDocs.set(false);
    }
  }

  subirDocActividad(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file || !this.selected) return;
    const id = this.selected.id;
    this.cargandoDocs.set(true);
    this.docService.upload(file, this.politicaId ?? undefined, undefined, this.selected?.id ?? undefined).subscribe({
      next: doc => { this.docsActividad.update(docs => [...docs, doc]); this.cargandoDocs.set(false); },
      error: () => this.cargandoDocs.set(false),
    });
    (event.target as HTMLInputElement).value = '';
  }

  eliminarDocActividad(docId: string): void {
    this.docService.eliminar(docId).subscribe({
      next: () => this.docsActividad.update(docs => docs.filter(d => d.id !== docId)),
      error: () => {},
    });
  }

  tienePrivilegio(key: string, rol: string): boolean {
    return (this.privilegios as any)[key]?.includes(rol) ?? false;
  }

  togglePrivilegio(key: string, rol: string, checked: boolean): void {
    const lista: string[] = [...((this.privilegios as any)[key] ?? [])];
    if (checked && !lista.includes(rol)) lista.push(rol);
    else if (!checked) lista.splice(lista.indexOf(rol), 1);
    this.privilegios = { ...this.privilegios, [key]: lista };
  }

  ngOnDestroy() {
    this.sub?.unsubscribe();
    if (this.isColaborativo) this.colab.desconectar();
  }
}
```

## File: src/app/features/politicas/politica-form/politica-form.component.css
```css
.page { padding: 2rem; }
.page-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; }
.page-header h1 { margin: 0; color: #1a237e; }
.btn-back { color: #616161; text-decoration: none; font-size: 0.9rem; }
.form-card { background: #fff; padding: 2rem; border-radius: 8px; box-shadow: 0 1px 6px rgba(0,0,0,0.1); max-width: 640px; }
.form-group { margin-bottom: 1rem; }
.form-group label { display: block; margin-bottom: 4px; font-size: 0.875rem; color: #424242; font-weight: 500; }
.form-group input, .form-group textarea { width: 100%; padding: 0.5rem 0.75rem; border: 1px solid #bdbdbd; border-radius: 4px; font-size: 0.9rem; box-sizing: border-box; }
.form-group input:focus, .form-group textarea:focus { outline: none; border-color: #3949ab; }
.form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
.checkbox-group { display: flex; align-items: center; gap: 0.5rem; }
.checkbox-group input { width: auto; }
.form-actions { margin-top: 1.5rem; }
.btn-primary { background: #1a237e; color: #fff; border: none; padding: 0.65rem 2rem; border-radius: 4px; font-size: 1rem; cursor: pointer; }
.btn-primary:hover:not(:disabled) { background: #283593; }
.btn-primary:disabled { opacity: 0.6; cursor: not-allowed; }
.error-msg { color: #c62828; font-size: 0.85rem; }
```

## File: src/app/features/politicas/politica-form/politica-form.component.html
```html
<div class="page">
  <div class="page-header">
    <h1>{{ isEdit ? 'Editar' : 'Nueva' }} Política</h1>
    <a routerLink="/politicas" class="btn-back">← Volver</a>
  </div>

  <form class="form-card" (ngSubmit)="submit()" #f="ngForm">
    <div class="form-group">
      <label>Nombre</label>
      <input type="text" [(ngModel)]="nombre" name="nombre" required />
    </div>
    <div class="form-group">
      <label>Descripción</label>
      <textarea [(ngModel)]="descripcion" name="descripcion" rows="3" required></textarea>
    </div>

    <div class="form-group checkbox-group">
      <input type="checkbox" [(ngModel)]="activa" name="activa" id="activa" />
      <label for="activa">Política activa</label>
    </div>
    @if (error()) {
      <p class="error-msg">{{ error() }}</p>
    }
    <div class="form-actions">
      <button type="submit" class="btn-primary" [disabled]="loading()">
        {{ loading() ? 'Guardando...' : (isEdit ? 'Actualizar' : 'Crear Política') }}
      </button>
    </div>
  </form>
</div>
```

## File: src/app/features/politicas/politica-form/politica-form.component.ts
```typescript
import { Component, inject, signal, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { ApiService } from '../../../core/services/api.service';
import { Politica } from '../../../shared/models';

@Component({
  selector: 'app-politica-form',
  imports: [FormsModule, RouterLink],
  templateUrl: './politica-form.component.html',
  styleUrl: './politica-form.component.css'
})
export class PoliticaFormComponent implements OnInit {
  private api = inject(ApiService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  isEdit = false;
  politicaId: string | null = null;
  loading = signal(false);
  error = signal('');

  nombre = '';
  descripcion = '';
  activa = true;

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit = true;
      this.politicaId = id;
      this.api.get<Politica>(`/politicas/${id}`).subscribe({
        next: p => { this.nombre = p.nombre; this.descripcion = p.descripcion; this.activa = p.activa; }
      });
    }
  }

  submit() {
    this.loading.set(true);
    this.error.set('');
    const body = { nombre: this.nombre, descripcion: this.descripcion, activa: this.activa };
    const req = this.isEdit
      ? this.api.put<Politica>(`/politicas/${this.politicaId}`, body)
      : this.api.post<Politica>('/politicas', body);

    req.subscribe({
      next: () => this.router.navigate(['/politicas']),
      error: err => { this.error.set(err.error?.mensaje ?? 'Error al guardar'); this.loading.set(false); }
    });
  }
}
```

## File: src/app/features/politicas/politica-ver/politica-ver.component.ts
```typescript
import { Component, OnInit, OnDestroy, AfterViewInit, signal, inject, ElementRef, ViewChild } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ColaboracionService } from '../../../core/services/colaboracion.service';
import { Subscription } from 'rxjs';

interface DiagramNode { id: string; type: string; label: string; x: number; y: number; lane: string; }
interface DiagramConnection { from: string; to: string; }
interface DiagramLane { id: string; nombre: string; color: string; departamentoId?: string; }
interface DiagramData { lanes: DiagramLane[]; nodes: DiagramNode[]; connections: DiagramConnection[]; }

const LANE_HEIGHT = 160;

@Component({
  selector: 'app-politica-ver',
  standalone: true,
  imports: [RouterLink],
  template: `
<div class="ver-page">
  <div class="ver-header">
    <a routerLink="/politicas" class="btn-back">← Volver a Políticas</a>
    <div class="ver-title">
      <h1>{{ nombre() }}</h1>
      @if (descripcion()) { <span class="ver-desc">{{ descripcion() }}</span> }
    </div>
    <div class="ws-status">
      <span class="dot" [class.online]="colab.connected()"></span>
      {{ colab.connected() ? 'Colaboración activa' : 'Solo lectura' }}
    </div>
  </div>
  @if (error()) { <div class="error-bar">{{ error() }}</div> }
  @if (loading()) {
    <p class="loading-msg">Cargando diagrama...</p>
  } @else {
    <div class="canvas-wrap" #canvasWrap>
      <div class="diag-canvas" [style.height.px]="canvasHeight()">
        <svg class="svg-layer" #svgLayer [attr.height]="canvasHeight()"></svg>
        @for (lane of lanes(); track lane.id; let i = $index) {
          <div class="lane"
            [style.top.px]="i * LANE_HEIGHT"
            [style.height.px]="LANE_HEIGHT"
            [style.background]="lane.color">
            <div class="lane-label-wrap">
              <span class="lane-label">{{ lane.nombre }}</span>
            </div>
          </div>
        }
        @for (node of nodes(); track node.id) {
          <div [class]="'node node-' + node.type"
               [style.left.px]="node.x"
               [style.top.px]="node.y">
            @if (node.type === 'decision') {
              <span class="decision-label">{{ node.label || '?' }}</span>
            } @else if (node.type !== 'inicio' && node.type !== 'fin') {
              {{ node.label }}
            }
          </div>
        }
      </div>
    </div>
  }
</div>
  `,
  styles: [`
.ver-page { display:flex; flex-direction:column; height:100vh; overflow:hidden; font-family:var(--font-sans,sans-serif); }
.ver-header { display:flex; align-items:center; gap:12px; padding:10px 16px; background:#1a237e; color:#fff; flex-wrap:wrap; }
.ver-title { flex:1; display:flex; flex-direction:column; gap:2px; }
.ver-title h1 { margin:0; font-size:15px; font-weight:500; color:#fff; }
.ver-desc { font-size:12px; opacity:0.75; }
.btn-back { color:#fff; text-decoration:none; font-size:13px; opacity:0.8; white-space:nowrap; }
.ws-status { display:flex; align-items:center; gap:6px; font-size:0.82rem; opacity:0.85; }
.dot { width:8px; height:8px; border-radius:50%; background:#ccc; }
.dot.online { background:#4caf50; }
.error-bar { background:#ffebee; color:#c62828; padding:6px 16px; font-size:13px; }
.loading-msg { padding:40px; text-align:center; color:#888; }
.canvas-wrap { flex:1; overflow:auto; background:#f8f8f8; }
.diag-canvas { position:relative; width:1100px; }
.svg-layer { position:absolute; top:0; left:0; width:100%; pointer-events:none; z-index:5; }
.lane { position:absolute; left:0; right:0; border-bottom:1px solid #ccc; box-sizing:border-box; }
.lane-label-wrap { position:absolute; left:0; top:0; width:90px; height:100%; display:flex; align-items:center; justify-content:center; border-right:1px solid #ccc; padding:4px; }
.lane-label { font-size:11px; font-weight:500; color:#444; text-align:center; word-break:break-word; }
.node { position:absolute; display:flex; align-items:center; justify-content:center; text-align:center; font-size:11px; font-weight:500; z-index:10; user-select:none; }
.node-inicio { width:32px; height:32px; border-radius:50%; background:#333; color:#fff; }
.node-fin { width:32px; height:32px; border-radius:50%; background:#333; border:3px solid #000; }
.node-actividad { width:120px; height:44px; border-radius:8px; background:#fff; border:1.5px solid #1a237e; color:#0d2b8e; padding:4px 8px; word-break:break-word; }
.node-decision { width:56px; height:56px; background:#fff; border:1.5px solid #f57f17; transform:rotate(45deg); }
.decision-label { display:block; transform:rotate(-45deg); font-size:10px; color:#5d4037; }
  `]
})
export class PoliticaVerComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('svgLayer') svgLayerRef!: ElementRef<SVGElement>;

  private route = inject(ActivatedRoute);
  protected colab = inject(ColaboracionService);

  readonly LANE_HEIGHT = LANE_HEIGHT;

  nombre = signal('');
  descripcion = signal('');
  loading = signal(true);
  error = signal('');
  lanes = signal<DiagramLane[]>([]);
  nodes = signal<DiagramNode[]>([]);
  connections = signal<DiagramConnection[]>([]);

  private politicaId: string | null = null;
  private sub?: Subscription;

  canvasHeight() { return this.lanes().length * LANE_HEIGHT; }

  ngOnInit() {
    const token = this.route.snapshot.paramMap.get('token');
    const id = this.route.snapshot.paramMap.get('id');

    if (token) {
      this.colab.obtenerPorToken(token).subscribe({
        next: p => { this.cargarDiagrama(p); this.conectarColab(p.id); },
        error: () => { this.error.set('Enlace inválido o expirado'); this.loading.set(false); }
      });
    } else if (id) {
      this.politicaId = id;
      this.colab['api'].get<any>(`/politicas/${id}`).subscribe({
        next: p => { this.cargarDiagrama(p); this.conectarColab(id); },
        error: () => { this.error.set('Error al cargar política'); this.loading.set(false); }
      });
    }
  }

  ngAfterViewInit() {
    setTimeout(() => this.renderConnections(), 200);
  }

  ngOnDestroy() {
    this.sub?.unsubscribe();
    this.colab.desconectar();
  }

  private cargarDiagrama(p: any) {
    this.nombre.set(p.nombre);
    this.descripcion.set(p.descripcion || '');
    if (p.diagramJson) {
      try {
        const data: DiagramData = JSON.parse(p.diagramJson);
        this.lanes.set(data.lanes ?? []);
        this.nodes.set(data.nodes ?? []);
        this.connections.set(data.connections ?? []);
      } catch {}
    }
    this.loading.set(false);
    setTimeout(() => this.renderConnections(), 100);
  }

  private conectarColab(id: string) {
    this.politicaId = id;
    this.colab.conectar(id);
    this.sub = this.colab.cambios$.subscribe(data => {
      if (data.lanes) this.lanes.set(data.lanes);
      if (data.nodes) this.nodes.set(data.nodes);
      if (data.connections) this.connections.set(data.connections);
      setTimeout(() => this.renderConnections(), 50);
    });
  }

  private renderConnections() {
    const svg = this.svgLayerRef?.nativeElement;
    if (!svg) return;
    const nodes = this.nodes();
    const getW = (n: DiagramNode) => n.type === 'actividad' ? 120 : n.type === 'decision' ? 56 : 32;
    const getH = (n: DiagramNode) => n.type === 'actividad' ? 44 : n.type === 'decision' ? 56 : 32;
    svg.innerHTML = '<defs><marker id="arr" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0, 8 3, 0 6" fill="#1a237e"/></marker></defs>';
    this.connections().forEach(c => {
      const fn = nodes.find(n => n.id === c.from);
      const tn = nodes.find(n => n.id === c.to);
      if (!fn || !tn) return;
      const x1 = fn.x + getW(fn) / 2, y1 = fn.y + getH(fn) / 2;
      const x2 = tn.x + getW(tn) / 2, y2 = tn.y + getH(tn) / 2;
      const mx = (x1 + x2) / 2;
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', `M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}`);
      path.setAttribute('stroke', '#1a237e');
      path.setAttribute('stroke-width', '1.5');
      path.setAttribute('fill', 'none');
      path.setAttribute('marker-end', 'url(#arr)');
      svg.appendChild(path);
    });
  }
}
```

## File: src/app/features/politicas/politicas-list/politicas-list.component.css
```css
.page { padding: 2rem; }
.page-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; }
.page-header h1 { margin: 0; color: #1a237e; }
.btn-primary { background: #1a237e; color: #fff; padding: 0.5rem 1.25rem; border-radius: 4px; text-decoration: none; font-size: 0.9rem; }
.table { width: 100%; border-collapse: collapse; background: #fff; border-radius: 8px; overflow: hidden; box-shadow: 0 1px 6px rgba(0,0,0,0.1); font-size: 0.9rem; }
.table th { background: #f5f5f5; padding: 0.75rem 1rem; text-align: left; font-weight: 600; color: #616161; }
.table td { padding: 0.75rem 1rem; border-bottom: 1px solid #f0f0f0; }
.badge { padding: 3px 10px; border-radius: 12px; font-size: 0.75rem; font-weight: 600; }
.badge.active { background: #e8f5e9; color: #2e7d32; }
.badge.inactive { background: #ffebee; color: #c62828; }
.actions { display: flex; gap: 0.5rem; flex-wrap: wrap; }
.btn-sm { padding: 3px 10px; border: none; border-radius: 4px; cursor: pointer; font-size: 0.8rem; background: #e8eaf6; color: #1a237e; text-decoration: none; }
.btn-ver { background: #e3f2fd; color: #1565c0; }
.btn-colaborar { background:#e8eaf6; color:#1a237e; border:1px solid #9fa8da; padding:4px 10px; border-radius:5px; cursor:pointer; font-size:0.8rem; text-decoration:none; display:inline-block; }
.btn-toggle { background: #fff3e0; color: #e65100; }
.btn-danger { background: #ffebee; color: #c62828; }
.error-msg { color: #c62828; }
.empty { color: #9e9e9e; }

/* Modal compartir */
.modal-overlay { position:fixed; inset:0; background:rgba(0,0,0,0.5); display:flex; align-items:center; justify-content:center; z-index:1000; padding:16px; }
.modal-compartir { background:#fff; border-radius:12px; width:100%; max-width:480px; box-shadow:0 4px 24px rgba(0,0,0,0.15); }
.modal-header { display:flex; justify-content:space-between; align-items:center; padding:16px 20px 12px; border-bottom:1px solid #eee; }
.modal-header h2 { margin:0; color:#1a237e; font-size:1.1rem; }
.btn-close { background:none; border:none; font-size:1.2rem; cursor:pointer; color:#666; }
.modal-body { padding:16px 20px; }
.modal-footer { padding:12px 20px; border-top:1px solid #eee; display:flex; justify-content:flex-end; }
.compartir-loading { color:#888; font-size:0.9rem; }
.compartir-error { color:#c62828; font-size:0.9rem; }
.compartir-info { font-size:0.9rem; color:#333; margin-bottom:10px; }
.compartir-hint { font-size:0.8rem; color:#888; margin-top:8px; }
.url-row { display:flex; gap:8px; }
.url-input { flex:1; padding:7px 10px; border:1px solid #ddd; border-radius:6px; font-size:0.85rem; color:#333; background:#f9f9f9; }
.btn-copiar { padding:7px 14px; background:#1a237e; color:#fff; border:none; border-radius:6px; cursor:pointer; font-size:0.85rem; white-space:nowrap; }
.btn-copiar.copiado { background:#2e7d32; transform:scale(0.97); transition: all 0.2s; }
.modo-selector { display:flex; gap:16px; margin-bottom:10px; }
.modo-option { display:flex; align-items:center; gap:6px; font-size:0.9rem; cursor:pointer; }
.link-hint { font-size:0.85rem; color:#555; margin:0 0 10px; padding:8px 10px; background:#f5f5f5; border-radius:6px; }
.btn-generar { padding:7px 16px; background:#1a237e; color:#fff; border:none; border-radius:6px; cursor:pointer; font-size:0.875rem; }
.btn-generar:disabled { background:#9fa8da; cursor:not-allowed; }
```

## File: src/app/features/politicas/politicas-list/politicas-list.component.html
```html
<div class="page">
  <div class="page-header">
    <h1>Políticas de Negocio</h1>
    <a routerLink="nueva" class="btn-primary">+ Nueva Política</a>
  </div>

  @if (error()) {
    <p class="error-msg">{{ error() }}</p>
  }

  @if (loading()) {
    <p>Cargando...</p>
  } @else if (politicas().length === 0) {
    <p class="empty">No hay políticas registradas.</p>
  } @else {
    <table class="table">
      <thead>
        <tr>
          <th>Nombre</th><th>Descripción</th><th>Pasos</th><th>Estado</th><th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        @for (p of politicas(); track p.id) {
          <tr>
            <td>{{ p.nombre }}</td>
            <td>{{ p.descripcion }}</td>
            <td>{{ p.pasos?.length ?? 0 }} pasos</td>
            <td>
              <span class="badge" [class.active]="p.activa" [class.inactive]="!p.activa">
                {{ p.activa ? 'Activa' : 'Inactiva' }}
              </span>
            </td>
            <td class="actions">
              <a [routerLink]="['editar', p.id]" class="btn-sm">Editar</a>
              <a [routerLink]="['ver', p.id]" class="btn-sm btn-ver">Ver</a>
              <a [routerLink]="['/politicas/colaborar', p.id]" class="btn-sm btn-colaborar">
                👥 Colaborar
              </a>
              <button class="btn-sm btn-toggle" (click)="toggleActiva(p)">
                {{ p.activa ? 'Desactivar' : 'Activar' }}
              </button>
              <button class="btn-sm btn-danger" (click)="eliminar(p.id)">Eliminar</button>
            </td>
          </tr>
        }
      </tbody>
    </table>
  }
</div>
```

## File: src/app/features/politicas/politicas-list/politicas-list.component.ts
```typescript
import { Component, inject, signal, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../../core/services/api.service';
import { Politica } from '../../../shared/models';

@Component({
  selector: 'app-politicas-list',
  imports: [RouterLink],
  templateUrl: './politicas-list.component.html',
  styleUrl: './politicas-list.component.css',
})
export class PoliticasListComponent implements OnInit {
  private api = inject(ApiService);

  politicas = signal<Politica[]>([]);
  loading = signal(true);
  error = signal('');

  ngOnInit() {
    this.load();
  }

  load() {
    this.loading.set(true);
    this.api.get<Politica[]>('/politicas').subscribe({
      next: (res) => {
        this.politicas.set(res);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Error al cargar políticas');
        this.loading.set(false);
      },
    });
  }

  toggleActiva(p: Politica) {
    const endpoint = p.activa ? `/politicas/${p.id}/desactivar` : `/politicas/${p.id}/activar`;
    this.api.patch<Politica>(endpoint, {}).subscribe({
      next: (updated) => {
        this.politicas.update((list) => list.map((x) => (x.id === updated.id ? updated : x)));
      },
      error: () => this.error.set('Error al cambiar estado'),
    });
  }

  eliminar(id: any) {
    if (!confirm('¿Eliminar esta política?')) return;
    this.api.delete<void>(`/politicas/${id}`).subscribe({
      next: () => this.politicas.update((list) => list.filter((p) => p.id !== id)),
      error: () => this.error.set('Error al eliminar'),
    });
  }
}
```

## File: src/app/features/politicas/politicas.routes.ts
```typescript
import { Routes } from '@angular/router';
import { authGuard, roleGuard } from '../../core/guards/auth.guard';

export const POLITICAS_ROUTES: Routes = [
  {
    path: 'compartido/:token',
    loadComponent: () => import('./politica-ver/politica-ver.component').then(m => m.PoliticaVerComponent)
  },
  {
    path: '',
    canActivate: [authGuard, roleGuard(['ADMIN'])],
    children: [
      {
        path: '',
        loadComponent: () => import('./politicas-list/politicas-list.component').then(m => m.PoliticasListComponent)
      },
      {
        path: 'nueva',
        loadComponent: () => import('./politica-diagramador/politica-diagramador.component').then(m => m.PoliticaDiagramadorComponent)
      },
      {
        path: 'editar/:id',
        loadComponent: () => import('./politica-diagramador/politica-diagramador.component').then(m => m.PoliticaDiagramadorComponent)
      },
      {
        path: 'ver/:id',
        loadComponent: () => import('./politica-ver/politica-ver.component').then(m => m.PoliticaVerComponent)
      },
      {
        path: 'colaborar/:id',
        canActivate: [authGuard, roleGuard(['ADMIN'])],
        loadComponent: () => import('./politica-diagramador/politica-diagramador.component')
          .then(m => m.PoliticaDiagramadorComponent)
      }
    ]
  }
];
```

## File: src/app/features/tramites/tramite-iniciar/tramite-iniciar.component.css
```css
.page { padding: 2rem; }
h1 { color: #1a237e; margin-bottom: 1.5rem; }
.form-card { background: #fff; padding: 2rem; border-radius: 8px; box-shadow: 0 1px 6px rgba(0,0,0,0.1); max-width: 600px; }
.form-group { margin-bottom: 1.25rem; }
.form-group label { display: block; margin-bottom: 4px; font-size: 0.875rem; font-weight: 500; color: #424242; }
.form-group select, .form-group textarea { width: 100%; padding: 0.5rem 0.75rem; border: 1px solid #bdbdbd; border-radius: 4px; font-size: 0.9rem; box-sizing: border-box; }
.form-group select:focus, .form-group textarea:focus { outline: none; border-color: #3949ab; }
.tipo-info { background: #e8eaf6; border-radius: 6px; padding: 1rem; margin-bottom: 1rem; font-size: 0.875rem; color: #424242; }
.tipo-info ul { margin: 0.5rem 0 0 1.25rem; }
.btn-primary { background: #1a237e; color: #fff; border: none; padding: 0.65rem 2rem; border-radius: 4px; font-size: 1rem; cursor: pointer; }
.btn-primary:hover:not(:disabled) { background: #283593; }
.btn-primary:disabled { opacity: 0.6; cursor: not-allowed; }
.error-msg { color: #c62828; font-size: 0.85rem; margin-bottom: 0.75rem; }
.alert-success { background: #e8f5e9; color: #2e7d32; padding: 1.25rem; border-radius: 8px; font-size: 1rem; border-left: 4px solid #388e3c; }
.formulario-section {
  background: #f5f7ff;
  border: 1px solid #c5cae9;
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 16px;
}
.formulario-section h3 {
  margin: 0 0 14px;
  color: #1a237e;
  font-size: 1rem;
}
.req { color: #c62828; margin-left: 3px; }
.check-label {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}
.ia-recomendar-wrap {
  background: #f3f4fc;
  border: 1px solid #c5cae9;
  border-radius: 8px;
  padding: 14px 16px;
  margin-bottom: 1.25rem;
}
.ia-recomendar-header {
  font-size: 0.85rem;
  font-weight: 600;
  color: #1a237e;
  margin-bottom: 10px;
}
.ia-recomendar-body {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.ia-recomendar-body textarea {
  width: 100%;
  padding: 0.5rem 0.75rem;
  border: 1px solid #bdbdbd;
  border-radius: 4px;
  font-size: 0.875rem;
  box-sizing: border-box;
  font-family: inherit;
  resize: vertical;
}
.ia-recomendar-body textarea:focus { outline: none; border-color: #3949ab; }
.ia-recomendar-body textarea:disabled { opacity: 0.6; }
.btn-recomendar {
  align-self: flex-start;
  padding: 0.45rem 1.2rem;
  background: #1a237e;
  color: #fff;
  border: none;
  border-radius: 4px;
  font-size: 0.875rem;
  cursor: pointer;
  font-weight: 500;
}
.btn-recomendar:hover:not(:disabled) { background: #283593; }
.btn-recomendar:disabled { opacity: 0.6; cursor: not-allowed; }
.ia-error-rec { color: #c62828; font-size: 0.82rem; margin: 0; }
.ia-resultado {
  background: #fff;
  border: 2px solid #1a237e;
  border-radius: 8px;
  padding: 12px 14px;
  cursor: pointer;
  transition: box-shadow 0.15s;
}
.ia-resultado:hover { box-shadow: 0 2px 10px rgba(26,35,126,0.15); }
.ia-resultado-nombre { font-size: 0.95rem; font-weight: 600; color: #1a237e; margin-bottom: 4px; }
.ia-resultado-confianza { font-size: 0.85rem; color: #424242; margin-bottom: 4px; }
.ia-resultado-confianza strong { color: #2e7d32; font-size: 1rem; }
.ia-resultado-razon { font-size: 0.82rem; color: #616161; margin-bottom: 8px; font-style: italic; }
.ia-resultado-hint { font-size: 0.78rem; color: #1a237e; font-weight: 500; }
```

## File: src/app/features/tramites/tramite-iniciar/tramite-iniciar.component.html
```html
<div class="page">
  <h1>Iniciar Trámite</h1>

  @if (success()) {
    <div class="alert-success">{{ success() }}</div>
  } @else {
    <div class="form-card">
      <div class="ia-recomendar-wrap">
        <div class="ia-recomendar-header">🤖 ¿No sabes qué tipo de trámite necesitas?</div>
        <div class="ia-recomendar-body">
          <textarea [(ngModel)]="descripcionIA" name="descripcionIA" rows="2"
                    placeholder="Describe brevemente tu trámite y la IA te sugerirá la política correcta..."
                    [disabled]="cargandoRecomendacion()"></textarea>
          <button class="btn-recomendar" (click)="recomendarPoliticaIA()"
                  [disabled]="cargandoRecomendacion() || !descripcionIA.trim()">
            {{ cargandoRecomendacion() ? 'Analizando...' : '¿Qué política necesito?' }}
          </button>
          @if (errorRecomendacion()) {
            <p class="ia-error-rec">{{ errorRecomendacion() }}</p>
          }
          @if (recomendacion()) {
            <div class="ia-resultado" (click)="seleccionarPoliticaRecomendada()">
              <div class="ia-resultado-nombre">{{ recomendacion()!.politica_nombre }}</div>
              <div class="ia-resultado-confianza">
                Confianza: <strong>{{ (recomendacion()!.confianza * 100).toFixed(0) }}%</strong>
              </div>
              <div class="ia-resultado-razon">{{ recomendacion()!.razon }}</div>
              <div class="ia-resultado-hint">👆 Clic para seleccionar esta política</div>
            </div>
          }
        </div>
      </div>

      <div class="form-group">
        <label>Tipo de Trámite *</label>
        <select [(ngModel)]="politicaSeleccionada" (ngModelChange)="onPoliticaChange()" name="politica">
          <option [value]="null" disabled>-- Seleccionar --</option>
          @for (p of politicas(); track p.id) {
            <option [value]="p.id">{{ p.nombre }}</option>
          }
        </select>
      </div>

      @if (politicaSeleccionada) {
        @for (p of politicas(); track p.id) {
          @if (p.id === politicaSeleccionada) {
            <div class="tipo-info">
              <p>{{ p.descripcion }}</p>
              @if (p.pasos?.length) {
                <strong>Pasos del proceso:</strong>
                <ul>
                  @for (paso of p.pasos; track paso.orden) {
                    <li>{{ paso.orden }}. {{ paso.nombre }}</li>
                  }
                </ul>
              }
            </div>
          }
        }
      }

      <div class="form-group">
        <label>Título *</label>
        <input type="text" [(ngModel)]="titulo" name="titulo"
               placeholder="Ej: Instalación de medidor en Av. Principal 123" />
      </div>

      <div class="form-group">
        <label>Descripción / Motivo</label>
        <textarea [(ngModel)]="descripcion" name="descripcion" rows="3"
                  placeholder="Describe el motivo del trámite..."></textarea>
      </div>

      @if (formularioInicial().length > 0) {
        <div class="formulario-section">
          <h3>📋 Datos requeridos</h3>
          @for (campo of formularioInicial(); track campo.id) {
            <div class="form-group">
              <label>
                {{ campo.etiqueta }}
                @if (campo.requerido) { <span class="req">*</span> }
              </label>

              @if (campo.tipo === 'TEXT') {
                <input type="text" [(ngModel)]="datosFormulario[campo.id]"
                       [placeholder]="campo.etiqueta" />
              }
              @if (campo.tipo === 'TEXTAREA') {
                <textarea [(ngModel)]="datosFormulario[campo.id]" rows="3"
                          [placeholder]="campo.etiqueta"></textarea>
              }
              @if (campo.tipo === 'NUMBER') {
                <input type="number" [(ngModel)]="datosFormulario[campo.id]"
                       [placeholder]="campo.etiqueta" />
              }
              @if (campo.tipo === 'DATE') {
                <input type="date" [(ngModel)]="datosFormulario[campo.id]" />
              }
              @if (campo.tipo === 'SELECT') {
                <select [(ngModel)]="datosFormulario[campo.id]">
                  <option value="">-- Seleccionar --</option>
                  @for (op of campo.opciones; track op) {
                    <option [value]="op">{{ op }}</option>
                  }
                </select>
              }
              @if (campo.tipo === 'CHECKBOX') {
                <label class="check-label">
                  <input type="checkbox" [(ngModel)]="datosFormulario[campo.id]" />
                  {{ campo.etiqueta }}
                </label>
              }
              @if (campo.tipo === 'FILE') {
                <input type="file" (change)="datosFormulario[campo.id] = $any($event.target).files[0]?.name" />
              }
            </div>
          }
        </div>
      }

      @if (error()) { <p class="error-msg">{{ error() }}</p> }

      <button class="btn-primary" (click)="submit()" [disabled]="loading()">
        {{ loading() ? 'Enviando...' : 'Iniciar Trámite' }}
      </button>
    </div>
  }
</div>
```

## File: src/app/features/tramites/tramite-iniciar/tramite-iniciar.component.ts
```typescript
import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../../../core/services/api.service';
import { NlpService, RecomendacionPolitica } from '../../../core/services/nlp.service';
import { Politica, Tramite } from '../../../shared/models';

@Component({
  selector: 'app-tramite-iniciar',
  imports: [CommonModule, FormsModule],
  templateUrl: './tramite-iniciar.component.html',
  styleUrl: './tramite-iniciar.component.css',
})
export class TramiteIniciarComponent implements OnInit {
  private api = inject(ApiService);
  private router = inject(Router);
  private nlp = inject(NlpService);

  politicas = signal<Politica[]>([]);
  politicaSeleccionada: string | null = null;
  titulo = '';
  descripcion = '';
  loading = signal(false);
  error = signal('');
  success = signal('');

  formularioInicial = signal<any[]>([]);
  datosFormulario: Record<string, any> = {};

  descripcionIA = '';
  cargandoRecomendacion = signal(false);
  recomendacion = signal<RecomendacionPolitica | null>(null);
  errorRecomendacion = signal('');

  ngOnInit() {
    this.api.get<Politica[]>('/politicas?soloActivas=true').subscribe({
      next: (politicas) => this.politicas.set(politicas),
      error: () => this.error.set('Error al cargar tipos de trámite'),
    });
  }

  onPoliticaChange(): void {
    this.datosFormulario = {};
    const politica = this.politicas().find(p => p.id === this.politicaSeleccionada);
    if (!politica?.pasos) { this.formularioInicial.set([]); return; }
    const pasoConForm = politica.pasos
      .sort((a, b) => a.orden - b.orden)
      .find(p => p.formulario && p.formulario.length > 0);
    this.formularioInicial.set(pasoConForm?.formulario ?? []);
    pasoConForm?.formulario?.forEach(c => {
      this.datosFormulario[c.id] = c.tipo === 'CHECKBOX' ? false : '';
    });
  }

  recomendarPoliticaIA(): void {
    if (!this.descripcionIA.trim()) return;
    this.cargandoRecomendacion.set(true);
    this.errorRecomendacion.set('');
    this.recomendacion.set(null);
    const politicasPayload = this.politicas().map(p => ({
      id: p.id,
      nombre: p.nombre,
      descripcion: p.descripcion ?? '',
    }));
    this.nlp.recomendarPolitica(this.descripcionIA, politicasPayload).subscribe({
      next: res => {
        this.recomendacion.set(res);
        this.cargandoRecomendacion.set(false);
      },
      error: err => {
        this.errorRecomendacion.set(err?.error?.detail ?? err?.message ?? 'Error al consultar IA');
        this.cargandoRecomendacion.set(false);
      }
    });
  }

  seleccionarPoliticaRecomendada(): void {
    const rec = this.recomendacion();
    if (!rec) return;
    this.politicaSeleccionada = rec.politica_id;
    this.onPoliticaChange();
    this.recomendacion.set(null);
  }

  submit() {
    if (!this.politicaSeleccionada) {
      this.error.set('Selecciona un tipo de trámite');
      return;
    }
    if (!this.titulo.trim()) {
      this.error.set('Ingresa un título');
      return;
    }
    this.loading.set(true);
    this.error.set('');
    this.api
      .post<Tramite>('/tramites', {
        titulo: this.titulo,
        descripcion: this.descripcion,
        politicaId: this.politicaSeleccionada,
        datos: this.datosFormulario,
      })
      .subscribe({
        next: (tramite) => {
          this.success.set('Trámite iniciado exitosamente. ID: ' + tramite.id);
          setTimeout(() => this.router.navigate(['/tramites']), 1500);
        },
        error: (err) => {
          this.error.set(err.error?.mensaje ?? err.error ?? 'Error al iniciar trámite');
          this.loading.set(false);
        },
      });
  }
}
```

## File: src/app/features/tramites/tramite-seguimiento/tramite-seguimiento.component.css
```css
.page { padding: 2rem; }
.page-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; }
.page-header h1 { margin: 0; color: #1a237e; }
.btn-primary { background: #1a237e; color: #fff; padding: 0.5rem 1.25rem; border-radius: 4px; text-decoration: none; font-size: 0.9rem; }
.filters { margin-bottom: 1rem; }
.filters select { padding: 0.4rem 0.75rem; border: 1px solid #bdbdbd; border-radius: 4px; font-size: 0.875rem; }
.table { width: 100%; border-collapse: collapse; background: #fff; border-radius: 8px; overflow: hidden; box-shadow: 0 1px 6px rgba(0,0,0,0.1); font-size: 0.9rem; }
.table th { background: #f5f5f5; padding: 0.75rem 1rem; text-align: left; font-weight: 600; color: #616161; }
.table td { padding: 0.75rem 1rem; border-bottom: 1px solid #f0f0f0; }
.badge { padding: 3px 10px; border-radius: 12px; font-size: 0.75rem; font-weight: 600; }
.badge-pendiente { background: #fff3e0; color: #e65100; }
.badge-en_proceso { background: #e3f2fd; color: #1565c0; }
.badge-completado { background: #e8f5e9; color: #2e7d32; }
.badge-rechazado { background: #fce4ec; color: #b71c1c; }
.badge-cancelado { background: #f5f5f5; color: #757575; }
.badge-en_proceso { background: #e3f2fd; color: #1565c0; }
.select-estado { padding: 3px 6px; border: 1px solid #bdbdbd; border-radius: 4px; font-size: 0.8rem; }
.pagination { display: flex; align-items: center; justify-content: center; gap: 1rem; margin-top: 1rem; }
.pagination button { padding: 0.4rem 1rem; border: 1px solid #bdbdbd; border-radius: 4px; background: #fff; cursor: pointer; }
.pagination button:disabled { opacity: 0.4; cursor: not-allowed; }
.error-msg { color: #c62828; }
.empty { color: #9e9e9e; }
.btn-eliminar-tramite {
  background:#ffebee; color:#c62828; border:1px solid #ef9a9a;
  padding:4px 10px; border-radius:5px; cursor:pointer; font-size:0.8rem;
  margin-left:6px;
}

.btn-ver-docs {
  padding:3px 10px; background:#fff8e1; color:#795548;
  border:1px solid #ffe082; border-radius:5px; cursor:pointer;
  font-size:0.8rem; white-space:nowrap;
}
.btn-ver-docs:hover { background:#ffe082; }
.btn-ver-docs.active { background:#ffe082; }

.docs-expansion-row td { padding:0; }
.docs-expansion-panel {
  padding:12px 20px; background:#fffde7;
  border-top:1px solid #ffe082;
}
.docs-cargando, .docs-sin { font-size:0.85rem; color:#999; font-style:italic; }
.docs-count { font-size:0.82rem; color:#795548; font-weight:600; display:block; margin-bottom:8px; }
.docs-lista { display:flex; flex-direction:column; gap:6px; }
.doc-fila { display:flex; align-items:center; gap:12px; background:#fff; border:1px solid #ffe082; border-radius:6px; padding:6px 12px; }
.doc-nombre { flex:1; font-size:0.85rem; color:#333; }
.btn-doc-dl-seg { color:#1565c0; text-decoration:none; font-size:0.82rem; white-space:nowrap; }

.cliente-upload-section { margin-top:12px; padding-top:12px; border-top:1px dashed #c5cae9; display:flex; align-items:center; gap:12px; flex-wrap:wrap; }
.cliente-upload-header { font-size:12px; color:#555; }
.btn-subir-cliente { display:inline-flex; align-items:center; gap:6px; padding:6px 14px; background:#1a237e; color:#fff; border-radius:6px; cursor:pointer; font-size:12px; font-weight:500; transition:background 0.15s; }
.btn-subir-cliente:hover { background:#283593; }
.upload-error { font-size:11px; color:#c62828; }

.btn-reporte { padding:4px 10px; font-size:11px; background:#e8f5e9; color:#2e7d32; border:1px solid #a5d6a7; border-radius:4px; cursor:pointer; white-space:nowrap; }
.btn-reporte:hover:not(:disabled) { background:#c8e6c9; }
.btn-reporte:disabled { opacity:0.6; cursor:default; }
```

## File: src/app/features/tramites/tramite-seguimiento/tramite-seguimiento.component.html
```html
<div class="page">
  <div class="page-header">
    <h1>{{ auth.getUserRole() === 'CLIENTE' ? 'Mis Trámites' : 'Gestión de Trámites' }}</h1>
    @if (auth.getUserRole() === 'CLIENTE') {
      <a routerLink="/tramites/iniciar" class="btn-primary">+ Nuevo Trámite</a>
    }
  </div>

  <div class="filters">
    <select [(ngModel)]="filtroEstado" (change)="load()" name="estado">
      <option value="">Todos los estados</option>
      @for (e of estados; track e) {
        <option [value]="e">{{ e }}</option>
      }
    </select>
  </div>

  @if (error()) { <p class="error-msg">{{ error() }}</p> }

  @if (loading()) {
    <p>Cargando...</p>
  } @else if (tramites().length === 0) {
    <p class="empty">No hay trámites.</p>
  } @else {
    <table class="table">
      <thead>
        <tr>
          <th>ID</th><th>Título</th><th>Solicitante</th><th>Estado</th><th>Fecha</th><th>Docs</th>
          @if (auth.getUserRole() !== 'CLIENTE') { <th>Reporte</th> }
          @if (auth.getUserRole() !== 'CLIENTE') { <th>Acción</th> }
        </tr>
      </thead>
      <tbody>
        @for (t of tramites(); track t.id) {
          <tr>
            <td>#{{ t.id }}</td>
            <td>{{ t.titulo }}</td>
            <td>{{ t.usuarioSolicitanteId }}</td>
            <td><span class="badge badge-{{ t.estado.toLowerCase() }}">{{ t.estado }}</span></td>
            <td>{{ t.fechaInicio | slice:0:10 }}</td>
            <td>
              <button class="btn-ver-docs"
                      [class.active]="tramiteDocsAbierto() === t.id"
                      (click)="toggleDocsTramite(t.id, $event)">
                📎 {{ tramiteDocsAbierto() === t.id ? '▲ Cerrar' : 'Ver documentos' }}
              </button>
            </td>
            @if (auth.getUserRole() !== 'CLIENTE') {
              <td>
                <button class="btn-reporte"
                        [disabled]="generandoReporte() === t.id"
                        (click)="generarReporte(t, $event)">
                  @if (generandoReporte() === t.id) {
                    ⏳
                  } @else {
                    📊 Reporte
                  }
                </button>
              </td>
            }
            @if (auth.getUserRole() !== 'CLIENTE') {
              <td>
                <select class="select-estado" [value]="t.estado" (change)="cambiarEstado(t.id, $any($event.target).value)">
                  @for (e of estados; track e) {
                    <option [value]="e">{{ e }}</option>
                  }
                </select>
                @if (auth.getUserRole() === 'ADMIN' &&
                     (t.estado === 'CANCELADO' || t.estado === 'COMPLETADO')) {
                  <button class="btn-eliminar-tramite" (click)="eliminarTramite(t.id)">
                    🗑 Eliminar
                  </button>
                }
              </td>
            }
          </tr>
          @if (tramiteDocsAbierto() === t.id) {
            <tr class="docs-expansion-row">
              <td [attr.colspan]="auth.getUserRole() !== 'CLIENTE' ? 7 : 6">
                <div class="docs-expansion-panel">
                  @if (cargandoDocsTramite()) {
                    <span class="docs-cargando">Cargando documentos...</span>
                  } @else if (docsDelTramite().length === 0) {
                    <span class="docs-sin">Sin documentos adjuntos en este trámite.</span>
                  } @else {
                    <span class="docs-count">{{ docsDelTramite().length }} documento(s) adjunto(s)</span>
                    <div class="docs-lista">
                      @for (doc of docsDelTramite(); track doc.id) {
                        <div class="doc-fila">
                          <span class="doc-nombre">📄 {{ doc.nombre }}</span>
                          <a [href]="doc.url" target="_blank" class="btn-doc-dl-seg">⬇ Descargar</a>
                        </div>
                      }
                    </div>
                  }
                  @if (auth.getUserRole() === 'CLIENTE' && actividadActiva()) {
                    <div class="cliente-upload-section">
                      <div class="cliente-upload-header">
                        <span class="upload-hint">
                          📋 La actividad <strong>{{ actividadActiva()!.nombre }}</strong>
                          requiere documentos
                        </span>
                      </div>
                      <label class="btn-subir-cliente">
                        @if (subiendoDocCliente()) {
                          ⏳ Subiendo...
                        } @else {
                          📎 Adjuntar documento
                        }
                        <input type="file" style="display:none"
                               [disabled]="subiendoDocCliente()"
                               (change)="subirDocCliente($event, t.id)"/>
                      </label>
                      @if (errorSubidaCliente()) {
                        <span class="upload-error">{{ errorSubidaCliente() }}</span>
                      }
                    </div>
                  }
                </div>
              </td>
            </tr>
          }
        }
      </tbody>
    </table>
    @if (errorReporte()) {
      <p class="error-msg">{{ errorReporte() }}</p>
    }
    <div class="pagination">
      <button (click)="prevPage()" [disabled]="currentPage() === 0">‹ Anterior</button>
      <span>Página {{ currentPage() + 1 }} / {{ totalPages() }}</span>
      <button (click)="nextPage()" [disabled]="currentPage() >= totalPages() - 1">Siguiente ›</button>
    </div>
  }
</div>
```

## File: src/app/features/tramites/tramite-seguimiento/tramite-seguimiento.component.ts
```typescript
import { Component, inject, signal, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { SlicePipe } from '@angular/common';
import { ApiService } from '../../../core/services/api.service';
import { AuthService } from '../../../core/services/auth.service';
import { DocumentoService } from '../../../core/services/documento.service';
import { forkJoin, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Tramite, Documento } from '../../../shared/models';

@Component({
  selector: 'app-tramite-seguimiento',
  imports: [RouterLink, FormsModule, SlicePipe],
  templateUrl: './tramite-seguimiento.component.html',
  styleUrl: './tramite-seguimiento.component.css'
})
export class TramiteSeguimientoComponent implements OnInit {
  private api = inject(ApiService);
  protected auth = inject(AuthService);
  private docService = inject(DocumentoService);

  tramites = signal<Tramite[]>([]);
  totalPages = signal(1);
  currentPage = signal(0);
  loading = signal(true);
  error = signal('');
  filtroEstado = '';

  tramiteDocsAbierto = signal<string | null>(null);
  docsDelTramite = signal<Documento[]>([]);
  cargandoDocsTramite = signal(false);
  actividadActiva = signal<any | null>(null);
  subiendoDocCliente = signal(false);
  errorSubidaCliente = signal('');
  generandoReporte = signal<string | null>(null);
  errorReporte = signal('');

  readonly estados = ['PENDIENTE', 'EN_PROCESO', 'COMPLETADO', 'RECHAZADO', 'CANCELADO'];

  ngOnInit() { this.load(); }

  load() {
    this.loading.set(true);
    this.error.set('');
    const params: Record<string, string | number> = { page: this.currentPage(), size: 10 };
    if (this.filtroEstado) params['estado'] = this.filtroEstado;

    const role = this.auth.getUserRole();
    const endpoint = role === 'CLIENTE' ? '/tramites/mis-tramites' : '/tramites';

    this.api.get<any>(endpoint, params).subscribe({
      next: res => {
        const content = Array.isArray(res) ? res : (res.content || []);
        const total = res.totalElements || content.length;
        const size = 10;
        this.tramites.set(content);
        this.totalPages.set(Math.max(1, Math.ceil(total / size)));
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Error al cargar trámites');
        this.loading.set(false);
      }
    });
  }

  cambiarEstado(tramiteId: string, estado: string) {
    this.api.patch<Tramite>(`/tramites/${tramiteId}/estado`, { estado, comentario: '' }).subscribe({
      next: updated => this.tramites.update(list => list.map(t => t.id === updated.id ? updated : t)),
      error: () => this.error.set('Error al cambiar estado')
    });
  }

  eliminarTramite(id: string) {
    if (!confirm('¿Eliminar este trámite permanentemente?')) return;
    this.api.delete<void>(`/tramites/${id}`).subscribe({
      next: () => this.tramites.update(list => list.filter(t => t.id !== id)),
      error: () => this.error.set('Error al eliminar trámite')
    });
  }

  prevPage() { if (this.currentPage() > 0) { this.currentPage.update(p => p - 1); this.load(); } }
  nextPage() { if (this.currentPage() < this.totalPages() - 1) { this.currentPage.update(p => p + 1); this.load(); } }

  toggleDocsTramite(tramiteId: string, event: Event): void {
    event.stopPropagation();
    if (this.tramiteDocsAbierto() === tramiteId) {
      this.tramiteDocsAbierto.set(null);
      this.docsDelTramite.set([]);
      this.actividadActiva.set(null);
      this.errorSubidaCliente.set('');
      return;
    }
    this.tramiteDocsAbierto.set(tramiteId);
    this.docsDelTramite.set([]);
    this.actividadActiva.set(null);
    this.errorSubidaCliente.set('');
    this.cargandoDocsTramite.set(true);

    this.docService.getByTramite(tramiteId).subscribe({
      next: docs => { this.docsDelTramite.set(docs); this.cargandoDocsTramite.set(false); },
      error: () => this.cargandoDocsTramite.set(false),
    });

    if (this.auth.getUserRole() === 'CLIENTE') {
      this.api.get<any>(`/tramites/${tramiteId}`).subscribe({
        next: tramite => {
          const actividades: any[] = tramite.actividades ?? tramite.pasos ?? [];
          const activa = actividades.find((a: any) =>
            (a.estado === 'EN_PROCESO' || a.estado === 'PENDIENTE') &&
            a.formularioDefinicion?.some((c: any) => c.tipo === 'FILE')
          ) ?? null;
          this.actividadActiva.set(activa);
        },
        error: () => {}
      });
    }
  }

  generarReporte(t: Tramite, event: Event): void {
    event.stopPropagation();
    this.generandoReporte.set(t.id);
    this.errorReporte.set('');

    this.api.get<any>(`/tramites/${t.id}`).subscribe({
      next: tramiteDetalle => {
        const politicaId: string | null = tramiteDetalle.politicaId ?? null;
        const actividadesIds: string[] = tramiteDetalle.actividadesIds ?? [];

        const politica$ = politicaId
          ? this.api.get<any>(`/politicas/${politicaId}`)
          : of(null);

        const actividades$ = actividadesIds.length > 0
          ? forkJoin(actividadesIds.map((id: string) => this.api.get<any>(`/actividades/${id}`)))
          : of([]);

        const solicitante$ = this.api.get<any>(`/usuarios/${tramiteDetalle.usuarioSolicitanteId}`)
          .pipe(catchError(() => of(null)));

        forkJoin({ politica: politica$, actividades: actividades$, solicitante: solicitante$ }).subscribe({
          next: ({ politica, actividades, solicitante }: any) => {
            const actividadesMapeadas = (actividades ?? []).map((a: any) => ({
              nombre: a.nombre ?? 'Actividad',
              estado: a.estado ?? 'PENDIENTE',
              departamento: a.nombreDepartamento ?? a.departamento ?? null,
              responsable: a.responsableId ?? null,
              datosFormulario: a.datosFormulario ?? null,
            }));

            const payload = {
              tramiteId: t.id,
              titulo: t.titulo ?? 'Sin título',
              estado: t.estado,
              solicitante: solicitante?.username ?? solicitante?.nombre ?? t.usuarioSolicitanteId,
              fechaInicio: t.fechaInicio,
              fechaFin: (t as any).fechaFin ?? null,
              actividades: actividadesMapeadas,
              politicaNombre: politica?.nombre ?? null,
            };

            this.api.generarReporte(payload).subscribe({
              next: (res: any) => {
                if (res.pdf) {
                  const bytes = Uint8Array.from(atob(res.pdf), c => c.charCodeAt(0));
                  const blob = new Blob([bytes], { type: 'application/pdf' });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = `reporte-${t.id.slice(-6)}.pdf`;
                  a.click();
                  URL.revokeObjectURL(url);
                }
                if (res.audio) {
                  const audioBytes = Uint8Array.from(atob(res.audio), c => c.charCodeAt(0));
                  const audioBlob = new Blob([audioBytes], { type: 'audio/mpeg' });
                  const audioUrl = URL.createObjectURL(audioBlob);
                  const audio = new Audio(audioUrl);
                  audio.play();
                  audio.onended = () => URL.revokeObjectURL(audioUrl);
                }
                this.generandoReporte.set(null);
              },
              error: () => {
                this.errorReporte.set('Error al generar reporte');
                this.generandoReporte.set(null);
              }
            });
          },
          error: () => {
            this.errorReporte.set('Error al cargar datos');
            this.generandoReporte.set(null);
          }
        });
      },
      error: () => {
        this.errorReporte.set('Error al cargar trámite');
        this.generandoReporte.set(null);
      }
    });
  }

  subirDocCliente(event: Event, tramiteId: string): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    const activa = this.actividadActiva();
    this.subiendoDocCliente.set(true);
    this.errorSubidaCliente.set('');
    this.docService.upload(file, undefined, tramiteId, activa?.id ?? undefined).subscribe({
      next: doc => {
        this.docsDelTramite.update(docs => [...docs, doc]);
        this.subiendoDocCliente.set(false);
        input.value = '';
      },
      error: () => {
        this.errorSubidaCliente.set('Error al subir el documento');
        this.subiendoDocCliente.set(false);
      }
    });
  }
}
```

## File: src/app/features/tramites/tramites.routes.ts
```typescript
import { Routes } from '@angular/router';
import { authGuard } from '../../core/guards/auth.guard';

export const TRAMITES_ROUTES: Routes = [
  {
    path: '',
    canActivate: [authGuard],
    children: [
      {
        path: '',
        loadComponent: () => import('./tramite-seguimiento/tramite-seguimiento.component').then(m => m.TramiteSeguimientoComponent)
      },
      {
        path: 'iniciar',
        loadComponent: () => import('./tramite-iniciar/tramite-iniciar.component').then(m => m.TramiteIniciarComponent)
      }
    ]
  }
];
```

## File: src/app/features/usuarios/usuarios.component.css
```css
.page {
  padding: 2rem;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
}

.page-header h1 {
  margin: 0;
  color: #1a237e;
  font-size: 1.5rem;
}

/* Buttons */
.btn-primary {
  background: #1a237e;
  color: #fff;
  padding: 0.5rem 1.25rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.875rem;
}

.btn-primary:hover { background: #283593; }

.btn-secondary {
  background: #f5f5f5;
  color: #333;
  padding: 0.5rem 1.25rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.875rem;
}

.btn-sm {
  padding: 3px 10px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.78rem;
  font-weight: 500;
}

.btn-editar  { background: #fff3e0; color: #e65100; }
.btn-editar:hover  { background: #ffe0b2; }

.btn-toggle  { background: #e8f5e9; color: #2e7d32; }
.btn-toggle:hover  { background: #c8e6c9; }

.btn-eliminar { background: #ffebee; color: #c62828; }
.btn-eliminar:hover { background: #ffcdd2; }

/* Table */
.table-wrap {
  overflow-x: auto;
}

.table {
  width: 100%;
  border-collapse: collapse;
  background: #fff;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 1px 6px rgba(0, 0, 0, 0.1);
}

.table th {
  background: #f5f5f5;
  padding: 0.75rem 1rem;
  text-align: left;
  font-weight: 600;
  color: #616161;
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 0.4px;
}

.table td {
  padding: 0.75rem 1rem;
  border-bottom: 1px solid #f0f0f0;
  font-size: 0.875rem;
  vertical-align: middle;
}

.table tr:last-child td { border-bottom: none; }
.table tr:hover td { background: #fafafa; }

.acciones {
  display: flex;
  gap: 0.4rem;
  flex-wrap: wrap;
}

.empty-row {
  text-align: center;
  color: #9e9e9e;
  padding: 2rem !important;
}

/* Role badges */
.roles-list {
  display: flex;
  gap: 4px;
  flex-wrap: wrap;
}

.badge-rol {
  padding: 2px 8px;
  border-radius: 12px;
  font-size: 0.7rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.3px;
}

.badge-rol--admin       { background: #e8eaf6; color: #1a237e; }
.badge-rol--funcionario { background: #e3f2fd; color: #0d47a1; }
.badge-rol--cliente     { background: #f3e5f5; color: #6a1b9a; }

/* Estado badge */
.badge-estado {
  padding: 3px 10px;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 600;
}

.badge-estado.activo   { background: #e8f5e9; color: #2e7d32; }
.badge-estado.inactivo { background: #ffebee; color: #c62828; }

/* Modal */
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.45);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal {
  background: #fff;
  border-radius: 8px;
  padding: 1.5rem;
  width: 100%;
  max-width: 480px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.18);
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.25rem;
}

.modal-header h2 {
  margin: 0;
  color: #1a237e;
  font-size: 1.1rem;
}

.modal-close {
  background: none;
  border: none;
  font-size: 1.1rem;
  cursor: pointer;
  color: #757575;
  line-height: 1;
  padding: 4px;
}

.modal-close:hover { color: #212121; }

/* Form */
.form-group {
  margin-bottom: 1rem;
}

.form-group label {
  display: block;
  font-size: 0.8rem;
  color: #555;
  margin-bottom: 4px;
  font-weight: 500;
}

.form-group input[type="text"],
.form-group input[type="email"],
.form-group input[type="password"],
.form-group select {
  width: 100%;
  padding: 8px 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 0.875rem;
  box-sizing: border-box;
}

.form-group input:disabled {
  background: #f5f5f5;
  color: #9e9e9e;
  cursor: not-allowed;
}

.checkboxes {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.checkbox-label {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.875rem;
  cursor: pointer;
}

.modal-actions {
  display: flex;
  gap: 8px;
  margin-top: 1.25rem;
}

/* Misc */
.error-msg   { color: #c62828; font-size: 0.875rem; margin-bottom: 0.75rem; }
.loading-msg { color: #757575; }
```

## File: src/app/features/usuarios/usuarios.component.html
```html
<div class="page">
  <div class="page-header">
    <h1>Gestión de Usuarios</h1>
    <button class="btn-primary" (click)="abrirCrear()">+ Nuevo Usuario</button>
  </div>

  @if (error()) { <p class="error-msg">{{ error() }}</p> }

  @if (loading()) {
    <p class="loading-msg">Cargando...</p>
  } @else {
    <div class="table-wrap">
      <table class="table">
        <thead>
          <tr>
            <th>Usuario</th>
            <th>Email</th>
            <th>Roles</th>
            <th>Departamento</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          @for (u of usuarios(); track u.id) {
            <tr>
              <td><strong>{{ u.username }}</strong></td>
              <td>{{ u.email }}</td>
              <td>
                <div class="roles-list">
                  @for (r of u.roles; track r) {
                    <span class="badge-rol badge-rol--{{ r.toLowerCase() }}">{{ r }}</span>
                  }
                </div>
              </td>
              <td>{{ getNombreDepto(u.departamentoId) }}</td>
              <td>
                <span class="badge-estado" [class.activo]="u.activo" [class.inactivo]="!u.activo">
                  {{ u.activo ? 'Activo' : 'Inactivo' }}
                </span>
              </td>
              <td class="acciones">
                <button class="btn-sm btn-editar" (click)="abrirEditar(u)">Editar</button>
                <button class="btn-sm btn-toggle" (click)="toggleActivo(u)">
                  {{ u.activo ? 'Desactivar' : 'Activar' }}
                </button>
                <button class="btn-sm btn-eliminar" (click)="eliminar(u)">Eliminar</button>
              </td>
            </tr>
          } @empty {
            <tr><td colspan="6" class="empty-row">No hay usuarios registrados.</td></tr>
          }
        </tbody>
      </table>
    </div>
  }
</div>

@if (mostrarModal()) {
  <div class="modal-overlay" (click)="cerrarModal()">
    <div class="modal" (click)="$event.stopPropagation()">
      <div class="modal-header">
        <h2>{{ modoEdicion() ? 'Editar Usuario' : 'Nuevo Usuario' }}</h2>
        <button class="modal-close" (click)="cerrarModal()">✕</button>
      </div>

      @if (error()) { <p class="error-msg">{{ error() }}</p> }

      <div class="form-group">
        <label>Username</label>
        <input type="text" [(ngModel)]="form.username" [disabled]="modoEdicion()" placeholder="nombre de usuario"/>
      </div>

      <div class="form-group">
        <label>Email</label>
        <input type="email" [(ngModel)]="form.email" placeholder="correo@ejemplo.com"/>
      </div>

      @if (!modoEdicion()) {
        <div class="form-group">
          <label>Contraseña</label>
          <input type="password" [(ngModel)]="form.password" placeholder="Contraseña"/>
        </div>
      }

      <div class="form-group">
        <label>Roles</label>
        <div class="checkboxes">
          @for (rol of ROLES_DISPONIBLES; track rol) {
            <label class="checkbox-label">
              <input type="checkbox" [checked]="tieneRol(rol)" (change)="toggleRol(rol)"/>
              {{ rol }}
            </label>
          }
        </div>
      </div>

      <div class="form-group">
        <label>Departamento</label>
        <select [(ngModel)]="form.departamentoId">
          <option value="">— Sin departamento —</option>
          @for (d of departamentos(); track d.id) {
            <option [value]="d.id">{{ d.nombre }}</option>
          }
        </select>
      </div>

      <div class="modal-actions">
        <button class="btn-primary" (click)="guardar()">Guardar</button>
        <button class="btn-secondary" (click)="cerrarModal()">Cancelar</button>
      </div>
    </div>
  </div>
}
```

## File: src/app/features/usuarios/usuarios.component.ts
```typescript
import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/services/api.service';
import { Usuario, Departamento } from '../../shared/models';

interface UsuarioForm {
  username: string;
  email: string;
  password: string;
  roles: string[];
  departamentoId: string;
}

@Component({
  selector: 'app-usuarios',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './usuarios.component.html',
  styleUrl: './usuarios.component.css'
})
export class UsuariosComponent implements OnInit {
  private api = inject(ApiService);

  usuarios = signal<Usuario[]>([]);
  departamentos = signal<Departamento[]>([]);
  loading = signal(true);
  error = signal('');
  mostrarModal = signal(false);
  modoEdicion = signal(false);

  editandoId: string | null = null;
  form: UsuarioForm = this.formVacio();

  readonly ROLES_DISPONIBLES = ['ROLE_ADMIN', 'ROLE_FUNCIONARIO', 'ROLE_CLIENTE'];

  ngOnInit() {
    this.cargarDatos();
  }

  private cargarDatos() {
    this.loading.set(true);
    this.api.get<Usuario[]>('/usuarios').subscribe({
      next: u => { this.usuarios.set(u.filter((x: any) => x.roles.includes('ROLE_FUNCIONARIO'))); this.loading.set(false); },
      error: () => { this.error.set('Error al cargar usuarios'); this.loading.set(false); }
    });
    this.api.get<Departamento[]>('/departamentos').subscribe({
      next: d => this.departamentos.set(d),
      error: () => {}
    });
  }

  private formVacio(): UsuarioForm {
    return { username: '', email: '', password: '', roles: [], departamentoId: '' };
  }

  getNombreDepto(id: string | undefined): string {
    if (!id) return '—';
    return this.departamentos().find(d => d.id === id)?.nombre ?? '—';
  }

  abrirCrear() {
    this.editandoId = null;
    this.form = this.formVacio();
    this.modoEdicion.set(false);
    this.error.set('');
    this.mostrarModal.set(true);
  }

  abrirEditar(u: Usuario) {
    this.editandoId = u.id;
    this.form = {
      username: u.username,
      email: u.email,
      password: '',
      roles: [...u.roles],
      departamentoId: u.departamentoId ?? ''
    };
    this.modoEdicion.set(true);
    this.error.set('');
    this.mostrarModal.set(true);
  }

  cerrarModal() {
    this.mostrarModal.set(false);
    this.editandoId = null;
    this.form = this.formVacio();
  }

  toggleRol(rol: string) {
    if (this.form.roles.includes(rol)) {
      this.form.roles = this.form.roles.filter(r => r !== rol);
    } else {
      this.form.roles = [...this.form.roles, rol];
    }
  }

  tieneRol(rol: string): boolean {
    return this.form.roles.includes(rol);
  }

  guardar() {
    if (!this.form.username.trim() || !this.form.email.trim()) {
      this.error.set('Username y email son obligatorios');
      return;
    }
    if (!this.modoEdicion() && !this.form.password.trim()) {
      this.error.set('La contraseña es obligatoria');
      return;
    }
    if (this.form.roles.length === 0) {
      this.error.set('Debe seleccionar al menos un rol');
      return;
    }

    const req = this.modoEdicion()
      ? this.api.put<Usuario>(`/usuarios/${this.editandoId}`, {
          email: this.form.email,
          roles: this.form.roles,
          activo: true,
          departamentoId: this.form.departamentoId || null
        })
      : this.api.post<Usuario>('/auth/admin/register', {
          username: this.form.username,
          email: this.form.email,
          password: this.form.password,
          roles: this.form.roles
        });

    req.subscribe({
      next: () => { this.cerrarModal(); this.cargarDatos(); },
      error: err => this.error.set(err.error?.mensaje ?? 'Error al guardar')
    });
  }

  toggleActivo(u: Usuario) {
    const endpoint = u.activo ? `/usuarios/${u.id}/desactivar` : `/usuarios/${u.id}/activar`;
    this.api.patch<void>(endpoint, {}).subscribe({
      next: () => this.cargarDatos(),
      error: () => this.error.set('Error al cambiar estado')
    });
  }

  eliminar(u: Usuario) {
    if (!confirm(`¿Eliminar el usuario "${u.username}"?`)) return;
    this.api.delete<void>(`/usuarios/${u.id}`).subscribe({
      next: () => this.cargarDatos(),
      error: () => this.error.set('Error al eliminar usuario')
    });
  }
}
```

## File: src/app/features/usuarios/usuarios.routes.ts
```typescript
import { Routes } from '@angular/router';
import { roleGuard } from '../../core/guards/auth.guard';

export const USUARIOS_ROUTES: Routes = [
  {
    path: '',
    canActivate: [roleGuard(['ADMIN'])],
    loadComponent: () => import('./usuarios.component').then(m => m.UsuariosComponent)
  }
];
```

## File: src/app/layout/layout.component.ts
```typescript
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from '../shared/components/navbar/navbar.component';
import { SidebarComponent } from '../shared/components/sidebar/sidebar.component';

@Component({
  selector: 'app-layout',
  imports: [RouterOutlet, NavbarComponent, SidebarComponent],
  template: `
    <app-navbar />
    <div class="app-body">
      <app-sidebar />
      <main class="content">
        <router-outlet />
      </main>
    </div>
  `,
  styles: [`
    .app-body {
      display: flex;
      height: calc(100vh - 56px);
      overflow: hidden;
    }
    .content {
      flex: 1;
      overflow-y: auto;
      background: #fafafa;
    }
  `]
})
export class LayoutComponent {}
```

## File: src/app/shared/components/audio-recorder/audio-recorder.component.css
```css
.audio-recorder {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
}

.ar-btn {
  padding: 3px 8px;
  border-radius: 4px;
  border: 1px solid #9fa8da;
  cursor: pointer;
  font-size: 11px;
  font-weight: 500;
  white-space: nowrap;
}

.ar-btn-grabar {
  background: #e8eaf6;
  color: #1a237e;
}

.ar-btn-grabar:hover {
  background: #c5cae9;
}

.ar-btn-detener {
  background: #ffebee;
  color: #c62828;
  border-color: #ef9a9a;
}

.ar-btn-detener:hover {
  background: #ffcdd2;
}

.ar-estado {
  font-size: 11px;
}

.ar-estado.grabando {
  color: #c62828;
  animation: pulse 1s ease-in-out infinite;
}

.ar-estado.procesando {
  color: #e65100;
}

.ar-estado.listo {
  color: #2e7d32;
}

.ar-estado.error {
  color: #c62828;
}

.ar-transcripcion {
  width: 100%;
  font-size: 11px;
  color: #37474f;
  background: #f5f5f5;
  border: 1px solid #ddd;
  border-radius: 4px;
  padding: 4px 8px;
  font-style: italic;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.4; }
}
```

## File: src/app/shared/components/audio-recorder/audio-recorder.component.html
```html
<div class="audio-recorder">
  @if (estado() === 'idle' || estado() === 'error') {
    <button class="ar-btn ar-btn-grabar" (click)="iniciarGrabacion()">🎤 Grabar</button>
  }
  @if (estado() === 'grabando') {
    <button class="ar-btn ar-btn-detener" (click)="detenerGrabacion()">⏹ Detener</button>
    <span class="ar-estado grabando">● grabando...</span>
  }
  @if (estado() === 'procesando') {
    <span class="ar-estado procesando">⏳ procesando...</span>
  }
  @if (estado() === 'listo') {
    <button class="ar-btn ar-btn-grabar" (click)="reiniciar()">🎤 Grabar</button>
    <span class="ar-estado listo">✅ transcripción obtenida</span>
  }
  @if (errorMsg()) {
    <span class="ar-estado error">{{ errorMsg() }}</span>
    <button class="ar-btn ar-btn-grabar" (click)="reiniciar()">🎤 Grabar</button>
  }
  @if (transcripcion()) {
    <div class="ar-transcripcion">{{ transcripcion() }}</div>
  }
</div>
```

## File: src/app/shared/components/audio-recorder/audio-recorder.component.ts
```typescript
import { Component, EventEmitter, Output, signal, inject, OnDestroy } from '@angular/core';
import { NlpService, CampoSugerido } from '../../../core/services/nlp.service';

type EstadoGrabacion = 'idle' | 'grabando' | 'procesando' | 'listo' | 'error';

@Component({
  selector: 'app-audio-recorder',
  standalone: true,
  templateUrl: './audio-recorder.component.html',
  styleUrls: ['./audio-recorder.component.css'],
})
export class AudioRecorderComponent implements OnDestroy {
  @Output() camposSugeridos = new EventEmitter<CampoSugerido[]>();

  private nlp = inject(NlpService);

  estado = signal<EstadoGrabacion>('idle');
  transcripcion = signal('');
  errorMsg = signal('');

  private mediaRecorder?: MediaRecorder;
  private chunks: Blob[] = [];
  private stream?: MediaStream;

  async iniciarGrabacion(): Promise<void> {
    this.errorMsg.set('');
    this.transcripcion.set('');
    try {
      this.stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      this.chunks = [];
      this.mediaRecorder = new MediaRecorder(this.stream, { mimeType: 'audio/webm' });
      this.mediaRecorder.ondataavailable = e => { if (e.data.size > 0) this.chunks.push(e.data); };
      this.mediaRecorder.onstop = () => this.enviar();
      this.mediaRecorder.start();
      this.estado.set('grabando');
    } catch {
      this.errorMsg.set('No se pudo acceder al micrófono.');
      this.estado.set('error');
    }
  }

  detenerGrabacion(): void {
    this.mediaRecorder?.stop();
    this.stream?.getTracks().forEach(t => t.stop());
    this.estado.set('procesando');
  }

  private enviar(): void {
    const blob = new Blob(this.chunks, { type: 'audio/webm' });
    this.nlp.audioAFormulario(blob, 'grabacion.webm').subscribe({
      next: res => {
        this.transcripcion.set(res.transcripcion ?? '');
        this.estado.set('listo');
        if (res.campos?.length) {
          this.camposSugeridos.emit(res.campos);
        }
      },
      error: err => {
        this.errorMsg.set(err?.error?.detail ?? err?.message ?? 'Error al procesar audio');
        this.estado.set('error');
      },
    });
  }

  reiniciar(): void {
    this.estado.set('idle');
    this.transcripcion.set('');
    this.errorMsg.set('');
  }

  ngOnDestroy(): void {
    this.stream?.getTracks().forEach(t => t.stop());
  }
}
```

## File: src/app/shared/components/navbar/navbar.component.css
```css
.navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #1a237e;
  color: #fff;
  padding: 0 1.5rem;
  height: 56px;
  position: sticky;
  top: 0;
  z-index: 100;
}

.navbar-brand a {
  color: #fff;
  text-decoration: none;
  font-size: 1.25rem;
  font-weight: 700;
  letter-spacing: 0.5px;
}

.navbar-info {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.nav-overlay { display:none; position:fixed; inset:0; z-index:99; }
.nav-overlay.visible { display:block; }

.user-menu-wrap { position:relative; }
.user-btn { display:flex; align-items:center; gap:8px; background:rgba(255,255,255,0.15); border:1px solid rgba(255,255,255,0.3); border-radius:8px; padding:6px 12px; cursor:pointer; color:#fff; }
.user-btn:hover { background:rgba(255,255,255,0.25); }
.user-avatar { width:28px; height:28px; border-radius:50%; background:#fff; color:#1a237e; display:flex; align-items:center; justify-content:center; font-weight:700; font-size:13px; }
.user-name { font-size:13px; font-weight:500; }
.user-role-badge { font-size:10px; background:rgba(255,255,255,0.2); padding:2px 7px; border-radius:10px; }
.chevron { font-size:10px; opacity:0.7; }
.user-dropdown { position:absolute; right:0; top:calc(100% + 8px); background:#fff; border-radius:10px; box-shadow:0 4px 20px rgba(0,0,0,0.15); min-width:180px; z-index:200; overflow:hidden; }
.dropdown-item { display:block; width:100%; padding:11px 16px; font-size:0.9rem; color:#333; text-decoration:none; cursor:pointer; background:none; border:none; text-align:left; box-sizing:border-box; }
.dropdown-item:hover { background:#f5f5f5; }
.dropdown-item.danger { color:#c62828; }
.dropdown-divider { height:1px; background:#f0f0f0; margin:4px 0; }
```

## File: src/app/shared/components/navbar/navbar.component.html
```html
<nav class="navbar" (click)="$event.stopPropagation()">
  <div class="navbar-brand">
    <a routerLink="/dashboard">Trámites</a>
  </div>
  <div class="navbar-info">
    @if (auth.currentUser()) {
      <div class="user-menu-wrap">
        <button class="user-btn" (click)="toggleMenu()">
          <span class="user-avatar">{{ auth.currentUser()!.username.charAt(0).toUpperCase() }}</span>
          <span class="user-name">{{ auth.currentUser()!.username }}</span>
          <span class="user-role-badge">{{ auth.getUserRole() }}</span>
          <span class="chevron">▾</span>
        </button>
        @if (menuAbierto()) {
          <div class="user-dropdown">
            <a routerLink="/perfil" class="dropdown-item" (click)="cerrarMenu()">
              👤 Mi Perfil
            </a>
            <div class="dropdown-divider"></div>
            <button class="dropdown-item danger" (click)="logout(); cerrarMenu()">
              🚪 Cerrar Sesión
            </button>
          </div>
        }
      </div>
    }
  </div>
</nav>
<div class="nav-overlay" [class.visible]="menuAbierto()" (click)="cerrarMenu()"></div>
```

## File: src/app/shared/components/navbar/navbar.component.ts
```typescript
import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {
  protected auth = inject(AuthService);

  menuAbierto = signal(false);

  toggleMenu() { this.menuAbierto.update(v => !v); }
  cerrarMenu() { this.menuAbierto.set(false); }

  logout() {
    this.auth.logout();
  }
}
```

## File: src/app/shared/components/sidebar/sidebar.component.css
```css
.sidebar { width:220px; min-height:100%; background:#fff; border-right:1px solid #e0e0e0; display:flex; flex-direction:column; flex-shrink:0; transition:width 0.25s cubic-bezier(0.4,0,0.2,1); overflow:hidden; box-shadow:2px 0 8px rgba(0,0,0,0.04); }
.sidebar.collapsed { width:56px; }
.sidebar-toggle { display:flex; align-items:center; justify-content:center; width:100%; height:44px; background:none; border:none; border-bottom:1px solid #eee; cursor:pointer; color:#666; transition:background 0.15s; flex-shrink:0; }
.sidebar-toggle:hover { background:#f0f4ff; color:#1a237e; }
.toggle-icon { font-size:14px; font-weight:700; }
.sidebar-nav { display:flex; flex-direction:column; padding:8px 0; flex:1; overflow:hidden; }
.sidebar-nav a { display:flex; align-items:center; gap:10px; padding:0 16px; height:42px; color:#424242; text-decoration:none; font-size:0.875rem; border-left:3px solid transparent; transition:background 0.15s,color 0.15s,border-color 0.15s; white-space:nowrap; overflow:hidden; }
.sidebar-nav a:hover { background:#f0f4ff; color:#1a237e; }
.sidebar-nav a.active { background:#e8eaf6; color:#1a237e; border-left-color:#1a237e; font-weight:600; }
.nav-icon { font-size:16px; flex-shrink:0; width:20px; text-align:center; }
.nav-label { transition:opacity 0.2s,width 0.2s; opacity:1; overflow:hidden; }
.sidebar.collapsed .nav-label { opacity:0; width:0; pointer-events:none; }
.sidebar.collapsed .sidebar-nav a { padding:0; justify-content:center; border-left-color:transparent; }
.sidebar.collapsed .sidebar-nav a.active { background:#e8eaf6; }
.sidebar.collapsed .sidebar-nav a:hover { background:#f0f4ff; }
```

## File: src/app/shared/components/sidebar/sidebar.component.html
```html
<aside class="sidebar" [class.collapsed]="collapsed()">
  <button class="sidebar-toggle" (click)="toggle()" [title]="collapsed() ? 'Expandir menú' : 'Colapsar menú'">
    <span class="toggle-icon">{{ collapsed() ? '»' : '«' }}</span>
  </button>
  <nav class="sidebar-nav">
    <a routerLink="/dashboard" routerLinkActive="active" [routerLinkActiveOptions]="{exact:true}" [title]="'Dashboard'">
      <span class="nav-icon">⊞</span><span class="nav-label">Dashboard</span>
    </a>
    @if (auth.getUserRole() === 'ADMIN') {
      <a routerLink="/documentos" routerLinkActive="active" [title]="'Documentos'">
        <span class="nav-icon">📁</span><span class="nav-label">Documentos</span>
      </a>
    }
    @if (auth.getUserRole() === 'ADMIN') {
      <a routerLink="/politicas" routerLinkActive="active" [title]="'Políticas'">
        <span class="nav-icon">📋</span><span class="nav-label">Políticas</span>
      </a>
      <a routerLink="/monitor" routerLinkActive="active" [title]="'Monitor'">
        <span class="nav-icon">🖥</span><span class="nav-label">Monitor</span>
      </a>
      <a routerLink="/tramites" routerLinkActive="active" [title]="'Trámites'">
        <span class="nav-icon">📂</span><span class="nav-label">Trámites</span>
      </a>
      <a routerLink="/departamentos" routerLinkActive="active" [title]="'Departamentos'">
        <span class="nav-icon">🏢</span><span class="nav-label">Departamentos</span>
      </a>
      <a routerLink="/usuarios" routerLinkActive="active" [title]="'Usuarios'">
        <span class="nav-icon">👥</span><span class="nav-label">Usuarios</span>
      </a>
      <a routerLink="/analitica" routerLinkActive="active" [title]="'Analítica'">
        <span class="nav-icon">📊</span><span class="nav-label">Analítica</span>
      </a>
    }
    @if (auth.getUserRole() === 'FUNCIONARIO') {
      <a routerLink="/monitor" routerLinkActive="active" [title]="'Mis Actividades'">
        <span class="nav-icon">🖥</span><span class="nav-label">Mis Actividades</span>
      </a>
    }
    @if (auth.getUserRole() === 'CLIENTE') {
      <a routerLink="/tramites/iniciar" routerLinkActive="active" [title]="'Iniciar Trámite'">
        <span class="nav-icon">➕</span><span class="nav-label">Iniciar Trámite</span>
      </a>
      <a routerLink="/tramites" routerLinkActive="active" [title]="'Mis Trámites'">
        <span class="nav-icon">📂</span><span class="nav-label">Mis Trámites</span>
      </a>
    }
  </nav>
</aside>
```

## File: src/app/shared/components/sidebar/sidebar.component.ts
```typescript
import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css'
})
export class SidebarComponent {
  protected auth = inject(AuthService);
  collapsed = signal(false);
  toggle() { this.collapsed.update(v => !v); }
}
```

## File: src/app/shared/models/index.ts
```typescript
export type Rol = 'ADMIN' | 'FUNCIONARIO' | 'CLIENTE';

export type EstadoTramite = 'PENDIENTE' | 'EN_PROCESO' | 'COMPLETADO' | 'RECHAZADO' | 'CANCELADO';

export interface Usuario {
  id: string;
  username: string;
  email: string;
  roles: string[];
  activo: boolean;
  fechaCreacion?: string;
  departamentoId?: string;
  nombreDepartamento?: string;
}

export interface AuthRequest {
  username: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  id: string;
  username: string;
  email: string;
  roles: string[];
}

export interface CampoFormulario {
  id: string;
  etiqueta: string;
  tipo: 'TEXT' | 'TEXTAREA' | 'NUMBER' | 'DATE' | 'SELECT' | 'CHECKBOX' | 'FILE';
  requerido: boolean;
  opciones?: string[];
  valor?: string;
}

export interface Departamento {
  id: string;
  nombre: string;
  descripcion: string;
  activo: boolean;
}

export interface PasoWorkflow {
  orden: number;
  nombre: string;
  descripcion: string;
  rolRequerido: string;
  departamentoId?: string;
  nombreDepartamento?: string;
  obligatorio: boolean;
  formulario?: CampoFormulario[];
}

export interface PrivilegiosPN {
  verDocumentos: string[];
  subirDocumentos: string[];
  eliminarDocumentos: string[];
  aprobar: string[];
}

export interface Politica {
  id: string;
  nombre: string;
  descripcion: string;
  pasos: PasoWorkflow[];
  activa: boolean;
  creadoPor?: string;
  fechaCreacion?: string;
  fechaActualizacion?: string;
  diagramJson?: string;
  privilegios?: PrivilegiosPN;
}

export interface Tramite {
  id: string;
  titulo: string;
  descripcion: string;
  politicaId: string;
  usuarioSolicitanteId: string;
  usuarioAsignadoId?: string;
  estado: EstadoTramite;
  datos?: Record<string, any>;
  comentarios?: string;
  actividadesIds?: string[];
  fechaInicio: string;
  fechaFin?: string;
  fechaActualizacion?: string;
}

export interface PageResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
}

export interface ApiError {
  status: number;
  mensaje: string;
  timestamp: string;
}

export interface Documento {
  id: string;
  nombre: string;
  tipo: string;
  url: string;
  gcsPath: string;
  size: number;
  subidoPor: string;
  politicaId?: string;
  tramiteId?: string;
  actividadId?: string;
  fechaSubida: string;
}
```

## File: src/environments/environment.development.ts
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080/api',
  wsUrl: 'ws://localhost:8080/ws',
  iaUrl: 'http://localhost:8001',
};
```

## File: src/environments/environment.ts
```typescript
export const environment = {
  production: true,
  apiUrl: 'https://tramites-backend-170902952348.us-east1.run.app/api',
  wsUrl: 'https://tramites-backend-170902952348.us-east1.run.app/ws',
  iaUrl: 'https://tramites-ia-170902952348.us-east1.run.app',
};
```

## File: src/index.html
```html
<!doctype html>
<html lang="en">
<head>
  <script>window.global = window;</script>
  <meta charset="utf-8">
  <title>TramitesFrontend</title>
  <base href="/">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="icon" type="image/x-icon" href="favicon.ico">
</head>
<body>
  <app-root></app-root>
</body>
</html>
```

## File: src/main.ts
```typescript
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
```

## File: src/styles.css
```css
*, *::before, *::after {
  box-sizing: border-box;
}

html, body {
  margin: 0;
  padding: 0;
  height: 100%;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
  font-size: 16px;
  color: #212121;
  background: #fafafa;
  -webkit-font-smoothing: antialiased;
}

a { color: inherit; }
button { font-family: inherit; }
input, select, textarea { font-family: inherit; }
```

## File: tsconfig.app.json
```json
/* To learn more about Typescript configuration file: https://www.typescriptlang.org/docs/handbook/tsconfig-json.html. */
/* To learn more about Angular compiler options: https://angular.dev/reference/configs/angular-compiler-options. */
{
  "extends": "./tsconfig.json",
  "compilerOptions": {
    "outDir": "./out-tsc/app",
    "types": []
  },
  "include": [
    "src/**/*.ts"
  ],
  "exclude": [
    "src/**/*.spec.ts"
  ]
}
```

## File: tsconfig.json
```json
/* To learn more about Typescript configuration file: https://www.typescriptlang.org/docs/handbook/tsconfig-json.html. */
/* To learn more about Angular compiler options: https://angular.dev/reference/configs/angular-compiler-options. */
{
  "compileOnSave": false,
  "compilerOptions": {
    "strict": true,
    "noImplicitOverride": true,
    "noPropertyAccessFromIndexSignature": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true,
    "skipLibCheck": true,
    "isolatedModules": true,
    "experimentalDecorators": true,
    "importHelpers": true,
    "target": "ES2022",
    "module": "preserve",
    "allowSyntheticDefaultImports": true
  },
  "angularCompilerOptions": {
    "enableI18nLegacyMessageIdFormat": false,
    "strictInjectionParameters": true,
    "strictInputAccessModifiers": true,
    "strictTemplates": true
  },
  "files": [],
  "references": [
    {
      "path": "./tsconfig.app.json"
    },
    {
      "path": "./tsconfig.spec.json"
    }
  ]
}
```

## File: tsconfig.spec.json
```json
/* To learn more about Typescript configuration file: https://www.typescriptlang.org/docs/handbook/tsconfig-json.html. */
/* To learn more about Angular compiler options: https://angular.dev/reference/configs/angular-compiler-options. */
{
  "extends": "./tsconfig.json",
  "compilerOptions": {
    "outDir": "./out-tsc/spec",
    "types": [
      "vitest/globals"
    ]
  },
  "include": [
    "src/**/*.d.ts",
    "src/**/*.spec.ts"
  ]
}
```
