import { Component } from "@angular/core";
import { TranslatePipe } from "@ngx-translate/core";
import { InfoTip } from "../../ui/info-tip/info-tip";
import { Link } from "../../ui/link/link";
import { SectionFrame } from "../../ui/section-frame/section-frame";

@Component({
  selector: 'contact',
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
  imports: [TranslatePipe, InfoTip, Link, SectionFrame]
})
export class ContactPanel {
  readonly year = new Date().getFullYear();
}
