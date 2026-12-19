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
  /** For an area of a big city (e.g. Whitefield in Bangalore): the city page it belongs to. */
  parent?: { name: string; slug: string };
  /** What the tabs are: "town" (default) or "neighbourhood". */
  placeNoun?: "town" | "neighbourhood";
  /** Answer to "Is this every school in …?" when it differs from the district wording. */
  coverage?: string;
  /** How the place is named in headings when "<name>, <parent>" reads badly (e.g. "Bengaluru Rural"). */
  fullName?: string;
  /** Page title, when the default wording doesn't name the towns people search for. */
  title?: string;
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

export const SHIVAMOGGA: SchoolCity = {
  slug: "shivamogga",
  name: "Shivamogga",
  district: "Shivamogga district",
  source: "CBSE school directory (SARAS), December 2026",
  towns: ["Shivamogga", "Bhadravathi", "Sagar", "Shikaripura", "Soraba", "Hosanagara"],
  schools: [
    { affiliationNo: "830477", name: "BGS Central School", town: "Bhadravathi", boards: ["CBSE"], classes: "Up to Class 10", address: "Karehalli, Bhadravathi 577301", website: "www.bgscskarehalli.org" },
    { affiliationNo: "831657", name: "Poornaprajna Education Centre", town: "Bhadravathi", boards: ["CBSE"], classes: "Up to Class 10", address: "Lower Hutha, BH Road, Bhadravathi 577301", website: "www.ppecbdvt.in" },
    { affiliationNo: "831019", name: "Spoorti International School", town: "Bhadravathi", boards: ["CBSE"], classes: "Up to Class 10", address: "Sri Visveswaraya Nagar, Bypass Road, Bhadravathi 577301", website: "www.spoortiinternationalschool.com" },
    { affiliationNo: "830860", name: "Sri Sathya Sai Jnana Peeta", town: "Bhadravathi", boards: ["CBSE"], classes: "Up to Class 10", address: "New Town, Bhadravathi 577301", website: "www.sssaie.com" },
    { affiliationNo: "830237", name: "St. Joseph's School", town: "Bhadravathi", boards: ["CBSE"], classes: "Up to Class 10", address: "Gandhi Nagar, Bhadravathi 577301", website: "www.stjosephbdvt.in" },
    { affiliationNo: "831009", name: "Sri Ramakrishna Residential International School", town: "Hosanagara", boards: ["CBSE"], classes: "Up to Class 10", address: "Hosanagara, Shivamogga District 577418", website: "https://ramakrishnagurukulaashramahnr.in/" },
    { affiliationNo: "830116", name: "Hongirana School of Excellence", town: "Sagar", boards: ["CBSE"], classes: "Up to Class 10", address: "Amatekoppa, Heggodu Post, Sagar Taluk 577417", website: "www.hongirana.edu.in" },
    { affiliationNo: "831772", name: "Jnanasagara Public School", town: "Sagar", boards: ["CBSE"], classes: "Up to Class 10", address: "Ikkeri Road, Chipli Cross, Kalmane Post, Sagar Taluk 577401", website: "https://jnanasagara.hippocampus.in/" },
    { affiliationNo: "830795", name: "Sri Ramakrishna Vivekananda Residential School", town: "Sagar", boards: ["CBSE"], classes: "Up to Class 10", address: "Madsur-Lingadahalli (M.L. Halli), Sagar Taluk 577434", website: "http://ramakrishnagurukulaashramasag.in" },
    { affiliationNo: "830275", name: "Kumadvathi Residential Central School", town: "Shikaripura", boards: ["CBSE"], classes: "Up to Class 10", address: "Shivamogga Road, Shikaripura 577427", website: "www.kumadvathicentralschool.org" },
    { affiliationNo: "830293", name: "Sree Channamallikarjuna CBSE School", town: "Shikaripura", boards: ["CBSE"], classes: "Up to Class 10", address: "Shikaripura 577427", website: "www.scmcbse.edu.in" },
    { affiliationNo: "831219", name: "Sridhar International School", town: "Shikaripura", boards: ["CBSE"], classes: "Up to Class 10", address: "Shikaripura Taluk 577428", website: "www.sridharschool.info" },
    { affiliationNo: "830798", name: "Vrushabha School", town: "Shikaripura", boards: ["CBSE"], classes: "Up to Class 10", address: "Chennalli Cross, Masur Road, Shikaripura 577427", website: "www.vrushabhacbseschool.com" },
    { affiliationNo: "830664", name: "Akshara School", town: "Shivamogga", boards: ["CBSE"], classes: "Up to Class 10", address: "Akshara Nagara, Chennamumbapura, opp. JNNCE, Savalanga Road, Shivamogga 577204", website: "www.mhmetaksharasmg.org/aksharaschool" },
    { affiliationNo: "830362", name: "Bharatiya Vidya Bhavan Dr. D. Krishnamurthy & Smt. D. Shakuntalamma Memorial School", town: "Shivamogga", boards: ["CBSE"], classes: "Up to Class 10", address: "Vidyanagara, Shivamogga 577203", website: "www.bhavanshivamogga.org" },
    { affiliationNo: "830141", name: "Cambridge International Public School", town: "Shivamogga", boards: ["CBSE"], classes: "Up to Class 8", address: "CA 2/2, Vinobanagar 2nd Stage, Shivamogga 577204" },
    { affiliationNo: "831022", name: "Delhi International School", town: "Shivamogga", boards: ["CBSE"], classes: "Up to Class 10", address: "Gurupura, Holehonnur Road, Shivamogga 577203", website: "www.delhiinternationalshimoga.com" },
    { affiliationNo: "831459", name: "Delhi World School", town: "Shivamogga", boards: ["CBSE"], classes: "Up to Class 10", address: "NH-206, Atal Bihari Vajpayee Layout, Sagar Road, Malligenahalli, Shivamogga 577206", website: "www.delhiworldschool.com" },
    { affiliationNo: "820063", name: "Dr. A.P.J. Abdul Kalam Residential School", town: "Shivamogga", boards: ["CBSE"], classes: "Up to Class 12", address: "Gondhichatnahalli Post, Shivamogga 577216", website: "http://mmrsn.karnataka.gov.in/shimoga" },
    { affiliationNo: "831395", name: "Future International School", town: "Shivamogga", boards: ["CBSE"], classes: "Up to Class 10", address: "10th Cross, 100 Feet Road, Ilyas Nagar, Shivamogga 577202", website: "https://futureinternationalschool.co.in/" },
    { affiliationNo: "830943", name: "Jain Public School", town: "Shivamogga", boards: ["CBSE"], classes: "Up to Class 10", address: "Sy. No. 53/6–53/8, BH Road, Nidige Village, Shivamogga 577204", website: "www.jpsshivamogga.com" },
    { affiliationNo: "830077", name: "Janadeepa School", town: "Shivamogga", boards: ["CBSE"], classes: "Up to Class 12", address: "B. Beeranahalli Cross, Holehonnur Road (10 km), Shivamogga 577227", website: "https://www.jnanadeepa.com/" },
    { affiliationNo: "830661", name: "Jnanasagara Central School", town: "Shivamogga", boards: ["CBSE"], classes: "Up to Class 10", address: "Kommanalu, Savalanga Road, Shivamogga Taluk 577225", website: "www.jnanasagaracentralschool.com" },
    { affiliationNo: "831479", name: "Lakshya School", town: "Shivamogga", boards: ["CBSE"], classes: "Up to Class 8", address: "2/3 Kote, Ganguru, Shivamogga 577204", website: "www.lakshyaschools.org" },
    { affiliationNo: "830110", name: "Mandara Jnanadayini School", town: "Shivamogga", boards: ["CBSE"], classes: "Up to Class 10", address: "Anupinakatte Road, Gopashetty Koppa, Shivamogga 577205", website: "www.mandaraschools.com" },
    { affiliationNo: "831511", name: "Mount Carmel School", town: "Shivamogga", boards: ["CBSE"], classes: "Up to Class 10", address: "Jnana Vihar Extension, Uragadur, Shivamogga 577203", website: "www.mountcarmelsmg.com" },
    { affiliationNo: "830333", name: "National Public School", town: "Shivamogga", boards: ["CBSE"], classes: "Up to Class 10", address: "Sheshadripuram, Shivamogga 577201", website: "https://npsshivamogga.co.in" },
    { affiliationNo: "831090", name: "Open Minds World School", town: "Shivamogga", boards: ["CBSE"], classes: "Up to Class 12", address: "NH 13, Holehonnur Road, Javalli, Shivamogga 577227", website: "www.openmindsworld.org" },
    { affiliationNo: "830355", name: "PES Public School", town: "Shivamogga", boards: ["CBSE"], classes: "Up to Class 10", address: "NH 206, Sagar Road, Shivamogga 577204", website: "http://www.pestrust.edu.in/pesps" },
    { affiliationNo: "800037", name: "PM SHRI Kendriya Vidyalaya Shivamogga", town: "Shivamogga", boards: ["CBSE"], classes: "Up to Class 12", address: "NR Pura–Sringeri Highway, Nidige PO, near Waddinkoppa, Santhekaduru, Shivamogga 577222", website: "https://shivamogga.kvs.ac.in/" },
    { affiliationNo: "840006", name: "PM SHRI School Jawahar Navodaya Vidyalaya", town: "Shivamogga", boards: ["CBSE"], classes: "Up to Class 12", address: "Gajanur Post, Shivamogga 577202", website: "https://navodaya.gov.in/nvs/en/Home1" },
    { affiliationNo: "831716", name: "Pace International School", town: "Shivamogga", boards: ["CBSE"], classes: "Up to Class 10", address: "Tevarachatnahalli, Shivamogga 577216", website: "https://www.pacesmg.in/" },
    { affiliationNo: "830698", name: "Podar International School, Airport Road", town: "Shivamogga", boards: ["CBSE"], classes: "Up to Class 10", address: "Survey No. 6/4, Oddinakoppa, Airport Cross Road, Shivamogga 577203", website: "www.podareducation.org/school/shimoga" },
    { affiliationNo: "831344", name: "Podar International School, Gopalagowda Extension", town: "Shivamogga", boards: ["CBSE"], classes: "Up to Class 10", address: "Sy. No. 53/11 & 53/3, Anupinakatte Road, near Bethel Church, Gopalagowda Extension, Shivamogga 577205", website: "www.podareducation.org/school/shimoga-gopalagowda/" },
    { affiliationNo: "831381", name: "Police Public School", town: "Shivamogga", boards: ["CBSE"], classes: "Up to Class 10", address: "8th Battalion KSRP Campus, Machenahalli, Nidige Post, Shivamogga Taluk 577222", website: "https://www.policepublicschoolshivamogga.org" },
    { affiliationNo: "831472", name: "Saandeepani English School", town: "Shivamogga", boards: ["CBSE"], classes: "Up to Class 10", address: "Aravinda Nagar, Shivamogga 577204", website: "https://www.saandeepanischool.com/" },
    { affiliationNo: "831684", name: "Sri Chaitanya Techno School", town: "Shivamogga", boards: ["CBSE"], classes: "Up to Class 12", address: "Opp. JNNC College, Kuvempunagara Main Road, Shivamogga 577204", website: "http://srichaitanyaschoolshivamogga.net/" },
    { affiliationNo: "830502", name: "Vasavi Vidayalaya", town: "Shivamogga", boards: ["CBSE"], classes: "Up to Class 10", address: "Kote Road, Shivamogga 577201", website: "www.vasavipublicschoolshimoga.com" },
    { affiliationNo: "831675", name: "Drona Independent Primary School", town: "Soraba", boards: ["CBSE"], classes: "Up to Class 10", address: "JC Extension, Anavatti, Soraba Taluk 577413", website: "https://dronaeducations.com/" },
    { affiliationNo: "831626", name: "Jnanasahyadri International School", town: "Soraba", boards: ["CBSE"], classes: "Up to Class 10", address: "Gundashettikoppa, Soraba 577429", website: "https://jsissoraba.com" },
    { affiliationNo: "830517", name: "Rukmini Pusalkar Vidyalaya", town: "Soraba", boards: ["CBSE"], classes: "Up to Class 10", address: "BB Street, Anavatti, Soraba Taluk 577413", website: "www.rpvavt.com" },
  ],
};

/** Below this many listed schools the page stays out of search results. */
export const MIN_SCHOOLS_TO_INDEX = 3;
