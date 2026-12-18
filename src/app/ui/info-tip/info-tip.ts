import { Component, input } from "@angular/core";

@Component({
  selector: 'p-info-tip',
  template: `
    <button type="button" [attr.aria-label]="text()">i</button>
    <span class="tip" aria-hidden="true">{{ text() }}</span>
  `,
  styles: `
    :host {
      position: relative;
      display: inline-block;
      margin-right: var(--spacing-base);
    }

    button {
      position: relative;
      width: 1.25rem;
      height: 1.25rem;
      padding: 0;
      border: 1px solid var(--muted);
      border-radius: 50%;
      background: none;
      color: var(--muted);
      font: inherit;
      font-size: 0.75rem;
      line-height: 1;
      cursor: help;

      &::after {
        content: '';
        position: absolute;
        inset: -0.75rem;
      }
    }

    .tip {
      position: absolute;
      bottom: calc(100% + var(--spacing-sm));
      left: 50%;
      z-index: 1;
      transform: translateX(-50%);
      box-sizing: border-box;
      display: none;
      width: min(16rem, 55vw);
      padding: var(--spacing-sm);
      border: 1px solid var(--faint);
      background: var(--bg);
      color: var(--fg);
      font-size: 0.875rem;
    }

    button:hover + .tip,
    button:focus + .tip {
      display: block;
    }
  `
})
export class InfoTip {
  text = input.required<string>();
}
