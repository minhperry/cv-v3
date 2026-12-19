import { Component } from "@angular/core";
import { TranslatePipe } from "@ngx-translate/core";
import { CareerEntry } from "../../content/career/career.types";
import { CareerEntryRow } from "../../ui/entry-row/entry-row";
import { Link } from "../../ui/link/link";
import { SectionFrame } from "../../ui/section-frame/section-frame";

@Component({
  selector: 'career',
  templateUrl: './career.html',
  styleUrl: './career.scss',
  imports: [TranslatePipe, CareerEntryRow, Link, SectionFrame]
})
export class CareerPanel {
  entries: CareerEntry[] = [
    {
      id: 'palooza',
      org: 'palooza Cloud GmbH',
      carriedOverFrom: "Buddy's Innovations GmbH",
      roles: [
        { titleKey: 'career.palooza.working-student', start: '07.2025', end: '05.2026' },
        { titleKey: 'career.palooza.engineer', start: '06.2026' },
      ],
      descKey: 'career.palooza.desc',
    },
    {
      id: 'degree',
      org: 'TU Dortmund',
      roles: [
        { titleKey: 'career.degree.role', start: '10.2021', end: '04.2026' },
      ],
      descKey: 'career.degree.desc',
    },
    {
      id: 'tutor',
      org: 'TU Dortmund',
      roles: [
        { titleKey: 'career.tutor.role', start: '04.2024', end: '09.2024' },
      ],
      descKey: 'career.tutor.desc',
    },
  ]
}
