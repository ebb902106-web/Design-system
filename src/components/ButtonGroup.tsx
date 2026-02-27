import * as React from 'react';

import { cn } from '../utils/cn';

export type ButtonGroupAlign = 'start' | 'center' | 'end' | 'justify';
export type ButtonGroupLayout = 'row' | 'stack';

export type ButtonGroupProps = {
  className?: string;
  align?: ButtonGroupAlign; // variant: Start | Center | End | Justify
  layout?: ButtonGroupLayout; // variant: default row | stack
  children: React.ReactNode;
};

export function ButtonGroup({
  className,
  align = 'justify',
  layout = 'row',
  children,
}: ButtonGroupProps) {
  const justify =
    align === 'start'
      ? 'justify-start'
      : align === 'center'
        ? 'justify-center'
        : align === 'end'
          ? 'justify-end'
          : 'justify-between';

  return (
    <div
      className={cn(
        'flex',
        layout === 'stack' ? 'flex-col' : 'flex-row items-center',
        justify,
        'gap-[var(--sds-size-space-200,8px)]',
        className,
      )}
      data-node-name="ButtonGroup"
    >
      {children}
    </div>
  );
}

