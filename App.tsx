
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { InputArea } from './components/InputArea';
import { OutputArea } from './components/OutputArea';
import { rewriteText } from './services/geminiService';

const App: React.FC = () => {
  const [inputText, setInputText] = useState<string>('');
  const [outputText, setOutputText] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = useCallback(async () => {
    if (!inputText.trim()) {
      setError('Por favor, insira um parágrafo para ser revisado.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setOutputText('');

    try {
      const result = await rewriteText(inputText);
      setOutputText(result);
    } catch (e) {
      const errorMessage = e instanceof Error ? e.message : 'Ocorreu um erro desconhecido.';
      setError(`Falha na comunicação com a IA. Detalhes: ${errorMessage}`);
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }, [inputText]);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-300 flex flex-col p-4 sm:p-6 lg:p-8">
      <Header />
      <main className="flex-grow grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
        <InputArea
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onSubmit={handleSubmit}
          isLoading={isLoading}
        />
        <OutputArea
          text={outputText}
          isLoading={isLoading}
          error={error}
        />
      </main>
      <footer className="text-center text-slate-500 text-sm mt-8">
        <p>Desenvolvido com React, Tailwind CSS e Gemini API.</p>
      </footer>
    </div>
  );
};

export default App;
