"use client";
import { useEffect, useRef } from 'react';
import { useSidebar } from '@/contexts/SidebarContext';
import React from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { FaFile, FaUsers, FaBullseye } from 'react-icons/fa';
import { titleFont } from '@/lib/fonts';

const aspectos = [
  {
    id: 'planejamento-professor',
    numero: '01',
    titulo: 'Planejamento do Educador',
    resumo: 'Verificar se os objetivos conceituais, procedimentais e atitudinais elencados estão sendo alcançados, por meio das verificações e dos métodos avaliativos.',
    icone: FaBullseye,
    imagem: '/Moni1.jpg',
    overlay: 'from-blue-950/90 via-blue-900/80 to-blue-700/70',
    badge: 'from-blue-500 to-blue-600',
    rotulo: 'text-blue-600 dark:text-blue-400',
    paragrafos: [
      'Este aspecto foca em verificar se os objetivos propostos no Planejamento, sejam eles conceituais, procedimentais ou atitudinais – estão sendo alcançados.',
      'O monitoramento aqui é a checagem em tempo real: as atividades propostas estão levando os estudantes a compreender os conceitos de educação financeira? Eles estão desenvolvendo as habilidades procedimentais (como calcular, planejar um orçamento)? E as atitudes (responsabilidade, colaboração, tomada de decisão) estão sendo cultivadas?',
    ],
  },
  {
    id: 'projeto-estudantes',
    numero: '02',
    titulo: 'Projeto dos Estudantes',
    resumo: 'Observar se os estudantes estão cumprindo as tarefas propostas e se essas tarefas conversam com a ideia de projeto sugerida.',
    icone: FaUsers,
    imagem: '/Moni2.jpg',
    overlay: 'from-green-950/90 via-green-900/80 to-green-700/70',
    badge: 'from-green-500 to-green-600',
    rotulo: 'text-green-600 dark:text-green-400',
    paragrafos: [
      'Aqui, o monitoramento se concentra na execução prática das tarefas. É preciso observar se os estudantes estão cumprindo as atividades de projeto propostas, e se essas tarefas estão conectadas dentro da ideia de projeto sugerida.',
      'Este acompanhamento permite identificar rapidamente gargalos, sobrecargas ou dificuldades na divisão de trabalho, possibilitando intervenções pontuais para manter o projeto no rumo certo.',
    ],
  },
  {
    id: 'diario-de-bordo',
    numero: '03',
    titulo: 'Diário de Bordo',
    resumo: 'Registrar o processo para identificar avanços e eventuais falhas no percurso e, assim, poder ajustar o cronograma.',
    icone: FaFile,
    imagem: '/Moni3.jpg',
    overlay: 'from-purple-950/90 via-purple-900/80 to-purple-700/70',
    badge: 'from-purple-500 to-purple-600',
    rotulo: 'text-purple-600 dark:text-purple-400',
    paragrafos: [
      'O Diário de Bordo é uma ferramenta poderosa para o monitoramento contínuo. Ele serve como um registro detalhado do processo, permitindo que o educador (e os próprios estudantes) documentem o desenvolvimento do projeto.',
      'O Diário de Bordo é recomendado para registrar atividades, progressos, ideias e desafios enfrentados durante o projeto. Ele facilita a organização e o acompanhamento das tarefas, documentando o desenvolvimento de projetos, incluindo datas, locais, descobertas e resultados.',
      'Ao registrar o processo, é possível diagnosticar possíveis falhas no percurso para saná-las, ou até mesmo identificar avanços que podem ser feitos antes do prazo estabelecido no cronograma.',
    ],
  },
];

