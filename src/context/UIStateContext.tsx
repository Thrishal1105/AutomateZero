'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { usePathname, useRouter } from 'next/navigation';
import type { ServiceId } from '@/data/siteContent';

export interface NavigateOptions {
  hash?: string;
  preselectService?: ServiceId;
  selectServiceTab?: ServiceId;
}

interface UIStateContextValue {
  pathname: string;
  preselectedService: ServiceId | '';
  setPreselectedService: (service: ServiceId | '') => void;
  selectedServiceTab: ServiceId;
  setSelectedServiceTab: (service: ServiceId) => void;
  isLogoHandoffActive: boolean;
  setIsLogoHandoffActive: (active: boolean) => void;
  navigate: (path: string, options?: NavigateOptions) => void;
}

const UIStateContext = createContext<UIStateContextValue | null>(null);

const HOME_SECTION_REDIRECTS: Record<string, string> = {
  '/services': 'services',
  '/about': 'about',
  '/contact': 'contact',
};

function normalizePathname(rawPath: string): string {
  const withoutTrailing = rawPath.length > 1 ? rawPath.replace(/\/+$/, '') : rawPath;
  return withoutTrailing || '/';
}

export function UIStateProvider({ children }: { children: React.ReactNode }) {
  const rawPathname = usePathname() || '/';
  const pathname = normalizePathname(rawPathname);
  const router = useRouter();

  const [preselectedService, setPreselectedService] = useState<ServiceId | ''>('');
  const [selectedServiceTab, setSelectedServiceTab] = useState<ServiceId>('web-development');
  const [isLogoHandoffActive, setIsLogoHandoffActive] = useState(false);
  const pendingHashRef = useRef<string | null>(null);

  const scrollToTarget = useCallback((hash?: string) => {
    if (hash) {
      const cleanId = hash.replace(/^#/, '');
      const attemptScroll = (remainingTries: number) => {
        const el = document.getElementById(cleanId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
        if (remainingTries > 0) {
          window.setTimeout(() => attemptScroll(remainingTries - 1), 50);
        }
      };
      window.requestAnimationFrame(() => {
        window.setTimeout(() => attemptScroll(8), 60);
      });
      return;
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, []);

  // Scroll smoothly to any pending hash or URL hash after route transitions
  useEffect(() => {
    const pendingHash = pendingHashRef.current;
    if (pendingHash) {
      pendingHashRef.current = null;
      scrollToTarget(pendingHash);
      return;
    }
    if (typeof window !== 'undefined' && window.location.hash) {
      scrollToTarget(window.location.hash.slice(1));
    }
  }, [pathname, scrollToTarget]);

  const navigate = useCallback(
    (path: string, options?: NavigateOptions) => {
      const [rawPath, inlineHash] = path.split('#');
      let targetPath = normalizePathname(rawPath || '/');
      let targetHash = options?.hash ?? inlineHash;

      const redirectedHash = HOME_SECTION_REDIRECTS[targetPath];
      if (redirectedHash) {
        targetPath = '/';
        targetHash = targetHash || redirectedHash;
      }

      if (options?.preselectService) {
        setPreselectedService(options.preselectService);
      }
      if (options?.selectServiceTab) {
        setSelectedServiceTab(options.selectServiceTab);
      }

      const fullUrl = targetHash ? `${targetPath}#${targetHash}` : targetPath;

      if (targetPath === pathname) {
        if (typeof window !== 'undefined' && window.location.pathname + window.location.hash !== fullUrl) {
          window.history.pushState(null, '', fullUrl);
        }
        scrollToTarget(targetHash);
        return;
      }

      pendingHashRef.current = targetHash ?? null;
      router.push(fullUrl, { scroll: !targetHash });
    },
    [pathname, router, scrollToTarget]
  );

  const value = useMemo(
    () => ({
      pathname,
      preselectedService,
      setPreselectedService,
      selectedServiceTab,
      setSelectedServiceTab,
      isLogoHandoffActive,
      setIsLogoHandoffActive,
      navigate,
    }),
    [pathname, preselectedService, selectedServiceTab, isLogoHandoffActive, navigate]
  );

  return <UIStateContext.Provider value={value}>{children}</UIStateContext.Provider>;
}

export function useUIState(): UIStateContextValue {
  const ctx = useContext(UIStateContext);
  if (!ctx) {
    throw new Error('useUIState must be used inside UIStateProvider');
  }
  return ctx;
}
