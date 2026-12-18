// Edit this file, save it and refresh index.html.
const profile = {
  name: "Bhavya",
  location: "Bengaluru, India",
  email: "bhavyak0699@gmail.com",
  intro: "I’m a Product Owner at Oracle Health with 5+ years in healthcare technology. I turn complex clinical workflows into simpler experiences through product thinking, engineering and AI.",
  thinking: [
    {
      title: "User empathy",
      question: "Who might we miss?",
      example: "A missed call sounds like a simple way to ask a private health question. But what if someone else picks up the callback? For a shared phone, I’d start with a neutral greeting and let the caller decide when it’s safe to talk."
    },
    {
      title: "Product strategy",
      question: "What should ship first?",
      example: "When someone builds a clinical form, a mistake is easiest to fix while the field is still in front of them. That’s why I prioritised flagging errors as people type. I look for the smallest change that saves someone a second round of work."
    },
    {
      title: "Data-led decisions",
      question: "Did it actually help?",
      example: "If AI drafts a clinical note, I want to know how much work is left for the clinician. I’d track which fields they edit and how long review takes. Then I’d look at the most frequent corrections with clinicians to decide what to improve next."
    }
  ],
  about: [
    "I started my career writing code for healthcare applications at Cerner Corporation, now part of Oracle Health.",
    "Somewhere between fixing defects, building features and working with product managers, I became increasingly curious about the decisions behind the code. Why are we building this? Who needs it? What happens if we don't?",
    "That curiosity led me towards product ownership and eventually to studying AI and Product Management at BITSoM.",
    "Today, I bring an engineering background, an understanding of clinical workflows and a growing interest in building AI products that people can trust.",
    "Outside work, you'll probably find me reading fiction, exploring a new café or getting a little too competitive over a game of chess."
  ],
  impact: [
    { value: "13", label: "Reusable interface features delivered" },
    { value: "6+", label: "Products using those features" },
    { value: "30%", label: "Fewer production defects in charting" },
    { value: "70%", label: "Fewer defects tied to daylight saving time" }
  ],
  career: [
    {
      role: "Product Owner",
      company: "Oracle Health",
      period: "Oct 2025 – Present",
      summary: "I lead quarterly planning for clinical forms and calculation tools. I work with US product managers to define scope and agree on acceptance criteria with engineers. For the form builder, I prioritised hiding irrelevant fields and flagging errors as people type."
    },
    {
      role: "Member of Technical Staff",
      company: "Oracle",
      period: "Sep 2024 – Oct 2025",
      summary: "I spotted recurring needs across teams and helped build 13 reusable interface features. At least six products adopted them, saving an estimated two engineer-months of work. I also used charting quality data to prioritise fixes that reduced production defects by 30%."
    },
    {
      role: "Software Engineer",
      company: "Oracle Health (Cerner Corporation)",
      period: "Jul 2021 – Sep 2024",
      summary: "I worked with product managers across nine charting applications. My changes to how clinical records handle daylight saving time reduced related defects by 70%."
    },
    {
      role: "Software Engineer Intern",
      company: "Cerner Corporation",
      period: "Dec 2020 – Jun 2021",
      summary: "I wrote backend code in Spring Boot that cut virtual desktop setup time in half."
    },
    {
      role: "Intern",
      company: "LG Soft India",
      period: "Jul 2020 – Aug 2020",
      summary: "Full-time · Bengaluru, Karnataka, India · Remote"
    },
    {
      role: "Data Analyst Intern",
      company: "Verificient Technologies",
      period: "Apr 2020 – Jun 2020",
      summary: "Data analysis · Microsoft Excel"
    },
    {
      role: "Telecommunication Intern",
      company: "Bharat Sanchar Nigam Limited",
      period: "Apr 2019 – May 2019",
      summary: "Full-time · Gaya · On-site"
    }
  ],
  companyProjects: [
    {
      name: "Charting Builder UI",
      period: "Jul 2025 – Present",
      summary: "Helping form builders catch mistakes as they configure clinical calculations.",
      detail: "I worked on modernising Cerner’s clinical forms and calculation tools for Oracle Health. A form builder might need to set up a complex equation, but only some inputs apply to any one configuration. I wanted people to see which fields mattered and catch errors while they could still fix them.",
      contributions: [
        "I translated requirements from US product managers into user stories and acceptance criteria. In release planning, I prioritised conditional fields and validation as people type.",
        "I built a guided panel for configuring equations, collapsible sections and dynamic form layouts using Oracle JET, Redwood, React, Preact and TypeScript.",
        "I separated field behaviour from layout so the team could reuse components across forms and extend them when calculation rules changed.",
        "I checked API responses in Postman and queried the Oracle database in SQL Developer to trace discrepancies between stored values, business rules and what appeared on screen."
      ],
      skills: ["TypeScript", "React.js", "REST APIs", "Redwood", "Oracle Database", "Preact", "API Integration", "UX/UI Modernization", "Enterprise Forms & Validation", "Agile Methodologies", "Wireframe"]
    },
    {
      name: "Clinical Charting Reimagine",
      period: "Oct 2024 – Jul 2025",
      summary: "Updating clinical charting screens with reusable components.",
      detail: "I helped rebuild clinical charting screens in Oracle Visual Builder. The challenge was to give different workflows a consistent interface while allowing each screen to display and update its own clinical data.",
      contributions: [
        "I adapted Oracle JET and Spectra components for each workflow and connected them to REST services with JavaScript.",
        "I worked with product and engineering colleagues to clarify how features should behave. I demonstrated changes to leadership and gathered feedback for the next round of work.",
        "I investigated defects, wrote Jest tests and reviewed changes with other developers. I also checked how the screens performed as they loaded and updated data.",
        "I tracked stories and fixes in Jira, reviewed code in Bitbucket and used Oracle Cloud Infrastructure DevOps to build and deploy changes."
      ],
      skills: ["React.js", "JavaScript", "Cascading Style Sheets (CSS)", "Oracle Visual Builder Cloud Service", "Bitbucket", "Microsoft Visual Studio Code", "Jira", "HTML", "JEST Testing"]
    },
    {
      name: "Multi Patient Charting",
      period: "May 2021 – Jan 2025",
      summary: "Documenting a group session while keeping a separate note for each patient.",
      detail: "A clinician leading a group session needs to record what happened once and still produce a distinct note for each patient. I managed nine applications supporting that workflow, including tools hospitals use to set up their own group configurations.",
      contributions: [
        "I worked with product managers to turn charting requirements into stories and acceptance criteria. I coordinated dependencies across applications and raised release risks during sprint planning.",
        "I built reusable React components and used Redux and Redux-Saga to manage state and service calls across screens. The application used Ruby on Rails for backend services.",
        "I implemented daylight saving time adjustments for time-sensitive chart entries. Related defects fell by 70%.",
        "I combined Jest unit and snapshot tests with WebdriverIO checks for integration, visual changes and accessibility. I also automated workflows with Selenium and Eggplant.",
        "I coordinated deployments through Jenkins, documented design decisions and mentored junior engineers through code reviews and troubleshooting."
      ],
      skills: ["React.js", "Ruby on Rails", "WDIO Testing", "JEST Testing", "GitHub", "Jenkins", "Crucible", "Jira", "Redux", "Splunk", "New Relic", "Scrum", "Kanban", "Cross-functional Collaboration", "Requirements Analysis", "Technical Documentation", "Functional documentation", "Mentoring", "Quality Assurance"]
    },
    {
      name: "Clinical element labels",
      period: "Feb 2024 – Aug 2024",
      summary: "Showing how a chart label changed and who changed it.",
      detail: "When a clinical field’s label changes, the current name tells only part of the story. I worked on the charting interface so people could look up previous labels and identify who made each change.",
      contributions: [
        "I reviewed Jira stories and investigation notes with the product team to clarify how labels should appear and when a change needed attention.",
        "I added a Ruby on Rails endpoint to retrieve label history. I also built a middleware layer that looked up names from user IDs so the history showed who made each edit.",
        "I mapped service responses to banners and dialogs and worked with teammates to resolve missing information and translation requests.",
        "I wrote more than ten RSpec and WebdriverIO tests and fixed existing cases to check the API and the visible behaviour together."
      ],
      skills: ["React.js", "Redux", "JavaScript", "SQL", "Product Development", "Ruby on Rails", "REST APIs", "RSpec", "Postman", "Jira"]
    },
    {
      name: "Charting Adoption Tool",
      period: "Jun 2022 – Dec 2022",
      summary: "Selecting event code mappings for integrated charting.",
      detail: "I worked on event code selection in the Charting Adoption Tool. Hospital teams use these mappings to connect a charting field to the right clinical event. The wider workflow lets clinicians capture structured patient data directly from the screen they are using.",
      contributions: [
        "I worked with the team to clarify selection requirements, break them into Jira stories and identify dependencies during backlog reviews and sprint planning.",
        "I built responsive React components and managed selection state with Redux. Redux-Saga handled asynchronous calls to backend services.",
        "I used WebdriverIO to check integration, visual consistency and accessibility across browsers. I also reviewed code and documented how the feature worked.",
        "I coordinated deployment schedules, tracked blockers with other teams and supported releases through Git and Jenkins."
      ],
      skills: ["Agile Methodologies", "Agile Project Management", "Scrum", "Kanban", "Jira", "Sprint Planning", "Requirements Analysis", "Technical Documentation", "Code Reviews", "Cross-functional Collaboration", "Quality Assurance"]
    }
  ],
  projects: [
    {
      name:"Sehat AI", type:"Voice-first healthcare", stage:"BITSoM capstone", period:"Jan 2026 – Jun 2026", art:"voice",
      brief:"How can women in rural India ask private maternal health questions on a shared phone?",
      problem:"A young woman in rural Bihar wants to ask a question about her period. The only phone she can use belongs to her family. If a health service calls back, who might pick up? That question shaped Sehat AI, my BITSoM capstone on menstrual and maternal health.",
      discovery:"I led product discovery and strategy for our team. I interviewed women about where they turned for advice, whom they trusted and how they used phones. I used Jobs to Be Done to map needs from a first period through pregnancy and postpartum care. Across these stages, women needed a way to ask questions privately in the language they use at home.",
      question:"How should someone start a conversation?",
      options:[
        ["Missed call","A missed call lets someone request a callback without paying for a long call. I’d open with a neutral greeting and check whether it’s safe to talk before mentioning health. If someone else answers, the service should end the call without disclosing the topic."],
        ["Community kiosk","A voice kiosk at an Anganwadi centre could reach women without a personal phone. I’d test it with local workers and check whether headphones, a private space and optional assistance make people comfortable asking sensitive questions."]
      ],
      decision:"I chose a missed-call service for the first version. A caller could use a basic phone, select a language or dialect such as Bhojpuri and speak her question. I kept the kiosk as a second access route to test with Anganwadi workers.",
      sections:[
        ["A voice assistant with human support","I proposed converting speech to text and using retrieval-augmented generation (RAG) to draft answers from clinician-reviewed material. The service would read the answer aloud. For urgent symptoms or questions the system could not answer reliably, I designed a handoff to a health professional, with local support from an ASHA worker."],
        ["What I planned for the first release","I wrote the product requirements, user stories and acceptance criteria. I organised the backlog into epics and sprints covering the call flow, speech recognition, content review, privacy checks and a pilot. I prioritised a complete question and a safe handoff before adding opt-in reminders for medication and pregnancy care."]
      ],
      measure:"For the pilot, I’d measure the share of first-time callers who receive an answer or complete a handoff. I’d review dropped calls by language and call stage, audit answers with clinicians and track failed referrals and privacy complaints separately.",
      skills:["Product Management","Feature Prioritization","Design Thinking","Product Discovery","Prompt Engineering"]
    },
    {
      skills:["Product Discovery","Personalisation","Feature Prioritisation","Product Analytics"],
      name:"Daily Discovery", type:"Personalised opportunities", stage:"Product concept", art:"star",
      brief:"A daily shortlist of opportunities you can actually take up.",
      problem:"Interesting events, fellowships and courses are scattered across feeds. Finding out you’re ineligible after reading the whole listing wastes time.",
      question:"Which opportunity would you show first?",
      options:[
        ["Popular worldwide","A widely saved fellowship might be inspiring. If it’s closed to applicants in your country, it’s a poor use of one of today’s slots."],
        ["Eligible nearby","A local workshop with open seats is actionable. I’d still reserve space for remote and global picks that match the same goals."]
      ],
      decision:"Filter by eligibility and deadlines first. Rank the remaining options by goals and interests. Explain why each pick appeared and let people correct their preferences.",
      measure:"Compare weekly users who visit an application or registration page with those who only save a listing. An outbound click can’t confirm registration."
    },
    {
      skills:["Workflow Analysis","Automation Design","Privacy by Design","Usability Testing"],
      name:"Apply Assist", type:"Job application autofill", stage:"Extension concept", art:"cursor",
      brief:"Fill repeated job application fields while keeping the applicant in control.",
      problem:"Workday applications often ask for the same details with slightly different wording. A wrong answer about work authorisation can matter more than a dozen saved clicks.",
      question:"What happens when the wording changes?",
      options:[
        ["Use the closest answer","This is faster but can confuse visa sponsorship with permission to work. I’d avoid automatic matches on ambiguous questions."],
        ["Ask for review","Highlight the field and show the saved wording beside it. The applicant can confirm, change or skip the answer."]
      ],
      decision:"Start with local saved answers and exact matches for routine fields. Leave sensitive questions and submission to the applicant.",
      measure:"Time a repeated application with and without assistance. Count corrected suggestions and missed required fields alongside time saved."
    }
  ]
};
