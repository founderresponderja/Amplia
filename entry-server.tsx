// Gera o HTML de cada página durante a compilação (páginas pré-geradas).
import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppRoutes } from './App';
import { translations } from './translations';
import { legalTranslations } from './legalTranslations';

export interface PrerenderRoute {
  path: string;
  file: string;
  title: string;
  description: string;
}

const home = translations.pt.seo;
const legal = legalTranslations.pt;
const legalDescription = 'Informação legal da Amplia Solutions.';

export const routes: PrerenderRoute[] = [
  { path: '/', file: 'index.html', title: home.title, description: home.description },
  { path: '/privacidade', file: 'privacidade.html', title: `${legal.privacy.title} | Amplia Solutions`, description: legalDescription },
  { path: '/termos', file: 'termos.html', title: `${legal.terms.title} | Amplia Solutions`, description: legalDescription },
  { path: '/cookies', file: 'cookies.html', title: `${legal.cookies.title} | Amplia Solutions`, description: legalDescription },
  { path: '/seguranca', file: 'seguranca.html', title: `${legal.security.title} | Amplia Solutions`, description: 'Como reportar uma falha de segurança à Amplia Solutions e como este site trata os dados.' },
  { path: '/produtos/responder-ja', file: 'produtos/responder-ja.html', title: 'Responder Já — Respostas às avaliações com IA | Amplia Solutions', description: 'Responda com IA às avaliações do Google e de outras plataformas, no tom do seu negócio. Aprove cada resposta e acompanhe a reputação num só painel.' },
  { path: '/produtos/amplia-home-studio', file: 'produtos/amplia-home-studio.html', title: 'Home Studio — Propostas de decoração para empresas | Amplia Solutions', description: 'Para lojas de mobiliário e decoração, empresas de remodelação e imobiliárias: o ambiente proposto, a planta 2D e a lista de produtos com preços, para mostrar ao cliente. Em breve.' },
  { path: '/produtos/avrio', file: 'produtos/avrio.html', title: 'Avrio — Acessibilidade de sites | Amplia Solutions', description: 'Diagnóstico e auditoria de acessibilidade de sites e lojas online (WCAG 2.2 AA, Ato Europeu da Acessibilidade), a partir de 290 € (isento de IVA).' },
  { path: '/produtos/fuso', file: 'produtos/fuso.html', title: 'Fuso — Registo de incidentes de software | Amplia Solutions', description: 'Para pequenas equipas de software: documentar incidentes, da versão afetada à prova da correção. Em breve.' },
  { path: '/produtos/relvo', file: 'produtos/relvo.html', title: 'Relvo — Relatório VSME para PME | Amplia Solutions', description: 'Relatório de sustentabilidade simplificado (VSME) para PME, a partir das faturas. Em breve.' },
];

export function render(url: string): string {
  return renderToString(
    <StaticRouter location={url}>
      <AppRoutes />
    </StaticRouter>
  );
}