const MoniAspectos = () => {
  const ref = useRef();
  const { markAsViewed } = useSidebar();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          markAsViewed('aspectos');
        }
      },
      { threshold: 0.2 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [markAsViewed]);

  return (
    <div ref={ref} id="aspectos" className="scroll-mt-20 rounded-xl bg-gradient-to-br from-white to-slate-50 dark:from-slate-900 dark:to-slate-800 p-8 shadow-2xl border border-slate-100 dark:border-slate-700 space-y-12">

      {/* Título Principal */}
      <div className="text-center space-y-6">
        <div className="flex items-center justify-center gap-3">

          <h1 className={`${titleFont.className} text-4xl font-bold bg-gradient-to-r from-blue-700 to-green-700 bg-clip-text text-transparent dark:bg-none dark:text-white`}>
            O Monitoramento
          </h1>

        </div>

        {/* Parágrafos de Introdução */}
        <div className="space-y-6 max-w-4xl mx-auto">
          <p className="text-slate-700 dark:text-slate-200 text-lg leading-relaxed">
            O monitoramento é crucial para observar <span className="font-semibold text-slate-800 dark:text-slate-100">o quanto esses processos estão dando resultado</span>. Ele nos permite ir além do <span className="font-semibold text-slate-800 dark:text-slate-100">"o quê"</span> está sendo feito, para entender o <span className="font-semibold text-slate-800 dark:text-slate-100">"como"</span> e o <span className="font-semibold text-slate-800 dark:text-slate-100">"porquê"</span> da aprendizagem.
          </p>

          <p className="text-slate-700 dark:text-slate-200 text-lg leading-relaxed">
            Para que o monitoramento seja eficaz e contribua para o êxito dos projetos, é fundamental observar três aspectos principais:
          </p>
        </div>
      </div>

      {/* As 3 seções: painel visual com o resumo + texto completo ao lado */}
      <div className="space-y-12">
        {aspectos.map((aspecto, index) => {
          const Icone = aspecto.icone;
          const invertido = index % 2 === 1;

          return (
            <motion.div
              key={aspecto.id}
              id={aspecto.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="group scroll-mt-24 grid gap-6 md:grid-cols-5 items-stretch"
            >

              {/* Painel visual: ícone, subtítulo e breve descrição */}
              <div className={`md:col-span-2 ${invertido ? 'md:order-2' : 'md:order-1'}`}>
                <div className="relative h-full min-h-[280px] overflow-hidden rounded-2xl shadow-lg transition-shadow duration-500 group-hover:shadow-2xl">
                  <Image
                    src={aspecto.imagem}
                    alt={aspecto.titulo}
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-br ${aspecto.overlay}`} />

                  <div className="relative z-10 flex h-full flex-col justify-between gap-6 p-6">
                    <div className="flex items-start justify-between">
                      <div className={`flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br ${aspecto.badge} shadow-lg transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6`}>
                        <Icone className="text-xl text-white" />
                      </div>
                      <span className={`${titleFont.className} text-5xl font-bold leading-none text-white/25 transition-colors duration-500 group-hover:text-white/40`}>
                        {aspecto.numero}
                      </span>
                    </div>

                    <div className="space-y-3">
                      <h2 className={`${titleFont.className} text-2xl font-bold text-white`}>
                        {aspecto.titulo}
                      </h2>
                      <div className="h-1 w-12 rounded-full bg-white/70 transition-all duration-500 group-hover:w-24" />
                      <p className="text-sm leading-relaxed text-white/90">
                        {aspecto.resumo}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Texto completo */}
              <div className={`md:col-span-3 ${invertido ? 'md:order-1' : 'md:order-2'} flex flex-col justify-center space-y-5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/60 p-6 md:p-8 shadow-sm transition-shadow duration-500 group-hover:shadow-lg`}>
                <span className={`text-xs font-semibold uppercase tracking-widest ${aspecto.rotulo}`}>
                  Na prática
                </span>

                {aspecto.paragrafos.map((paragrafo, i) => (
                  <p key={i} className="text-slate-700 dark:text-slate-200 text-base leading-relaxed">
                    {paragrafo}
                  </p>
                ))}
              </div>

            </motion.div>
          );
        })}
      </div>
    </div>
  )
}

export default MoniAspectos
