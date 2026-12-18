import { Component } from "@angular/core";
import { ProjectCard } from "./project-card/project-card";
import { ProjectCardItem } from "../../content/projects/projects.type";
import { SectionFrame } from "../../ui/section-frame/section-frame";

@Component({
  selector: 'projects',
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
  imports: [ProjectCard, SectionFrame]
})
export class ProjectsPanel {
  projects: ProjectCardItem[] = [
    {
      imgUrl: 'https://cdn.minhperry.de/images/skyblock.png',
      titleKey: 'projects.skyblock.title',
      descKey: 'projects.skyblock.desc',
      stack: ['angular', 'typescript', 'tailwind', 'expressjs'],
      links: [
        { label: 'Live', url: 'https://skyblock.minhperry.de' },
        { label: 'Forgejo', url: 'https://git.minhperry.de/minh/skyblock-simulator' },
      ],
    },
    {
      imgUrl: '',
      titleKey: 'projects.homelab.title',
      descKey: 'projects.homelab.desc',
      stack: ['linux', 'docker', 'caddy', 'nginx', 'cloudflare', 'hetzner', 'bash', 'debian'],
    },
    {
      imgUrl: 'https://cdn.minhperry.de/images/skyhanni-logo.png',
      titleKey: 'projects.skyhanni.title',
      descKey: 'projects.skyhanni.desc',
      stack: ['kotlin', 'mc-forge'],
      links: [
        { label: 'GitHub', url: 'https://github.com/hannibal002/SkyHanni' }
      ],
    },
    {
      imgUrl: 'https://chibi.minhperry.de/eto2fw2PAnMf.png',
      titleKey: 'projects.swp.title',
      descKey: 'projects.swp.desc',
      stack: ['kotlin', 'junit']
    },
  ]
}