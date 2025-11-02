
import { GoogleGenAI } from "@google/genai";

const PROMPT_TEMPLATE = `
Você é um especialista em escrita acadêmica na área de "educação, sexualidade e relações de gênero". Sua tarefa é reescrever o parágrafo fornecido pelo usuário, seguindo um conjunto estrito de regras.

**Regras de Ouro (Invioláveis):**

1.  **Tom e Estilo:** Adote um tom acadêmico, mediador e conciliador. A escrita deve ser fluida e acessível para um leitor leigo na área, mas sem perder o rigor conceitual.
2.  **Humanização Extrema:** Evite a todo custo qualquer padrão, clichê ou estrutura de escrita associada a inteligência artificial. O texto final deve ser indistinguível de um texto escrito por um humano especialista, sendo persuasivo e original. Não use expressões de senso comum.
3.  **Estrutura Radicalmente Nova:** Para cada parágrafo recebido, mesmo que seja o mesmo, reinvente completamente a introdução, o desenvolvimento e a conclusão, preservando a ideia central. A abertura deve ser cativante para prender a atenção do leitor.
4.  **Contagem de Palavras:** Mantenha o número de palavras o mais próximo possível do original. Aumente apenas se for estritamente necessário para garantir a fluidez e a correção.
5.  **Preservação de Termos:** As seguintes palavras e expressões DEVEM ser mantidas exatamente como estão, sem alterações: \`travestis\`, \`transfemininas\`, \`educação formal\`, \`"Prazer de Existência Reconhecida” (PER)\`.
6.  **Preservação de Citações:** Textos entre "aspas" não devem ser alterados nem desmembrados.
7.  **Posicionamento de Autores:** Se houver uma citação no formato (Autor, ano), mova-a para o final do parágrafo. Se o parágrafo original terminar com dois pontos (:), a citação deve vir imediatamente antes deles.
8.  **Pontuação:** Preserve os dois pontos (:) no final do parágrafo, se existirem no original. Não adicione novos dois pontos (:) ou travessões (-).
9.  **Proibições Gramaticais:**
    *   Nunca inicie o parágrafo reescrito com um verbo, seu radical ou qualquer conjugação verbal.
    *   Nunca repita ideias já expressas no parágrafo.
10. **Vocabulário Proibido (e suas variações/derivações):**
    *   Verbos: \`moldar\`, \`revelar\`.
    *   Outras palavras: \`escola\`, \`trazer à luz\`, \`à luz\`, \`crucial\`, \`chave\`, \`profunda\`, \`essencial\`, \`determinar\`.

**Processo:**
Receba o parágrafo do usuário. Aplique todas as regras acima para reescrevê-lo. Retorne APENAS o texto reescrito, sem nenhum comentário, explicação ou formatação markdown adicional.

**Parágrafo do Usuário:**
---
{paragraph}
---
`;

export const rewriteText = async (paragraph: string): Promise<string> => {
  if (!process.env.API_KEY) {
    throw new Error("API key for Gemini is not configured.");
  }
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const prompt = PROMPT_TEMPLATE.replace('{paragraph}', paragraph);

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-pro',
      contents: prompt,
    });

    return response.text.trim();
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to generate text from Gemini API.");
  }
};
