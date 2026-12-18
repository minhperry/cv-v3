import { Component, inject } from "@angular/core";
import { TranslatePipe } from "@ngx-translate/core";
import { LocaleService } from "../../i18n/locale.service";

@Component({
  selector: 'p-lang-switcher',
  templateUrl: './lang-switcher.html',
  styleUrl: './lang-switcher.scss',
  imports: [TranslatePipe]
})
export class LangSwitcher {
  protected locale = inject(LocaleService);

  readonly options = [
    { id: 'de', name: 'Deutsch' },
    { id: 'en', name: 'English' },
  ] as const;
}
