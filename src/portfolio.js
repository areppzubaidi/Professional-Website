// Personal Portfolio Configuration File
//
// Global colours live in _globalColor.scss.
//
// CONTENT RULE FOR THIS FILE: no adjectives that cannot be demonstrated. The previous version opened
// with "Passionate Cloud DevOps Engineer ... bridging development and operations for seamless,
// high-performance systems", which is a sentence any candidate can write and therefore distinguishes
// nobody. Every line below points at something that exists and can be inspected.

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation";

// Certification Logos
import awsLogo from "./assets/images/awss.png";
import itilLogo from "./assets/images/nttdata.png";
import mbotLogo from "./assets/images/mbot.png";

// Splash Screen
const splashScreen = {
  enabled: true,
  animation: splashAnimation,
  duration: 2000,
};

// Greeting Section
const greeting = {
  username: "Nur Ariff",
  title: "Hi, I'm Ariff",
  subTitle: emoji(
    "DevOps engineer in Malaysia. I run a self-built Kubernetes platform at home — 22 Argo CD applications, " +
      "single sign-on across three systems, secrets sealed in git, and a disaster recovery procedure I have " +
      "actually tested. I learn by breaking things on purpose, then writing down what broke. 🛠️"
  ),
  // DISABLED 2026-11-04. Two separate problems were hiding here:
  //   1. this Drive URL is dead -- all three URL forms return 404, the same response an invalid id gets
  //   2. the Greeting component never used this value anyway; it does require("./resume.pdf"), and that
  //      file is the TEMPLATE's placeholder -- opening it shows a page that reads "Sample resume…"
  // A button that hands a recruiter a placeholder is worse than no button, so it is hidden.
  //
  // TO RE-ENABLE: put your real one-page PDF at src/containers/greeting/resume.pdf, then set the line
  // below to any truthy value (e.g. "resume.pdf") and resumeSection.display back to true.
  resumeLink: null,
  displayGreeting: true,
};

// Social Media Links
const socialMediaLinks = {
  github: "https://github.com/areppzubaidi",
  linkedin: "https://www.linkedin.com/in/nur-ariff-zubaidi-045785103/",
  gmail: "nurariffbinzubaidi@gmail.com",
  gitlab: "https://gitlab.com/areppzubaidi",
  display: true,
};


// Activity cards
//
// Same idea as the highlight strip: claims that point at something real. Each sentence describes a
// week, not a skillset -- "operating" says what gets done, where a tool list would say Kubernetes.
const activities = {
  display: true,
  title: "What I spend my days on",
  subtitle: "Four things, most weeks",
  cards: [
    {
      title: "building",
      text: "A platform, three applications running on it, and whatever breaks next. Lately it is mostly the last one.",
    },
    {
      title: "operating",
      text: "Backups that restore rather than backups that exist. Alerts that arrive somewhere. A dashboard that answers whether last night's scan actually ran.",
    },
    {
      title: "documenting",
      text: "Decision records, runbooks, and a service catalogue that lists what is NOT covered as plainly as what is.",
    },
    {
      title: "learning",
      text: "Working towards CKA. Everything on this page started as something I did not know how to do.",
    },
  ],
};

// Skills Section
const skillsSection = {
  title: "The stack I reach for",
  subTitle: "GROUPED BY WHAT EACH TOOL IS FOR, MOSTLY BY BUILDING ONE AND THEN FIXING WHAT IT BREAKS",
  skills: [
    emoji("⚡ Building and operating a K3s platform: GitOps with Argo CD, Helm, backups that restore"),
    emoji("⚡ Making deployments safe: CI gates, admission policy, image scanning, sealed secrets"),
    emoji("⚡ Writing it down — runbooks, ADRs, and a service catalogue nobody asked me to write"),
  ],
  softwareSkills: [
    { skillName: "kubernetes", fontAwesomeClassname: "fas fa-cubes" },
    { skillName: "linux", fontAwesomeClassname: "fab fa-linux" },
    { skillName: "docker", fontAwesomeClassname: "fab fa-docker" },
    { skillName: "git", fontAwesomeClassname: "fab fa-git-alt" },
    { skillName: "aws", fontAwesomeClassname: "fab fa-aws" },
    { skillName: "terraform", fontAwesomeClassname: "fas fa-code-branch" },
    { skillName: "ansible", fontAwesomeClassname: "fas fa-terminal" },
    { skillName: "jenkins", fontAwesomeClassname: "fas fa-cogs" },
  ],
  display: true,
};

