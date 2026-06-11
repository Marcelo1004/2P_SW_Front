import { Component, Input, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AudioRecorderComponent } from '../../../../../shared/components/audio-recorder/audio-recorder.component';

@Component({
  selector: 'app-workflow-field-list',
  standalone: true,
  imports: [FormsModule, AudioRecorderComponent],
  template: `
  <div class="formulario-editor">
    <div class="form-editor-header">
      <span>📋 Campos del formulario ({{ campos.length }})</span>
      <div style="display:flex;gap:6px;align-items:center">
        <button (click)="onToggleSugerirIA.emit()" class="btn-sugerir-ia">✨ Sugerir con IA</button>
        <app-audio-recorder (camposSugeridos)="onCamposSugeridosAudio.emit($event)"></app-audio-recorder>
        <button (click)="onAddCampo.emit()" class="btn-add-campo">+ Agregar campo</button>
      </div>
    </div>
    @if (mostrarSugerirCamposIA) {
      <div class="ia-sugerir-panel">
        <div style="display:flex;gap:6px;align-items:center">
          <input [ngModel]="descripcionCamposIA"
                 (ngModelChange)="descripcionCamposIAChange.emit($event)"
                 placeholder="Describe la actividad (ej: solicitar documentos...)"
                 class="ia-sugerir-input"
                 [disabled]="cargandoCamposIA"/>
          <button (click)="onEjecutarSugerir.emit()"
                  [disabled]="cargandoCamposIA || !descripcionCamposIA.trim()"
                  class="btn-sugerir-ejecutar">
            @if (cargandoCamposIA) { ⏳ } @else { Sugerir }
          </button>
        </div>
        @if (errorSugerirCamposIA) {
          <div class="ia-sugerir-error">{{ errorSugerirCamposIA }}</div>
        }
        @if (camposSugeridos.length > 0) {
          <div class="campos-sugeridos-lista">
            <span class="campos-sugeridos-title">Clic para agregar al formulario:</span>
            @for (cs of camposSugeridos; track cs.nombre) {
              <div class="campo-sugerido-row" (click)="onAgregarCampoSugerido.emit(cs)">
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
    @if (campos.length === 0) {
      <span class="no-campos">Sin formulario — esta actividad no requiere datos</span>
    }
    @for (campo of campos; track campo.id; let ci = $index) {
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
            (change)="onUpdateCampoOpciones.emit({ campo, value: $any($event.target).value })"
            placeholder="op1,op2,op3" class="campo-opciones"/>
        }
        <button (click)="onRemoveCampo.emit(ci)" class="btn-del-campo">×</button>
      </div>
    }
  </div>
  `,
  styles: [`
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
  `]
})
export class WorkflowFieldListComponent {
  @Input() campos: any[] = [];
  @Input() mostrarSugerirCamposIA = false;
  @Input() cargandoCamposIA = false;
  @Input() errorSugerirCamposIA = '';
  @Input() camposSugeridos: any[] = [];
  @Input() descripcionCamposIA = '';

  @Output() descripcionCamposIAChange = new EventEmitter<string>();
  @Output() onToggleSugerirIA = new EventEmitter<void>();
  @Output() onAddCampo = new EventEmitter<void>();
  @Output() onEjecutarSugerir = new EventEmitter<void>();
  @Output() onAgregarCampoSugerido = new EventEmitter<any>();
  @Output() onRemoveCampo = new EventEmitter<number>();
  @Output() onUpdateCampoOpciones = new EventEmitter<{ campo: any; value: string }>();
  @Output() onCamposSugeridosAudio = new EventEmitter<any>();
}
