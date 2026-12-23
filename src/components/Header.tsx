'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, m, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { useUIState } from '@/context/UIStateContext';
import { BrandLogo } from './BrandLogo';
import { Button } from './ui/Button';
import { MenuToggleIcon } from './ui/menu-toggle-icon';

interface NavItem {
  label: string;
  path: string;
  hash?: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'Services', path: '/', hash: 'services' },
  { label: 'Our Work', path: '/work' },
  { label: 'About', path: '/', hash: 'about' },
  { label: 'Contact', path: '/', hash: 'contact' },
];

export function Header() {
  const { pathname, navigate, isLogoHandoffActive } = useUIState();
  const reduced = useReducedMotion();
  const [drawerState, setDrawerState] = useState<{ open: boolean; pathname: string }>({
    open: false,
    pathname,
  });
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerFirstLinkRef = useRef<HTMLAnchorElement>(null);
  const wasOpenRef = useRef(false);
  const open = drawerState.open && drawerState.pathname === pathname;

  const setOpen = useCallback(
    (next: boolean | ((prev: boolean) => boolean)) => {
      setDrawerState((prev) => {
        const prevOpen = prev.open && prev.pathname === pathname;
        const resolved = typeof next === 'function' ? next(prevOpen) : next;
        return { open: resolved, pathname };
      });
    },
    [pathname]
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [setOpen]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) {
      wasOpenRef.current = true;
      const raf = window.requestAnimationFrame(() => {
        drawerFirstLinkRef.current?.focus();
      });
      return () => {
        window.cancelAnimationFrame(raf);
        document.body.style.overflow = '';
      };
    }
    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      menuButtonRef.current?.focus();
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    path: string,
    hash?: string
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    setOpen(false);
    navigate(path, hash ? { hash } : undefined);
  };

  const isRouteActive = (item: NavItem) => {
    if (item.hash) return false;
    if (item.path === '/') return pathname === '/';
    return pathname === item.path || pathname.startsWith(`${item.path}/`);
  };

  return (
    <>
      {/* Sticky Transparent Full-Width Header with Persistent Obsidian-Black Floating Pills */}
      <header
        className={`fixed top-0 inset-x-0 z-50 transform-gpu transition-colors duration-200 ${open
          ? 'bg-[#090909] border-b border-white/10 pointer-events-auto'
          : 'bg-transparent pointer-events-none'
          }`}
      >
        <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12">
          <nav
            aria-label="Primary navigation"
            className={`flex items-center justify-between gap-3 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-center ${open ? 'h-16' : 'py-3.5 sm:py-4'
              }`}
          >
            {/* Zone 1 (Far Left Corner): AutomateZero Logo in Persistent Black Pill */}
            <div className="flex items-center justify-start shrink-0 pointer-events-auto">
              <Link
                href="/"
                onClick={(e) => handleLinkClick(e, '/')}
                aria-label="AutomateZero Home"
                data-az-navbar-logo="true"
                className={`inline-flex items-center shrink-0 transition-all duration-200 max-w-[185px] sm:max-w-none ${open
                  ? 'rounded-md'
                  : 'rounded-full bg-[#0d0d0f]/96 border border-white/[0.14] px-4 lg:px-5 h-11 md:h-[48px] lg:h-[52px] shadow-[0_14px_34px_-10px_rgba(0,0,0,0.68)] hover:border-white/25'
                  }`}
              >
                <BrandLogo
                  variant="horizontal"
                  size="sm"
                  tone="on-dark"
                  priority
                  className={
                    isLogoHandoffActive
                      ? 'opacity-0'
                      : 'opacity-100 transition-opacity duration-150'
                  }
                />
              </Link>
            </div>

            {/* Zone 2 (Dead Center): Persistent Black Floating Pill with 5 Clean Links */}
            <div className="hidden md:flex items-center justify-center pointer-events-auto">
              <div className="inline-flex items-center gap-1 lg:gap-2 rounded-full px-3 lg:px-5 h-[48px] lg:h-[54px] bg-[#0d0d0f]/96 border border-white/[0.14] shadow-[0_14px_38px_-10px_rgba(0,0,0,0.68)]">
                {NAV_ITEMS.map((item, idx) => {
                  const active = isRouteActive(item);
                  const href = item.hash ? `${item.path}#${item.hash}` : item.path;
                  return (
                    <Link
                      key={item.label}
                      ref={idx === 0 ? drawerFirstLinkRef : undefined}
                      href={href}
                      onClick={(e) => handleLinkClick(e, item.path, item.hash)}
                      aria-current={active ? 'page' : undefined}
                      className={`inline-flex items-center rounded-full px-3 lg:px-4 py-1.5 text-[13px] lg:text-[15px] font-medium whitespace-nowrap shrink-0 transition-colors duration-200 ${active
                        ? 'text-white bg-white/[0.14]'
                        : 'text-white/82 hover:text-white hover:bg-white/[0.08]'
                        }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Zone 3 (Far Right Corner): Persistent Black Let's Talk CTA Pill + Mobile Toggle */}
            <div className="flex items-center justify-end gap-2 shrink-0 pointer-events-auto">
              <Link
                href="/#contact"
                onClick={(e) => handleLinkClick(e, '/', 'contact')}
                className="group hidden md:inline-flex items-center gap-2.5 lg:gap-3 rounded-full pl-4 lg:pl-5 pr-1.5 h-[48px] lg:h-[52px] text-[13px] lg:text-[15px] font-semibold whitespace-nowrap bg-[#0d0d0f]/96 text-white border border-white/[0.16] shadow-[0_14px_34px_-10px_rgba(0,0,0,0.68)] hover:border-[#FF957A]/60 hover:bg-[#17171b] transition-all duration-200"
              >
                <span>Let&apos;s Talk</span>
                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 lg:h-9 lg:w-9 items-center justify-center rounded-full bg-[#242429] border border-white/15 text-white transition-all duration-200 group-hover:bg-gradient-to-br group-hover:from-[#FF9B7D] group-hover:to-[#FF879B] group-hover:text-[#090909] group-hover:border-transparent group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </Link>

              <button
                ref={menuButtonRef}
                type="button"
                onClick={() => setOpen((prev) => !prev)}
                aria-expanded={open}
                aria-controls="mobile-navigation"
                aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#0d0d0f]/96 text-white shadow-[0_12px_30px_-10px_rgba(0,0,0,0.68)] hover:bg-[#1a1a1f] md:hidden transition-colors duration-200 cursor-pointer"
              >
                <MenuToggleIcon open={open} className="size-5" duration={300} />
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Full-Viewport Mobile Navigation Drawer */}
      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 top-16 z-40 flex flex-col overflow-y-auto border-t border-white/10 bg-[#090909]/98 md:hidden"
          >
            <div className="flex min-h-full w-full flex-col justify-between gap-y-6 px-5 py-6">
              <div className="flex flex-col">
                {NAV_ITEMS.map((item, idx) => {
                  const active = isRouteActive(item);
                  const href = item.hash ? `${item.path}#${item.hash}` : item.path;
                  return (
                    <Link
                      key={item.label}
                      ref={idx === 0 ? drawerFirstLinkRef : undefined}
                      href={href}
                      onClick={(e) => handleLinkClick(e, item.path, item.hash)}
                      className={`border-b border-white/10 py-4 font-display text-xl font-semibold transition-colors ${active ? 'text-[#FF957A]' : 'text-white hover:text-[#FF957A]'
                        }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>

              <div className="flex flex-col gap-3 pb-6">
                <Button
                  to="/work"
                  variant="secondary-dark"
                  size="lg"
                  onClick={() => setOpen(false)}
                  className="w-full"
                >
                  <span>Explore Our Work</span>
                </Button>
                <Link
                  href="/#contact"
                  onClick={(e) => handleLinkClick(e, '/', 'contact')}
                  className="inline-flex w-full items-center justify-between rounded-full border border-white/15 bg-[#141418] pl-6 pr-2 py-2 text-base font-semibold text-white shadow-lg"
                >
                  <span>Let&apos;s Talk</span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#FF9B7D] to-[#FF879B] text-[#090909]">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </Link>
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