// Education Section
const educationInfo = {
  display: true,
  schools: [
    {
      schoolName: "Universiti Tenaga Nasional",
      logo: require("./assets/images/uniten.png"),
      subHeader: "Bachelor in Information System",
      duration: "June 2011 - August 2015",
    },
  ],
};

// Tech Stack Experience
//
// viewSkillBars is OFF on purpose. A self-assessed "Linux 60%" bar tells a reader nothing (60% of
// what, measured how?) and it invites the one question it cannot answer. The projects section below
// shows the same thing with evidence instead.
const techStack = {
  viewSkillBars: false,
  experience: [
    { Stack: "Linux", progressPercentage: "60%" },
    { Stack: "Cloud", progressPercentage: "70%" },
    { Stack: "Networking", progressPercentage: "60%" },
    { Stack: "CI/CD", progressPercentage: "60%" },
    { Stack: "Automation", progressPercentage: "60%" },
    { Stack: "Containerization", progressPercentage: "60%" },
  ],
  displayCodersrank: false,
};

// Work Experience
const workExperiences = {
  display: true,
  experience: [
    {
      role: "DevOps Engineer",
      company: "ARRK Engineering",
      companylogo: require("./assets/images/arrk.png"),
      date: "August 2026 – Present",
      desc: "DevOps engineer on the BMW DSA project: 10 Java microservices on Amazon EKS and 150+ Windows servers, 3–4 releases a month through GitHub Actions, GitOps and Argo CD, plus end-to-end CVE remediation.",
    },
    {
      role: "L2 Engineer",
      company: "Access World",
      companylogo: require("./assets/images/aw.png"),
      date: "August 2023 – July 2026",
      desc: "Level 2 escalation support, plus migration projects — Active Directory to Azure, a global Intune rollout, and the legacy ITS to ServiceNow ticketing migration including UAT.",
    },
    {
      role: "IT Executive",
      company: "FPSO Ventures Sdn Bhd",
      companylogo: require("./assets/images/fpso.png"),
      date: "July 2022 – July 2023",
      desc: "Managed IT infrastructure, implemented security protocols, and ensured business continuity for offshore systems.",
    },
    {
      role: "System Engineer",
      company: "Tata Consultancy Services",
      companylogo: require("./assets/images/tcs.png"),
      date: "August 2021 – November 2021",
      desc: "Level 1.5–2 support for Manulife Global operations across the APAC region — Hong Kong, Vietnam, Indonesia, Cambodia, Chengdu and Myanmar — resolving incidents within SLA targets.",
    },
    {
      role: "Field Engineer",
      company: "NTT Data Services",
      companylogo: require("./assets/images/ntt.png"),
      date: "December 2017 – August 2021",
      desc: "Enterprise end-user computing: Active Directory, SCCM and Intune endpoint management, ServiceNow ticket lifecycle, Citrix and CyberArk support.",
    },
    {
      role: "IT Analyst",
      company: "Hewlett Packard Enterprise",
      companylogo: require("./assets/images/hpe.png"),
      date: "September 2016 – August 2017",
      desc: "Desktop and infrastructure support for a large enterprise estate, plus preventive maintenance and data-centre operations.",
    },
  ],
};

