export interface SystemCaseStudy {
  slug: string;
  index: string;
  name: string;
  category: string;
  framing: 'Onboarding Workflow' | 'Multi-Branch System' | 'Verification Workflow' | 'Reporting & Visibility';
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
    framing: 'Onboarding Workflow',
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
      'Central HR records',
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
        'Every employee record stays organized under one profile for quick review.',
      ],
      outcomes: [
        'Reduced onboarding time by at least 35%, with completion taking roughly half the previous time in some comparisons.',
        'Supported around 130 people in a real working environment across different locations.',
        'Replaced a large share of manual PDF and email back-and-forth with clear status visibility.',
      ],
      lesson:
        'Moving onboarding into a central web application gave HR one screen showing who started, who got stuck, and who needed a reminder.',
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
      'Automatic Paystack updates',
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
    name: 'Verify',
    category: 'Employee & Guarantor Verification',
    framing: 'Verification Workflow',
    headline: 'Turning information-heavy verification into a structured, trackable process',
    oneLiner:
      'A verification application for collecting, tracking, and processing employee and guarantor verification requests with structured PDF record exports.',
    context: 'Employee and guarantor verification workflow application.',
    keyMetric: {
      value: '500+ / 300+',
      label: 'Employee & guarantor checks',
      note: 'Over 500 employee details verified and over 300 guarantor checks processed',
    },
    beforeNodes: [
      'Information-heavy requests',
      'Scattered status tracking',
      'Unstructured PDF files',
    ],
    systemNodes: [
      'Structured request intake',
      'Status tracking queue',
      'Admin PDF downloads',
    ],
    afterNodes: [
      'Trackable submissions',
      'Verified record archive',
      'Clear admin oversight',
    ],
    beforeSummary:
      'Verification required collecting detailed employee and guarantor records across scattered forms, with slow manual follow-ups and inconsistent file handling.',
    systemSummary:
      'Built structured request intake, status tracking, administrative oversight, and ready-to-download PDF records for completed checks.',
    outcomeSummary:
      'Processed over 300 guarantor checks and verified over 500 employee details through a repeatable, trackable workflow.',
    capabilities: [
      'Verification request tracking',
      'Employee & guarantor records',
      'PDF record handling & exports',
      'Admin oversight & downloads',
    ],
    stack: ['TypeScript', 'Next.js', 'Node.js', 'PDF Generation'],
    detail: {
      originalProblem:
        'Verifying employee and guarantor details involves heavy data collection, status tracking, and document handling that break down quickly when managed manually.',
      howItWorkedBefore: [
        'Verification requests involved scattered forms, manual tracking, and slow back-and-forth.',
        'Tracking which employee or guarantor checks were complete versus pending took constant manual follow-up.',
        'Administrators lacked a consistent way to review submissions and retrieve completed PDF records.',
      ],
      whatChanged: [
        'Structured how employee and guarantor information is submitted, stored, and tracked.',
        'Gave administrators a single queue to monitor request progress from submission to completion.',
        'Added administrative access for reviewing statuses and downloading structured PDF records.',
      ],
      howTheSystemWorks: [
        'Verification requests enter one tracked queue with clear status updates at every stage.',
        'Employee and guarantor details stay tied to each submission for quick review.',
        'Administrators monitor progress and download structured PDF outputs when checks complete.',
      ],
      outcomes: [
        'Processed checks for more than 300 guarantor records through a structured workflow.',
        'Verified over 500 employee details with clear status tracking from start to finish.',
        'Turned a fragile, document-heavy administrative task into a repeatable workflow.',
      ],
      lesson:
        'When a workflow carries heavy documentation, giving administrators clean record structure and reliable status tracking matters as much as collecting the data.',
    },
  },
  {
    slug: 'rockhills-dashboard',
    index: '04',
    name: 'Rockhills Hotel Dashboard',
    category: 'Management Visibility & Reporting',
    framing: 'Reporting & Visibility',
    headline: 'Giving hotel management a clear daily view of operations and finances',
    oneLiner:
      'A business reporting dashboard that brought Rockhills Hotel operational and financial figures together so management could review performance and approve reports from anywhere.',
    context: 'Operational reporting dashboard built for Rockhills Hotel management.',
    keyMetric: {
      value: '₦51M+',
      label: 'Revenue tracked in dashboard',
      note: 'Approx. NGN 51M revenue and NGN 41M net proceeds surfaced for management review',
    },
    beforeNodes: [
      'Paper-based bookkeeping',
      'Scattered daily records',
      'Limited management view',
    ],
    systemNodes: [
      'Central daily logs',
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
      'Built a central business dashboard that organized daily records and surfaced clear financial summaries accessible from a phone or computer.',
    outcomeSummary:
      'Surfaced roughly NGN 51M in revenue and NGN 41M in net proceeds for management review, turning paper logs into traceable daily reports.',
    capabilities: [
      'Central financial reporting',
      'Traceable operational records',
      'Remote management approval',
      'Clear summary views',
    ],
    stack: ['React', 'Next.js', 'TypeScript', 'Node.js', 'MongoDB'],
    detail: {
      originalProblem:
        'At Rockhills Hotel, the main challenge was visibility. Business records sat on paper across shifts, making daily oversight slow and easy to miss.',
      howItWorkedBefore: [
        'Bookkeeping and operational records were kept on paper across shifts.',
        'Management lacked a quick, reliable way to monitor daily activity or verify figures remotely.',
        'Scattered paper records made accountability and trend review difficult.',
      ],
      whatChanged: [
        'Replaced paper record keeping with one central management dashboard.',
        'Organized revenue, net proceeds, and daily activity into clear views management could check from a phone.',
        'Created traceable records that reduced blind spots in daily operations.',
      ],
      howTheSystemWorks: [
        'Daily operational and financial entries are logged in one central system.',
        'The dashboard aggregates performance figures so management can review totals and approve reports remotely.',
        'Past shift records stay searchable and traceable whenever management needs to check them.',
      ],
      outcomes: [
        'Brought roughly NGN 51 million in revenue and NGN 41 million in net proceeds into one reporting view (business figures tracked in the dashboard).',
        'Replaced scattered paper records with traceable daily entries across shifts.',
        'Allowed hotel leadership to monitor operations and approve reports directly from a phone.',
      ],
      lesson:
        'A useful reporting dashboard answers the exact questions leadership asks every morning, without making anyone dig through raw shift logs.',
    },
  },
];

export const otherBuilds = [
  {
    title: 'RockIns',
    summary: 'Hotel booking web app with user accounts, room reviews, bookmarks, and online checkout.',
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
