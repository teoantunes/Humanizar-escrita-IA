
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="text-center">
      <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-500">
        Revisor Acadêmico Conciliador
      </h1>
      <p className="mt-3 text-lg text-slate-400 max-w-3xl mx-auto">
        Refine seus parágrafos com um tom mediador e uma linguagem humanizada, seguindo as regras de ouro da escrita acadêmica sobre gênero e sexualidade.
      </p>
    </header>
  );
};
