// All site content lives here. Edit this file to update the portfolio.
import catalogImg from "./assets/catalog.webp";
import csvApiImg from "./assets/csv_api.webp";
import attendanceImg from "./assets/attendanceSystem.webp";
import meImg from "./assets/me.webp";

const GH = "https://github.com/Tylerchristensen100";
const arch = (repo) => `${GH}/${repo}/blob/main/ARCHITECTURE.md`;

export const profile = {
  name: "Tyler Christensen",
  title: "Full-Stack Software Engineer",
  headline: "I build and ship whole systems: Go services, React and Vue frontends, and the Kubernetes setup they run on.",
  summary:
    "I'm a Computer Science graduate from Utah Valley University. I like owning a product from database schema and SSO to CI/CD and deployment, and I write down how it fits together (each project below links to an architecture write-up).",
  // Shown as a badge in the hero. Set to null to hide it.
  status: "Open to Full-Stack or Backend roles",
  location: "Orem, Utah",
  email: "tylerchristensen100@gmail.com",
  github: GH,
  linkedin: "https://www.linkedin.com/in/tyler-c-83900b11b/",
  // Put a PDF at portfolio/public/resume.pdf and set this to "/resume.pdf" to show a Resume button.
  resume: null,
  photo: meImg,
};

export const stats = [
  { value: "12", label: "public repositories" },
  { value: "4", label: "languages: Go, JS, Dart, Python" },
  { value: "K8s", label: "self-managed GitOps cluster" },
];

export const featured = [
  {
    title: "Somaliland Police Management System",
    blurb:
      "Case-management platform for the Somaliland Police Force, replacing a Microsoft Power Apps system. A Go API with Zitadel SSO and role-based access, a Flutter field app (Android, iOS, web, desktop) with offline caching, and a React admin dashboard. English and Somali UI, custody-limit reminders with push notifications, SQL reporting, and a Go ETL that migrated the legacy Dataverse data to MySQL.",
    tags: ["Go", "Flutter", "React", "TypeScript", "MySQL", "Zitadel SSO", "Docker", "Coolify", "Linode"],
    note: "Client project. The source is private.",
    links: {},
  },
  {
    title: "Program Catalog",
    blurb:
      "University program and course catalog. A server-rendered public site (Go + templ) with a React admin dashboard, Zitadel SSO, role-based access and CSV bulk import.",
    tags: ["Go", "templ", "GORM", "MySQL", "React", "OAuth2/OIDC", "nginx", "Docker", "Cypress"],
    image: catalogImg,
    links: { live: "https://capstone.freethegnomes.org/", code: `${GH}/Catalog`, architecture: arch("Catalog") },
  },
  {
    title: "Object Storage Browser",
    blurb:
      "Web UI for S3-compatible storage (MinIO): browse, upload, download and delete. Go API behind SSO, Vue 3 frontend, Helm charts, and path-filtered CI that deploys main to production and dev to staging.",
    tags: ["Go", "Vue 3", "Pinia", "S3/MinIO", "Helm", "GitHub Actions"],
    links: { code: `${GH}/ObjectStorageBrowser`, architecture: arch("ObjectStorageBrowser") },
  },
  {
    title: "k3s GitOps Cluster",
    blurb:
      "My home Kubernetes cluster, managed entirely from Git with Rancher Fleet. Internal-CA TLS, Sealed Secrets, an outbound-only Cloudflare Tunnel, and a custom linter plus kubeconform in CI.",
    tags: ["Kubernetes", "k3s", "GitOps", "Traefik", "cert-manager", "Cloudflare"],
    links: { code: `${GH}/k3s-cluster`, architecture: arch("k3s-cluster") },
  },
  {
    title: "Request Listener",
    blurb:
      "Live HTTP request inspector. Any request is recorded and streamed to a Vue UI over WebSockets, using a channel-based broadcaster and a bounded per-client store.",
    tags: ["Go", "WebSockets", "Concurrency", "Vue"],
    links: { live: "https://listen.freethegnomes.org/index", code: `${GH}/Request_Listener`, architecture: arch("Request_Listener") },
  },
  {
    title: "iCal for Go",
    blurb:
      "Library for generating RFC 5545 iCalendar files: recurring events with exceptions, reminders, to-dos, journals and full IANA time zone support. Unit, integration and validation tests with Codecov.",
    tags: ["Go", "Library", "RFC 5545", "Testing", "CI"],
    links: { live: "https://pkg.go.dev/github.com/Tylerchristensen100/iCal", code: `${GH}/iCal`, architecture: arch("iCal") },
  },
  {
    title: "CSV API",
    blurb:
      "Turn any remote CSV into JSON with sorting and filtering through query parameters. Standard library only, OpenAPI and Swagger docs, health and metrics endpoints.",
    tags: ["Go", "REST", "OpenAPI", "Docker"],
    image: csvApiImg,
    links: { live: "https://csv.freethegnomes.org/", code: `${GH}/CSV_API`, architecture: arch("CSV_API") },
  },
];

export const more = [
  { title: "Attendance System", blurb: "Event attendance app built with React and Firebase.", tags: ["React", "Firebase"], image: attendanceImg, links: { live: "https://attendance-2813f.web.app/" } },
  { title: "iCal VTIMEZONE", blurb: "Generates VTIMEZONE data for every IANA zone, with consumers in Go, Python, TypeScript, C# and Dart.", tags: ["Python"], links: { code: `${GH}/iCal_VTIMEZONE`, architecture: arch("iCal_VTIMEZONE") } },
  { title: "Somali Localizations", blurb: "Flutter localization delegates for Somali (Material, Cupertino, Widgets).", tags: ["Dart", "Flutter", "i18n"], links: { code: "https://github.com/Sababi-Institute/Somali_Localizations", architecture: "https://github.com/Sababi-Institute/Somali_Localizations/blob/main/ARCHITECTURE.md" } },
  { title: "HeartRate", blurb: "CLI that turns Fitbit Takeout exports into CSV, JSON and graphs.", tags: ["Go", "Python"], links: { code: `${GH}/HeartRate`, architecture: arch("HeartRate") } },
  { title: "Change Notifier", blurb: "Google Sheets add-on that emails you what changed.", tags: ["Apps Script"], links: { code: `${GH}/ChangeNotifier`, architecture: arch("ChangeNotifier") } },
];

export const skillGroups = [
  { name: "Backend", items: ["Go", "Python", "C#", "REST and OpenAPI", "MySQL and SQL", "OAuth2 / OIDC SSO", "WebSockets"] },
  { name: "Frontend", items: ["React", "Vue 3", "TypeScript", "JavaScript", "Tailwind CSS", "HTML and CSS", "Accessibility basics"] },
  { name: "Mobile", items: ["Flutter", "Dart", "Kotlin"] },
  { name: "Infrastructure", items: ["Docker", "Kubernetes (k3s)", "Helm", "GitOps (Fleet)", "GitHub Actions", "nginx and Traefik", "Cloudflare Tunnel"] },
  { name: "Quality", items: ["Unit and integration tests", "Cypress E2E", "Codecov", "Linting and schema checks in CI"] },
];

// Add entries here to show an Experience section (it is hidden while empty):
// { role: "Role", org: "Organization", dates: "2022 – 2024", points: ["Outcome with numbers"] }
export const experience = [];

export const education = [
  { school: "Utah Valley University", detail: "B.S. in Computer Science" },
];
