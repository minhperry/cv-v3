import { Component, input } from "@angular/core";
import { TranslatePipe } from "@ngx-translate/core";
import { Link } from "../../../ui/link/link";
import { ProjectCardItem } from "../../../content/projects/projects.type";
import { TechChip } from "../../../ui/chip/tech-chip";

@Component({
  selector: 'p-project-card',
  templateUrl: './project-card.html',
  styleUrl: './project-card.scss',
  imports: [TranslatePipe, Link, TechChip]
})
export class ProjectCard {
  project = input.required<ProjectCardItem>();
  textRight = input<boolean>(false);
}