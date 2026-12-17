// Schools on /schools/<city>.
//
// Every school starts from its official CBSE record (SARAS directory), which the
// school itself filed: name, address, classes and website. These are listed
// without asking. A school becomes `verified` only after it checks its details
// through the listing form; only then are its chosen contact email and
// admissions link shown. Corrections or removal requests: act the same day.

export type AdmissionsStatus = "Open" | "Opening soon" | "Closed";

export type ListedSchool = {
  /** CBSE affiliation number (unique id; also lets parents verify on SARAS). */
  affiliationNo: string;
  name: string;
  town: string;
  boards: string[];
  /** e.g. "Up to Class 10" (CBSE "Secondary") or "Up to Class 12" ("Senior Secondary"). */
  classes: string;
  address: string;
  website?: string;
  /** Set only after the school checks its details via the form. */
  verified?: {
    date: string; // YYYY-MM-DD
    email?: string;
    admissionsUrl?: string;
    admissionsStatus?: AdmissionsStatus;
  };
};

export type SchoolCity = {
  slug: string;
  name: string;
  district: string;
  /** Source and date of the base list. */
  source: string;
  /** Towns shown as tabs, in this order (only towns with listed schools appear). */
  towns: string[];
  schools: ListedSchool[];
};

// Google Form for schools to check their listing. Empty until the form exists.
export const LISTING_FORM_URL = "https://forms.gle/VEinh9HHhXh5QxJ38";

