import { Component, Input, Output, EventEmitter, signal } from '@angular/core';

@Component({
  selector: 'app-workflow-toolbar',
  standalone: true,
  template: `
  <div class="diag-toolbar">
    <span>Agregar:</span>
    <button (click)="onAddNode.emit('inicio')" class="tb-btn">Inicio</button>
    <button (click)="onAddNode.emit('actividad')" class="tb-btn">Actividad</button>
    <button (click)="onAddNode.emit('decision')" class="tb-btn">Decision</button>
    <button (click)="onAddNode.emit('fin')" class="tb-btn">Fin</button>
    <button (click)="onAddLane.emit()" class="tb-btn" style="margin-left:12px">+ Carril</button>
    <button (click)="onToggleConnect.emit()" [class.active]="connectMode" class="tb-btn" style="margin-left:12px">
      {{ connectMode ? 'Conectando... (clic en destino)' : 'Modo Conexion' }}
    </button>
    <button (click)="onDeleteSelected.emit()" class="tb-btn danger" style="margin-left:8px">Eliminar</button>
    <div class="export-wrap" style="margin-left:12px">
      @if (exportando) {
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
    <button class="tb-btn ia-btn" (click)="onAbrirPanelIA.emit()" style="margin-left:8px">
      🤖 IA
    </button>
    <span style="margin-left:auto;font-size:12px;color:#888">Pasos: {{ totalPasos }}</span>
  </div>
  `,
  styles: [`
    .diag-toolbar { display:flex; align-items:center; gap:6px; padding:6px 16px; background:#fafafa; border-bottom:1px solid #e0e0e0; flex-wrap:wrap; }
    .diag-toolbar span { font-size:12px; color:#666; }
    .tb-btn { padding:4px 10px; font-size:12px; border:1px solid #ccc; border-radius:4px; cursor:pointer; background:#fff; }
    .tb-btn:hover { background:#f0f0f0; }
    .tb-btn.active { background:#1a237e; color:#fff; border-color:#1a237e; }
    .tb-btn.danger { color:#c62828; border-color:#ef9a9a; }
    .export-wrap { position:relative; }
    .export-btn { background:#fff; border:1px solid #ccc; }
    .export-dropdown { position:absolute; top:calc(100% + 4px); left:0; background:#fff; border:1px solid #ddd; border-radius:6px; box-shadow:0 4px 12px rgba(0,0,0,0.12); z-index:100; min-width:110px; overflow:hidden; }
    .export-option { display:block; width:100%; padding:8px 14px; font-size:12px; border:none; background:none; cursor:pointer; text-align:left; color:#333; }
    .export-option:hover { background:#f5f5f5; }
    .ia-btn { background:#e8eaf6; color:#1a237e; border-color:#9fa8da; font-weight:500; }
    .ia-btn:hover { background:#c5cae9; }
  `]
})
export class WorkflowToolbarComponent {
  @Input() connectMode = false;
  @Input() exportando = false;
  @Input() totalPasos = 0;

  @Output() onAddNode = new EventEmitter<'inicio' | 'actividad' | 'decision' | 'fin'>();
  @Output() onAddLane = new EventEmitter<void>();
  @Output() onToggleConnect = new EventEmitter<void>();
  @Output() onDeleteSelected = new EventEmitter<void>();
  @Output() onExportPNG = new EventEmitter<void>();
  @Output() onExportPDF = new EventEmitter<void>();
  @Output() onAbrirPanelIA = new EventEmitter<void>();

  exportMenuOpen = signal(false);

  exportarPNG() {
    this.exportMenuOpen.set(false);
    this.onExportPNG.emit();
  }

  exportarPDF() {
    this.exportMenuOpen.set(false);
    this.onExportPDF.emit();
  }
}
