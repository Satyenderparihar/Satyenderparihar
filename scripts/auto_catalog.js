#!/usr/bin/env node
/**
 * Auto-Catalog Synchronizer for Satyender Parihar's GitHub Profile README.
 * Automatically discovers all public repositories of Satyenderparihar,
 * categorizes them into structured domains, and updates the Profile README.
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const USERNAME = 'Satyenderparihar';

const CATEGORIES = [
  {
    id: 'trading',
    title: '📈 1. Financial Markets & Trading Systems (ट्रेडिंग एवं फिनटेक)',
    default_badge: ['Trading', '00ff88'],
    keywords: ['trading', 'market', 'forex', 'stock', 'smc', 'nifty', 'pine', 'crypto', 'finance', 'fvg', 'order-block', 'video-editors-skills', 'ai-skills', 'video-making-skills']
  },
  {
    id: 'free_tokens',
    title: '🎁 2. Free LLM Tokens & Zero-Cost AI Routing (फ्री टोकन्स एवं AI राउटर्स)',
    default_badge: ['AI Router', '00ff88'],
    keywords: ['freellmapi', 'gpt4free', 'free-for-dev', 'claude-code', 'tokens', 'router', 'free-tier']
  },
  {
    id: 'ai_agents',
    title: '🤖 3. AI Agents & Large Language Models (एआई एजेंट्स एवं एलएलएम)',
    default_badge: ['AI-Agent', '7928ca'],
    keywords: ['agent', 'ai-agent', 'agentic', 'llm', 'rag', 'appflowy', 'transformers', 'langchain', 'crewai', 'genai', 'generative', 'lora', 'handsonllm']
  },
  {
    id: 'automation',
    title: '⚡ 4. Workflow Automation & Low-Code Pipelines (वर्कफ़्लो ऑटोमेशन)',
    default_badge: ['Automation', '00ff88'],
    keywords: ['workflow', 'automation', 'n8n', 'pipeline', 'notifier', 'reels', 'bot', 'crawler', 'extractor', 'cron', 'webhook']
  },
  {
    id: 'office',
    title: '📝 5. Free Office Suites & Desktop Productivity (फ्री ऑफिस एवं प्रोडक्टिविटी टूल्स)',
    default_badge: ['Productivity', '00ff88'],
    keywords: ['office', 'word', 'excel', 'powerpoint', 'wordcraft', 'gridcraft', 'deckcraft', 'photocraft', 'pdf', 'docx', 'xlsx', 'sheet', 'document', 'editor', 'productivity', 'writer']
  },
  {
    id: 'cs_mastery',
    title: '🎓 6. Computer Science, System Design & Developer Roadmaps (सॉफ्टवेयर इंजीनियरिंग एवं रोडमैप्स)',
    default_badge: ['CS Mastery', '00e5ff'],
    keywords: ['roadmap', 'system-design', 'interview', 'algorithms', 'command-line', 'guidelines']
  },
  {
    id: 'resources',
    title: '📚 7. Open Directories & Knowledge Libraries (रिसोर्सेज एवं नॉलेज हब्स)',
    default_badge: ['Resources', 'ffd700'],
    keywords: ['awesome', 'learning', 'books', 'datasets', 'apis', 'directory', 'cheatsheet', 'tutorial', 'curriculum', 'devtools', 'programming']
  },
  {
    id: 'youtube_media',
    title: '🎬 8. YouTube Automation & Social Media Bots (यूट्यूब एवं मीडिया बॉट्स)',
    default_badge: ['YouTube Bot', 'ff0000'],
    keywords: ['youtube', 'ytwatchbot', 'yt-watch-bot', 'studio', 'video', 'shorts', 'faceless', 'media', 'speech', 'transcript', 'caption']
  }
];

const CUSTOM_REPOS = {
  // 1. Trading
  'Genius-Trading-Wallah': {
    category: 'trading',
    desc: '🏛️ 100% Free Indian Stock Market, Forex, F&O & SMC Masterclass (880+ Lessons, Cheat Sheets & Pine Scripts).',
    stack: 'Markdown, MkDocs, Pine Script v5',
    badge_text: 'Flagship',
    badge_color: '00ff88'
  },

  // 2. Free Tokens & Routing
  'freellmapi': {
    category: 'free_tokens',
    desc: '⚡ 7.4 Billion free tokens/month router across 34 free providers & 635 endpoints behind one OpenAI-compatible /v1 endpoint.',
    stack: 'TypeScript, Node.js, Fastify, Docker',
    badge_text: '7.4B Tokens',
    badge_color: '00ff88'
  },
  'gpt4free': {
    category: 'free_tokens',
    desc: '🔥 Official gpt4free engine — access top-tier LLMs (Claude, GPT, DeepSeek, Gemini) without API subscription costs.',
    stack: 'Python, AsyncIO, Multi-Provider',
    badge_text: '66k Stars',
    badge_color: 'ffd700'
  },
  'free-for-dev': {
    category: 'free_tokens',
    desc: '🌐 Massive curated encyclopedia of every SaaS, PaaS, IaaS & API service offering free developer tiers and credits.',
    stack: 'Markdown, Open Directory',
    badge_text: '85k Stars',
    badge_color: '00e5ff'
  },
  'Claude-Code-Unlimited-Workflow': {
    category: 'free_tokens',
    desc: '⚡ High-speed, unlimited Claude Code developer workflow with Astro, Tailwind v4 and built-in engineering agent skills.',
    stack: 'Astro, TypeScript, Tailwind v4',
    badge_text: 'Workflow',
    badge_color: 'ff007f'
  },
  'OmniRoute': {
    category: 'free_tokens',
    desc: '⚡ Universal Free AI Gateway — 1 Endpoint, 359 Providers (150+ Free), 1200+ Models with Auto-Fallback & 15-95% Token Compression.',
    stack: 'TypeScript, Fastify, AI-Gateway, PWA',
    badge_text: '359 Providers',
    badge_color: '00ff88'
  },
  'headroom': {
    category: 'free_tokens',
    desc: '⚡ AI Prompt & Context Compression Engine for Claude Code — Compresses tool outputs, diffs & logs to save millions of tokens.',
    stack: 'Rust, Python, Proxy, MCP',
    badge_text: 'Token Saver',
    badge_color: '00ff88'
  },
  'gemini-web2api': {
    category: 'free_tokens',
    desc: '⚡ Convert Google Gemini Web into OpenAI-Compatible API — Zero Auth, Single File, Unlimited Free Tokens for Antigravity & Claude Code.',
    stack: 'Python, FastAPI, Gemini Web, Reverse Proxy',
    badge_text: 'Gemini Web2API',
    badge_color: '00ff88'
  },
  'Antigravity-Manager': {
    category: 'free_tokens',
    desc: '⚡ Professional Antigravity Account Manager & Switcher — 1-Click Multi-Account Switch, Auto HTTP 429 Failover & Process Manager.',
    stack: 'Rust, Tauri v2, React, TypeScript',
    badge_text: 'Account Manager',
    badge_color: '00ff88'
  },
  'antigravity-account-switcher': {
    category: 'free_tokens',
    desc: '⚡ Lightweight Antigravity Account Switcher Extension — Seamlessly cycle profiles upon quota limits, secure DPAPI credential vault.',
    stack: 'TypeScript, VS Code Extension, OAuth',
    badge_text: 'Account Switcher',
    badge_color: '00e5ff'
  },

  // 3. AI Agents
  'open-dot': {
    category: 'ai_agents',
    desc: '🤖 Open-source personal AI agents that work on their own, on their own computers. Mac app, OpenAI + Composio.',
    stack: 'TypeScript',
    badge_text: 'AI-Agent',
    badge_color: '7928ca'
  },
  'AppFlowy': {
    category: 'ai_agents',
    desc: '🤖 Bring projects, wikis, and teams together with AI. AppFlowy is the AI collaborative workspace where you achieve more without losing control.',
    stack: 'Dart',
    badge_text: 'AI-Agent',
    badge_color: '7928ca'
  },
  'Agent-Reach': {
    category: 'ai_agents',
    desc: '🤖 Give your AI agent eyes to see the entire internet. Read & search Twitter, Reddit, YouTube, GitHub, Bilibili, XiaoHongShu — one CLI, zero API fees.',
    stack: 'Python',
    badge_text: 'AI-Agent',
    badge_color: '7928ca'
  },
  'generative-ai-for-beginners': {
    category: 'ai_agents',
    desc: '🤖 21 In-Depth Lessons, Get Started Building with Generative AI (Microsoft Curriculum).',
    stack: 'Jupyter Notebook, Python, LLMs',
    badge_text: 'Curriculum',
    badge_color: '7928ca'
  },
  'awesome-llm-apps-Ai-Agents': {
    category: 'ai_agents',
    desc: '🤖 Curated collection of cutting-edge AI Agent architectures, autonomous reasoning loops & multi-agent systems.',
    stack: 'Python, LangChain, CrewAI, AutoGen',
    badge_text: 'Curated',
    badge_color: '00e5ff'
  },
  'Hands-On-LLM-Study': {
    category: 'ai_agents',
    desc: '🧠 Comprehensive study guide covering Transformer architectures, RAG vector search, Fine-Tuning (LoRA) & alignment.',
    stack: 'Python, PyTorch, Transformers, RAG',
    badge_text: 'Study Guide',
    badge_color: 'ffd700'
  },
  'handsOnLLM': {
    category: 'ai_agents',
    desc: '💻 Practical Jupyter notebooks, code implementations, vector DB indexing & open-source LLM experimentation.',
    stack: 'Python, Jupyter, LlamaIndex, FAISS',
    badge_text: 'Code Lab',
    badge_color: 'ff007f'
  },
  'beyondwords': {
    category: 'ai_agents',
    desc: '📚 Goal-Driven AI Book Production House for Amazon KDP — Niche Research, Auto-Book Writing, Formatting & Publishing via MCP Multi-Agents.',
    stack: 'Python, MCP, Multi-Agent, KDP',
    badge_text: 'AI Publisher',
    badge_color: '7928ca'
  },
  'claude-mem': {
    category: 'ai_agents',
    desc: '🧠 Persistent Context & Long-Term Memory for Claude Code & AI Coding Agents — Captures session actions & automatically injects past context.',
    stack: 'TypeScript, AI Memory, Vector DB',
    badge_text: 'Memory Agent',
    badge_color: '7928ca'
  },
  'one-skill-to-rule-them-all': {
    category: 'ai_agents',
    desc: '👁️ Task Observer & Meta-Skill for Claude Code — Observes coding workflows, captures corrections, and auto-generates custom skills for repeated tasks.',
    stack: 'TypeScript, Meta-Skill, Agent Loop',
    badge_text: 'Task Observer',
    badge_color: 'ff007f'
  },
  'Roo-Code': {
    category: 'ai_agents',
    desc: '👥 AI Developer Team in Code Editor — Multi-agent roles (Architect, Code, Debug, Custom Modes) working together autonomously.',
    stack: 'TypeScript, VS Code Extension, Multi-Agent',
    badge_text: 'AI Dev Team',
    badge_color: 'ff007f'
  },
  'get-shit-done': {
    category: 'ai_agents',
    desc: '⚡ Spec-Driven Development & Context Engineering Framework — Combats context rot in large projects with phased planning & verification.',
    stack: 'TypeScript, Meta-Prompting, Spec-Driven',
    badge_text: 'GSD Framework',
    badge_color: '7928ca'
  },
  'ralph': {
    category: 'ai_agents',
    desc: '🔄 Autonomous AI Agent Loop — Runs AI coding assistants repeatedly with clean contexts until all PRD specification tasks are 100% complete.',
    stack: 'Shell, Python, Autonomous Loop, Git',
    badge_text: 'Ralph Loop',
    badge_color: '7928ca'
  },

  // 4. Automation
  'n8n-workflow-templates': {
    category: 'automation',
    desc: '⚡ Production-ready n8n workflow automation templates for AI agents, multi-model LLMs, webhooks & CRM sync.',
    stack: 'n8n, Webhooks, REST APIs, JSON',
    badge_text: 'Templates',
    badge_color: '00ff88'
  },
  'n8n-workflows': {
    category: 'automation',
    desc: '🐳 Enterprise-grade automated pipeline suite with custom Docker containers, Python API server & background jobs.',
    stack: 'Docker, Python, FastAPI, n8n',
    badge_text: 'Engine',
    badge_color: '00e5ff'
  },
  'instagram-reels-notifier': {
    category: 'automation',
    desc: '🎬 24/7 Cloud Auto-Pilot Instagram Reels Tracker & Telegram Notifier powered by GitHub Actions & Node.js.',
    stack: 'Node.js, GitHub Actions Cron',
    badge_text: '24/7 Cloud',
    badge_color: '00e5ff'
  },
  'Scout': {
    category: 'automation',
    desc: '🎯 Free Multi-Platform Lead Generation Tool — Scrapes Instagram, LinkedIn, TikTok & Twitch, extracts bio emails & verifies via SMTP.',
    stack: 'Python, Lead Gen, Scraper',
    badge_text: 'Lead Gen',
    badge_color: '00ff88'
  },
  'openreply': {
    category: 'automation',
    desc: '💬 100% Free Manychat Alternative — Instagram Comment-to-DM, Follow-Gate, Multi-Account & CTR-Tracked Link Automation.',
    stack: 'TypeScript, Next.js, Prisma, Docker',
    badge_text: 'Manychat Alt',
    badge_color: '00ff88'
  },
  'instagram-agent-skill': {
    category: 'automation',
    desc: '📸 13 Claude Agent Skills for Instagram — 26 Proven Hook Formulas, Viral Reel Research, Caption Linter, Auto-Replies & Content Planner.',
    stack: 'Python, Claude Skills, AI Agent',
    badge_text: '13 IG Skills',
    badge_color: '00ff88'
  },

  // 5. Office & Productivity
  'wordcraft': {
    category: 'office',
    desc: '📝 100% Free Pure Rust clean-room Microsoft Word alternative — Native .docx support, classic Ribbon UI, zero telemetry, lightning fast.',
    stack: 'Rust, Native Win32, docx',
    badge_text: 'MS Word Alt',
    badge_color: '00ff88'
  },

  // 6. Computer Science, System Design & Roadmaps (The 10 Interconnected Pillars)
  'developer-roadmap': {
    category: 'cs_mastery',
    desc: '🧭 Interactive community-driven developer roadmaps, study plans and guides for modern software engineers.',
    stack: 'TypeScript, React, Guides',
    badge_text: 'Roadmaps',
    badge_color: '00e5ff'
  },
  'system-design-primer': {
    category: 'cs_mastery',
    desc: '🏛️ Master large-scale distributed system design. Comprehensive interview prep & real-world architectures.',
    stack: 'Python, Distributed Systems',
    badge_text: 'System Design',
    badge_color: '00ff88'
  },
  'coding-interview-university': {
    category: 'cs_mastery',
    desc: '🎓 Complete multi-month computer science study curriculum to crack top engineering & FAANG interviews.',
    stack: 'CS Fundamentals, Multi-Stack',
    badge_text: 'CS Curriculum',
    badge_color: '7928ca'
  },
  'javascript-algorithms': {
    category: 'cs_mastery',
    desc: '⚡ Algorithms & data structures implemented in JavaScript with deep explanations, complexity analysis & visual aids.',
    stack: 'JavaScript, Algorithms, DSA',
    badge_text: 'Algorithms',
    badge_color: 'ffd700'
  },
  'build-your-own-x': {
    category: 'cs_mastery',
    desc: '🛠️ Master software engineering by recreating step-by-step your favorite technologies (Git, Docker, OS, DB, etc.) from scratch.',
    stack: 'Markdown, Hands-on CS',
    badge_text: 'Build from Scratch',
    badge_color: 'ff007f'
  },
  'the-art-of-command-line': {
    category: 'cs_mastery',
    desc: '💻 Master the command line, in one page — essential Linux, macOS & Unix terminal techniques every engineer must know.',
    stack: 'Bash, Shell, CLI',
    badge_text: 'Terminal Mastery',
    badge_color: '00e5ff'
  },
  'project-guidelines': {
    category: 'cs_mastery',
    desc: '📐 Comprehensive set of engineering best practices, project architecture standards & clean code conventions.',
    stack: 'Engineering Standards, JS/TS',
    badge_text: 'Best Practices',
    badge_color: '00ff88'
  },
  'free-programming-books': {
    category: 'cs_mastery',
    desc: '📚 Curated directory of thousands of free programming books, courses, cheatsheets & CS literature in every language.',
    stack: 'Open Directory, Books',
    badge_text: 'Books & Courses',
    badge_color: 'ffd700'
  },
  'public-apis': {
    category: 'cs_mastery',
    desc: '🌐 World\'s largest collective list of free developer APIs for web development, software engineering & app integration.',
    stack: 'REST APIs, Open Data',
    badge_text: 'Public APIs',
    badge_color: '00e5ff'
  },
  'awesome': {
    category: 'cs_mastery',
    desc: '😎 Definitive curated list of awesome frameworks, libraries, developer tools and programming environments.',
    stack: 'Markdown, Curated Links',
    badge_text: 'Awesome Curated',
    badge_color: 'ffd700'
  },

  // 7. General Developer Resources & Libraries
  'awesome-python': {
    category: 'resources',
    desc: '📚 The definitive list that answers "I want to do X in Python, which tool should I use?"',
    stack: 'Python Ecosystem',
    badge_text: 'Resources',
    badge_color: 'ffd700'
  },
  'awesome-free-apps': {
    category: 'resources',
    desc: '📚 Curated list of the best free software & utilities for PC and mobile.',
    stack: 'Curated Apps, Productivity',
    badge_text: 'Resources',
    badge_color: 'ffd700'
  },
  'awesome-public-datasets': {
    category: 'resources',
    desc: '📚 High-quality open datasets for AI, machine learning and data science projects.',
    stack: 'Big Data, ML Datasets',
    badge_text: 'Resources',
    badge_color: 'ffd700'
  },
  'Useful-Websites': {
    category: 'resources',
    desc: '🌐 Hand-curated directory of essential developer tools, free API suites, design resources & utilities.',
    stack: 'Markdown, Curated Links',
    badge_text: 'Directory',
    badge_color: 'ffd700'
  },
  'Pragramming': {
    category: 'resources',
    desc: '📚 Massive collection of free programming books, system design roadmaps & computer science curriculum.',
    stack: 'Markdown, CS Library',
    badge_text: 'Library',
    badge_color: '9cf'
  },
  'projects_realestate': {
    category: 'resources',
    desc: '🛠️ Build and Deploy a Real Estate React & Next.js Application.',
    stack: 'JavaScript, React, Next.js',
    badge_text: 'DevTools',
    badge_color: '00e5ff'
  },
  'project-based-learning': {
    category: 'resources',
    desc: '📚 Curated list of project-based tutorials in diverse programming languages.',
    stack: 'Python, Multi-Stack',
    badge_text: 'Resources',
    badge_color: 'ffd700'
  },
  'freeCodeCamp': {
    category: 'resources',
    desc: '⚡ FreeCodeCamp.org open-source codebase and curriculum for learning to code.',
    stack: 'TypeScript, Full-Stack',
    badge_text: 'DevTools',
    badge_color: '00e5ff'
  },

  // 8. YouTube Automation & Social Media Bots
  'youtube-agentic-ai-studio': {
    category: 'youtube_media',
    desc: '🎬 Fully Autonomous AI YouTube Studio — Automated Viral Research, Hindi Scriptwriting, Edge-TTS Narration, Dynamic Candlestick Visuals & Auto-Upload.',
    stack: 'Python, Flask, Edge-TTS, MoviePy, Gemini Flash, FFmpeg',
    badge_text: 'AI Studio',
    badge_color: 'ff0000'
  },
  'ytWatchBot': {
    category: 'youtube_media',
    desc: '📺 Autonomous Telegram Bot for YouTube Channels — Real-time Channel Monitoring, Instant Video/Shorts/Livestream Alerts & PubSubHubbub Webhooks.',
    stack: 'TypeScript, Node.js, Telegram Bot API, PubSub, MariaDB',
    badge_text: 'Telegram Bot',
    badge_color: 'ff0000'
  }
};

async function fetchRepositories(username) {
  const token = process.env.GITHUB_TOKEN;
  let repos = [];
  let page = 1;

  try {
    while (true) {
      const url = `https://api.github.com/users/${username}/repos?per_page=100&page=${page}&sort=updated`;
      const headers = { 'User-Agent': 'AutoCatalogSync' };
      if (token) headers['Authorization'] = `token ${token}`;

      const res = await fetch(url, { headers });
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`);
      const data = await res.json();
      if (!data || data.length === 0) break;
      repos = repos.concat(data);
      page++;
      if (data.length < 100) break;
    }
    return repos;
  } catch (err) {
    console.warn(`Direct fetch failed (${err.message}). Trying gh CLI fallback...`);
    try {
      const out = execSync(`gh repo list ${username} --limit 200 --json name,description,repositoryTopics,primaryLanguage,isFork,url`, { encoding: 'utf-8' });
      const ghRepos = JSON.parse(out);
      return ghRepos.map(r => ({
        name: r.name,
        description: r.description,
        language: r.primaryLanguage ? r.primaryLanguage.name : null,
        topics: r.repositoryTopics ? r.repositoryTopics.map(t => t.name) : []
      }));
    } catch (cliErr) {
      console.error('All fetch strategies failed:', cliErr);
      return repos;
    }
  }
}

function classifyRepo(repo) {
  const name = repo.name || '';
  const desc = (repo.description || '').toLowerCase();
  const topics = (repo.topics || []).map(t => t.toLowerCase());
  const combined = `${name.toLowerCase()} ${desc} ${topics.join(' ')}`;

  if (CUSTOM_REPOS[name]) {
    const catId = CUSTOM_REPOS[name].category;
    const found = CATEGORIES.find(c => c.id === catId);
    if (found) return found;
  }

  for (const cat of CATEGORIES) {
    for (const kw of cat.keywords) {
      if (combined.includes(kw.toLowerCase())) {
        return cat;
      }
    }
  }

  return CATEGORIES[CATEGORIES.length - 1]; // Default to resources
}

function buildMarkdownCatalog(repos) {
  const grouped = {};
  for (const cat of CATEGORIES) grouped[cat.id] = [];

  for (const r of repos) {
    const name = r.name || '';
    if (name === USERNAME) continue; // Exclude profile README repo itself

    const cat = classifyRepo(r);
    let desc, stack, badgeText, badgeColor;

    if (CUSTOM_REPOS[name]) {
      const c = CUSTOM_REPOS[name];
      desc = c.desc;
      stack = c.stack;
      badgeText = c.badge_text;
      badgeColor = c.badge_color;
    } else {
      desc = `⚡ ${r.description || 'Open-source project.'}`;
      stack = r.language || 'Multi-Stack';
      badgeText = cat.default_badge[0];
      badgeColor = cat.default_badge[1];
    }

    const url = `https://github.com/${USERNAME}/${name}`;
    const badgeUrl = `https://img.shields.io/badge/${encodeURIComponent(badgeText)}-${badgeColor}?style=flat-square`;
    const row = `| [**${name}**](${url}) | ${desc} | ${stack} | ![${badgeText}](${badgeUrl}) |`;
    grouped[cat.id].push(row);
  }

  const lines = [
    '## 🗂️ Curated Repository Catalog (व्यवस्थित रिपोजिटरी डायरेक्टरी)',
    '',
    '> *नीचे सभी उपयोगी रिपोजिटरीज़ को उनकी विशेषज्ञता और डोमेन के आधार पर 7 मुख्य श्रेणियों में व्यवस्थित किया गया है (Auto-Synced via GitHub Actions):*',
    ''
  ];

  for (const cat of CATEGORIES) {
    const rows = grouped[cat.id];
    if (!rows || rows.length === 0) continue;

    lines.push(`### ${cat.title}`);
    lines.push('| Repository | Description & Highlights | Core Stack | Status |');
    lines.push('|---|---|---|:---:|');
    for (const row of rows) lines.push(row);
    lines.push('');
    lines.push('---');
    lines.push('');
  }

  return lines.join('\n');
}

function updateReadme(readmePath, catalogMd) {
  let content = fs.readFileSync(readmePath, 'utf-8');
  const startTag = '<!-- AUTO-CATALOG:START -->';
  const endTag = '<!-- AUTO-CATALOG:END -->';

  let updated;
  if (content.includes(startTag) && content.includes(endTag)) {
    const regex = new RegExp(`${startTag}[\\s\\S]*?${endTag}`, 'g');
    updated = content.replace(regex, `${startTag}\n\n${catalogMd}\n\n${endTag}`);
  } else {
    // Replace section between header and Spotlight
    const regex = /## 🗂️ Curated Repository Catalog[\s\S]*?(?=## 🎬 Featured Innovations Spotlight|## 🎬 Cloud Auto-Pilot Spotlight)/;
    if (regex.test(content)) {
      updated = content.replace(regex, `${startTag}\n\n${catalogMd}\n\n${endTag}\n\n`);
    } else {
      console.error('Could not find insertion marker in README.md');
      return false;
    }
  }

  fs.writeFileSync(readmePath, updated, 'utf-8');
  return true;
}

async function main() {
  const rootDir = path.resolve(__dirname, '..');
  const readmePath = path.join(rootDir, 'README.md');

  console.log(`Discovering all repositories for ${USERNAME}...`);
  const repos = await fetchRepositories(USERNAME);
  console.log(`Found ${repos.length} public repositories.`);

  console.log('Generating categorized markdown table...');
  const catalogMd = buildMarkdownCatalog(repos);

  console.log('Syncing into README.md...');
  if (updateReadme(readmePath, catalogMd)) {
    console.log('✅ Successfully updated README.md with categorized catalog!');
  } else {
    process.exit(1);
  }
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
