import {
  TbChartInfographic,
  TbRoad,
  TbBug,
  TbDatabase,
  TbReportAnalytics,
  TbUsers,
  TbCalendarTime,
  TbFileDescription,
  TbChartPie,
  TbTools,
  TbUserCog,
} from 'react-icons/tb';
import { DiScrum } from 'react-icons/di';

export const EXPERTIES_TITLE = 'Experties Area';

// export const EXPERTIES_TITLE = 'Experties Area';

export const EXPERTIES = [
  {
    id: 1,
    title: 'Digital Product Development',
    icons: [TbChartInfographic, TbRoad, TbBug, TbDatabase],
    description:
      'Experience in collecting quantitative product data, market research, and product requirement gathering. Skilled in suggesting product enhancements, troubleshooting, and collaborating with internal teams to ensure smooth product development and implementation of roadmaps. Participated in UAT and QA for product testing and service monitoring.',
  },
  {
    id: 2,
    title: 'CRM Administration',
    icons: [TbReportAnalytics, TbUsers, TbDatabase],
    description:
      'Supported senior team members in CRM report generation and data analysis for decision-making. Contributed to CRM strategies aimed at improving customer engagement and retention, with a focus on optimizing CRM processes and ensuring data-driven insights.',
  },
  {
    id: 3,
    title: 'Project Management',
    icons: [TbCalendarTime, TbFileDescription, TbTools],
    description:
      'Assisted in organizing project schedules, meetings, and project documentation. Supported in grant proposal preparations and ensured the timely progress of tasks across multiple stakeholders. Focused on administrative and logistical support in both governmental and nonprofit sectors.',
  },
  {
    id: 4,
    title: 'Analytics & Data Tools',
    icons: [TbChartInfographic, TbChartPie, TbDatabase, TbTools],
    description:
      'Proficient in tools such as Google Analytics, Power BI, SQL/MySQL, and Figma. Adept at leveraging these tools for market research, data analysis, and product optimization, with a focus on visualizing data for business insights and decisions.',
  },
  {
    id: 5,
    title: 'Agile Project Management',
    icons: [DiScrum, TbUserCog],
    description:
      'Certified in Agile Project Management, with experience in implementing agile practices to improve product management and development. Skilled at adapting hybrid agile methodologies to specific business needs, ensuring flexibility and efficiency.',
  },
];

export const experienceData = [
  {
    id: 6,
    companyLink: 'https://www.opap.gr/',
    companyName: 'OPAP',
    role: 'Product Development Specialist',
    period: 'Nov 2025 – Present',
    description: [
      "Support the development and continuous improvement of OPAP's online products to boost performance and UX.",
      'Translate business goals into technical and operational requirements that align cross-functional teams.',
      'Conduct feasibility studies and build business cases for new features and product innovations.',
      'Maintain the product roadmap, manage milestones, and proactively address potential delivery risks.',
      'Monitor digital and industry trends to spot optimization and growth opportunities.',
      'Plan and execute UAT cycles to safeguard product quality prior to launch.',
      'Create user manuals, guides, and training material for smooth rollouts and adoption.',
      'Deliver post-launch support while analyzing insights to refine customer experience and product evolution.',
    ],
  },
  {
    id: 7,
    companyLink: 'https://www.sleed.gr/',
    companyName: 'SLEED',
    role: 'Mid-Level Technical Project Manager',
    period: 'Jun 2025 – Nov 2025',
    description: [
      'Plan and manage software project timelines, budgets, resources, and deliverable estimates.',
      'Lead cross-functional agile teams through sprint planning, standups, and retrospectives.',
      'Translate business needs into technical specifications, user stories, and stakeholder updates.',
      'Identify technical risks related to architecture, performance, or delivery, and drive mitigation plans.',
      'Define release standards, partner with QA on test strategies, and ensure launch readiness.',
      'Leverage product and user metrics to guide feature optimization and data-driven decisions.',
      'Provide client-facing technical consultation on platform features, APIs, and solution design.',
      'Create and maintain detailed regression, functionality, and stress test scenarios to ensure consistency.',
      'Engage in UAT and QA processes to uphold product quality standards.',
      'Manage a portfolio of 10 client accounts, driving feature delivery for performance and satisfaction.',
      'Resolve 250+ ClickUp tasks to keep project execution on track.',
    ],
  },
  {
    id: 1,
    companyLink: 'https://www.verityguest.com/',
    companyName: 'Verity Guest',
    role: 'Product Manager',
    period: 'April 2025 – Jun 2025',
    description: ['Collected quantitative product data and metrics through market research.'],
  },
  {
    id: 2,
    companyLink: 'https://aegeanair.com',
    companyName: 'Aegean Airlines',
    role: 'Digital Product Development Business Analyst',
    period: 'April 2024 – April 2025',
    description: ['Collected quantitative product data and metrics through market research.'],
  },
  {
    id: 3,
    companyLink: 'https://carnegieconsultants.com',
    companyName: 'Carnegie Consultants',
    role: 'Junior CRM Administrator',
    period: 'Feb 2023 – Mar 2024',
    description: ['Supported senior team members in generating reports and analyzing data for decision-making.'],
  },
  {
    id: 4,
    companyLink: 'https://mfa.gr',
    companyName: 'Ministry of Foreign Affairs of the Hellenic Republic',
    role: 'Associate Project Manager',
    period: 'Feb 2021 – Mar 2021',
    description: ['Assisted in organizing project schedules, meetings, and appointments.'],
  },
  {
    id: 5,
    companyLink: 'https://karamanlis.gr',
    companyName: 'The Konstantinos Karamanlis Institute for Democracy',
    role: 'Associate Project Manager',
    period: 'Mar 2020 – May 2020',
    description: ['Assisted in preparing grant proposals, gathering necessary documentation.'],
  },
];

export const educationData = [
  {
    id: 1,
    institutionLink: 'https://www.uoa.gr/',
    institutionName: 'National & Kapodistrian University of Athens',
    degree: 'Master of Science in Business Administration, Analytics and Information Systems',
    period: '2022 - 2024',
  },
  {
    id: 2,
    institutionLink: 'https://www.uop.gr/',
    institutionName: 'University of the Peloponnese',
    degree: 'Bachelor of Arts in Political Science and International Relations',
    period: '2017 - 2021',
  },
];
