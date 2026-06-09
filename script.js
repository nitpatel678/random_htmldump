const companies = [
  {
    company: "TCS",
    portal: "TCS NextStep and TCS Careers/iON",
    url: "https://nextstep.tcs.com/",
    program: "TCS All India NQT Hiring (Ninja / Digital / Prime)",
    window: "Oct-Nov 2026 registration, Jan-Mar 2027 main NQT window expected.",
    access: "Open for eligible BE/BTech/MCA/MSc students from most colleges, usually with percentage and gap rules.",
    test: "Free for All-India hiring NQT. Separate TCS iON score tests are paid.",
    exam: "Foundation: Quant, Verbal, Reasoning. Advanced: CS MCQ and 2 coding questions on TCS iON. Difficulty is usually medium to high.",
    open: true,
    free: true
  },
  {
    company: "Infosys",
    portal: "Infosys Careers",
    url: "https://www.infosys.com/careers/",
    program: "Systems Engineer Off-Campus Drive, sometimes SP/DSE roles",
    window: "Aug-Dec 2026 first wave, then multiple waves until Jan-Mar 2027 expected.",
    access: "Mostly open across India for eligible branches. Some links may be college-specific.",
    test: "Free",
    exam: "Online test generally covers Quant, Logical, Verbal, Pseudo-code MCQ, and Puzzles, followed by technical and HR interview.",
    open: true,
    free: true
  },
  {
    company: "Wipro",
    portal: "Wipro Careers and Superset",
    url: "https://careers.wipro.com/",
    program: "Wipro Elite National Talent Hunt (Elite NTH)",
    window: "Jun-Jul 2026 registration expected, tests around Jul-Sep; some cycles may stretch to Nov.",
    access: "Usually open pan-India for CS/IT and circuit branches with eligibility criteria.",
    test: "Free hiring test",
    exam: "Aptitude sections include Quant, Logical, Verbal, Essay Writing, and 2 coding programs in C, Java, C++, or Python.",
    open: true,
    free: true
  },
  {
    company: "Accenture",
    portal: "Accenture MyZone",
    url: "https://indiacampus.accenture.com/",
    program: "Associate Software Engineer (ASE) Off-Campus",
    window: "Usually 2-3 large waves, mostly Aug-Dec 2026 and Jan-Mar 2027.",
    access: "Generally open for eligible BE/BTech/ME/MTech/MCA/MSc branches with percentage and experience rules.",
    test: "Free",
    exam: "Cognitive aptitude, Technical MCQ, Coding, Communication test, then technical and HR interview.",
    open: true,
    free: true
  },
  {
    company: "Cognizant",
    portal: "Cognizant Careers and Superset links",
    url: "https://careers.cognizant.com/",
    program: "GenC / GenC Next / GenC Pro off-campus",
    window: "Main windows often appear between May-Oct 2026, with some college-specific links.",
    access: "Mostly open for GenC with percentage rules, but some drives target specific colleges or regions.",
    test: "Free",
    exam: "Aptitude, Verbal, Logical, CS, Coding, and sometimes Communication, followed by technical and HR rounds.",
    open: true,
    free: true
  },
  {
    company: "Capgemini",
    portal: "Superset and Capgemini Careers",
    url: "https://www.capgemini.com/careers/",
    program: "Capgemini Exceller for technical graduates",
    window: "Large hiring waves usually happen around Sep-Jan.",
    access: "Mixed. Many drives come through college tie-ups; some Superset contests or buildathons are open.",
    test: "Free",
    exam: "Technical MCQ, Pseudocode, English, game-based aptitude, behavioural test, coding, then technical and HR.",
    open: false,
    free: true
  },
  {
    company: "LTIMindtree",
    portal: "LTIMindtree Careers, Superset, referrals",
    url: "https://www.ltimindtree.com/careers/",
    program: "Graduate Engineer Trainee / Associate Trainee",
    window: "Likely late 2026 to early 2027 based on past Nov-Feb cycles.",
    access: "Usually open for specific BE/BTech branches across India; some drives are referral-only.",
    test: "Free",
    exam: "English, Logical, Quant, Computer Programming, CS fundamentals, spoken English, then technical and HR.",
    open: true,
    free: true
  },
  {
    company: "HCLTech",
    portal: "HCLTech Careers",
    url: "https://www.hcltech.com/careers",
    program: "Graduate Engineer Trainee / Software Engineer fresher drives",
    window: "Mostly Jul-Nov and Jan-Mar cycles expected, with some year-round openings.",
    access: "Generally open for BE/BTech and MCA candidates with percentage and backlog rules.",
    test: "Free",
    exam: "Online aptitude, technical interview, and HR interview. Aptitude usually covers Quant, Logical, Verbal, and basic CS.",
    open: true,
    free: true
  },
  {
    company: "Mphasis",
    portal: "AMCAT and Mphasis Careers",
    url: "https://www.mphasis.com/home/careers.html",
    program: "Fresher / NextGen / Trainee hiring",
    window: "AMCAT-based shortlisting can happen year-round, with higher activity from Aug-Mar.",
    access: "Open for eligible BE/BTech candidates from many colleges, often via AMCAT score.",
    test: "Mixed. AMCAT can be paid, while company-specific drives may be sponsored.",
    exam: "AMCAT aptitude, verbal, logical, programming, then Tech+HR interview and Versant spoken English.",
    open: true,
    free: false
  },
  {
    company: "DXC Technology",
    portal: "DXC Careers and job boards",
    url: "https://dxc.com/us/en/careers",
    program: "Associate Professional / Graduate Trainee",
    window: "Often one major Jan-Apr cycle, plus some random drives later.",
    access: "Usually open for BE/BTech all branches with percentage rules.",
    test: "Free",
    exam: "English, Logical, Quant, Computer Programming MCQ, Automata coding questions, essay, then technical and HR interviews.",
    open: true,
    free: true
  },
  {
    company: "Tech Mahindra",
    portal: "Tech Mahindra Careers and off-campus portals",
    url: "https://www.techmahindra.com/en-in/careers/",
    program: "Associate Software Engineer / Graduate Trainee",
    window: "Big wave usually Aug-Dec, with a possible second wave Jan-Apr.",
    access: "Generally open for CS/IT and some electronics branches with percentage rules.",
    test: "Free",
    exam: "Logical, Quant, English, essay writing, technical test with coding and MCQs on DBMS, OOPS, etc., then Tech and HR.",
    open: true,
    free: true
  },
  {
    company: "TCS iON NQT",
    portal: "TCS iON Portal",
    url: "https://www.tcsion.com/",
    program: "TCS iON NQT Cognitive / IT / BFSI score test",
    window: "Runs every 2-4 weeks through the year. Score is usually valid for 2 years.",
    access: "Open for pre-final, final year, and early experience candidates, college independent.",
    test: "Paid. Cognitive and IT packs are separate from free TCS hiring drives.",
    exam: "Generic aptitude and cognitive sections, with optional advanced programming or domain sections. It gives a score, not a direct job guarantee.",
    open: true,
    free: false
  }
];

