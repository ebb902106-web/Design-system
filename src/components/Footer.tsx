import * as React from 'react';

import { cn } from '../utils/cn';

export type FooterPlatform = 'desktop' | 'mobile';

export type FooterLink = {
  label: string;
  href: string;
};

export type FooterSection = {
  title: string;
  links: FooterLink[];
};

export type FooterProps = {
  className?: string;
  platform?: FooterPlatform; // variant: Desktop | Mobile
  brand?: React.ReactNode;
  sections?: FooterSection[];
  bottomLinks?: FooterLink[];
  copyright?: string;
};

const defaultSections: FooterSection[] = [
  {
    title: 'Product',
    links: [
      { label: 'Features', href: '#' },
      { label: 'Pricing', href: '#' },
      { label: 'Docs', href: '#' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '#' },
      { label: 'Careers', href: '#' },
      { label: 'Contact', href: '#' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Blog', href: '#' },
      { label: 'Support', href: '#' },
      { label: 'Status', href: '#' },
    ],
  },
];

const defaultBottomLinks: FooterLink[] = [
  { label: 'Terms', href: '#' },
  { label: 'Privacy', href: '#' },
  { label: 'Security', href: '#' },
];

export function Footer({
  className,
  platform = 'desktop',
  brand,
  sections = defaultSections,
  bottomLinks = defaultBottomLinks,
  copyright = `© ${new Date().getFullYear()}`,
}: FooterProps) {
  const isMobile = platform === 'mobile';

  return (
    <footer
      className={cn(
        'bg-sds-bg-default',
        'text-sds-text-default',
        isMobile
          ? 'w-[375px] p-[var(--sds-size-space-600,24px)]'
          : 'w-[1200px] p-[var(--sds-size-space-1600,64px)]',
        className,
      )}
      aria-label="Footer"
      data-node-name="Footer"
    >
      <div
        className={cn(
          'flex w-full',
          isMobile
            ? 'flex-col gap-[var(--sds-size-space-1200,48px)]'
            : 'flex-row items-start gap-[var(--sds-size-space-1600,64px)]',
        )}
      >
        <div className="min-w-[160px]">
          {brand ? (
            brand
          ) : (
            <div className="font-sds-heading text-sds-subheading leading-[1.2]">
              Brand
            </div>
          )}
        </div>

        <nav
          className={cn(
            'flex-1',
            isMobile
              ? 'grid grid-cols-1 gap-[var(--sds-size-space-1200,48px)]'
              : 'grid grid-cols-3 gap-[var(--sds-size-space-1600,64px)]',
          )}
          aria-label="Footer navigation"
        >
          {sections.map((section) => (
            <div key={section.title} className="min-w-[160px]">
              <div className="font-sds-body text-sds-body font-semibold">
                {section.title}
              </div>
              <ul className="mt-[var(--sds-size-space-300,12px)] flex flex-col gap-[var(--sds-size-space-200,8px)]">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className={cn(
                        'font-sds-body text-sds-body',
                        'text-sds-text-default-secondary',
                        'hover:text-sds-text-default',
                        'transition-colors',
                      )}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div
        className={cn(
          'mt-[var(--sds-size-space-1200,48px)] pt-[var(--sds-size-space-400,16px)]',
          'border-t border-t-[color:var(--sds-color-border-default-default)]',
          isMobile ? 'flex flex-col gap-[var(--sds-size-space-300,12px)]' : 'flex items-center justify-between',
        )}
      >
        <div className="font-sds-body text-sds-body text-sds-text-default-secondary">
          {copyright}
        </div>
        <div className={cn('flex flex-wrap items-center', 'gap-[var(--sds-size-space-300,12px)]')}>
          {bottomLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={cn(
                'font-sds-body text-sds-body',
                'text-sds-text-default-secondary hover:text-sds-text-default',
                'transition-colors',
              )}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

