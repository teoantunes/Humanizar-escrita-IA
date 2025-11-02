
import React, { useState, useEffect } from 'react';

interface OutputAreaProps {
  text: string;
  isLoading: boolean;
  error: string | null;
}

const CopyIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 0 1-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 0 1 1.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 0 0-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 0 1-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 0 0-3.375-3.375h-1.5a1.125 1.125 0 0 1-1.125-1.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H9.75" />
  </svg>
);

const CheckIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
    </svg>
);

export const OutputArea: React.FC<OutputAreaProps> = ({ text, isLoading, error }) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (copied) {
      const timer = setTimeout(() => setCopied(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [copied]);

  const handleCopy = () => {
    if (text) {
      navigator.clipboard.writeText(text);
      setCopied(true);
    }
  };
  
  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex flex-col items-center justify-center h-full text-slate-400">
          <svg className="animate-spin h-10 w-10 text-indigo-400 mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <p className="font-semibold">A IA está aprimorando seu texto...</p>
          <p className="text-sm text-slate-500">Isso pode levar alguns segundos.</p>
        </div>
      );
    }
    if (error) {
      return (
        <div className="flex items-center justify-center h-full text-center text-red-400 bg-red-900/20 rounded-md p-4">
          <div>
            <h3 className="font-bold">Ocorreu um Erro</h3>
            <p className="text-sm">{error}</p>
          </div>
        </div>
      );
    }
    if (text) {
      return <p className="whitespace-pre-wrap text-slate-300 leading-relaxed">{text}</p>;
    }
    return (
      <div className="flex items-center justify-center h-full text-slate-500">
        <p>A versão revisada do seu parágrafo aparecerá aqui.</p>
      </div>
    );
  };


  return (
    <div className="relative flex flex-col bg-slate-800/50 rounded-lg p-6 ring-1 ring-slate-700 min-h-[440px]">
      <div className="flex justify-between items-center mb-3">
        <h2 className="text-lg font-semibold text-indigo-400">Parágrafo Revisado</h2>
        <button
          onClick={handleCopy}
          disabled={!text || isLoading}
          className="p-2 rounded-md hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed transition-all text-slate-400 hover:text-slate-200"
          aria-label="Copiar texto"
        >
          {copied ? <CheckIcon className="h-5 w-5 text-green-400"/> : <CopyIcon className="h-5 w-5"/>}
        </button>
      </div>
      <div className="flex-grow w-full bg-slate-900 border border-slate-700 rounded-md p-4 overflow-y-auto">
        {renderContent()}
      </div>
    </div>
  );
};
