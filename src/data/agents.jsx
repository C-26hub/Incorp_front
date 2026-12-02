export const DEPARTMENTS = ['Marketing', 'Comercial']
export const DEPARTMENT_LABELS = { MARKETING: 'Marketing', COMMERCIAL: 'Comercial' }

export const agents = [
  { id: 'copywriter', initials: 'CO', name: 'Agente de Produção de Conteúdo', dept: 'Marketing', category: 'Criação de Conteúdo', status: 'Online', available: true, desc: 'Geração de rascunhos para campanhas, posts e e-mails de marketing.' },
  { id: 'seo', initials: 'SE', name: 'Agente de SEO', dept: 'Marketing', category: 'Análise & Dados', status: 'Online', available: true, desc: 'Auditoria on-page de páginas publicadas e recomendações práticas de otimização.' },
  { id: 'social', initials: 'SO', name: 'Agente de Mídias Sociais', dept: 'Marketing', category: 'Criação de Conteúdo', status: 'Online', available: true, desc: 'Valide regras de publicação, calendário aprovado e pendências antes de simular o agendamento.' },
  { id: 'reports', initials: 'RE', name: 'Agente de Relatórios e KPIs', dept: 'Marketing', category: 'Análise & Dados', status: 'Online', available: true, desc: 'Consolide indicadores informados, compare com metas e identifique lacunas ou divergências.' },
  { id: 'traffic', initials: 'TR', name: 'Agente de Tráfego', dept: 'Marketing', category: 'Análise & Dados', status: 'Online', available: true, desc: 'Estruture um rascunho de campanha paga e calcule métricas a partir de dados informados.' },
  { id: 'lead', initials: 'LE', name: 'Agente de Prospecção e Qualificação de Leads', dept: 'Comercial', category: 'Vendas', status: 'Online', available: true, desc: 'Organize leads e avalie a aderência ao perfil ideal de cliente.' },
  { id: 'tenders', initials: 'ED', name: 'Agente de Editais e Licitações', dept: 'Comercial', category: 'Vendas', status: 'Online', available: true, desc: 'Analisa editais, prazos, riscos e o checklist de habilitação para apoiar a proposta.' },
  { id: 'commercial', initials: 'AC', name: 'Agente de Apoio Comercial', dept: 'Comercial', category: 'Vendas', status: 'Online', available: true, desc: 'Apoia a estratégia de vendas, o diagnóstico de objeções e o direcionamento de fechamento.' },
]

export const isMkt = (dept) => dept === 'Marketing'
export const agentsOfDept = (dept, role) =>
  role === 'ADMINISTRATOR' ? agents : agents.filter((a) => a.dept === dept)