export const TUMAKURU: SchoolCity = {
  slug: "tumakuru",
  name: "Tumakuru",
  district: "Tumakuru district",
  source: "CBSE school directory (SARAS), December 2026",
  towns: [
    "Tumakuru", "Tiptur", "Sira", "Gubbi", "Kunigal", "Koratagere",
    "Madhugiri", "Pavagada", "Turuvekere", "Chiknayakanahalli",
  ],
  schools: [
    { affiliationNo: "831447", name: "Green Berg International School", town: "Tumakuru", boards: ["CBSE"], classes: "Up to Class 10", address: "Kannenahally, Bellavi Road, Bugudanahalli Post, Tumakuru 572107", website: "https://gbistumkur.in" },
    { affiliationNo: "830151", name: "HMS Public School", town: "Tumakuru", boards: ["CBSE"], classes: "Up to Class 10", address: "HMS Complex, Kesramadu Post, NH 4, Manchakalkuppe, Tumakuru" },
    { affiliationNo: "830542", name: "Jain Public School", town: "Tumakuru", boards: ["CBSE"], classes: "Up to Class 10", address: "NH-4 Service Road, Oorkere, Tumakuru 572101", website: "http://jpstumakuru.com" },
    { affiliationNo: "840018", name: "Jawahar Navodaya Vidyalaya", town: "Tumakuru", boards: ["CBSE"], classes: "Up to Class 12", address: "Gollahalli, Urdigere Post, Tumakuru 572140", website: "https://navodaya.gov.in/nvs/nvs-school/TUMKUR/en/" },
    { affiliationNo: "830776", name: "Kids International", town: "Tumakuru", boards: ["CBSE"], classes: "Up to Class 10", address: "Chenenahalli Cross, Bellavi, Tumakuru Taluk 572107", website: "www.kidscbseschool.com" },
    { affiliationNo: "830167", name: "Maruthi Public School", town: "Tumakuru", boards: ["CBSE"], classes: "Up to Class 10", address: "Abhayapuri, Malekote, Tumakuru", website: "www.mpstumkur.org" },
    { affiliationNo: "830112", name: "Maruthi Vidya Kendra", town: "Tumakuru", boards: ["CBSE"], classes: "Up to Class 10", address: "4½ km, Belagumba Village, Tumakuru 572104", website: "www.mvk.edu.in" },
    { affiliationNo: "831618", name: "Narayana E-Techno School", town: "Tumakuru", boards: ["CBSE"], classes: "Up to Class 12", address: "Sy. No. 297/1, Sharadha Devi Nagar Extension, Tumakuru 572103", website: "https://www.narayanaschools.in/karnataka/tumkur/" },
    { affiliationNo: "831628", name: "Orchids The International School", town: "Tumakuru", boards: ["CBSE"], classes: "Up to Class 10", address: "Plot No. 93A, Survey No. 6, Lingapura Village, Kasaba Hobli, Antharasanahalli 1st Phase Industrial Area, Tumakuru 572106", website: "https://orchidsinternationalschooltumkur.com/" },
    { affiliationNo: "800029", name: "PM SHRI Kendriya Vidyalaya", town: "Tumakuru", boards: ["CBSE"], classes: "Up to Class 12", address: "Amalapura, Arakere Post, Tumakuru 572106", website: "www.tumkur.kvs.ac.in" },
    { affiliationNo: "830944", name: "Podar International School", town: "Tumakuru", boards: ["CBSE"], classes: "Up to Class 10", address: "Survey No. 176/2 & 28/02, Gulur, Tumakuru 572118", website: "https://www.podareducation.org/school/tumkur" },
    { affiliationNo: "830454", name: "Prudence International Residential School", town: "Tumakuru", boards: ["CBSE"], classes: "Up to Class 10", address: "Kodigenahalli Road, Pemmanahalli, Hirehalli 572168", website: "www.prudenceschool.com" },
    { affiliationNo: "831605", name: "Seshadripuram English School", town: "Tumakuru", boards: ["CBSE"], classes: "Up to Class 10", address: "CA Site No. 4, Veerasagara Layout, Gangasandra Main Road, Melekote, Tumakuru 572105", website: "www.sestmk.ac.in" },
    { affiliationNo: "830549", name: "Shree Basaveshwara Primary School", town: "Tumakuru", boards: ["CBSE"], classes: "Up to Class 10", address: "Exhibition Premises, Sree Siddaganga Math, Tumakuru 572104", website: "www.basaveswaraps.org" },
    { affiliationNo: "831507", name: "Sree Gurukul Primary and High School", town: "Tumakuru", boards: ["CBSE"], classes: "Up to Class 10", address: "2nd Cross, 2nd Block, Siddarameshwara Extension, Tumakuru 572103", website: "https://sreegurukul.in/" },
    { affiliationNo: "830498", name: "Sri Chaitanya Techno School, Kyathsandra", town: "Tumakuru", boards: ["CBSE"], classes: "Up to Class 12", address: "Kyathsandra, Tumakuru 572104", website: "www.srichaitanyaschool.net" },
    { affiliationNo: "831232", name: "Sri Chaitanya Techno School, Horepete", town: "Tumakuru", boards: ["CBSE"], classes: "Up to Class 10", address: "Horepete Extension, Kothithopu, Tumakuru 572102", website: "http://srichaitanyaschoolhorpete.net/" },
    { affiliationNo: "830440", name: "Sri Rajarajeshwari Public School", town: "Tumakuru", boards: ["CBSE"], classes: "Up to Class 12", address: "Belagumba, Tumakuru 572104", website: "www.srpstumkur.in" },
    { affiliationNo: "830538", name: "Sri Sai Shiksha Niketan School", town: "Tumakuru", boards: ["CBSE"], classes: "Up to Class 10", address: "Sri Sai Baba Temple Road, Sri Sharada Devi Nagara 2nd Stage, Tumakuru 572103" },
    { affiliationNo: "830257", name: "St. Mary's School", town: "Tumakuru", boards: ["CBSE"], classes: "Up to Class 12", address: "Behind APMC Yard, Batawadi, Tumakuru 572103", website: "http://stmaryscbsetumkur.edu.in" },
    { affiliationNo: "830049", name: "TVS Academy", town: "Tumakuru", boards: ["CBSE"], classes: "Up to Class 10", address: "Opposite HMT Main Gate, Tumakuru 572103", website: "http://www.tvsacademytumkur.com" },
    { affiliationNo: "830214", name: "Vidyavaridhi International School, Huliyar", town: "Chiknayakanahalli", boards: ["CBSE"], classes: "Up to Class 10", address: "Suvarnamukhi Campus, Ballakatte, Huliyar 572218", website: "www.vidyavaridhihuliyar.org" },
    { affiliationNo: "831311", name: "Vidyavaridhi International School, Chiknayakanahalli", town: "Chiknayakanahalli", boards: ["CBSE"], classes: "Up to Class 10", address: "Shettikere Main Road, Chiknayakanahalli Taluk 572226", website: "https://viscnh.vidyavaridhigroup.com/" },
    { affiliationNo: "831295", name: "CIT Public School", town: "Gubbi", boards: ["CBSE"], classes: "Up to Class 10", address: "BH Road, Gubbi Taluk 572216", website: "https://citpublicschool.org" },
    { affiliationNo: "831404", name: "Elite International School", town: "Gubbi", boards: ["CBSE"], classes: "Up to Class 10", address: "NS Road, Kadaba, Gubbi Taluk 572219", website: "https://eliteis.in/" },
    { affiliationNo: "830967", name: "Green Wood International School", town: "Gubbi", boards: ["CBSE"], classes: "Up to Class 10", address: "Benachigere Gate, BH Road, Gubbi Taluk 572223", website: "www.gwischool.com" },
    { affiliationNo: "831134", name: "Venus International School", town: "Gubbi", boards: ["CBSE"], classes: "Up to Class 10", address: "Behind Marlu Basaveshwara Temple, Chelur, Gubbi Taluk 572117", website: "https://venusinternationalschoolchelur.com/" },
    { affiliationNo: "820087", name: "Ekalavya Model Residential School", town: "Koratagere", boards: ["CBSE"], classes: "Up to Class 12", address: "Bajjanahalli, Hanchihalli Post, Koratagere Taluk 572129", website: "https://www.emrsbajjanahalli.in/" },
    { affiliationNo: "830452", name: "J K Memorial Central School", town: "Koratagere", boards: ["CBSE"], classes: "Up to Class 10", address: "Kamenahalli, Koratagere 572129", website: "www.jklcentralschool.newconceptschool.com" },
    { affiliationNo: "831095", name: "Sri Raghavendra International School", town: "Koratagere", boards: ["CBSE"], classes: "Up to Class 10", address: "Urdigere Main Road, Koratagere 572129", website: "www.raghavendraschool.com" },
    { affiliationNo: "830964", name: "Arvind International Residential School", town: "Kunigal", boards: ["CBSE"], classes: "Up to Class 10", address: "Girigowdanapalya Gate, Maddur Road, Kunigal 572130", website: "https://www.arvindinternational.in" },
    { affiliationNo: "830695", name: "Cordial School", town: "Madhugiri", boards: ["CBSE"], classes: "Up to Class 10", address: "Raghavendra Extension, Madhugiri 572132", website: "www.cordialinternationalschool.net" },
    { affiliationNo: "830962", name: "Sree Shala Sunshine English School", town: "Pavagada", boards: ["CBSE"], classes: "Up to Class 10", address: "Challakere Road, Pavagada 561202", website: "https://sreeshala.in/" },
    { affiliationNo: "831001", name: "The New Empress Public English Higher Primary School", town: "Pavagada", boards: ["CBSE"], classes: "Up to Class 10", address: "Lingadahalli Post, Pavagada Taluk 561202", website: "www.tneps.com" },
    { affiliationNo: "831611", name: "Delhi World School", town: "Sira", boards: ["CBSE"], classes: "Up to Class 10", address: "Opposite Old Taluk Office, Old NH Road, Sira 572137", website: "https://www.delhiworldschoolsira.com/" },
    { affiliationNo: "820066", name: "Dr. A.P.J. Abdul Kalam Residential School", town: "Sira", boards: ["CBSE"], classes: "Up to Class 12", address: "Sira Taluk 572139", website: "http://mmrsn.karnataka.gov.in/tumakuru" },
    { affiliationNo: "830985", name: "Shree Sharada International Cambridge School", town: "Sira", boards: ["CBSE"], classes: "Up to Class 10", address: "Huildore Post, Sira Taluk 572137", website: "https://ssicsschool.com/" },
    { affiliationNo: "831128", name: "The Florence Public School", town: "Sira", boards: ["CBSE"], classes: "Up to Class 10", address: "Madalur Road, Baragur 572113", website: "www.theflorencepublicschool.in" },
    { affiliationNo: "830710", name: "The Presidency Public School", town: "Sira", boards: ["CBSE"], classes: "Up to Class 10", address: "Gurukula Amrapura Road, Sira 572137", website: "https://cbse.tpps.edu.in/" },
    { affiliationNo: "830872", name: "Deeksha Heritage School", town: "Tiptur", boards: ["CBSE"], classes: "Up to Class 10", address: "Vidyanagar, Tiptur 572202", website: "www.deekshaheritageschool.org" },
    { affiliationNo: "830097", name: "Kalpatru Central School", town: "Tiptur", boards: ["CBSE"], classes: "Up to Class 10", address: "Vidya Nagar, BH Road, Tiptur 572202", website: "www.kcstiptur.org" },
    { affiliationNo: "830830", name: "Badarikashrama Vidyashala", town: "Turuvekere", boards: ["CBSE"], classes: "Up to Class 10", address: "Madihalli PO, Turuvekere Taluk 572227", website: "www.bavidyashala.org" },
    { affiliationNo: "830803", name: "Sri Muneeshwara Gurukula Vidyamandira", town: "Turuvekere", boards: ["CBSE"], classes: "Up to Class 10", address: "Muneeshwaranagar (Chimmanahalli), Doddaghoraghatta Post, Dandinashivara Hobli, Turuvekere Taluk 572220", website: "http://muneeshwaragurukul.org" },
  ],
};

/** Below this many listed schools the page stays out of search results. */
export const MIN_SCHOOLS_TO_INDEX = 3;
