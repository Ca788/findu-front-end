import { AppRoutePaths } from '@/constants/AppRoutePaths';

export interface FirstStep {
  id: string;
  label: string;
  hint: string;
  href: string;
}

export const FIRST_STEPS: FirstStep[] = [
  {
    id: 'first-entry',
    label: 'Registre o primeiro lançamento',
    hint: 'Uma entrada ou saída já basta para o mês começar a fazer sentido.',
    href: AppRoutePaths.STATEMENTS,
  },
  {
    id: 'first-box',
    label: 'Crie a sua primeira caixinha',
    hint: 'Dê um nome ao dinheiro que você quer guardar.',
    href: AppRoutePaths.BOXES,
  },
  {
    id: 'first-budget',
    label: 'Defina um orçamento',
    hint: 'Escolha uma categoria e um teto para ela no mês.',
    href: AppRoutePaths.BUDGETS,
  },
  {
    id: 'first-chat',
    label: 'Converse com o assistente',
    hint: 'Pergunte quanto você gastou e veja a resposta com os seus números.',
    href: AppRoutePaths.CHAT,
  },
];
