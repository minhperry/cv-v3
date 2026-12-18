import { Component } from "@angular/core";
import { TranslatePipe } from "@ngx-translate/core";
import { SECTIONS } from "../../content/sections";
import { ScrollSpy } from "../../directives/scroll-spy";

@Component({
  selector: 'site-nav',
  templateUrl: './site-nav.html',
  styleUrl: './site-nav.scss',
  imports: [TranslatePipe, ScrollSpy]
})
export class SiteNav {
  readonly sections = SECTIONS;
  // The hero is spied on too, so no link is highlighted at the top of the page.
  readonly spied = ['top', ...SECTIONS];
}
