import { SiVite, SiHtml5, SiJavascript, SiReact, SiN8N, SiZapier, SiFigma, SiJupyter, SiGit, SiGithub, SiLinux, SiVercel } from 'react-icons/si'
import { VscVscode } from 'react-icons/vsc'
import { BiLogoCss3 } from 'react-icons/bi'
import { Braces, BrainCircuit, Cpu } from 'lucide-react'
import { PowerBiIcon } from '../components/PowerBiIcon'

export const skillCategories = [
  { id: 'web', titles: ['Linguagens e fundamentos web', 'Languages and web fundamentals'], items: [['HTML5', SiHtml5], ['CSS3', BiLogoCss3], ['JavaScript', SiJavascript]] },
  { id: 'libraries', titles: ['Bibliotecas de desenvolvimento', 'Development libraries'], items: [['React', SiReact]] },
  { id: 'ai', titles: ['Inteligência artificial e LLMs', 'Artificial intelligence and LLMs'], descriptions: ['Integração de modelos e inferência', 'Model integration and inference'], items: [['Google Gemma', BrainCircuit], ['Groq API', Cpu]] },
  { id: 'automation', titles: ['Automação e integração de sistemas', 'Automation and systems integration'], items: [['n8n', SiN8N], ['Zapier', SiZapier], ['rest', Braces]] },
  { id: 'data', titles: ['Análise de dados e UX/UI', 'Data analytics and UX/UI'], items: [['Power BI', PowerBiIcon], ['JupyterLab', SiJupyter], ['Figma', SiFigma]] },
  { id: 'tooling', titles: ['Ferramentas e infraestrutura', 'Tooling and infrastructure'], items: [['Git', SiGit], ['GitHub', SiGithub], ['Visual Studio Code', VscVscode], ['Linux', SiLinux], ['Vite', SiVite], ['Vercel', SiVercel]] },
]
