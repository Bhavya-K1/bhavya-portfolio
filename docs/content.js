// Edit this file, save it and refresh index.html.
const profile = {
  name: "Bhavya",
  location: "Bengaluru, India",
  email: "bhavyak0699@gmail.com",
  intro: "I have 5+ years in healthcare technology. Since October 2025, I’ve been a Product Owner at Oracle Health, leading release planning for clinical forms and calculation tools.",
  seeking: "Looking for Associate Product Manager and AI product roles.",
  thinking: [
    {
      title: "Product discovery",
      question: "What changed after interviews?",
      example: "For Sehat AI, I conducted six interviews with mothers and ASHA workers. Medical terms made even short answers difficult to follow. I put plain-language explanations first and deferred advanced personalisation. Two people then tested the wireframe and their feedback helped me rewrite the labels and instructions."
    },
    {
      title: "Release planning",
      question: "What makes the next release?",
      example: "For the Oracle Health form builder, I prioritised two decisions that work together. Which fields does this calculation need? When should someone see an error? I clarified the rules with US product managers, worked with engineers on acceptance criteria and led the discussion about what would fit in the release."
    },
    {
      title: "Measuring impact",
      question: "When is a feature worth sharing?",
      example: "As a Member of Technical Staff at Oracle, I saw teams asking for similar capabilities. I recommended prioritising 13 shared features and helped build them. At least six products adopted them. Reuse saved an estimated two months of engineering effort across teams."
    }
  ],
  about: [
    "A request to add a field to a clinical form sounds simple. I start by asking who needs to fill it in, when it should appear and what happens if someone gets it wrong.",
    "I started my healthcare career writing software at Cerner Corporation, now part of Oracle Health. Working with product managers across nine charting applications made me curious about which problems we chose to solve.",
    "Today I set priorities for the clinical forms backlog. I work with US product managers to define scope and with engineers to spot dependencies before we commit to a release.",
    "At BITSoM, I led discovery for Sehat AI, our capstone project. We explored how women in rural India could ask private health questions on a shared phone. When interviews revealed how hard medical terms were to follow, I put plain language ahead of personalisation.",
    "Outside work, you'll probably find me reading fiction, exploring a new café or getting a little too competitive over a game of chess."
  ],
  education: [
    {
      institution: "BITS School of Management (BITSoM)",
      qualification: "Certificate in Product Management with Generative & Agentic AI",
      period: "Dec 2025 – May 2026"
    },
    {
      institution: "Christ (Deemed to be University)",
      qualification: "B.Tech in Computer Science and Engineering · 9.1 CGPA",
      period: "Jun 2017 – Jun 2021"
    }
  ],
  impact: [
    { value: "6+", label: "Oracle products adopted our shared features" },
    { value: "2 months", label: "Estimated engineering effort saved through reuse" },
    { value: "30%", label: "Fewer production defects in clinical charting" },
    { value: "6", label: "Interviews that shaped the Sehat AI roadmap" }
  ],
  career: [
    {
      role: "Product Owner",
      company: "Oracle Health",
      period: "Oct 2025 – Present",
      summary: "I lead quarterly planning for clinical forms and calculation tools. I prioritise the backlog, agree on release scope with stakeholders and work with engineers to turn priorities into sprint goals. For the form builder, that meant deciding which fields to show and when to flag an error."
    },
    {
      role: "Member of Technical Staff",
      company: "Oracle",
      period: "Sep 2024 – Oct 2025",
      summary: "I recommended 13 shared features after spotting recurring needs across product teams. I helped build them and at least six products adopted them, saving an estimated two engineer-months. I also used charting quality data to prioritise fixes. Production defects fell by 30% and test coverage increased by 15%."
    },
    {
      role: "Software Engineer",
      company: "Oracle Health (Cerner Corporation)",
      period: "Jul 2021 – Sep 2024",
      summary: "I worked with product managers to define user stories and acceptance criteria across nine charting applications. I coordinated changes between teams and implemented a fix for daylight saving time that reduced related timestamp defects by 70%."
    },
    {
      internship: true,
      role: "Software Engineer Intern",
      company: "Cerner Corporation",
      period: "Dec 2020 – Jun 2021",
      summary: "I wrote backend code in Spring Boot that cut virtual desktop setup time in half."
    },
    {
      internship: true,
      role: "Intern",
      company: "LG Soft India",
      period: "Jul 2020 – Aug 2020",
      summary: "Full-time · Bengaluru, Karnataka, India · Remote"
    },
    {
      internship: true,
      role: "Data Analyst Intern",
      company: "Verificient Technologies",
      period: "Apr 2020 – Jun 2020",
      summary: "Data analysis · Microsoft Excel"
    },
    {
      internship: true,
      role: "Telecommunication Intern",
      company: "Bharat Sanchar Nigam Limited",
      period: "Apr 2019 – May 2019",
      summary: "Full-time · Gaya · On-site"
    }
  ],
  companyProjects: [
    {
      name: "Clinical form builder",
      ownership: true,
      period: "Jul 2025 – Present",
      summary: "Helping hospital teams catch errors while setting up clinical calculations.",
      detail: "I joined Charting Builder UI as an engineer in July 2025 and built the guided setup panel. In October 2025, I took on product ownership for release planning and backlog priorities.",
      contributions: [
        "A field can be essential for one calculation and irrelevant for another. I prioritised showing it only when the calculation needs it.",
        "I chose to flag errors as people type so they can correct the value while the field is still in front of them."
      ],
      leadership: "I led quarterly planning and ordered the backlog. I worked with US product managers to clarify the calculation rules and agreed on release scope with stakeholders. For each story, engineers and I defined which inputs should appear and what should trigger an error.",
      measure: "I’d compare the time it takes to configure a form and the share of forms that need corrections after the first save. I’d also check whether any required fields were hidden by mistake.",
      skills: ["Backlog prioritisation", "Release planning", "User stories", "Acceptance criteria", "Stakeholder alignment", "Workflow analysis", "Feature scoping", "Sprint planning", "Wireframing"]
    },
    {
      name: "Clinical Charting Reimagine",
      period: "Oct 2024 – Jul 2025",
      summary: "Making charting screens consistent across different clinical workflows.",
      detail: "Clinicians need familiar controls as they move between screens, even when each screen records different information. I helped rebuild these workflows in Oracle Visual Builder.",
      contributions: [
        "I worked with product and engineering colleagues to clarify which behaviours the screens could share and where a workflow needed different rules.",
        "I demonstrated the screens to leadership, gathered feedback and tracked follow-up work in Jira.",
        "I adapted Oracle JET and Spectra components, connected them to REST services and wrote Jest tests. I investigated loading issues and supported releases through Oracle Cloud Infrastructure."
      ],
      skills: ["Workflow analysis", "Requirements analysis", "Stakeholder demos", "Feedback analysis", "Cross-functional collaboration", "Oracle Visual Builder", "Oracle JET", "JavaScript", "REST APIs", "Jest"]
    },
    {
      name: "Multi Patient Charting",
      period: "May 2021 – Jan 2025",
      summary: "Recording a group session once while keeping a separate note for each patient.",
      detail: "A group session has details everyone shares and observations that belong in one patient’s record. I worked across nine charting applications that support this distinction and let hospitals configure their own groups.",
      contributions: [
        "I worked with product managers to turn stakeholder requests into user stories and acceptance criteria. During sprint planning, I flagged dependencies that could hold up a release across applications.",
        "I implemented daylight saving time support for time-sensitive chart entries. Defects related to those timestamps fell by 70%.",
        "I built reusable React components with Redux and Redux-Saga, integrated with Ruby on Rails services and tested accessibility and behaviour with WebdriverIO and Jest.",
        "I coordinated releases through Jenkins, documented design decisions and mentored junior engineers."
      ],
      skills: ["User stories", "Acceptance criteria", "Dependency management", "Release coordination", "Sprint planning", "React.js", "Redux", "Ruby on Rails", "WebdriverIO", "Jest", "Jenkins", "Mentoring"]
    },
    {
      name: "Clinical element labels",
      period: "Feb 2024 – Aug 2024",
      summary: "Helping chart users trace a renamed field back to its previous label.",
      detail: "When a chart label changes, the new name alone can leave someone wondering whether they are looking at the right field. I worked on a history view that showed previous labels and who changed them.",
      contributions: [
        "I reviewed investigation notes with the product team to clarify when a label change needed attention and what the user should see.",
        "I connected the history view to a new Ruby on Rails endpoint and resolved user IDs to names so people could identify the editor.",
        "I worked with teammates on missing data and translations. I wrote more than ten RSpec and WebdriverIO tests covering the service and the interface."
      ],
      skills: ["Requirements analysis", "Workflow analysis", "Product development", "Quality assurance", "REST APIs", "Ruby on Rails", "React.js", "SQL", "RSpec", "WebdriverIO"]
    },
    {
      name: "Charting Adoption Tool",
      period: "Jun 2022 – Dec 2022",
      summary: "Helping hospital teams connect chart fields to the right clinical events.",
      detail: "Hospital teams map form fields to clinical event codes so clinicians can record structured patient data while charting. I built the part of the tool where teams select those codes.",
      contributions: [
        "I clarified selection rules with the team, broke the work into Jira stories and identified dependencies during backlog refinement.",
        "I coordinated deployment schedules across teams and raised blockers that could affect the release.",
        "I built the selection interface in React and Redux, connected it to backend services and checked accessibility and visual consistency across browsers."
      ],
      skills: ["Backlog refinement", "Sprint planning", "Requirements analysis", "Dependency management", "Release coordination", "Jira", "React.js", "Redux-Saga", "WebdriverIO"]
    }
  ],
  projects: [
    {
      name:"Sehat AI", type:"Voice-first healthcare", stage:"BITSoM capstone", period:"Jan 2026 – Jun 2026", art:"voice",
      brief:"Why plain language came before personalisation in a voice service for rural women.",
      problem:"A young woman in rural Bihar wants to ask a question about her period. The only phone she can use belongs to her family. If a health service calls back, who might pick up? That question shaped Sehat AI, my BITSoM capstone on menstrual and maternal health.",
      discovery:"I led product discovery for our team, conducting six interviews with mothers and ASHA community health workers. Medical terms made the advice hard to understand. I prioritised plain-language explanations for the first version and deferred advanced personalisation. I tested the wireframe with two users and rewrote labels and instructions after they flagged accessibility and language issues.",
      question:"How should someone start a conversation?",
      options:[
        ["Missed call","A missed call lets someone request a callback without paying for a long call. I’d open with a neutral greeting and check whether it’s safe to talk before mentioning health. If someone else answers, the service should end the call without disclosing the topic."],
        ["Community kiosk","A voice kiosk at an Anganwadi centre could reach women without a personal phone. I’d test it with local workers and check whether headphones, a private space and optional assistance make people comfortable asking sensitive questions."]
      ],
      decision:"I chose a missed-call service for the first version because it could work on a basic phone. A caller could choose a language or dialect such as Bhojpuri and ask her question aloud. A kiosk could reach women without phone access, but it would need a private space and local support. I kept that option for a later test.",
      sections:[
        ["What went into the backlog","I wrote the product requirements document, user stories, roadmap and sprint plan. I put the private callback, a clear answer and a way to reach a health worker ahead of optional reminders."],
        ["When to involve a person","I designed a voice workflow that would use retrieval-augmented generation (RAG) to draft answers from clinician-reviewed material and read them aloud. For urgent symptoms or questions it could not answer reliably, the service would direct the caller to a health professional with support from a local ASHA worker."]
      ],
      measure:"For a pilot, I’d ask callers to explain the answer in their own words. I’d track comprehension, task completion, satisfaction and day-seven retention. I’d also review answers with clinicians and check for failed handoffs and privacy concerns.",
      skills:["Product discovery","User interviews","MVP prioritisation","Roadmap planning","Usability testing","PRD writing","User stories","Sprint planning","KPI definition","Responsible AI","Prompt engineering"]
    },
    {
      skills:["User needs analysis","Feature prioritisation","Personalisation","Product analytics"],
      name:"Daily Discovery", type:"Personalised opportunities", stage:"Product concept", art:"star",
      brief:"A daily shortlist of opportunities you can actually take up.",
      problem:"Interesting events, fellowships and courses are scattered across feeds. Finding out you’re ineligible after reading the whole listing wastes time.",
      question:"Which opportunity would you show first?",
      options:[
        ["Popular worldwide","A widely saved fellowship might be inspiring. If it’s closed to applicants in your country, it’s a poor use of one of today’s slots."],
        ["Eligible nearby","A local workshop with open seats is actionable. I’d still reserve space for remote and global picks that match the same goals."]
      ],
      decision:"Filter by eligibility and deadlines first. Rank the remaining options by goals and interests. Explain why each pick appeared and let people correct their preferences.",
      measure:"I’d track the share of weekly users who open an application or registration page and how often they flag an ineligible suggestion. I’d ask a sample whether they followed through, since a click alone can’t confirm registration."
    },
    {
      skills:["Workflow analysis","MVP scoping","Privacy by design","Success metrics"],
      name:"Apply Assist", type:"Job application autofill", stage:"Extension concept", art:"cursor",
      brief:"Fill repeated job application fields while keeping the applicant in control.",
      problem:"Workday applications often ask for the same details with slightly different wording. A wrong answer about work authorisation can matter more than a dozen saved clicks.",
      question:"What happens when the wording changes?",
      options:[
        ["Use the closest answer","This is faster but can confuse visa sponsorship with permission to work. I’d avoid automatic matches on ambiguous questions."],
        ["Ask for review","Highlight the field and show the saved wording beside it. The applicant can confirm, change or skip the answer."]
      ],
      decision:"For the first version, I’d only fill routine fields that exactly match answers saved on the device. I’d leave sensitive questions and final submission to the applicant. That costs a few clicks but protects against a much costlier mistake.",
      measure:"Time a repeated application with and without assistance. Count corrected suggestions and missed required fields alongside time saved."
    }
  ]
};
