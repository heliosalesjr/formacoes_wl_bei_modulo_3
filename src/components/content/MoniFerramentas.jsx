"use client";
import { useEffect, useRef } from 'react';
import { useSidebar } from '@/contexts/SidebarContext';
import React from 'react'
import Image from 'next/image'
import { titleFont } from '@/lib/fonts';

const MoniFerramentas = () => {
  const ref = useRef();
  const { markAsViewed } = useSidebar();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          markAsViewed('ferramentas');
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [markAsViewed]);

  return (
    <div ref={ref} id="ferramentas" className="scroll-mt-20 rounded-xl bg-gradient-to-br from-white to-slate-50 dark:from-slate-900 dark:to-slate-800 p-8 shadow-2xl border border-slate-100 dark:border-slate-700">

      <div className="grid gap-8 md:grid-cols-3 items-stretch">
        <div className="flex items-center justify-center h-full order-2 md:order-1">
          <div className="relative overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 w-full h-full min-h-64">
            <Image
              src="/Moni3.png"
              alt="Ferramentas para o Monitoramento"
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="rounded-xl object-cover hover:scale-105 transition-transform duration-300"
            />
          </div>
        </div>

        <div className="md:col-span-2 space-y-6 flex flex-col justify-center order-1 md:order-2">
          <div className="flex items-center gap-3">
            <div className="w-1 h-8 bg-gradient-to-b from-orange-500 to-red-500 rounded-full"></div>
            <h2 className={`${titleFont.className} text-2xl font-bold text-slate-800 dark:text-white`}>
              Ferramentas para o Monitoramento
            </h2>
          </div>

          <p className="text-slate-700 dark:text-slate-200 text-base leading-relaxed">
            Além do <strong>Diário de Bordo</strong>, o <strong>Padlet</strong> surge como uma ferramenta digital extremamente útil para o monitoramento colaborativo. O Padlet funciona como um organizador virtual de tarefas. <strong>Ele permite criar e gerenciar murais em diversos formatos, promovendo a curiosidade, a criação e a comunicação entre os estudantes</strong>.
          </p>

          <p className="text-slate-700 dark:text-slate-200 text-base leading-relaxed">
            Ele pode ser usado para que os estudantes compartilhem seus progressos, dúvidas, descobertas e produtos parciais, <strong>permitindo ao educador um acompanhamento visual e interativo</strong>.
          </p>
        </div>
      </div>

    </div>
  )
}

export default MoniFerramentas
