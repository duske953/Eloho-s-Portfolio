export interface SystemCaseStudy {
  slug: string;
  index: string;
  name: string;
  category: string;
  framing: 'Workflow Digitisation' | 'Multi-Branch System' | 'Verification Workflow' | 'Reporting & Visibility';
  headline: string;
  oneLiner: string;
  context: string;
  keyMetric: {
    value: string;
    label: string;
    note?: string;
  };
  beforeNodes: string[];
  systemNodes: string[];
  afterNodes: string[];
  beforeSummary: string;
  systemSummary: string;
  outcomeSummary: string;
  capabilities: string[];
  stack: string[];
  detail: {
    originalProblem: string;
    howItWorkedBefore: string[];
    whatChanged: string[];
    howTheSystemWorks: string[];
    outcomes: string[];
    lesson: string;
  };
}

export const businessSystems: SystemCaseStudy[] = [
  {
    slug: 'goflow-hr',
    index: '01',
    name: 'GoFlow HR',
    category: 'HR Onboarding & Internal Workflow',
    framing: 'Workflow Digitisation',
    headline: 'Replacing PDF forms and email threads with a central onboarding system',
    oneLiner:
      'An internal HR platform built at Gopsal Global so distributed employees can register, upload documents, and complete onboarding in one place while HR tracks progress.',
    context: 'Internal HR platform used across multiple states at Gopsal Global.',
    keyMetric: {
      value: '35%+',
      label: 'Faster onboarding',
      note: 'Supported around 130 people across locations',
    },
    beforeNodes: [
      'PDF forms sent by email',
      'Scattered document replies',
      'Manual HR follow-ups',
    ],
    systemNodes: [
      'Employee login & forms',
      'Document uploads',
      'Role-based permissions',
    ],
    afterNodes: [
      'Live progress tracking',
      'Incomplete flags visible',
      'Centralised HR records',
    ],
    beforeSummary:
      'Onboarding relied on PDF forms, email threads, and manual follow-ups across locations. HR could not easily see who had finished or who was stuck.',
    systemSummary:
      'Built a central web application where employees log in, submit details, and upload documents, with role permissions and status tracking for HR.',
    outcomeSummary:
      'Reduced onboarding time by at least 35% (roughly half the previous time in some comparisons) and supported around 130 people in real operations.',
    capabilities: [
      'Employee self-service onboarding',
      'Document uploads & storage',
      'Progress & missing-item tracking',
      'Role-based access control',
    ],
    stack: ['Next.js', 'TypeScript', 'Node.js', 'MongoDB', 'Cloudflare R2'],
    detail: {
      originalProblem:
        'Employees and HR staff were not always in the same location. Collecting personal details and required documents through PDF forms and email made onboarding slow and hard to monitor.',
      howItWorkedBefore: [
        'Forms were sent out as static PDFs and returned over email or messaging apps.',
        'Documents arrived in fragments, making it difficult to tell which files were still missing.',
        'HR staff had to manually check across messages and folders to know who needed a reminder.',
      ],
      whatChanged: [
        'Moved registration and document collection into one structured online workflow.',
        'Gave HR a single view of every employee status: started, in progress, incomplete, or finished.',
        'Separated access by role so staff and HR only saw what they needed.',
      ],
      howTheSystemWorks: [
        'New employees sign in, enter their details step by step, and upload required documents directly.',
        'HR reviews submissions from one dashboard, spots missing items immediately, and follows up only where needed.',
        'Records stay organised per employee instead of buried in inboxes.',
      ],
      outcomes: [
        'Reduced onboarding time by at least 35%, with completion taking roughly half the previous time in some comparisons.',
        'Supported around 130 people in a real working environment across different locations.',
        'Replaced a large share of manual PDF and email back-and-forth with clear status visibility.',
      ],
      lesson:
        'Digitising onboarding gave HR something a PDF form never could: one screen showing who started, who got stuck, and who needed a reminder.',
    },
  },
  {
    slug: 'gopsal-fleet',
    index: '02',
    name: 'Gopsal Fleet Management',
    category: 'Multi-Branch Fleet Administration',
    framing: 'Multi-Branch System',
    headline: 'Connecting vehicle intake, compliance, and payments across three cities',
    oneLiner:
      'A fleet administration application supporting activities across Port Harcourt, Lagos, and Abuja by uniting vehicle records, driver data, compliance files, and payment confirmation.',
    context: 'Operational system used by branch teams across Port Harcourt, Lagos, and Abuja.',
    keyMetric: {
      value: '~30 / mo',
      label: 'Monthly vehicle activity',
      note: 'Across Port Harcourt, Lagos & Abuja branches',
    },
    beforeNodes: [
      'Manual vehicle lookup',
      'Branch-level spreadsheets',
      'Manual payment checks',
    ],
    systemNodes: [
      'FRSC record lookup',
      'Paystack webhooks',
      'Branch access rules',
    ],
    afterNodes: [
      'Unified vehicle & driver logs',
      'Automatic payment status',
      'Multi-branch visibility',
    ],
    beforeSummary:
      'Fleet administration involved separate pieces: vehicle intake, driver details, compliance documents, branch activities, and manual payment verification.',
    systemSummary:
      'Developed and maintained one platform connecting intake with automatic FRSC vehicle lookup, compliance records, instant Paystack payment confirmation, and branch permissions.',
    outcomeSummary:
      'Supports roughly 30 vehicles per month in operational activity across three cities while removing manual vehicle lookups and payment checks.',
    capabilities: [
      'Automatic FRSC vehicle lookup',
      'Automatic Paystack payment updates',
      'Compliance document tracking',
      'Multi-branch permissions',
    ],
    stack: ['Next.js', 'TypeScript', 'Prisma', 'Node.js', 'Paystack API'],
    detail: {
      originalProblem:
        'Fleet administration is never a single isolated task. It links vehicles, drivers, compliance documents, payments, and staff working across different cities.',
      howItWorkedBefore: [
        'Vehicle model details had to be looked up and entered manually during intake, increasing the chance of errors.',
        'Payment confirmation required manual verification before jobs could be marked complete.',
        'Tracking records and compliance across Port Harcourt, Lagos, and Abuja made management oversight harder.',
      ],
      whatChanged: [
        'Connected vehicle intake to external FRSC lookup using registration numbers to reduce manual lookup errors.',
        'Connected Paystack payment confirmations so paid jobs move to completed status without manual checking.',
        'Brought vehicle records, driver information, compliance files, and branch activity into one system with role permissions.',
      ],
      howTheSystemWorks: [
        'Branch staff log vehicle intake and driver records under their branch permissions.',
        'Compliance documents and payments are tied directly to the relevant vehicle and job record.',
        'Management gets live visibility into revenue, pending jobs, and completed services across locations.',
      ],
      outcomes: [
        'Supports operational activity involving roughly 30 vehicles per month across Port Harcourt, Lagos, and Abuja.',
        'Removed manual payment verification from the completion flow through automatic Paystack updates.',
        'Ongoing maintenance and issue resolution shaped directly by real branch feedback.',
      ],
      lesson:
        'Building internal software does not end at launch. Supporting real branch teams reveals edge cases you only discover when people depend on the tool every day.',
    },
  },
  {
    slug: 'verify-system',
    index: '03',
    name: 'Verify / iVerify',
    category: 'Employee & Guarantor Verification',
    framing: 'Verification Workflow',
    headline: 'Turning information-heavy verification into a structured, trackable process',
    oneLiner:
      'A verification application associated with a Dangote contract for collecting, tracking, and processing employee and guarantor verification requests with external service integrations.',
    context: 'Verification software project associated with a Dangote contract.',
    keyMetric: {
      value: '500+ / 300+',
      label: 'Employee & guarantor checks',
      note: '500+ employee details verified in a related integration; 300+ guarantor checks',
    },
    beforeNodes: [
      'Information-heavy requests',
      'Unclear external services',
      'Unstructured PDF files',
    ],
    systemNodes: [
      'Structured request intake',
      'External service integration',
      'Admin PDF downloads',
    ],
    afterNodes: [
      'Trackable submissions',
      'Verified record archive',
      'Clear admin oversight',
    ],
    beforeSummary:
      'Verification required collecting detailed employee and guarantor records and working with external services that had incomplete documentation.',
    systemSummary:
      'Built structured request handling, external service integrations, PDF record generation and downloads, and administrative tracking.',
    outcomeSummary:
      'Supported over 300 guarantor detail checks, and in a related integration verified over 500 employee details despite incomplete third-party documentation.',
    capabilities: [
      'Verification request tracking',
      'External provider connections',
      'PDF record handling & exports',
      'Admin oversight & downloads',
    ],
    stack: ['TypeScript', 'Next.js', 'Node.js', 'External REST APIs', 'PDF Generation'],
    detail: {
      originalProblem:
        'Verifying employee and guarantor details involves heavy data collection, status tracking, document generation, and external checks that break down quickly when handled manually.',
      howItWorkedBefore: [
        'Verification requests involved scattered forms, manual tracking, and slow back-and-forth.',
        'External verification services came with incomplete documentation, making reliable integration difficult.',
        'Administrators needed a consistent way to track submissions and retrieve completed PDF records.',
      ],
      whatChanged: [
        'Structured how employee and guarantor information is submitted, stored, and tracked.',
        'Worked through undocumented external service behaviour through testing and direct communication to get integrations working reliably.',
        'Added administrative access for reviewing statuses and downloading structured PDF records.',
      ],
      howTheSystemWorks: [
        'Verification requests enter a tracked workflow rather than getting lost across emails or spreadsheets.',
        'External service calls and record updates are tied to each submission.',
        'Administrators can monitor progress and download structured PDF outputs when checks complete.',
      ],
      outcomes: [
        'Handled checks for more than 300 guarantor details through a structured digital process.',
        'In a related integration, over 500 employee details were verified despite poor external service documentation.',
        'Turned a fragile, document-heavy administrative task into a repeatable workflow.',
      ],
      lesson:
        'Real-world integration work is rarely clean. Half the job is testing undocumented behaviour, communicating clearly, and structuring messy records so admins can trust the output.',
    },
  },
  {
    slug: 'rockhills-dashboard',
    index: '04',
    name: 'Rockhills Hotel Dashboard',
    category: 'Management Visibility & Reporting',
    framing: 'Reporting & Visibility',
    headline: 'Giving hotel management a clear digital view of daily operations and finances',
    oneLiner:
      'A business reporting dashboard that brought Rockhills Hotel operational and financial figures together so management could review performance and approve reports from anywhere.',
    context: 'Operational reporting dashboard built for Rockhills Hotel management.',
    keyMetric: {
      value: '₦51M+',
      label: 'Revenue tracked in dashboard',
      note: 'Approx. ₦51M revenue and ₦41M net proceeds surfaced for management review',
    },
    beforeNodes: [
      'Paper-based bookkeeping',
      'Scattered daily records',
      'Limited management view',
    ],
    systemNodes: [
      'Centralised digital logs',
      'Financial summaries',
      'Mobile-friendly review',
    ],
    afterNodes: [
      'Traceable daily records',
      'Clear net proceeds view',
      'Faster report approval',
    ],
    beforeSummary:
      'Financial and operational records were tracked on paper, making it hard for management to review numbers quickly or spot discrepancies.',
    systemSummary:
      'Built a central business dashboard that organised daily records and surfaced clear financial summaries accessible from a phone or computer.',
    outcomeSummary:
      'Surfaced roughly ₦51M in revenue and ₦41M in net proceeds for management review, replacing scattered paper records with traceable digital reporting.',
    capabilities: [
      'Centralised financial reporting',
      'Traceable operational records',
      'Remote management approval',
      'Clear summary views',
    ],
    stack: ['React', 'Next.js', 'TypeScript', 'Node.js', 'MongoDB'],
    detail: {
      originalProblem:
        'Not every operational problem requires a complex multi-step workflow. At Rockhills Hotel, the core issue was visibility: business records existed on paper, making daily oversight slow and vulnerable to discrepancies.',
      howItWorkedBefore: [
        'Bookkeeping and operational records were kept on paper across shifts.',
        'Management lacked a quick, reliable way to monitor daily activity or verify figures remotely.',
        'Scattered paper records made accountability and trend review difficult.',
      ],
      whatChanged: [
        'Replaced manual paper record keeping with a centralised digital dashboard.',
        'Organised revenue, net proceeds, and daily activity into clear views management could check from a phone.',
        'Created traceable records that reduced blind spots in daily operations.',
      ],
      howTheSystemWorks: [
        'Daily operational and financial entries are logged in one central system.',
        'The dashboard aggregates performance figures so management can review totals and approve reports remotely.',
        'Historical records remain searchable and traceable instead of filed away in notebooks.',
      ],
      outcomes: [
        'Brought roughly ₦51 million in revenue and ₦41 million in net proceeds into one clear reporting view (figures tracked by the system, not revenue personally generated).',
        'Replaced scattered paper records with traceable digital entries.',
        'Allowed hotel leadership to monitor operations and approve reports directly from a phone.',
      ],
      lesson:
        'Having data is not the same as understanding it. A good internal dashboard answers the exact questions management asks every day, without forcing them to dig through raw entries.',
    },
  },
];

