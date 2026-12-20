import { AppRoutePaths } from '@/constants/AppRoutePaths';

export interface ScreenSuggestion {
  label: string;
  message: string;
}

export interface ScreenAdvice {
  /** Uma frase sobre a tela aberta, em primeira pessoa do assistente. */
  headline: string;
  suggestions: ScreenSuggestion[];
}

const DEFAULT_ADVICE: ScreenAdvice = {
  headline: 'Posso olhar seus números e responder em linguagem simples. Por onde começamos?',
  suggestions: [
    { label: 'Como está meu mês?', message: 'Como está meu mês financeiro até agora? Resuma saldo, entradas e saídas.' },
    { label: 'Onde posso cortar?', message: 'Onde posso cortar gastos neste mês com base no meu extrato e categorias?' },
  ],
};

const BY_ROUTE: { prefix: string; advice: ScreenAdvice }[] = [
  {
    prefix: AppRoutePaths.DASHBOARD,
    advice: {
      headline: 'Este é o retrato do mês. Quer que eu explique o que mudou desde o mês passado?',
      suggestions: [
        { label: 'O que mudou no mês?', message: 'O que mudou nas minhas finanças em relação ao mês passado?' },
        { label: 'Vou fechar no azul?', message: 'Com o ritmo atual, vou fechar este mês no azul? Mostre a conta.' },
        { label: 'Onde posso cortar?', message: 'Onde posso cortar gastos neste mês sem apertar demais?' },
      ],
    },
  },
  {
    prefix: AppRoutePaths.STATEMENTS,
    advice: {
      headline: 'Posso varrer o extrato atrás de cobranças repetidas ou fora do padrão.',
      suggestions: [
        { label: 'Achar cobranças repetidas', message: 'Encontre cobranças repetidas ou duplicadas no meu extrato deste mês.' },
        { label: 'Maiores gastos do mês', message: 'Quais foram meus maiores gastos deste mês e em quais categorias?' },
      ],
    },
  },
  {
    prefix: AppRoutePaths.BOXES,
    advice: {
      headline: 'Dá para chegar antes nos seus objetivos ajustando o aporte. Quer simular?',
      suggestions: [
        { label: 'Quanto guardar por mês?', message: 'Quanto preciso guardar por mês para bater as metas das minhas caixinhas no prazo?' },
        { label: 'Ligar aporte automático', message: 'Como funciona o aporte automático nas caixinhas e quanto faz sentido para mim?' },
      ],
    },
  },
  {
    prefix: AppRoutePaths.BUDGETS,
    advice: {
      headline: 'Posso revisar os tetos a partir do que você gastou de verdade nos últimos meses.',
      suggestions: [
        { label: 'Meus tetos fazem sentido?', message: 'Meus tetos de orçamento fazem sentido diante do que eu gasto de verdade?' },
        { label: 'Quais estourei?', message: 'Quais orçamentos eu estourei este mês e por quanto?' },
      ],
    },
  },
  {
    prefix: AppRoutePaths.INSTALLMENTS,
    advice: {
      headline: 'Posso projetar quanto das parcelas sai do seu mês até o fim de cada uma.',
      suggestions: [
        { label: 'Quando termina cada parcela?', message: 'Quais dos meus parcelamentos estão perto do fim e quando cada um termina?' },
        { label: 'Quanto sobra depois?', message: 'Quanto vai sobrar por mês quando os parcelamentos atuais acabarem?' },
      ],
    },
  },
  {
    prefix: AppRoutePaths.CATEGORIES,
    advice: {
      headline: 'Posso comparar suas categorias mês a mês e apontar as que mais cresceram.',
      suggestions: [
        { label: 'O que mais cresceu?', message: 'Quais categorias mais cresceram nos últimos três meses?' },
        { label: 'Como estão divididos meus gastos?', message: 'Como estão divididos meus gastos por categoria neste mês?' },
      ],
    },
  },
  {
    prefix: AppRoutePaths.INVESTMENTS,
    advice: {
      headline: 'Posso olhar o que está aplicado junto com a sua reserva de emergência.',
      suggestions: [
        { label: 'Minha reserva está de pé?', message: 'Minha reserva de emergência está no tamanho certo para a minha realidade?' },
      ],
    },
  },
];

export function adviceForScreen(pathname: string): ScreenAdvice {
  const match = BY_ROUTE.find(
    ({ prefix }) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
  return match?.advice ?? DEFAULT_ADVICE;
}
