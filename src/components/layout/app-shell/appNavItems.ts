import type { ComponentType } from 'react';
import type { SvgIconProps } from '@mui/material/SvgIcon';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesomeOutlined';
import ChatIcon from '@mui/icons-material/ChatBubbleOutlineOutlined';
import HistoryIcon from '@mui/icons-material/HistoryOutlined';
import DashboardIcon from '@mui/icons-material/SpaceDashboardOutlined';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLongOutlined';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdfOutlined';
import CategoryIcon from '@mui/icons-material/CategoryOutlined';
import SavingsIcon from '@mui/icons-material/SavingsOutlined';
import ReplayIcon from '@mui/icons-material/ReplayOutlined';
import CreditScoreIcon from '@mui/icons-material/CreditScoreOutlined';
import PersonIcon from '@mui/icons-material/PersonOutlineOutlined';
import AppsIcon from '@mui/icons-material/AppsOutlined';
import ShowChartIcon from '@mui/icons-material/ShowChartOutlined';
import Inventory2Icon from '@mui/icons-material/Inventory2Outlined';
import { AppRoutePaths } from '@/constants/AppRoutePaths';

export interface AppNavItem {
  label: string;
  href: string;
  icon: ComponentType<SvgIconProps>;
  section?: 'primary' | 'secondary';
  exact?: boolean;
}

/** Posição do item na tracklist do menu — "01", "02"… */
export function navItemNumber(item: AppNavItem): string {
  const index = appNavItems.indexOf(item);
  return String(index + 1).padStart(2, '0');
}

export interface MobileTabNavItem {
  label: string;
  href: string;
  icon: ComponentType<SvgIconProps>;
  featured?: boolean;
  isActive: (pathname: string) => boolean;
}

export const APP_CHAT_HISTORY_PATH = `${AppRoutePaths.CHAT}/history`;

export const appNavItems: AppNavItem[] = [
  {
    label: 'Chat',
    href: '/chat',
    icon: ChatIcon,
    section: 'primary',
    exact: true,
  },
  {
    label: 'Histórico',
    href: '/chat/history',
    icon: HistoryIcon,
    section: 'primary',
  },
  {
    label: 'Dashboard',
    href: '/dashboard',
    icon: DashboardIcon,
    section: 'secondary',
  },
  {
    label: 'Extratos',
    href: '/statements',
    icon: ReceiptLongIcon,
    section: 'secondary',
  },
  {
    label: 'Recorrências',
    href: '/recurrences',
    icon: ReplayIcon,
    section: 'secondary',
  },
  {
    label: 'Parcelamentos',
    href: '/installments',
    icon: CreditScoreIcon,
    section: 'secondary',
  },
  {
    label: 'Categorias',
    href: '/categories',
    icon: CategoryIcon,
    section: 'secondary',
  },
  {
    label: 'Comprovantes',
    href: AppRoutePaths.RECEIPTS,
    icon: PictureAsPdfIcon,
    section: 'secondary',
  },
  {
    label: 'Orçamentos',
    href: '/budgets',
    icon: SavingsIcon,
    section: 'secondary',
  },
  {
    label: 'Investimentos',
    href: AppRoutePaths.INVESTMENTS,
    icon: ShowChartIcon,
    section: 'secondary',
  },
  {
    label: 'Caixinhas',
    href: AppRoutePaths.BOXES,
    icon: Inventory2Icon,
    section: 'secondary',
  },
  {
    label: 'Conta',
    href: AppRoutePaths.PROFILE,
    icon: PersonIcon,
    section: 'secondary',
  },
];

