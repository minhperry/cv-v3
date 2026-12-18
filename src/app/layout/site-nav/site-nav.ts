import { Component } from "@angular/core";
import { TranslatePipe } from "@ngx-translate/core";
import { SECTIONS } from "../../content/sections";
import { ScrollSpy } from "../../directives/scroll-spy";
import { LangSwitcher } from "../../ui/lang-switcher/lang-switcher";

@Component({
  selector: 'site-nav',
  templateUrl: './site-nav.html',
  styleUrl: './site-nav.scss',
  imports: [TranslatePipe, ScrollSpy, LangSwitcher]
})
export class SiteNav {
  readonly sections = SECTIONS;
  readonly spied = ['top', ...SECTIONS];
}
