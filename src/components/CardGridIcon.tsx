import * as React from 'react';

import { cn } from '../utils/cn';
import { Card } from './Card';

const infoIconUrl =
  'http://localhost:3845/assets/bc908fa6415e496eb1d73d976f2c017cc3a8e423.svg';

type AlignVariant = 'start' | 'center';
type PlatformVariant = 'desktop' | 'mobile';

type InfoIconProps = {
  className?: string;
};

function InfoIcon({ className }: InfoIconProps) {
  return (
    <div
      className={cn('relative size-8 overflow-hidden', className)}
      data-name="Info"
      data-node-id="0:674"
    >
      <div className="absolute inset-[8.33%]" data-name="Icon" data-node-id="0:675">
        <img alt="" className="block size-full max-w-none" src={infoIconUrl} />
      </div>
    </div>
  );
}

type TextContentHeadingProps = {
  className?: string;
  align?: AlignVariant;
  hasSubheading?: boolean;
  heading?: string;
  subheading?: string;
};

function TextContentHeading({
  className,
  align = 'start',
  hasSubheading = true,
  heading = 'Heading',
  subheading = 'Subheading',
}: TextContentHeadingProps) {
  const alignClass =
    align === 'center' ? 'items-center text-center' : 'items-start text-left';

  return (
    <div
      className={cn(
        'flex flex-col w-[113px] relative',
        'gap-[var(--sds-size-space-200,8px)]',
        alignClass,
        className,
      )}
      data-node-id="0:668"
    >
      <p className="font-sds-heading text-sds-heading text-sds-text-default leading-[1.2] tracking-[-0.48px] w-full whitespace-pre-wrap">
        {heading}
      </p>
      {hasSubheading ? (
        <p className="font-sds-subheading text-sds-subheading text-sds-text-default-secondary leading-[1.2] w-full whitespace-pre-wrap">
          {subheading}
        </p>
      ) : null}
    </div>
  );
}

export type CardGridItem = {
  id: string;
  title: string;
  description: string;
};

export type CardGridIconProps = {
  className?: string;
  platform?: PlatformVariant; // variant: Desktop | Mobile
  align?: AlignVariant; // variant: Start | Center
  hasSubheading?: boolean; // variant: on/off
  heading?: string;
  subheading?: string;
  items?: CardGridItem[];
};

const defaultItems: CardGridItem[] = Array.from({ length: 6 }).map((_, i) => ({
  id: `card-${i + 1}`,
  title: 'Title',
  description:
    'Body text for whatever you’d like to say. Add main takeaway points, quotes, anecdotes, or even a very very short story.',
}));

export function CardGridIcon({
  className,
  platform = 'desktop',
  align = 'start',
  hasSubheading = true,
  heading = 'Heading',
  subheading = 'Subheading',
  items = defaultItems,
}: CardGridIconProps) {
  const isMobile = platform === 'mobile';

  return (
    <section
      className={cn(
        'bg-sds-bg-default',
        'flex flex-col items-start',
        'gap-[var(--sds-size-space-1200,48px)]',
        isMobile
          ? 'p-[var(--sds-size-space-600,24px)] w-[375px]'
          : 'p-[var(--sds-size-space-1600,64px)] w-[1200px]',
        className,
      )}
      data-node-id="2:6038"
    >
      <TextContentHeading
        align={align}
        hasSubheading={hasSubheading}
        heading={heading}
        subheading={subheading}
      />

      <div
        className={cn(
          'flex flex-wrap items-center w-full',
          isMobile
            ? 'gap-[var(--sds-size-space-600,24px)]'
            : 'gap-[var(--sds-size-space-1600,64px)]',
        )}
        data-name="Cards"
      >
        {items.map((item) => (
          <Card
            key={item.id}
            icon={<InfoIcon />}
            title={item.title}
            description={item.description}
          />
        ))}
      </div>
    </section>
  );
}

