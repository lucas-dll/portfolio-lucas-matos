export const projects = [
  {
    id: 'everest',
    image: 'images/portflow.webp',
    certificate: 'certificates/desafio-everest.webp',
    'pt-BR': {
      title: 'Everest — Porto Inteligente 4.0',
      category: 'Desafio acadêmico-empresarial',
      description: 'Projeto em equipe para modernizar a gestão portuária no Desafio Everest, com integração de APIs e monitoramento de informações meteorológicas para apoiar a operação.',
      alt: 'Mapa de operações portuárias do protótipo PortFlow Hub',
      tags: ['React', 'JavaScript', 'Desenvolvimento web', 'Integração de APIs', 'Gestão portuária'],
    },
    en: {
      title: 'Everest — Smart Port 4.0',
      category: 'Academic and industry challenge',
      description: 'A team project for the Everest Challenge focused on modernizing port management. The prototype integrates APIs and monitors weather data to support port operations.',
      alt: 'Port operations map in the PortFlow Hub prototype',
      tags: ['React', 'JavaScript', 'Web Development', 'API Integration', 'Port Management'],
    },
  },
  {
    id: 'bitcoin',
    'pt-BR': {
      title: 'Automação de monitoramento do Bitcoin',
      category: 'Automação e integração de sistemas',
      description: 'Workflow em n8n que coleta e processa informações sobre Bitcoin por meio de serviços externos e envia notificações pelo Telegram.',
      alt: 'Diagrama ilustrativo do fluxo de dados: CoinGecko, n8n e Telegram',
      tags: ['n8n', 'CoinGecko API', 'Telegram Bot API', 'Automação de workflows', 'Integração de APIs', 'IA generativa'],
    },
    en: {
      title: 'Automated Bitcoin Monitoring',
      category: 'Automation and systems integration',
      description: 'An n8n workflow that collects and processes Bitcoin data from external services and sends notifications through Telegram.',
      alt: 'Illustrative data flow diagram showing CoinGecko, n8n, and Telegram',
      tags: ['n8n', 'CoinGecko API', 'Telegram Bot API', 'Workflow Automation', 'API Integration', 'Generative AI'],
    },
  },
  {
    id: 'guia',
    image: 'images/guia-ceuma.webp',
    demo: 'https://guia-do-aluno-omega.vercel.app/',
    repository: 'https://github.com/lucas-dll/Guia-do-Aluno-Prototipo-',
    'pt-BR': {
      title: 'Guia Digital CEUMA',
      category: 'Engenharia de soluções e desenvolvimento web',
      description: 'Protótipo acadêmico que facilita o acesso ao AVA, às perguntas frequentes e aos serviços institucionais, com o objetivo de reduzir a demanda da Central de Atendimento.',
      alt: 'Tela inicial do Guia do Aluno CEUMA com atalhos para serviços acadêmicos',
      tags: ['React', 'JavaScript', 'CSS', 'Vite', 'UX/UI', 'Vercel'],
    },
    en: {
      title: 'CEUMA Digital Student Guide',
      category: 'Solutions engineering and web development',
      description: 'An academic prototype that helps students find the virtual learning environment, frequently asked questions, and university services. It was designed to ease demand on the Student Support Center.',
      alt: 'Home screen of the CEUMA Student Guide with shortcuts to academic services',
      tags: ['React', 'JavaScript', 'CSS', 'Vite', 'UX/UI', 'Vercel'],
    },
  },
]