const grid = document.querySelector("#companyGrid");
const template = document.querySelector("#companyCardTemplate");
const searchInput = document.querySelector("#searchInput");
const resultCount = document.querySelector("#resultCount");
const sortSelect = document.querySelector("#sortSelect");
const filterButtons = document.querySelectorAll("[data-filter]");
const themeToggle = document.querySelector("#themeToggle");
const themeIcon = document.querySelector("#themeIcon");

let activeFilter = "all";

const savedTheme = localStorage.getItem("placement-theme");
if (savedTheme === "light") {
  document.documentElement.dataset.theme = "light";
  themeIcon.textContent = "●";
}

document.querySelector("#totalCompanies").textContent = companies.length;
document.querySelector("#openCompanies").textContent = companies.filter((item) => item.open).length;
document.querySelector("#freeTests").textContent = companies.filter((item) => item.free).length;

function matchesFilter(company) {
  if (activeFilter === "open") return company.open;
  if (activeFilter === "free") return company.free;
  if (activeFilter === "paid") return !company.free;
  return true;
}

function sortCompanies(items) {
  const key = sortSelect.value;
  return [...items].sort((a, b) => a[key].localeCompare(b[key]));
}

function renderCompanies() {
  const query = searchInput.value.trim().toLowerCase();
  const visible = sortCompanies(
    companies.filter((company) => {
      const haystack = Object.values(company).join(" ").toLowerCase();
      return matchesFilter(company) && haystack.includes(query);
    })
  );

  grid.innerHTML = "";
  resultCount.textContent = `Showing ${visible.length} of ${companies.length} companies`;

  if (!visible.length) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = "No matching company found. Try a different search or filter.";
    grid.append(empty);
    return;
  }

  visible.forEach((company) => {
    const card = template.content.cloneNode(true);
    card.querySelector("h3").textContent = company.company;
    card.querySelector(".program").textContent = company.program;
    card.querySelector(".portal").textContent = company.portal;
    card.querySelector(".window").textContent = company.window;
    card.querySelector(".access").textContent = company.access;
    card.querySelector(".test").textContent = company.test;
    card.querySelector(".exam").textContent = company.exam;
    card.querySelector(".portal-link").href = company.url;
    card.querySelector(".portal-link").setAttribute("aria-label", `Open ${company.company} portal`);
    grid.append(card);
  });
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    activeFilter = button.dataset.filter;
    renderCompanies();
  });
});

searchInput.addEventListener("input", renderCompanies);
sortSelect.addEventListener("change", renderCompanies);

themeToggle.addEventListener("click", () => {
  const isLight = document.documentElement.dataset.theme === "light";
  document.documentElement.dataset.theme = isLight ? "" : "light";
  themeIcon.textContent = isLight ? "◐" : "●";
  localStorage.setItem("placement-theme", isLight ? "dark" : "light");
});

renderCompanies();