export const otherBuilds = [
  {
    title: 'RockIns',
    summary: 'Hotel booking web app with accounts, room reviews, bookmarks, and Stripe checkout.',
    tech: ['Next.js', 'MongoDB', 'Stripe'],
    liveUrl: 'https://rockins.eloho.dev/',
    detailsUrl: '/projects/rockins',
  },
  {
    title: 'Byte-Cart',
    summary: 'Online storefront with customer accounts, shopping cart, and online checkout.',
    tech: ['Next.js', 'Node.js', 'Stripe'],
    liveUrl: 'https://bytecart.eloho.dev/',
    detailsUrl: '/projects/byte-cart',
  },
  {
    title: 'Geocoords',
    summary: 'Interactive mapping and location lookup tool for exploring coordinates and places.',
    tech: ['JavaScript', 'ArcGIS'],
    liveUrl: 'https://geocoords.eloho.dev/',
    detailsUrl: '/projects/geocoords',
  },
  {
    title: 'Anonymo',
    summary: 'Live anonymous messaging web application.',
    tech: ['React', 'Socket.IO', 'Node.js'],
    liveUrl: 'https://anonymo.eloho.dev/',
    detailsUrl: '/projects/anonymo',
  },
  {
    title: 'Music Snip',
    summary: 'Web application for browsing and previewing recent songs and albums.',
    tech: ['Next.js', 'React'],
    liveUrl: 'https://music.eloho.dev',
    detailsUrl: '/projects/music-snip',
  },
];
