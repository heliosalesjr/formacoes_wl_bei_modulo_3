import "./globals.css";
import ClientShell from '@/components/ClientShell';

const SITE_URL = 'https://www.educacaofinanceiram3.beieducacaopedagogico.com';
const TITULO = 'BEĨ Educação — Formação Aprendendo a Lidar com Dinheiro, Módulo 3';
const DESCRICAO = 'Monitoramento e avaliação na Aprendizagem Baseada em Projetos: registros do percurso, tipos de avaliação e rubricas para acompanhar os estudantes na educação financeira.';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITULO,
  description: DESCRICAO,
  openGraph: {
    title: TITULO,
    description: DESCRICAO,
    url: SITE_URL,
    siteName: 'BEĨ Educação',
    locale: 'pt_BR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: TITULO,
    description: DESCRICAO,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <ClientShell>
          {children}
        </ClientShell>
      </body>
    </html>
  );
}
