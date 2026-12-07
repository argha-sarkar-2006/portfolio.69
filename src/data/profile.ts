// Single source of truth for personal content, taken from
// Argha_Sarkar_Resume_AI_Automation_updated.pdf. Edit here, not in the components.
import milestoneLockCover from '../assets/projects/milestonelock.svg';
import mmarCover from '../assets/projects/mmar.svg';
import workflowsCover from '../assets/projects/ai-workflows.svg';
import mailCover from '../assets/projects/mail-automation.svg';
import authXCover from '../assets/projects/auth-x.svg';

export const profile = {
  name: 'Argha Sarkar',
  role: 'AI Automation Developer',
  tagline: 'Python · LLMs, RAG and n8n',
  location: 'Kolkata, India',
  email: 'arghasarkar953@gmail.com',
  github: 'https://github.com/argha-sarkar-2006',
  about:
    '2nd year B.Tech CSE student who builds AI automation and backend tools with Python. I have built multi-agent systems, RAG pipelines, MCP tool calling setups and n8n workflows, and I like turning repetitive work into automated pipelines. I also build full applications with APIs, testing and deployment, including a Web3 payment app and a milestone escrow platform with smart contracts and payment integration.',
  lookingFor:
    'Looking for an AI automation internship where I can build chatbots, data extraction scripts and AI workflows with an experienced team.'
};

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  highlights: string[];
  stats?: string;
  tools: string[];
  link?: string;
  cover: string;
}

export const projects: Project[] = [
  {
    id: 'milestonelock',
    title: 'MilestoneLock',
    category: 'Milestone escrow & dispute resolution · DEV</>NEXUS hackathon',
    description:
      'An escrow platform for freelancers and agencies where the client locks payment before work starts, milestones are released on approval, and timers refund or release funds when either side goes silent.',
    highlights: [
      '4 Solidity smart contracts: escrow vault, dispute resolver with EIP-712 two-key rulings, evidence registry and INR case registry',
      'Next.js REST API with PostgreSQL and Prisma (row-level security)',
      'BullMQ worker that indexes on-chain events and anchors evidence hashes on-chain',
      'Cashfree Sandbox for INR payments, tested end to end in the browser on Sepolia'
    ],
    stats: '4 smart contracts · 57 Hardhat tests · deployed on the Sepolia testnet',
    tools: ['Solidity', 'Hardhat', 'TypeScript', 'Next.js', 'PostgreSQL', 'Prisma', 'BullMQ', 'Cashfree'],
    link: 'https://github.com/argha-sarkar-2006/MIlesstone',
    cover: milestoneLockCover
  },
  {
    id: 'mmar',
    title: 'MMAR',
    category: 'Multiple Model Agent System',
    description:
      'A multi-agent protocol based on Needle 2, where multiple AI models work together to handle tasks securely.',
    highlights: ['Multiple AI models cooperating on one task', 'Built on the Needle 2 protocol'],
    tools: ['Python', 'LLMs', 'Agentic AI'],
    cover: mmarCover
  },
  {
    id: 'ai-workflows',
    title: 'AI Automation Workflows',
    category: 'n8n · RAG · MCP',
    description: 'Automation workflows and AI pipelines that connect apps, documents and tools.',
    highlights: [
      'n8n workflows that connect apps and AI steps',
      'RAG pipelines that let an LLM answer questions from custom documents',
      'LLMs connected to external tools and APIs with MCP tool calling'
    ],
    tools: ['n8n', 'RAG', 'MCP'],
    cover: workflowsCover
  },
  {
    id: 'mail-automation',
    title: 'Python Mail Automation',
    category: 'Automation script',
    description: 'A Python script that automates sending emails.',
    highlights: ['Automates repetitive email sending'],
    tools: ['Python'],
    cover: mailCover
  },
  {
    id: 'auth-x',
    title: 'Auth-X',
    category: 'QR payments with face verification',
    description:
      'A QR code payment app where users pay after an in-browser face verification check, using an ML face landmark model (FaceLandmarker) and on-device face embeddings.',
    highlights: [
      'Alchemy Account Kit for Google sign-in, smart account creation and gas sponsorship',
      'Transaction flow tested with Hardhat test cases',
      'Contracts deployed on the Sepolia testnet'
    ],
    tools: ['Solidity', 'Hardhat', 'Alchemy Account Kit', 'MediaPipe FaceLandmarker'],
    link: 'https://github.com/argha-sarkar-2006/Auth-X',
    cover: authXCover
  }
];

export interface SkillGroup {
  name: string;
  tools: string[];
}

export const skills: SkillGroup[] = [
  { name: 'Programming', tools: ['Python', 'TypeScript', 'JavaScript', 'Node.js', 'SQL', 'Solidity'] },
  { name: 'AI & LLMs', tools: ['Agentic AI', 'Multi-agent systems', 'RAG pipelines', 'MCP tool calling', 'Claude API'] },
  { name: 'Automation', tools: ['n8n workflows', 'Python automation scripts', 'BullMQ job queues'] },
  { name: 'Backend & Data', tools: ['REST APIs', 'JSON', 'Next.js API routes', 'PostgreSQL', 'Prisma', 'Redis'] },
  { name: 'Blockchain', tools: ['Solidity', 'Hardhat', 'OpenZeppelin', 'EIP-712', 'viem', 'ethers.js', 'Sepolia'] },
  { name: 'Payments', tools: ['Cashfree payment gateway', 'Cashfree payouts (sandbox)'] },
  { name: 'Testing & Deploy', tools: ['Hardhat tests', 'Vitest', 'End-to-end browser testing', 'Docker'] },
  { name: 'Web', tools: ['React', 'Next.js', 'Vite', 'Tailwind CSS'] }
];

export const education = [
  { title: 'B.Tech in Computer Science and Engineering', place: 'JIS Narula Institute of Technology, Kolkata (MAKAUT)', years: '2025 – 2029', note: 'CGPA 8.2 / 10' },
  { title: 'Class XII', place: 'WBCHSE, RPVP School', years: '2024' },
  { title: 'Class X', place: 'WBBSE, Surenchandra Modern School', years: '2022' }
];
