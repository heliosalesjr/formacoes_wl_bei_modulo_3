'use client'
import React, { useState, useEffect } from 'react'
import confetti from 'canvas-confetti'
import { useMarkViewedOnVisible } from '@/hooks/useMarkViewedOnVisible';
import { useQuizProgress } from '@/contexts/QuizProgressContext';

const checklistItems = [
  'Aprendi a monitorar o desenvolvimento dos estudantes usando o Diário de Bordo e o Padlet.',
  'Compreendi a diferença entre avaliação diagnóstica, formativa e somativa e quando aplicar cada uma delas.',
  'Entendi que o erro faz parte do aprendizado e como usar feedback, rubricas e registros para apoiar o avanço dos estudantes.'
]

const EncerramentoNesseModuloEu = () => {

  const ref = useMarkViewedOnVisible('what');


  const [checkedItems, setCheckedItems] = useState(Array(checklistItems.length).fill(false))
  const allChecked = checkedItems.every(Boolean)

  const { obterProgresso, quizConcluido } = useQuizProgress()
  const { acertos, total } = obterProgresso('modulo3-quiz')
  const quizOk = quizConcluido('modulo3-quiz')
  const concluido = allChecked && quizOk

  useEffect(() => {
    if (concluido) {
      confetti({
        particleCount: 200,
        spread: 100,
        origin: { y: 0.6 },
      })
    }
  }, [concluido])

  const toggleCheckbox = (index) => {
    const updated = [...checkedItems]
    updated[index] = !updated[index]
    setCheckedItems(updated)
  }

  return (
    <div ref={ref} id="what" className="scroll-mt-20 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl p-8 md:p-12 max-w-3xl mx-auto space-y-6">
      <h2 className="text-xl md:text-2xl font-bold text-slate-800 dark:text-white mb-4">
        NESTE MÓDULO EU:
      </h2>
      <ul className="space-y-4">
        {checklistItems.map((item, index) => (
          <li key={index} className="flex items-start gap-3">
            <button
              onClick={() => toggleCheckbox(index)}
              className={`w-6 h-6 mt-1 flex items-center justify-center border-2 rounded transition-colors duration-300 ${
                checkedItems[index]
                  ? 'bg-green-500 border-green-500 text-white'
                  : 'border-slate-400 bg-white dark:bg-slate-800 dark:border-slate-500'
              }`}
            >
              {checkedItems[index] && (
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={3}
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              )}
            </button>
            <span className="text-slate-700 dark:text-slate-200 text-base">{item}</span>
          </li>
        ))}
      </ul>

      {concluido && (
        <div className="text-green-600 dark:text-green-400 font-semibold text-center text-lg mt-6">
          🎉 Parabéns! Você completou este módulo!
        </div>
      )}

      {allChecked && !quizOk && (
        <div aria-live="polite" className="text-center mt-6 space-y-1">
          <p className="text-slate-700 dark:text-slate-200 font-semibold">
            <a href="#encerramento-quiz" className="underline underline-offset-4 hover:text-blue-600 dark:hover:text-blue-400">
              Responda ao Quiz do Módulo 3
            </a>{' '}
            para concluir.
          </p>
          {total > 0 && (
            <p className="text-slate-500 dark:text-slate-400 text-base">
              ({acertos} de {total} perguntas corretas)
            </p>
          )}
        </div>
      )}
    </div>
  )
}

export default EncerramentoNesseModuloEu
