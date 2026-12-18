import { DestroyRef, Directive, afterNextRender, inject, input, signal } from "@angular/core";

/** Tracks which of the given element ids is currently being read. */
@Directive({
  selector: '[pScrollSpy]',
  exportAs: 'scrollSpy'
})
export class ScrollSpy {
  ids = input.required<readonly string[]>({ alias: 'pScrollSpy' });

  private crossing = signal<string | null>(null);
  private atEnd = signal(false);

  constructor() {
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      const targets = this.ids()
        .map(id => document.getElementById(id))
        .filter(el => el !== null);
      const last = targets.at(-1);
      if (!last) return;

      // A thin band 30% down the viewport: the section crossing it is active.
      const band = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) this.crossing.set(entry.target.id);
        }
      }, { rootMargin: '-30% 0px -69% 0px' });
      targets.forEach(el => band.observe(el));

      // A short last section never reaches the band, so it wins once fully visible.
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
    return (this.atEnd() ? this.ids().at(-1) : this.crossing()) === id;
  }
}
