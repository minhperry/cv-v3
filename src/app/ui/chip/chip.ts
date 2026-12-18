import { Component, input } from "@angular/core";

@Component({
  selector: 'p-chip',
  template: `
    <ng-content />
  `,
  host: {
    '[class.basic]': 'basic()'
  },
  styles: `
    :host {
      display: inline-block;
      padding: 0 var(--spacing-sm);
      border: 1px solid transparent;
      background: var(--link-tint);
      color: var(--link);
      font-family: var(--font-mono);
      font-size: 0.8125rem;
      line-height: 1.5rem;

      &.basic {
        border: 1px dashed var(--muted);
        background: none;
        color: var(--muted);
      }
    }
  `
})
export class SkillChip {
  basic = input<boolean | undefined>()
}
