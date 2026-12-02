const institutions = {
  ibm: 'IBM',
  davis: 'University of California, Davis',
  google: 'Google',
  microsoft: 'Microsoft',
  vanderbilt: 'Vanderbilt University',
  usp: 'Universidade de São Paulo (USP)',
  learnquest: 'LearnQuest',
  packt: 'Packt',
  board: 'Board Infinity',
  evereste: 'Evereste',
}

const courses = [
  ['html-css-js', 'Introduction to HTML, CSS, & JavaScript', 'ibm', '2026-10-08', 'development', 'QF4C6UJO4KXE'],
  ['javascript', 'JavaScript Basics', 'davis', '2026-09-18', 'development', '5P4PQA6KA5K9'],
  ['machine-learning', 'The Nuts and Bolts of Machine Learning', 'google', '2026-03-24', 'data', 'BK9P7L3QZC4E'],
  ['genai-data', 'Introduction to Generative AI for Data Analysis', 'microsoft', '2026-04-16', 'data', 'NAK4V9KE8P2D'],
  ['chatgpt-zapier', 'ChatGPT & Zapier: Agentic AI for Everyone', 'vanderbilt', '2026-03-27', 'automation', 'Y1SX3ECDYR53'],
  ['figma', 'Create High-Fidelity Designs and Prototypes in Figma', 'google', '2026-09-11', 'design', 'R8LG0ZMNJFTV'],
  ['ux-ui', 'UX/UI: Fundamentos para o design de interface', 'usp', '2026-09-10', 'design', 'ACL66WSRE8ZZ', 'pt-BR'],
  ['ibm-data', 'Introduction to Data Analytics', 'ibm', '2026-04-09', 'data', '09HBOCPOOPXF'],
  ['data-fundamentals', 'Fundamentals of Data Analysis', 'learnquest', '2026-03-17', 'data', '65W9QZKPP6DC'],
  ['agentic-systems', 'Building Agentic AI Systems', 'packt', '2026-04-16', 'automation', '3RZXB26FJ79E'],
  ['ai-agents', 'Building AI Agents – Fundamentals to Advanced', 'packt', '2026-03-24', 'automation', '2R80M2V9SNIS'],
  ['deepseek-n8n', 'Build Intelligent Agents Using DeepSeek & N8N', 'board', '2026-03-16', 'automation', 'JUF7Y6H8YUWM'],
]

export const certificates = courses.map(([id, title, brand, date, category, code, language = 'en'], index) => ({
  id, title, brand, date, category, language,
  institution: institutions[brand],
  url: `https://coursera.org/verify/${code}`,
  featured: index < 6,
}))

certificates.push({
  id: 'everest-challenge',
  title: 'Desafio Everest — Porto Inteligente 4.0',
  language: 'pt-BR',
  brand: 'evereste',
  institution: institutions.evereste,
  date: '2026-06-19',
  category: 'academic',
  url: 'https://doc.evereste.org.br/hyperdoc/validade?v=d38b2cb8-b469-41d4-ab6b-037a0f4cd59f',
})
