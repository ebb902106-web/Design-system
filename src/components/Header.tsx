import * as React from 'react';

import { cn } from '../utils/cn';
import { Button } from './Button';

export type HeaderPlatform = 'desktop' | 'mobile';
export type HeaderState = 'default' | 'open';

export type HeaderLink = {
  label: string;
  href: string;
};

export type HeaderProps = {
  className?: string;
  platform?: HeaderPlatform; // variant: Desktop | Mobile
  state?: HeaderState; // variant: Default | Open (mobile only)
  brand?: React.ReactNode;
  links?: HeaderLink[];
  actions?: React.ReactNode;
  onToggleMenu?: () => void;
};

const defaultLinks: HeaderLink[] = [
  { label: 'Products', href: '#' },
  { label: 'Solutions', href: '#' },
  { label: 'Community', href: '#' },
  { label: 'Support', href: '#' },
];

function MenuIcon({ open }: { open: boolean }) {
  return (
    <span
      aria-hidden
      className={cn(
        'relative block',
        open ? 'size-4' : 'size-4',
      )}
    >
      <span
        className={cn(
          'absolute left-0 top-1/2 h-[1px] w-full bg-[color:var(--sds-color-icon-default-default)] transition-transform',
          open ? 'rotate-45' : '-translate-y-[5px] rotate-0',
        )}
      />
      <span
        className={cn(
          'absolute left-0 top-1/2 h-[1px] w-full bg-[color:var(--sds-color-icon-default-default)] transition-opacity',
          open ? 'opacity-0' : 'opacity-100',
        )}
      />
      <span
        className={cn(
          'absolute left-0 top-1/2 h-[1px] w-full bg-[color:var(--sds-color-icon-default-default)] transition-transform',
          open ? '-rotate-45' : 'translate-y-[5px] rotate-0',
        )}
      />
    </span>
  );
}

export function Header({
  className,
  platform = 'desktop',
  state = 'default',
  brand,
  links = defaultLinks,
  actions,
  onToggleMenu,
}: HeaderProps) {
  const isMobile = platform === 'mobile';
  const isOpen = isMobile && state === 'open';

  return (
    <header
      className={cn(
        'bg-sds-bg-default',
        'border-b border-b-[color:var(--sds-color-border-default-default)]',
        isMobile ? 'w-[375px]' : 'w-[1200px]',
        className,
      )}
      aria-label="Header"
      data-node-name="Header"
    >
      <div
        className={cn(
          'flex items-center justify-between',
          isMobile
            ? 'p-[var(--sds-size-space-600,24px)]'
            : 'p-[var(--sds-size-space-600,24px)]',
        )}
      >
        <div className="flex items-center gap-[var(--sds-size-space-400,16px)]">
          {brand ? (
            brand
          ) : (
            <div className="font-sds-heading text-sds-subheading leading-[1.2]">
              Brand
            </div>
          )}
        </div>

        {isMobile ? (
          <div className="flex items-center gap-[var(--sds-size-space-300,12px)]">
            {actions ? actions : null}
            <Button
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              icon={<MenuIcon open={isOpen} />}
              variant="subtle"
              size="sm"
              onClick={onToggleMenu}
            />
          </div>
        ) : (
          <div className="flex items-center gap-[var(--sds-size-space-1200,48px)]">
            <nav aria-label="Primary">
              <ul className="flex items-center gap-[var(--sds-size-space-600,24px)]">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className={cn(
                        'font-sds-body text-sds-body',
                        'text-sds-text-default-secondary hover:text-sds-text-default',
                        'transition-colors',
                      )}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="flex items-center gap-[var(--sds-size-space-300,12px)]">
              {actions ? (
                actions
              ) : (
                <>
                  <Button label="Sign in" variant="subtle" size="sm" />
                  <Button label="Register" variant="primary" size="sm" />
                </>
              )}
            </div>
          </div>
        )}
      </div>

      {isMobile ? (
        <div
          className={cn(
            'overflow-hidden transition-[max-height] duration-200 ease-out',
            isOpen ? 'max-h-[560px]' : 'max-h-0',
          )}
          aria-hidden={!isOpen}
        >
          <nav
            className="px-[var(--sds-size-space-600,24px)] pb-[var(--sds-size-space-600,24px)]"
            aria-label="Mobile"
          >
            <ul className="flex flex-col gap-[var(--sds-size-space-300,12px)]">
              {links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className={cn(
                      'block rounded-[var(--sds-size-radius-200)]',
                      'px-[var(--sds-size-space-300,12px)] py-[var(--sds-size-space-300,12px)]',
                      'font-sds-body text-sds-body',
                      'text-sds-text-default hover:bg-sds-bg-default-hover',
                      'transition-colors',
                    )}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-[var(--sds-size-space-600,24px)] flex items-center gap-[var(--sds-size-space-300,12px)]">
              {actions ? (
                actions
              ) : (
                <>
                  <Button label="Sign in" variant="subtle" size="md" />
                  <Button label="Register" variant="primary" size="md" />
                </>
              )}
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

