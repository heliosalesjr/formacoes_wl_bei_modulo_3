"use client";
import { createContext, useCallback, useContext, useMemo, useState } from "react";

const QuizProgressContext = createContext(null);

/**
 * Guarda o progresso dos quizzes para que outras seções possam reagir a ele
 * (por exemplo, o checklist de encerramento, que só libera o "Parabéns"
 * depois que o Quiz do Módulo 3 estiver completo).
 */
export const QuizProgressProvider = ({ children }) => {
  const [progresso, setProgresso] = useState({});

  const registrarProgresso = useCallback((quizId, acertos, total) => {
    setProgresso((prev) => {
      const atual = prev[quizId];
      if (atual && atual.acertos === acertos && atual.total === total) return prev;
      return { ...prev, [quizId]: { acertos, total } };
    });
  }, []);

  const obterProgresso = useCallback(
    (quizId) => progresso[quizId] ?? { acertos: 0, total: 0 },
    [progresso]
  );

  const quizConcluido = useCallback(
    (quizId) => {
      const { acertos, total } = progresso[quizId] ?? {};
      return Boolean(total) && acertos === total;
    },
    [progresso]
  );

  const value = useMemo(
    () => ({ registrarProgresso, obterProgresso, quizConcluido }),
    [registrarProgresso, obterProgresso, quizConcluido]
  );

  return (
    <QuizProgressContext.Provider value={value}>
      {children}
    </QuizProgressContext.Provider>
  );
};

export const useQuizProgress = () => {
  const ctx = useContext(QuizProgressContext);
  if (!ctx) {
    // Fora do provider (testes isolados, por exemplo) o progresso é inerte.
    return {
      registrarProgresso: () => {},
      obterProgresso: () => ({ acertos: 0, total: 0 }),
      quizConcluido: () => false,
    };
  }
  return ctx;
};
