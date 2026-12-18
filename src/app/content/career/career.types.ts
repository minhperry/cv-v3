export type CareerEntry = {
  id: string,
  org: string,
  /** Previous employer whose product and team moved to `org`. */
  carriedOverFrom?: string,
  /** Oldest first. More than one role renders as a progression. */
  roles: [CareerRole, ...CareerRole[]],
  descKey: string,
}

export type CareerRole = {
  titleKey: string,
  /** MM.YYYY */
  start: string,
  /** MM.YYYY, left out while the role is ongoing. */
  end?: string,
}
