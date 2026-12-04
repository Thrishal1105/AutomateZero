'use client';

import React from 'react';
import Link from 'next/link';
import { useUIState } from '@/context/UIStateContext';
import type { ServiceId } from '@/data/siteContent';

type ButtonVariant = 'primary' | 'dark' | 'secondary-dark' | 'secondary-light';
type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: React.ReactNode;
}

interface ActionButtonProps extends BaseProps {
  to?: undefined;
  href?: undefined;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  ariaLabel?: string;
}

interface RouteButtonProps extends BaseProps {
  to: string;
  hash?: string;
  preselectService?: ServiceId;
  href?: undefined;
  onClick?: () => void;
  ariaLabel?: string;
}

interface ExternalLinkButtonProps extends BaseProps {
  href: string;
  to?: undefined;
  target?: string;
  rel?: string;
  ariaLabel?: string;
}

export type ButtonProps = ActionButtonProps | RouteButtonProps | ExternalLinkButtonProps;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-gradient-to-r from-[#FF9B7D] to-[#FF879B] hover:from-[#FFAC93] hover:to-[#FF9AAC] text-[#090909] font-semibold shadow-[0_12px_28px_-10px_rgba(255,142,163,0.45)] active:scale-[0.99]',
  dark:
    'bg-[#090909] text-white hover:bg-gradient-to-r hover:from-[#FF9B7D] hover:to-[#FF879B] hover:text-[#090909] font-semibold active:scale-[0.99]',
  'secondary-dark':
    'border border-white/15 bg-white/[0.04] text-white hover:bg-white/[0.09] hover:border-white/25 font-medium active:scale-[0.99]',
  'secondary-light':
    'border border-black/15 bg-white text-[#090909] hover:border-black/30 hover:bg-[#e8e8de] font-medium active:scale-[0.99]',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-xs sm:text-sm min-h-[40px]',
  md: 'px-6 py-2.5 text-sm min-h-[44px]',
  lg: 'px-7 py-3.5 text-sm sm:text-[15px] min-h-[48px]',
};

export function Button(props: ButtonProps) {
  const { navigate } = useUIState();
  const variant = props.variant ?? 'primary';
  const size = props.size ?? 'md';

  const baseClasses =
    'inline-flex items-center justify-center gap-2 rounded-full whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer disabled:opacity-55 disabled:cursor-not-allowed';

  const composed = `${baseClasses} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${
    props.className ?? ''
  }`;

  if ('to' in props && props.to !== undefined) {
    const href = props.hash ? `${props.to}#${props.hash}` : props.to;
    return (
      <Link
        href={href}
        aria-label={props.ariaLabel}
        onClick={(e) => {
          if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
            return;
          }
          e.preventDefault();
          props.onClick?.();
          navigate(props.to, {
            hash: props.hash,
            preselectService: props.preselectService,
          });
        }}
        className={composed}
      >
        {props.children}
      </Link>
    );
  }

  if ('href' in props && props.href !== undefined) {
    return (
      <a
        href={props.href}
        target={props.target}
        rel={props.rel}
        aria-label={props.ariaLabel}
        className={composed}
      >
        {props.children}
      </a>
    );
  }

  return (
    <button
      type={props.type ?? 'button'}
      disabled={props.disabled}
      onClick={props.onClick}
      aria-label={props.ariaLabel}
      className={composed}
    >
      {props.children}
    </button>
  );
}
