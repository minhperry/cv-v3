import { Component, input } from "@angular/core";
import { TranslatePipe } from "@ngx-translate/core";
import { SectionId } from "../../content/sections";

@Component({
  selector: 'p-section-frame',
  templateUrl: './section-frame.html',
  styleUrl: './section-frame.scss',
  imports: [TranslatePipe]
})
export class SectionFrame {
  sectionId = input.required<SectionId>();
}
