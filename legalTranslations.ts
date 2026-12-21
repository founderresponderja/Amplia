import { AppLanguage } from './language';

type Section = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  link?: { label: string; href: string };
};

type LegalContent = {
  back: string;
  languageLabel: string;
  privacy: { title: string; sections: Section[] };
  terms: { title: string; sections: Section[] };
  cookies: { title: string; sections: Section[] };
  security: { title: string; sections: Section[] };
  cookieBanner: {
    textBeforePrivacyLink: string;
    privacyPolicyLinkLabel: string;
    textAfterPrivacyLink: string;
    acceptAll: string;
    essentialOnly: string;
    configure: string;
    savePreferences: string;
    modalTitle: string;
    essentialLabel: string;
    essentialDesc: string;
    functionalLabel: string;
    functionalDesc: string;
    analyticsLabel: string;
    analyticsDesc: string;
    alwaysOn: string;
    linkLabel: string;
  };
};

export const legalTranslations: Record<AppLanguage, LegalContent> = {
  pt: {
    back: '<- Voltar',
    languageLabel: 'Idioma',
    privacy: {
      title: 'Política de Privacidade',
      sections: [
        {
          heading: '1. Identidade e contactos do responsável pelo tratamento',
          paragraphs: [
            'A entidade responsável pelo tratamento dos dados pessoais é a Amplia Solutions, com sede em Agualva-Cacém, Portugal.',
            'Contacto para assuntos de privacidade: ampliasolutions.pt@gmail.com.',
          ],
        },
        {
          heading: '2. Dados pessoais recolhidos',
          bullets: [
            'Dados de identificação e contacto: nome e email.',
            'Conteudo de mensagens enviadas atraves do formulario de contacto.',
            'Dados técnicos e de uso do website (ex.: logs técnicos, preferência de idioma e cookies).',
          ],
        },
        {
          heading: '3. Finalidades e base legal do tratamento',
          bullets: [
            'Resposta a pedidos de contacto e informação comercial (diligências pré-contratuais e interesse legítimo).',
            'Prestação, manutenção e melhoria dos serviços e produtos digitais (execução contratual e interesse legítimo).',
            'Cumprimento de obrigações legais e fiscais (obrigação jurídica).',
            'Comunicacoes de marketing apenas quando exista consentimento valido (consentimento).',
          ],
        },
        {
          heading: '4. Prazo de conservação',
          paragraphs: [
            'Os dados sao conservados apenas pelo periodo necessario as finalidades que justificaram a recolha, incluindo prazos legais de arquivo e defesa de direitos. Quando o tratamento se baseia em consentimento, os dados sao conservados ate retirada desse consentimento.',
          ],
        },
        {
          heading: '5. Direitos do titular dos dados',
          bullets: [
            'Direito de acesso aos dados pessoais.',
            'Direito de rectificacao de dados inexatos ou incompletos.',
            'Direito ao apagamento (quando legalmente aplicavel).',
            'Direito à limitação do tratamento.',
            'Direito a portabilidade dos dados.',
            'Direito de oposição ao tratamento.',
          ],
          paragraphs: ['Pode exercer os seus direitos através do email ampliasolutions.pt@gmail.com.'],
        },
        {
          heading: '6. Transferências internacionais de dados',
          paragraphs: [
            'Sempre que exista transferência internacional de dados para fora do Espaço Económico Europeu, a Amplia adota salvaguardas adequadas, incluindo Cláusulas Contratuais-Tipo aprovadas pela Comissão Europeia e outras medidas legalmente exigidas.',
          ],
        },
        {
          heading: '7. Uso de cookies',
          paragraphs: [
            'Utilizamos cookies essenciais e, mediante consentimento, cookies funcionais e analíticos para melhorar a experiência de utilização. Consulte os detalhes em /cookies.',
          ],
        },
        {
          heading: '8. Autoridade de controlo',
          paragraphs: ['Tem o direito de apresentar reclamação junto da CNPD - Comissão Nacional de Proteção de Dados.'],
          link: { label: 'www.cnpd.pt', href: 'https://www.cnpd.pt' },
        },
        {
          heading: '9. Operações de recolha efetivamente realizadas nesta aplicação',
          bullets: [
            'Formulário de contacto: nome, empresa (opcional), email e mensagem.',
            'Formulário "Avisa-me quando lançar": email e produto de interesse.',
            'Chatbot: mensagem do utilizador e resposta da IA (registo tecnico e envio por email operacional).',
          ],
        },
        {
          heading: '10. Subprocessadores e terceiros',
          bullets: [
            'Resend: envio de emails transacionais e notificações.',
            'Google Gemini API: geração de respostas de IA no chatbot.',
            'Vercel: alojamento e execução de funções serverless.',
            'Stripe: processamento de pagamentos (quando aplicavel).',
            'Clerk: autenticação para produtos específicos fora deste website institucional (ex.: Responder Já).',
          ],
        },
        {
          heading: '11. Menores',
          paragraphs: [
            'Os serviços não são dirigidos a menores de 16 anos. Se tiver conhecimento de recolha de dados de menor sem autorização válida, contacte-nos para eliminação imediata.',
          ],
        },
        {
          heading: '12. Exercícios de direitos e apagamento',
          paragraphs: [
            'Pedidos de acesso, apagamento, oposição e portabilidade podem ser enviados para ampliasolutions.pt@gmail.com. Responderemos dentro dos prazos legais aplicáveis.',
          ],
        },
      ],
    },
    terms: {
      title: 'Termos e Condições',
      sections: [
        {
          heading: '1. Identificação da empresa',
          paragraphs: [
            'A Amplia Solutions é uma empresa sediada em Agualva-Cacém, Portugal, com contacto eletrónico em ampliasolutions.pt@gmail.com.',
          ],
        },
        {
          heading: '2. Descrição dos serviços',
          bullets: [
            'Desenvolvimento de aplicações à medida para empresas.',
            'Responder Já - plataforma de IA para resposta a avaliações, reclamações e redes sociais, para empresas.',
            'Avrio - diagnóstico, auditoria e acompanhamento da acessibilidade de sites e lojas online.',
            'Relvo - relatório de sustentabilidade simplificado (VSME) para PME (em breve).',
            'Home Studio - propostas de decoração com IA para lojas, empresas de remodelação e imobiliárias (em breve).',
          ],
        },
        {
          heading: '3. Condições de uso e subscrição',
          paragraphs: [
            'O utilizador compromete-se a usar os serviços de forma lícita, sem violar direitos de terceiros nem regras de segurança. A subscrição pode incluir renovação automática, limites de uso e condições específicas por plano.',
          ],
        },
        {
          heading: '4. Preços e pagamentos',
          paragraphs: [
            'Os preços aplicáveis são apresentados no momento da contratação. Os pagamentos são processados por prestadores terceiros, incluindo Stripe, estando sujeitos aos respetivos termos e políticas.',
          ],
        },
        {
          heading: '5. Cancelamento e reembolso',
          paragraphs: [
            'Nos termos da legislação da União Europeia, os consumidores podem beneficiar do direito de arrependimento de 14 dias, quando aplicável. Podem existir exceções para serviços digitais iniciados com consentimento expresso do utilizador.',
          ],
        },
        {
          heading: '6. Limitação de responsabilidade',
          paragraphs: [
            'A Amplia não responde por danos indiretos, lucros cessantes ou indisponibilidade de serviços de terceiros, salvo nos limites imperativos da lei e em casos de dolo ou culpa grave.',
          ],
        },
        {
          heading: '7. Lei aplicavel',
          paragraphs: ['Estes termos regem-se pela lei portuguesa.'],
        },
        {
          heading: '8. Resolução de litígios',
          paragraphs: ['Em caso de litigio de consumo, pode recorrer ao Centro de Arbitragem de Conflitos de Consumo de Lisboa.'],
          link: { label: 'www.centroarbitragemlisboa.pt', href: 'https://www.centroarbitragemlisboa.pt' },
        },
        {
          heading: '9. Pagamentos e dados de cartao',
          paragraphs: [
            'Os pagamentos são processados pelo Stripe. A Amplia não armazena números completos de cartão nem códigos de segurança dos utilizadores.',
          ],
        },
      ],
    },
    cookies: {
      title: 'Política de Cookies',
      sections: [
        {
          heading: '1. Cookies essenciais',
          paragraphs: [
            'São necessários ao funcionamento técnico e seguro do website (por exemplo, encaminhamento de pedidos, equilíbrio de carga e preferência de consentimento). Não podem ser desativados na nossa configuração sem afetar o funcionamento do site.',
          ],
        },
        {
          heading: '2. Cookies funcionais',
          paragraphs: [
            'Permitem memorizar escolhas que melhoram a experiência, como o idioma da interface (PT/EN/ES) e o tema visual (claro ou escuro). Só são utilizados se aceitar esta categoria ou se aceitar todas as opções.',
          ],
        },
        {
          heading: '3. Cookies analíticos',
          paragraphs: [
            'Ajudam a compreender de forma agregada como o site é utilizado (por exemplo, páginas vistas e desempenho), através do Vercel Analytics. Só são carregados com o seu consentimento.',
          ],
        },
        {
          heading: '4. Duração dos cookies',
          paragraphs: [
            'Podem existir cookies de sessão (expiram ao fechar o browser) e cookies persistentes (mantidos por um período definido ou até eliminação manual).',
          ],
        },
        {
          heading: '5. Como gerir ou desativar cookies',
          paragraphs: [
            'Pode gerir cookies no banner deste site ou nas definições do seu browser (Chrome, Firefox, Safari, Edge). A desativação de cookies não essenciais pode limitar certas funcionalidades.',
          ],
        },
        {
          heading: '6. Conformidade legal',
          paragraphs: [
            'A utilização de cookies segue a Diretiva ePrivacy e o RGPD/GDPR, incluindo a recolha de consentimento para categorias não essenciais.',
          ],
        },
        {
          heading: '7. LocalStorage e preferências guardadas',
          bullets: [
            'cookie-preference: JSON com as categorias aceites (funcionais e analíticos).',
            'amplia-language: preferência de idioma (apenas se aceitar cookies funcionais).',
            'theme: modo claro ou escuro (apenas se aceitar cookies funcionais).',
            'waitlist-*: pode guardar localmente o email submetido para evitar duplicações no dispositivo.',
          ],
          paragraphs: [
            'O banner surge na primeira visita quando ainda não existe uma preferência guardada. Pode alterar as suas escolhas a qualquer momento através do botão «Configurar» no banner (quando visível) ou limpando os dados do site no browser.',
          ],
        },
      ],
    },
    security: {
      title: 'Segurança',
      sections: [
        {
          heading: 'Como reportar uma falha de segurança',
          paragraphs: [
            'Se encontrou uma vulnerabilidade neste site ou num produto da Amplia, escreva para seguranca@ampliasolutions.pt.',
            'Indique o endereço ou a funcionalidade afetada, os passos para reproduzir a falha e o impacto que observou. Não inclua dados pessoais de outras pessoas a que tenha tido acesso.',
          ],
          link: { label: 'security.txt', href: '/.well-known/security.txt' },
        },
        {
          heading: 'O que fazemos depois',
          bullets: [
            'Confirmamos a receção em 3 dias úteis.',
            'Mantemo-lo informado até a falha estar corrigida.',
            'Não tomamos medidas judiciais contra quem reporta de boa-fé e respeita as regras abaixo.',
            'Se quiser, referimos o seu nome quando publicarmos o aviso da correção.',
          ],
        },
        {
          heading: 'Regras para testar',
          bullets: [
            'Não aceda, não altere nem apague dados de outras pessoas. Pare assim que tiver prova da falha.',
            'Não faça testes de negação de serviço, envio de spam ou engenharia social.',
            'Não divulgue a falha antes de estar corrigida ou de passarem 90 dias sobre o seu relato, o que acontecer primeiro.',
          ],
        },
        {
          heading: 'Âmbito',
          paragraphs: [
            'Esta política abrange ampliasolutions.pt e o Responder Já (responderja.pt). Falhas nos serviços de terceiros que usamos (por exemplo, Vercel, Google ou Resend) devem ser reportadas diretamente a essas empresas.',
          ],
        },
        {
          heading: 'Como este site trata os dados',
          bullets: [
            'Alojamento na Vercel. As funções do servidor deste site correm na região de Frankfurt (Alemanha).',
            'O assistente de IA usa o Google Gemini, através da Vertex AI da Google Cloud. Cada pergunta e a resposta são enviadas por email à equipa da Amplia.',
            'Os formulários de contacto e de lista de espera são enviados por email através da Resend.',
            'As estatísticas de visitas (Vercel Web Analytics) só são ativadas com o seu consentimento.',
            'A ligação é sempre encriptada (HTTPS com HSTS). O site não pode ser incorporado noutros sites e só carrega conteúdos de origens autorizadas.',
            'Os formulários limitam o número de envios e só aceitam pedidos feitos a partir deste site.',
          ],
          paragraphs: ['A lista completa de subcontratantes está na Política de Privacidade.'],
        },
        {
          heading: 'Incidentes com dados pessoais',
          paragraphs: [
            'Se um incidente afetar dados pessoais, notificamos a CNPD no prazo de 72 horas sempre que o RGPD o exija e informamos as pessoas afetadas quando o risco para elas for elevado.',
          ],
        },
        {
          heading: 'Atualizações de segurança dos produtos',
          paragraphs: [
            'Os produtos disponíveis hoje funcionam online (Responder Já) ou são serviços prestados pela equipa (Avrio). Não há software para instalar: as correções são aplicadas por nós, sem ação do cliente.',
          ],
        },
        {
          heading: 'Avisos de segurança',
          paragraphs: ['Ainda não publicámos avisos de segurança. Quando corrigirmos uma falha que afete clientes, o aviso fica nesta secção.'],
        },
        {
          heading: 'Contactos',
          bullets: [
            'Falhas de segurança: seguranca@ampliasolutions.pt',
            'Dados pessoais e privacidade: privacidade@ampliasolutions.pt',
            'Outros assuntos: geral@ampliasolutions.pt',
          ],
          paragraphs: ['Última atualização: 21 de dezembro de 2026.'],
        },
      ],
    },
    cookieBanner: {
      textBeforePrivacyLink:
        'Utilizamos cookies para melhorar a sua experiência como utilizador. Pode aceitar todos os cookies ou personalizar a sua configuração para alterar as suas preferências. Saiba mais na nossa ',
      privacyPolicyLinkLabel: 'Política de Privacidade',
      textAfterPrivacyLink: '.',
      acceptAll: 'Aceitar todos',
      essentialOnly: 'Só essenciais',
      configure: 'Configurar',
      savePreferences: 'Guardar preferências',
      modalTitle: 'Configuração de cookies',
      essentialLabel: 'Cookies essenciais',
      essentialDesc: 'Necessários ao funcionamento técnico do site e à sua escolha de consentimento.',
      functionalLabel: 'Cookies funcionais',
      functionalDesc: 'Idioma da interface e tema visual (claro/escuro).',
      analyticsLabel: 'Cookies analíticos',
      analyticsDesc: 'Estatísticas agregadas de utilização através do Vercel Analytics.',
      alwaysOn: 'Sempre ativos',
      linkLabel: 'Política de cookies',
    },
  },
  en: {
    back: '<- Back',
    languageLabel: 'Language',
    privacy: {
      title: 'Privacy Policy',
      sections: [
        {
          heading: '1. Controller identity and contacts',
          paragraphs: [
            'The data controller is Amplia Solutions, based in Agualva-Cacém, Portugal.',
            'Privacy contact: ampliasolutions.pt@gmail.com.',
          ],
        },
        {
          heading: '2. Personal data collected',
          bullets: [
            'Identity and contact data: name and email.',
            'Message content submitted through the contact form.',
            'Website usage and technical data (e.g., technical logs, language preference, and cookies).',
          ],
        },
        {
          heading: '3. Purposes and legal basis',
          bullets: [
            'Replying to contact and commercial requests (pre-contractual steps and legitimate interest).',
            'Providing, maintaining, and improving digital services and products (contract performance and legitimate interest).',
            'Compliance with legal and tax obligations (legal obligation).',
            'Marketing communications only where valid consent exists (consent).',
          ],
        },
        {
          heading: '4. Data retention period',
          paragraphs: [
            'Data is stored only for as long as necessary for the purposes described above, including legal retention periods and rights defense. Where processing relies on consent, data is stored until consent is withdrawn.',
          ],
        },
        {
          heading: '5. Data subject rights',
          bullets: [
            'Right of access.',
            'Right to rectification.',
            'Right to erasure (where applicable).',
            'Right to restriction of processing.',
            'Right to data portability.',
            'Right to object.',
          ],
          paragraphs: ['You may exercise these rights by emailing ampliasolutions.pt@gmail.com.'],
        },
        {
          heading: '6. International transfers',
          paragraphs: [
            'If personal data is transferred outside the EEA, Amplia applies appropriate safeguards, including EU Standard Contractual Clauses and other legally required mechanisms.',
          ],
        },
        {
          heading: '7. Cookies',
          paragraphs: [
            'We use essential cookies and, with consent, functional and analytics cookies. See details at /cookies.',
          ],
        },
        {
          heading: '8. Supervisory authority',
          paragraphs: ['You may lodge a complaint with CNPD - Portuguese Data Protection Authority.'],
          link: { label: 'www.cnpd.pt', href: 'https://www.cnpd.pt' },
        },
        {
          heading: '9. Data collection operations currently performed in this app',
          bullets: [
            'Contact form: name, company (optional), email, and message.',
            '"Notify me at launch" form: email and selected product.',
            'Chatbot: user message and AI reply (technical logging and operational email notification).',
          ],
        },
        {
          heading: '10. Third-party processors',
          bullets: [
            'Resend: transactional and notification email delivery.',
            'Google Gemini API: AI response generation for chatbot.',
            'Vercel: hosting and serverless functions runtime.',
            'Stripe: payment processing (where applicable).',
            'Clerk: authentication provider for specific products outside this institutional website (e.g., Responder Ja).',
          ],
        },
        {
          heading: '11. Minors',
          paragraphs: [
            'Services are not intended for users under 16 years old. If you believe a minor provided data without valid authorization, contact us for immediate deletion.',
          ],
        },
        {
          heading: '12. Rights requests and erasure',
          paragraphs: [
            'Requests for access, erasure, objection, and portability can be sent to ampliasolutions.pt@gmail.com. We will respond within applicable legal deadlines.',
          ],
        },
      ],
    },
    terms: {
      title: 'Terms and Conditions',
      sections: [
        {
          heading: '1. Company identification',
          paragraphs: [
            'Amplia Solutions is based in Agualva-Cacém, Portugal, and can be contacted at ampliasolutions.pt@gmail.com.',
          ],
        },
        {
          heading: '2. Services description',
          bullets: [
            'Custom app development for businesses.',
            'Responder Já - AI platform for replies to reviews, complaints and social media, for businesses.',
            'Avrio - accessibility check, audit and monitoring for websites and online shops.',
            'Relvo - simplified sustainability report (VSME) for SMEs (coming soon).',
            'Home Studio - AI interior design proposals for shops, renovation companies and estate agents (coming soon).',
          ],
        },
        {
          heading: '3. Use and subscription conditions',
          paragraphs: [
            'Users must use services lawfully and without harming third-party rights or security. Subscriptions may include auto-renewal, usage limits, and plan-specific conditions.',
          ],
        },
        {
          heading: '4. Prices and payments',
          paragraphs: [
            'Applicable prices are displayed at checkout. Payments are processed by third-party providers, including Stripe, under their own terms and policies.',
          ],
        },
        {
          heading: '5. Cancellation and refunds',
          paragraphs: [
            'Under EU legislation, consumers may have a 14-day withdrawal right where applicable. Legal exceptions may apply to digital services started with explicit user consent.',
          ],
        },
        {
          heading: '6. Limitation of liability',
          paragraphs: [
            'Amplia is not liable for indirect damages, lost profits, or third-party service downtime, except where mandatory law applies or in cases of wilful misconduct or gross negligence.',
          ],
        },
        {
          heading: '7. Governing law',
          paragraphs: ['These terms are governed by Portuguese law.'],
        },
        {
          heading: '8. Dispute resolution',
          paragraphs: ['For consumer disputes, you may use the Lisbon Consumer Arbitration Centre.'],
          link: { label: 'www.centroarbitragemlisboa.pt', href: 'https://www.centroarbitragemlisboa.pt' },
        },
        {
          heading: '9. Payments and card data',
          paragraphs: [
            'Payments are processed by Stripe. Amplia does not store full card numbers or card security codes.',
          ],
        },
      ],
    },
    cookies: {
      title: 'Cookie Policy',
      sections: [
        {
          heading: '1. Essential cookies',
          paragraphs: [
            'These are required for the technical and secure operation of the website (for example, request routing, load balancing, and storing your consent choice). They cannot be turned off in our configuration without affecting how the site works.',
          ],
        },
        {
          heading: '2. Functional cookies',
          paragraphs: [
            'They remember choices that improve your experience, such as interface language (PT/EN/ES) and visual theme (light or dark). They are only used if you accept this category or accept all options.',
          ],
        },
        {
          heading: '3. Analytics cookies',
          paragraphs: [
            'They help us understand in aggregate how the site is used (for example, pages viewed and performance) via Vercel Analytics. They are only loaded with your consent.',
          ],
        },
        {
          heading: '4. Cookie duration',
          paragraphs: [
            'Cookies may be session-based (deleted when the browser closes) or persistent (kept for a defined period or until manually deleted).',
          ],
        },
        {
          heading: '5. Managing or disabling cookies',
          paragraphs: [
            'You can manage cookies using the banner on this site or in your browser settings (Chrome, Firefox, Safari, Edge). Disabling non-essential cookies may reduce some site functionality.',
          ],
        },
        {
          heading: '6. Legal compliance',
          paragraphs: [
            'Cookie usage complies with the ePrivacy Directive and GDPR, including consent collection for non-essential categories.',
          ],
        },
        {
          heading: '7. LocalStorage and stored preferences',
          bullets: [
            'cookie-preference: JSON storing accepted categories (functional and analytics).',
            'amplia-language: language preference (only if you accept functional cookies).',
            'theme: light or dark mode (only if you accept functional cookies).',
            'waitlist-*: may locally store submitted waitlist email to avoid duplicates on your device.',
          ],
          paragraphs: [
            'The banner appears on the first visit when no preference is stored yet. You can change your choices at any time using the "Configure" button on the banner (when visible) or by clearing site data in your browser.',
          ],
        },
      ],
    },
    security: {
      title: 'Security',
      sections: [
        {
          heading: 'How to report a security issue',
          paragraphs: [
            'If you find a vulnerability on this website or in an Amplia product, email seguranca@ampliasolutions.pt.',
            'Tell us the address or feature affected, the steps to reproduce the issue and the impact you observed. Do not include personal data of other people that you may have accessed.',
          ],
          link: { label: 'security.txt', href: '/.well-known/security.txt' },
        },
        {
          heading: 'What we do next',
          bullets: [
            'We acknowledge your report within 3 working days.',
            'We keep you informed until the issue is fixed.',
            'We will not take legal action against anyone who reports in good faith and follows the rules below.',
            'If you wish, we credit you when we publish the fix notice.',
          ],
        },
        {
          heading: 'Testing rules',
          bullets: [
            'Do not access, change or delete other people’s data. Stop as soon as you have proof of the issue.',
            'No denial-of-service testing, spam or social engineering.',
            'Do not disclose the issue before it is fixed or before 90 days have passed since your report, whichever comes first.',
          ],
        },
        {
          heading: 'Scope',
          paragraphs: [
            'This policy covers ampliasolutions.pt and Responder Já (responderja.pt). Issues in third-party services we use (for example Vercel, Google or Resend) should be reported directly to those companies.',
          ],
        },
        {
          heading: 'How this website handles data',
          bullets: [
            'Hosted on Vercel. This website’s server functions run in the Frankfurt region (Germany).',
            'The AI assistant uses Google Gemini through Google Cloud Vertex AI. Each question and its answer are emailed to the Amplia team.',
            'Contact and waiting-list forms are delivered by email through Resend.',
            'Visit statistics (Vercel Web Analytics) are only enabled with your consent.',
            'The connection is always encrypted (HTTPS with HSTS). The site cannot be embedded in other websites and only loads content from authorised sources.',
            'Forms limit the number of submissions and only accept requests made from this website.',
          ],
          paragraphs: ['The full list of processors is in the Privacy Policy.'],
        },
        {
          heading: 'Personal data incidents',
          paragraphs: [
            'If an incident affects personal data, we notify the Portuguese data protection authority (CNPD) within 72 hours whenever the GDPR requires it, and we inform the people affected when the risk to them is high.',
          ],
        },
        {
          heading: 'Product security updates',
          paragraphs: [
            'The products available today run online (Responder Já) or are services delivered by our team (Avrio). There is no software to install: we apply fixes ourselves, with no action needed from customers.',
          ],
        },
        {
          heading: 'Security notices',
          paragraphs: ['We have not published any security notices yet. When we fix an issue that affects customers, the notice will appear here.'],
        },
        {
          heading: 'Contacts',
          bullets: [
            'Security issues: seguranca@ampliasolutions.pt',
            'Personal data and privacy: privacidade@ampliasolutions.pt',
            'Everything else: geral@ampliasolutions.pt',
          ],
          paragraphs: ['Last updated: 21 December 2026.'],
        },
      ],
    },
    cookieBanner: {
      textBeforePrivacyLink:
        'We use cookies to improve your experience as a user. You can accept all cookies or customize your settings to change your preferences. Learn more in our ',
      privacyPolicyLinkLabel: 'Privacy Policy',
      textAfterPrivacyLink: '.',
      acceptAll: 'Accept all',
      essentialOnly: 'Essential only',
      configure: 'Configure',
      savePreferences: 'Save preferences',
      modalTitle: 'Cookie settings',
      essentialLabel: 'Essential cookies',
      essentialDesc: 'Required for technical operation and storing your consent choice.',
      functionalLabel: 'Functional cookies',
      functionalDesc: 'Interface language and light/dark theme.',
      analyticsLabel: 'Analytics cookies',
      analyticsDesc: 'Aggregated usage statistics via Vercel Analytics.',
      alwaysOn: 'Always on',
      linkLabel: 'Cookie policy',
    },
  },
  es: {
    back: '<- Volver',
    languageLabel: 'Idioma',
    privacy: {
      title: 'Política de Privacidad',
      sections: [
        {
          heading: '1. Identidad y contacto del responsable del tratamiento',
          paragraphs: [
            'El responsable del tratamiento es Amplia Solutions, con sede en Agualva-Cacém, Portugal.',
            'Contacto de privacidad: ampliasolutions.pt@gmail.com.',
          ],
        },
        {
          heading: '2. Datos personales recogidos',
          bullets: [
            'Datos de identificación y contacto: nombre y correo electrónico.',
            'Contenido de mensajes enviados mediante el formulario de contacto.',
            'Datos técnicos y de uso del sitio (por ejemplo, logs técnicos, preferencia de idioma y cookies).',
          ],
        },
        {
          heading: '3. Finalidad y base legal del tratamiento',
          bullets: [
            'Responder solicitudes de contacto e información comercial (diligencias precontractuales e interés legítimo).',
            'Prestar, mantener y mejorar servicios y productos digitales (ejecución contractual e interés legítimo).',
            'Cumplir obligaciones legales y fiscales (obligación legal).',
            'Comunicaciones comerciales solo con consentimiento válido (consentimiento).',
          ],
        },
        {
          heading: '4. Plazo de conservacion',
          paragraphs: [
            'Los datos se conservan solo durante el tiempo necesario para las finalidades indicadas, incluyendo plazos legales de archivo y defensa de derechos. Cuando el tratamiento se base en consentimiento, se conservaran hasta su retirada.',
          ],
        },
        {
          heading: '5. Derechos del titular',
          bullets: [
            'Derecho de acceso.',
            'Derecho de rectificacion.',
            'Derecho de supresion (cuando proceda).',
            'Derecho a la limitacion del tratamiento.',
            'Derecho a la portabilidad de los datos.',
            'Derecho de oposicion.',
          ],
          paragraphs: ['Puede ejercer sus derechos por correo: ampliasolutions.pt@gmail.com.'],
        },
        {
          heading: '6. Transferencias internacionales',
          paragraphs: [
            'Si existen transferencias fuera del EEE, Amplia aplicará garantías adecuadas, incluidas Cláusulas Contractuales Tipo de la Comisión Europea y otros mecanismos exigidos por la ley.',
          ],
        },
        {
          heading: '7. Uso de cookies',
          paragraphs: [
            'Utilizamos cookies esenciales y, con consentimiento, cookies funcionales y analíticas. Consulte detalles en /cookies.',
          ],
        },
        {
          heading: '8. Autoridad de control',
          paragraphs: ['Puede presentar una reclamación ante la CNPD - autoridad portuguesa de protección de datos.'],
          link: { label: 'www.cnpd.pt', href: 'https://www.cnpd.pt' },
        },
        {
          heading: '9. Operaciones de recogida realizadas actualmente en esta aplicación',
          bullets: [
            'Formulario de contacto: nombre, empresa (opcional), email y mensaje.',
            'Formulario "Avísame cuando se lance": email y producto seleccionado.',
            'Chatbot: mensaje del usuario y respuesta de IA (registro tecnico y envio operativo por email).',
          ],
        },
        {
          heading: '10. Subencargados y terceros',
          bullets: [
            'Resend: envío de emails transaccionales y notificaciones.',
            'Google Gemini API: generación de respuestas de IA en el chatbot.',
            'Vercel: alojamiento y ejecución de funciones serverless.',
            'Stripe: procesamiento de pagos (cuando corresponda).',
            'Clerk: autenticación para productos específicos fuera de este sitio institucional (por ejemplo, Responder Já).',
          ],
        },
        {
          heading: '11. Menores',
          paragraphs: [
            'Los servicios no están dirigidos a menores de 16 años. Si detecta que un menor facilitó datos sin autorización válida, contacte para eliminación inmediata.',
          ],
        },
        {
          heading: '12. Solicitudes de derechos y supresion',
          paragraphs: [
            'Las solicitudes de acceso, supresión, oposición y portabilidad pueden enviarse a ampliasolutions.pt@gmail.com. Responderemos dentro de los plazos legales aplicables.',
          ],
        },
      ],
    },
    terms: {
      title: 'Términos y Condiciones',
      sections: [
        {
          heading: '1. Identificación de la empresa',
          paragraphs: [
            'Amplia Solutions tiene sede en Agualva-Cacém, Portugal, y contacto en ampliasolutions.pt@gmail.com.',
          ],
        },
        {
          heading: '2. Descripción de servicios',
          bullets: [
            'Desarrollo de aplicaciones a medida para empresas.',
            'Responder Já - plataforma de IA para respuestas a reseñas, reclamaciones y redes sociales, para empresas.',
            'Avrio - diagnóstico, auditoría y seguimiento de la accesibilidad de webs y tiendas online.',
            'Relvo - informe de sostenibilidad simplificado (VSME) para pymes (próximamente).',
            'Home Studio - propuestas de decoración con IA para tiendas, empresas de reformas e inmobiliarias (próximamente).',
          ],
        },
        {
          heading: '3. Condiciones de uso y suscripción',
          paragraphs: [
            'El usuario se compromete a utilizar los servicios de forma lícita, sin vulnerar derechos de terceros ni reglas de seguridad. La suscripción puede incluir renovación automática, límites de uso y condiciones por plan.',
          ],
        },
        {
          heading: '4. Precios y pagos',
          paragraphs: [
            'Los precios aplicables se muestran en el momento de contratación. Los pagos son procesados por terceros, incluido Stripe, bajo sus propios términos y políticas.',
          ],
        },
        {
          heading: '5. Cancelacion y reembolso',
          paragraphs: [
            'Según la normativa de la UE, los consumidores pueden disponer de un derecho de desistimiento de 14 días cuando sea aplicable. Pueden existir excepciones legales para servicios digitales iniciados con consentimiento expreso.',
          ],
        },
        {
          heading: '6. Limitacion de responsabilidad',
          paragraphs: [
            'Amplia no responde por daños indirectos, lucro cesante o indisponibilidad de servicios de terceros, salvo en los límites imperativos de la ley y en casos de dolo o negligencia grave.',
          ],
        },
        {
          heading: '7. Ley aplicable',
          paragraphs: ['Estos términos se rigen por la ley portuguesa.'],
        },
        {
          heading: '8. Resolución de conflictos',
          paragraphs: ['En caso de conflicto de consumo, puede acudir al Centro de Arbitraje de Consumo de Lisboa.'],
          link: { label: 'www.centroarbitragemlisboa.pt', href: 'https://www.centroarbitragemlisboa.pt' },
        },
        {
          heading: '9. Pagos y datos de tarjeta',
          paragraphs: [
            'Los pagos se procesan mediante Stripe. Amplia no almacena números completos de tarjeta ni códigos de seguridad.',
          ],
        },
      ],
    },
    cookies: {
      title: 'Política de Cookies',
      sections: [
        {
          heading: '1. Cookies esenciales',
          paragraphs: [
            'Son necesarias para el funcionamiento técnico y seguro del sitio web (por ejemplo, enrutamiento de solicitudes, equilibrio de carga y preferencia de consentimiento). No pueden desactivarse en nuestra configuración sin afectar al funcionamiento del sitio.',
          ],
        },
        {
          heading: '2. Cookies funcionales',
          paragraphs: [
            'Permiten recordar elecciones que mejoran la experiencia, como el idioma de la interfaz (PT/EN/ES) y el tema visual (claro u oscuro). Solo se utilizan si acepta esta categoría o si acepta todas las opciones.',
          ],
        },
        {
          heading: '3. Cookies analíticas',
          paragraphs: [
            'Ayudan a comprender de forma agregada cómo se utiliza el sitio (por ejemplo, páginas vistas y rendimiento), mediante Vercel Analytics. Solo se cargan con su consentimiento.',
          ],
        },
        {
          heading: '4. Duración de las cookies',
          paragraphs: [
            'Pueden existir cookies de sesión (se eliminan al cerrar el navegador) y cookies persistentes (se conservan durante un período definido o hasta su eliminación manual).',
          ],
        },
        {
          heading: '5. Cómo gestionar o desactivar cookies',
          paragraphs: [
            'Puede gestionar las cookies en el banner de este sitio o en la configuración del navegador (Chrome, Firefox, Safari, Edge). Desactivar cookies no esenciales puede limitar ciertas funcionalidades.',
          ],
        },
        {
          heading: '6. Cumplimiento legal',
          paragraphs: [
            'El uso de cookies cumple la Directiva ePrivacy y el RGPD/GDPR, incluida la obtención de consentimiento para categorías no esenciales.',
          ],
        },
        {
          heading: '7. LocalStorage y preferencias guardadas',
          bullets: [
            'cookie-preference: JSON con las categorías aceptadas (funcionales y analíticas).',
            'amplia-language: preferencia de idioma (solo si acepta cookies funcionales).',
            'theme: modo claro u oscuro (solo si acepta cookies funcionales).',
            'waitlist-*: puede guardar localmente el correo enviado para evitar duplicados en el dispositivo.',
          ],
          paragraphs: [
            'El banner aparece en la primera visita cuando aún no hay una preferencia guardada. Puede cambiar sus elecciones en cualquier momento con el botón «Configurar» del banner (cuando esté visible) o borrando los datos del sitio en el navegador.',
          ],
        },
      ],
    },
    security: {
      title: 'Seguridad',
      sections: [
        {
          heading: 'Cómo informar de un fallo de seguridad',
          paragraphs: [
            'Si ha encontrado una vulnerabilidad en este sitio o en un producto de Amplia, escriba a seguranca@ampliasolutions.pt.',
            'Indique la dirección o la funcionalidad afectada, los pasos para reproducir el fallo y el impacto que ha observado. No incluya datos personales de otras personas a los que haya tenido acceso.',
          ],
          link: { label: 'security.txt', href: '/.well-known/security.txt' },
        },
        {
          heading: 'Qué hacemos después',
          bullets: [
            'Confirmamos la recepción en 3 días hábiles.',
            'Le mantenemos informado hasta que el fallo esté corregido.',
            'No emprendemos acciones judiciales contra quien informe de buena fe y respete las reglas siguientes.',
            'Si lo desea, citamos su nombre cuando publiquemos el aviso de la corrección.',
          ],
        },
        {
          heading: 'Reglas para las pruebas',
          bullets: [
            'No acceda, modifique ni borre datos de otras personas. Pare en cuanto tenga prueba del fallo.',
            'No haga pruebas de denegación de servicio, envío de spam ni ingeniería social.',
            'No divulgue el fallo antes de que esté corregido o de que pasen 90 días desde su aviso, lo que ocurra primero.',
          ],
        },
        {
          heading: 'Ámbito',
          paragraphs: [
            'Esta política cubre ampliasolutions.pt y Responder Já (responderja.pt). Los fallos en servicios de terceros que usamos (por ejemplo, Vercel, Google o Resend) deben comunicarse directamente a esas empresas.',
          ],
        },
        {
          heading: 'Cómo trata los datos este sitio',
          bullets: [
            'Alojamiento en Vercel. Las funciones del servidor de este sitio se ejecutan en la región de Fráncfort (Alemania).',
            'El asistente de IA usa Google Gemini, a través de Vertex AI de Google Cloud. Cada pregunta y su respuesta se envían por correo al equipo de Amplia.',
            'Los formularios de contacto y de lista de espera se envían por correo a través de Resend.',
            'Las estadísticas de visitas (Vercel Web Analytics) solo se activan con su consentimiento.',
            'La conexión siempre está cifrada (HTTPS con HSTS). El sitio no puede insertarse en otros sitios y solo carga contenidos de orígenes autorizados.',
            'Los formularios limitan el número de envíos y solo aceptan peticiones hechas desde este sitio.',
          ],
          paragraphs: ['La lista completa de encargados del tratamiento está en la Política de Privacidad.'],
        },
        {
          heading: 'Incidentes con datos personales',
          paragraphs: [
            'Si un incidente afecta a datos personales, lo notificamos a la autoridad portuguesa de protección de datos (CNPD) en un plazo de 72 horas siempre que el RGPD lo exija e informamos a las personas afectadas cuando el riesgo para ellas sea alto.',
          ],
        },
        {
          heading: 'Actualizaciones de seguridad de los productos',
          paragraphs: [
            'Los productos disponibles hoy funcionan en línea (Responder Já) o son servicios prestados por el equipo (Avrio). No hay software que instalar: aplicamos las correcciones nosotros, sin que el cliente tenga que hacer nada.',
          ],
        },
        {
          heading: 'Avisos de seguridad',
          paragraphs: ['Todavía no hemos publicado avisos de seguridad. Cuando corrijamos un fallo que afecte a clientes, el aviso aparecerá en esta sección.'],
        },
        {
          heading: 'Contactos',
          bullets: [
            'Fallos de seguridad: seguranca@ampliasolutions.pt',
            'Datos personales y privacidad: privacidade@ampliasolutions.pt',
            'Otros asuntos: geral@ampliasolutions.pt',
          ],
          paragraphs: ['Última actualización: 21 de diciembre de 2026.'],
        },
      ],
    },
    cookieBanner: {
      textBeforePrivacyLink:
        'Utilizamos cookies para mejorar su experiencia como usuario. Puede aceptar todas las cookies o personalizar su configuración para cambiar sus preferencias. Más información en nuestra ',
      privacyPolicyLinkLabel: 'Política de Privacidad',
      textAfterPrivacyLink: '.',
      acceptAll: 'Aceptar todas',
      essentialOnly: 'Solo esenciales',
      configure: 'Configurar',
      savePreferences: 'Guardar preferencias',
      modalTitle: 'Configuración de cookies',
      essentialLabel: 'Cookies esenciales',
      essentialDesc: 'Necesarias para el funcionamiento técnico del sitio y para guardar su elección de consentimiento.',
      functionalLabel: 'Cookies funcionales',
      functionalDesc: 'Idioma de la interfaz y tema visual (claro/oscuro).',
      analyticsLabel: 'Cookies analíticas',
      analyticsDesc: 'Estadísticas agregadas de uso mediante Vercel Analytics.',
      alwaysOn: 'Siempre activas',
      linkLabel: 'Política de cookies',
    },
  },
};
