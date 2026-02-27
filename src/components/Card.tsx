import * as React from 'react';

import { cn } from '../utils/cn';

export type CardProps = {
  className?: string;
  icon?: React.ReactNode;
  title: string;
  description: string;
};

export function Card({ className, icon, title, description }: CardProps) {
  return (
    <article
      className={cn(
        'flex flex-1 min-w-[240px] items-start gap-[var(--sds-size-space-600,24px)]',
        className,
      )}
      data-name="Card"
    >
      {icon ? <div className="shrink-0">{icon}</div> : null}
      <div
        className={cn(
          'flex min-w-[160px] flex-1 flex-col items-start min-h-px',
          'gap-[var(--sds-size-space-400,16px)]',
        )}
        data-name="Body"
      >
        <div
          className={cn(
            'flex flex-col items-start w-full not-italic',
            'gap-[var(--sds-size-space-200,8px)]',
          )}
          data-name="Text"
        >
          <h3 className="font-sds-heading text-sds-heading text-sds-text-default leading-[1.2] tracking-[-0.48px] w-full">
            {title}
          </h3>
          <p className="font-sds-body text-sds-body text-sds-text-default-secondary leading-[1.4] w-full">
            {description}
          </p>
        </div>
      </div>
    </article>
  );
}

