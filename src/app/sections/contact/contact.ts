import { Component } from "@angular/core";
import { TranslatePipe } from "@ngx-translate/core";
import { Link } from "../../ui/link/link";
import { SectionFrame } from "../../ui/section-frame/section-frame";

@Component({
  selector: 'contact',
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
  imports: [TranslatePipe, Link, SectionFrame]
})
export class ContactPanel {
  readonly year = new Date().getFullYear();

  // icon is the file name in public/icons
  readonly profiles = [
    { name: 'GitHub', icon: 'github', url: 'https://github.com/minhperry' },
    { name: 'GitLab', icon: 'gitlab', url: 'https://gitlab.com/minhperry' },
    { name: 'Forgejo', icon: 'forgejo', url: 'https://git.minhperry.de/minh' },
    { name: 'LinkedIn', icon: 'linkedin', url: 'https://www.linkedin.com/in/ptm2002' },
    { name: 'Xing', icon: 'xing', url: 'https://www.xing.com/profile/TuanMinh_Phan' },
  ];
}
