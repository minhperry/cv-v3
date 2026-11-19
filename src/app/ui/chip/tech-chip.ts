import { Component, computed, input } from "@angular/core";
import { Skill, SKILLS } from "../../content/skills/skills.types";
import { SkillChip } from "./chip";

@Component({
  selector: 'p-tech-chip',
  template: `
    <p-chip [basic]="false">
      {{ techName() }}
    </p-chip>
  `,
  styles: ``,
  imports: [SkillChip]
})
export class TechChip {
  private SKILLS = SKILLS;

  techKey = input<Skill>();
  private techValue = computed(() => this.SKILLS[this.techKey()!!]
  );

  techName = computed(() => {
    return this.techValue()?.name ?? '';
  });
}