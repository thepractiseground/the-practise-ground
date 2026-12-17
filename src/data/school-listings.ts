// Schools listed on /schools/<city>. A school is added ONLY after it has
// confirmed through the listing form (consent recorded in the form's responses
// sheet). Every field below is as provided by the school in that form.

export type AdmissionsStatus = "Open" | "Opening soon" | "Closed";

export type ListedSchool = {
  name: string;
  town: string;
  boards: string[];
  address: string;
  email: string;
  website: string;
  admissionsUrl?: string;
  admissionsStatus?: AdmissionsStatus;
  /** Date the school confirmed via the form, YYYY-MM-DD. */
  confirmed: string;
};

export type SchoolCity = {
  slug: string;
  name: string;
  district: string;
  /** Towns shown as tabs, in this order (only towns with listed schools appear). */
  towns: string[];
  schools: ListedSchool[];
};

// Google Form "List your school on The Practise Ground". Empty until the form exists.
export const LISTING_FORM_URL = "";

export const TUMAKURU: SchoolCity = {
  slug: "tumakuru",
  name: "Tumakuru",
  district: "Tumakuru district",
  towns: [
    "Tumakuru", "Tiptur", "Sira", "Gubbi", "Kunigal", "Koratagere",
    "Madhugiri", "Pavagada", "Turuvekere", "Chiknayakanahalli",
  ],
  schools: [],
};

/** Below this many listed schools the page stays out of search results. */
export const MIN_SCHOOLS_TO_INDEX = 3;
