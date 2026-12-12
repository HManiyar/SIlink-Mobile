/** A kind of system an SI installs, e.g. CCTV or fire alarm. Managed by the admin (SIL-55). */
export interface SystemType {
  id: number;
  name: string;
}

/** Indian state used for head office, areas served and filters. */
export interface State {
  id: number;
  name: string;
}