export const mobileTabNavItems: MobileTabNavItem[] = [
  {
    label: 'Início',
    href: AppRoutePaths.DASHBOARD,
    icon: DashboardIcon,
    isActive: (pathname) =>
      pathname === AppRoutePaths.DASHBOARD || pathname.startsWith(`${AppRoutePaths.DASHBOARD}/`),
  },
  {
    label: 'Extrato',
    href: AppRoutePaths.STATEMENTS,
    icon: ReceiptLongIcon,
    isActive: (pathname) =>
      pathname === AppRoutePaths.STATEMENTS ||
      pathname.startsWith(`${AppRoutePaths.STATEMENTS}/`),
  },
  {
    label: 'Assistente',
    href: AppRoutePaths.CHAT,
    icon: AutoAwesomeIcon,
    featured: true,
    isActive: (pathname) =>
      pathname === AppRoutePaths.CHAT || pathname.startsWith(`${AppRoutePaths.CHAT}/c`),
  },
  {
    label: 'Caixinhas',
    href: AppRoutePaths.BOXES,
    icon: Inventory2Icon,
    isActive: (pathname) =>
      pathname === AppRoutePaths.BOXES || pathname.startsWith(`${AppRoutePaths.BOXES}/`),
  },
  {
    label: 'Mais',
    href: AppRoutePaths.TODOS,
    icon: AppsIcon,
    isActive: (pathname) =>
      pathname === AppRoutePaths.TODOS ||
      pathname.startsWith(`${AppRoutePaths.TODOS}/`) ||
      pathname === AppRoutePaths.PROFILE ||
      pathname.startsWith(`${AppRoutePaths.PROFILE}/`) ||
      pathname === AppRoutePaths.CATEGORIES ||
      pathname.startsWith(`${AppRoutePaths.CATEGORIES}/`) ||
      pathname === AppRoutePaths.RECURRENCES ||
      pathname.startsWith(`${AppRoutePaths.RECURRENCES}/`) ||
      pathname === AppRoutePaths.INSTALLMENTS ||
      pathname.startsWith(`${AppRoutePaths.INSTALLMENTS}/`) ||
      pathname === AppRoutePaths.RECEIPTS ||
      pathname.startsWith(`${AppRoutePaths.RECEIPTS}/`) ||
      pathname === AppRoutePaths.INVESTMENTS ||
      pathname.startsWith(`${AppRoutePaths.INVESTMENTS}/`) ||
      pathname === AppRoutePaths.BUDGETS ||
      pathname.startsWith(`${AppRoutePaths.BUDGETS}/`) ||
      pathname.startsWith(APP_CHAT_HISTORY_PATH),
  },
];


export const moreOrganizeItems: AppNavItem[] = [
  {
    label: 'Categorias',
    href: AppRoutePaths.CATEGORIES,
    icon: CategoryIcon,
  },
  {
    label: 'Comprovantes',
    href: AppRoutePaths.RECEIPTS,
    icon: PictureAsPdfIcon,
  },
  {
    label: 'Recorrentes',
    href: AppRoutePaths.RECURRENCES,
    icon: ReplayIcon,
  },
  {
    label: 'Parcelas',
    href: AppRoutePaths.INSTALLMENTS,
    icon: CreditScoreIcon,
  },
  {
    label: 'Investimentos',
    href: AppRoutePaths.INVESTMENTS,
    icon: ShowChartIcon,
  },
  {
    label: 'Orçamentos',
    href: AppRoutePaths.BUDGETS,
    icon: SavingsIcon,
  },
];

export const moreAccountItems: AppNavItem[] = [
  {
    label: 'Conta',
    href: AppRoutePaths.PROFILE,
    icon: PersonIcon,
  },
  {
    label: 'Histórico',
    href: APP_CHAT_HISTORY_PATH,
    icon: HistoryIcon,
  },
];

export function isImmersiveChatPath(pathname: string | null | undefined): boolean {
  if (!pathname) return false;
  return (
    pathname === AppRoutePaths.CHAT ||
    pathname.startsWith(`${AppRoutePaths.CHAT}/c`)
  );
}

export function sectionTitle(pathname: string): string {
  const active = findActiveNavItem(pathname);
  if (active) return active.label;

  if (
    pathname === AppRoutePaths.TODOS ||
    pathname.startsWith(`${AppRoutePaths.TODOS}/`)
  ) {
    return 'Mais';
  }

  if (pathname.startsWith(`${AppRoutePaths.CHAT}/`)) return 'Chat';

  return 'Findu';
}

export function findActiveNavItem(pathname: string | null | undefined): AppNavItem | undefined {
  if (!pathname) return undefined;

  const candidates = appNavItems.filter(
    (item) => typeof item.href === 'string' && item.href.length > 0,
  );

  candidates.sort((a, b) => (b.href?.length ?? 0) - (a.href?.length ?? 0));

  return candidates.find((item) => {
    if (item.exact) return pathname === item.href;
    return pathname === item.href || pathname.startsWith(`${item.href}/`);
  });
}
