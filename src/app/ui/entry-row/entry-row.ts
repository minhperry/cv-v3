import { Component, computed, input } from "@angular/core";
import { TranslatePipe } from "@ngx-translate/core";
import { CareerEntry } from "../../content/career/career.types";

@Component({
  selector: 'p-entry-row',
  templateUrl: './entry-row.html',
  styleUrl: './entry-row.scss',
  imports: [TranslatePipe]
})
export class CareerEntryRow {
  entry = input.required<CareerEntry>();

  start = computed(() => this.entry().roles[0].start);
  end = computed(() => this.entry().roles.at(-1)?.end);
}
