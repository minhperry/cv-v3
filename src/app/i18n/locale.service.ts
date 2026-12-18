import { DOCUMENT, Injectable, inject, signal } from "@angular/core";
import { TranslateService } from "@ngx-translate/core";
import { firstValueFrom } from "rxjs";

export const LOCALES = ['de', 'en'] as const;
export type Locale = typeof LOCALES[number];

const STORAGE_KEY = 'lang';

@Injectable({ providedIn: 'root' })
export class LocaleService {
  private translate = inject(TranslateService);
  private document = inject(DOCUMENT);

  private readonly active = signal<Locale>('en');
  readonly current = this.active.asReadonly();

  init(): Promise<void> {
    return this.apply(this.fromUrl() ?? this.fromStorage() ?? this.fromBrowser() ?? 'en');
  }

  choose(locale: Locale): void {
    try {
      localStorage.setItem(STORAGE_KEY, locale);
    } catch {}

    const url = new URL(location.href);
    url.searchParams.set('lang', locale);
    history.replaceState(history.state, '', url);

    this.apply(locale);
  }

  private async apply(locale: Locale): Promise<void> {
    this.active.set(locale);
    this.document.documentElement.lang = locale;
    await firstValueFrom(this.translate.use(locale)).catch(err => console.error(err));
  }

  private fromUrl(): Locale | undefined {
    return toLocale(new URLSearchParams(location.search).get('lang'));
  }

  private fromStorage(): Locale | undefined {
    try {
      return toLocale(localStorage.getItem(STORAGE_KEY));
    } catch {
      return undefined;
    }
  }

  private fromBrowser(): Locale | undefined {
    return navigator.languages.map(toLocale).find(locale => locale !== undefined);
  }
}

function toLocale(tag: string | null): Locale | undefined {
  const language = tag?.toLowerCase().split('-')[0];
  return LOCALES.find(locale => locale === language);
}
