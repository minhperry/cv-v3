import { Component } from "@angular/core";
import { TranslatePipe } from "@ngx-translate/core";

@Component({
  selector: "hero",
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
  imports: [TranslatePipe]
})
export class HeroPanel {
  readonly facts = ['available', 'education', 'location'];
}