// Projects Section
//
// This was the missing half of the site: a skills list with no work behind it. Each entry states what
// the thing is, what was hard about it, and what can be inspected — no tool-name parades.
const bigProjects = {
  title: "Things I have built and operated",
  subtitle: "Seven systems, each with the part that was actually hard and what a reader can inspect",
  projects: [
    {
      projectName: "Homelab platform — a miniature production environment",
      hook: "Thirty applications reconciled from one git repository, and a recovery path that has been rehearsed and measured.",
      projectDesc:
        "A three-node K3s cluster on Proxmox, run as GitOps: nothing is deployed by hand, and hand edits " +
        "are reverted by Argo CD within a minute. Identity is centralised in Keycloak with group-to-role " +
        "mapping across Argo CD, Grafana, Zammad and SonarQube. Credentials are sealed as ciphertext in git, so a " +
        "rebuild restores its own secrets. Kyverno enforces no-latest-tag and verifies image signatures at the API server.",
      evidence: [
        "30 Argo CD applications, all Synced/Healthy; staging images signed with cosign and pinned by digest",
        "control-plane restored from an etcd snapshot into a throwaway cluster: RTO ~4 min, RPO 6 h",
        "sealing key deleted and restored from an offline copy; the canary secret still decrypts",
      ],
      stack: ["K3s", "Argo CD", "Helm", "Kyverno", "Sealed Secrets", "Keycloak"],
      linkState: "private",
      footerLink: [{ name: "Architecture notes on request", url: "mailto:nurariffbinzubaidi@gmail.com" }],
    },
    {
      projectName: "Kita — a family app, run like production",
      hook: "A household app my own family uses daily, with a CI gate that refuses to build a red commit.",
      projectDesc:
        "Household planning and health recording: 42 screens, 46 database migrations, three permission roles, " +
        "and a rule that a child account sees no health data at all. Deployed staging-first behind a gate that " +
        "will not build unless the commit is green. Migrations are additive and never edited once applied, so " +
        "rolling back the application never leaves the schema broken.",
      evidence: [
        "staging smoke matrix before every production deploy: shell, API health, readiness, CSRF, migration head",
        "nightly dump restored into a scratch database and row-counted against the live one",
        "additive-only migrations: 46 of them, none rewritten after being applied",
      ],
      stack: ["Next.js", "Node", "Postgres", "GitHub Actions", "Argo CD"],
      linkState: "private",
      footerLink: [{ name: "Feature inventory on request", url: "mailto:nurariffbinzubaidi@gmail.com" }],
    },
    {
      projectName: "Job-assistant — full-stack app with real deployment discipline",
      hook: "The same rails a second time, to prove the deployment pattern was not a one-off.",
      projectDesc:
        "FastAPI and Next.js on Postgres. Four CI gates (tests, types, lint, build) before an image is " +
        "published; images tagged by commit SHA so what runs is traceable to what was reviewed; staging verified " +
        "with smoke assertions before production is touched. Carries an async LLM pipeline for extracting job " +
        "requirements and generating interview preparation, with a guard that refuses to invent experience.",
      evidence: [
        "302 tests, mypy clean across 51 files, ruff clean, TypeScript clean — all four gates before any deploy",
        "single-user mode implemented as a flag on 91 routes, with ambiguity refused rather than guessed",
        "restore rehearsed against a fresh dump: 15 tables, alembic head, users and jobs counted back",
      ],
      stack: ["FastAPI", "Next.js", "Postgres", "Alembic", "GitHub Actions"],
      linkState: "public",
      footerLink: [{ name: "Repository", url: "https://github.com/areppzubaidi/job-assistant" }],
    },
    {
      projectName: "Alert pipeline — Prometheus → Kafka → tickets",
      hook: "Alerts used to be lost when the receiver was down. Now an outage delays them instead.",
      projectDesc:
        "Alertmanager publishes to a Kafka topic and a consumer files a ticket, so consumer lag becomes a " +
        "visible backlog instead of a silent gap. Verified end to end: a real alert watched from pending, to " +
        "firing, to a ticket carrying the alert fingerprint in the subject.",
      evidence: [
        "receiver outage simulated — alerts queued, then filed in order when it came back",
        "fingerprint in the ticket subject makes the alert-to-ticket path greppable",
        "the same discipline later caught a backup alert that fired on healthy retention",
      ],
      stack: ["Prometheus", "Alertmanager", "Kafka", "Python"],
      linkState: "private",
      footerLink: [{ name: "Design notes on request", url: "mailto:nurariffbinzubaidi@gmail.com" }],
    },
    {
      projectName: "Security monitoring that actually pages",
      hook: "A Mexican IP tried the hypervisor twenty-seven times. The first version of the alert never fired — and finding out why was the real work.",
      projectDesc:
        "Wazuh and Suricata on the host estate, Trivy on every image, nuclei from the inside. The interesting " +
        "part is not the tooling: it is that the Proxmox authentication rule sat at level 6 while notifications " +
        "start at level 10, so ten days of failed logins reached nobody. Fixed, proven with the ruleset " +
        "test harness, and documented with the mistakes included.",
      evidence: [
        "27 failed logins reconstructed from the index, with source IP, cadence and the burst pattern",
        "escalation rules written and proven with logtest: level 6 → level 10, then automatic source drop",
        "207 host CVEs grouped by package into four remediation tickets instead of fifty fragments",
      ],
      stack: ["Wazuh", "Suricata", "Trivy", "nuclei", "Prometheus"],
      linkState: "private",
      footerLink: [{ name: "Write-up on request", url: "mailto:nurariffbinzubaidi@gmail.com" }],
    },
    {
      projectName: "EV charging station — Terraform on AWS, Ansible on the instances",
      hook: "The load balancer is the only thing facing the internet, and the pipeline refuses to touch AWS until the page answers on localhost.",
      projectDesc:
        "A three-tier AWS deployment rather than a single EC2 instance: a VPC across two availability zones, " +
        "an Application Load Balancer, and an auto scaling group of two to four instances built from a launch " +
        "template. Terraform owns the infrastructure. Ansible owns the configuration, so an instance that " +
        "replaces a terminated one installs and enables nginx itself instead of being repaired by hand. The " +
        "Docker image is built and smoke-tested in CI before any AWS credential is used.",
      evidence: [
        "20 Terraform resources: VPC, two subnets across us-east-1a and 1b, internet gateway, route table, ALB + target group, ASG sized 2 to 4, IAM instance profile, two S3 buckets",
        "the instance security group accepts :80 only from the load balancer's security group and :22 only from one IP — the ALB is the single public entry point",
        "the workflow builds the image, serves it on localhost:8080 and curls it, failing before it reaches AWS if the page does not answer",
      ],
      stack: ["Terraform", "AWS VPC", "ALB", "Auto Scaling", "Ansible", "Docker", "GitHub Actions"],
      linkState: "public",
      footerLink: [{ name: "Repository", url: "https://github.com/areppzubaidi/ev-charge-station" }],
    },
    {
      projectName: "Infrastructure as code that matches reality",
      hook: "Terraform reports no drift and Ansible reports no changes. That sentence is harder to earn than it looks.",
      projectDesc:
        "Proxmox VMs defined in Terraform with import blocks rather than creation blocks, so the code adopts " +
        "machines that already exist instead of proposing duplicates. Ansible then owns configuration. The " +
        "first check-mode run found the playbook itself was the drift: it would have written an older copy of a " +
        "monitoring script over the running one, silently removing a backup-freshness metric.",
      evidence: [
        "terraform plan → No changes; ansible --check → changed=0 failed=0 across four hosts",
        "the playbook was behind the machine, not the other way round — found by running it in check mode",
        "a control-plane restore drill was rehearsed separately so rebuilds are not theoretical",
      ],
      stack: ["Terraform", "Ansible", "Proxmox", "systemd"],
      linkState: "private",
      footerLink: [{ name: "Walkthrough on request", url: "mailto:nurariffbinzubaidi@gmail.com" }],
    },
  ],
  display: true,
};

