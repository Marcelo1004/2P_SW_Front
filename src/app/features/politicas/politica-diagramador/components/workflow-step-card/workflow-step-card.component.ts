import { Component, Input, HostBinding } from '@angular/core';

@Component({
  selector: '[app-workflow-step-card]',
  standalone: true,
  template: `
    @if (node.type === 'decision') {
      <span class="decision-label">{{ node.label || '?' }}</span>
    } @else if (node.type !== 'inicio' && node.type !== 'fin') {
      {{ node.label }}
    }
  `,
  styles: [`
    .decision-label { display:block; transform:rotate(-45deg); font-size:10px; color:#5d4037; }
  `]
})
export class WorkflowStepCardComponent {
  @Input() node!: any;
  @Input() isSelected = false;
  @Input() isConnectSource = false;

  @HostBinding('class') get classes() {
    return 'node node-' + this.node.type + 
           (this.isSelected ? ' selected' : '') + 
           (this.isConnectSource ? ' connect-source' : '');
  }

  @HostBinding('style.left.px') get left() { return this.node.x; }
  @HostBinding('style.top.px') get top() { return this.node.y; }
}
