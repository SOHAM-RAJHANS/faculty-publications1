
export interface Faculty {
  id: string;
  name: string;
}

export enum PublicationType {
  JOURNAL = 'Journal',
  CONFERENCE = 'Conference',
  BOOK = 'Book',
  UNKNOWN = 'Unknown',
}

export interface Publication {
  id: string;
  title: string;
  authors: string[];
  venue: string;
  year: number;
  doi: string | null;
  url: string | null;
  type: PublicationType;
}