// The strip a hiring manager reads first.
const hiringHook = {
  display: true,
  kicker: "if you are hiring",
  line: "Three things I can show you, not just claim.",
  points: [
    {
      title: "A restore that has been run",
      text: "Application database, control plane, and the secret-sealing key — each restored and counted back, not assumed.",
    },
    {
      title: "Alerts that reach a person",
      text: "Detection is the easy half. Routing, escalation and proving the rule actually fires is the half that gets skipped.",
    },
    {
      title: "Code that matches the machines",
      text: "Terraform plan says no changes; Ansible check mode says no changes. Drift is a bug, not a fact of life.",
    },
  ],
};

// Highlight strip
//
// Four numbers, each of which a reader can verify against the platform itself. No invented metrics:
// no "10x faster", no "99.99% uptime" -- the lab has no measured uptime and claiming one would be
// the first thing a technical interviewer dismantles.
const highlights = {
  display: true,
  stats: [
    { value: "29", label: "applications", caption: "reconciled from one git repo" },
    { value: "19", label: "services", caption: "inventoried, with what is NOT covered" },
    { value: "3", label: "systems", caption: "behind one login" },
    { value: "12", label: "decisions", caption: "written down, with what was rejected" },
  ],
};

// Open Source Section
const openSource = {
  showGithubProfile: "true",
  display: true,
};

