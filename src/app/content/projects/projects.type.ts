import { Skill } from "../skills/skills.types"

export type ProjectCardItem = {
  imgUrl: string,
  titleKey: string,
  descKey: string,
  stack?: Skill[],
  links?: ProjectLink[],
}

type ProjectLink = {
  label: string,
  url: string,
}