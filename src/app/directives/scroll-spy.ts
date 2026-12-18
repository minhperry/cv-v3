import { DestroyRef, Directive, afterNextRender, computed, effect, inject, input, signal } from "@angular/core";

@Directive({
  selector: '[pScrollSpy]',
  exportAs: 'scrollSpy'
})
export class ScrollSpy {
  ids = input.required<readonly string[]>({ alias: 'pScrollSpy' });

  private crossing = signal<string | null>(null);
  private atEnd = signal(false);
  private active = computed(() => this.atEnd() ? this.ids().at(-1)! : this.crossing());

  constructor() {
    const destroyRef = inject(DestroyRef);

    let initial = true;
    effect(() => {
      const id = this.active();
      if (!id) return;
      if (initial) {
        initial = false;
        return;
      }

      const hash = id === 'top' ? '' : `#${id}`;
      history.replaceState(history.state, '', location.pathname + location.search + hash);
    });

    afterNextRender(() => {
      const targets = this.ids()
        .map(id => document.getElementById(id))
        .filter(el => el !== null);
      const last = targets.at(-1);
      if (!last) return;

      const band = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) this.crossing.set(entry.target.id);
        }
      }, { rootMargin: '-30% 0px -69% 0px' });
      targets.forEach(el => band.observe(el));

      const end = new IntersectionObserver(entries => {
        this.atEnd.set(entries.at(-1)!.intersectionRatio >= 0.99);
      }, { threshold: 0.99 });
      end.observe(last);

      destroyRef.onDestroy(() => {
        band.disconnect();
        end.disconnect();
      });
    });
  }

  isActive(id: string): boolean {
    return this.active() === id;
  }
}