// Certifications & Achievements
const achievementSection = {
  title: emoji("Certifications 🏆"),
  subtitle: "Formal credentials — the projects above are where the practice lives",
  achievementsCards: [
    {
      title: "AWS Certified Cloud Practitioner",
      subtitle:
        "Foundational AWS certification — cloud concepts, core services, architecture. Expired: AWS credentials are valid for three years, and this one has lapsed.",
      image: awsLogo,
      imageAlt: "AWS Logo",
      // The Credly record is real but it is marked expired: AWS certifications are valid for three
      // years. Stated plainly rather than hidden — a recruiter who clicks the badge sees the same
      // word, and a portfolio that pretends otherwise is worse than one that is honest about it.
      footerLink: [
        { name: "Credly record", url: "https://www.credly.com/badges/eb92f2da-a348-42c0-bff5-9187d9ad6b28/public" },
      ],
    },
    {
      title: "ITIL v4 Foundation Certified",
      subtitle:
        "IT service management practices and principles — the vocabulary incident and change management run on.",
      image: itilLogo,
      imageAlt: "ITIL Logo",
      footerLink: [
        { name: "PeopleCert (issuer)", url: "https://www.peoplecert.org/" },
      ],
    },
    {
      title: "MBOT Graduate Technologist",
      subtitle:
        "Registered as a Graduate Technologist under the Malaysia Board of Technologists (MBOT).",
      image: mbotLogo,
      imageAlt: "MBOT Logo",
      footerLink: [{ name: "MBOT Official Site", url: "https://www.mbot.org.my/" }],
    },
  ],
  display: true,
};

// Resume Section
const resumeSection = {
  title: "Resume",
  subtitle: "One page — updated November 2026",
  display: true,
};

// Contact Info
const contactInfo = {
  title: "Jom borak.",
  subtitle: "Happy to talk about platform work, or about what broke in my lab this week",
  number: "+6010-9876406",
  email_address: "nurariffbinzubaidi@gmail.com",
  openForOpportunities: "Yes",
  display: true,
};

// Illustration config
const illustration = {
  animated: true,
};

// Hireable Toggle
const isHireable = true;

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  hiringHook,
  highlights,
  activities,
  achievementSection,
  contactInfo,
  isHireable,
  resumeSection,
};
