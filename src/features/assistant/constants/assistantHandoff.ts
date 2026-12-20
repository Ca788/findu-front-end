const KEY = 'findu:assistant-handoff';

/** Guarda a pergunta feita na caixa flutuante para o chat em tela cheia enviar. */
export function stashAssistantHandoff(message: string): void {
  if (typeof window === 'undefined') return;
  window.sessionStorage.setItem(KEY, message);
}

export function takeAssistantHandoff(): string | null {
  if (typeof window === 'undefined') return null;
  const value = window.sessionStorage.getItem(KEY);
  if (value) window.sessionStorage.removeItem(KEY);
  return value;
}
