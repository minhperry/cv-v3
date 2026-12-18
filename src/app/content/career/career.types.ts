export type CareerEntry = {
  id: string,
  org: string,
  carriedOverFrom?: string,
  roles: [CareerRole, ...CareerRole[]],
  descKey: string,
}

export type CareerRole = {
  titleKey: string,
  start: string,
  end?: string,
}
