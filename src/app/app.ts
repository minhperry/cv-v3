import { Component } from '@angular/core';
import { HeroPanel } from './sections/hero/hero';
import { ContactPanel } from './sections/contact/contact';
import { SkillsPanel } from './sections/skills/skills';
import { ProjectsPanel } from './sections/projects/projects';
import { CareerPanel } from './sections/career/career';
import { SiteNav } from './layout/site-nav/site-nav';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
  imports: [SiteNav, HeroPanel, ContactPanel, SkillsPanel, ProjectsPanel, CareerPanel],
})
export class App {}
