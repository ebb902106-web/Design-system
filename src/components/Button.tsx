import * as React from 'react';

import { cn } from '../utils/cn';
import tokens from '../../theme.js';

type ButtonVariant = 'primary' | 'neutral' | 'subtle';
type ButtonSize = 'sm' | 'md';
type ButtonTone = 'default' | 'danger';

export type ButtonProps = Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  'disabled'
> & {
  label?: string;
  /** Back-compat: iconStart로 매핑됩니다. */
  icon?: React.ReactNode;
  iconStart?: React.ReactNode;
  iconEnd?: React.ReactNode;
  disabled?: boolean;
  variant?: ButtonVariant;
  size?: ButtonSize;
  tone?: ButtonTone;
};

function getVariantStyle(
  variant: ButtonVariant,
  tone: ButtonTone,
  disabled: boolean,
  kind: 'default' | 'icon',
) {
  if (disabled) {
    return {
      backgroundColor: tokens.color.background.disabled,
      borderColor: tokens.color.border.disabled,
      color:
        kind === 'icon'
          ? tokens.color.icon.disabledOnDisabled ?? tokens.color.icon.disabled
          : tokens.color.text.disabledOnDisabled ?? tokens.color.text.disabled,
    } as const;
  }

  if (tone === 'danger') {
    switch (variant) {
      case 'primary':
        return {
          backgroundColor: tokens.color.background.danger,
          borderColor: tokens.color.border.dangerSecondary,
          color:
            kind === 'icon'
              ? tokens.color.icon.dangerOnDanger
              : tokens.color.text.dangerOnDanger,
          ['--btn-hover-bg' as never]: tokens.color.background.dangerHover,
          ['--btn-hover-border' as never]: tokens.color.border.danger,
        } as const;
      case 'subtle':
      case 'neutral':
        return {
          backgroundColor: 'transparent',
          borderColor: 'transparent',
          color: tokens.color.text.danger,
          ['--btn-hover-bg' as never]: tokens.color.background.dangerTertiaryHover,
          ['--btn-hover-border' as never]: tokens.color.border.danger,
        } as const;
    }
  }

  switch (variant) {
    case 'primary':
      return {
        backgroundColor: tokens.color.background.brand,
        borderColor: tokens.color.border.brand,
        color:
          kind === 'icon'
            ? tokens.color.icon.brandOnBrand
            : tokens.color.text.brandOnBrand,
        ['--btn-hover-bg' as never]: tokens.color.background.brandHover,
        ['--btn-hover-border' as never]: tokens.color.border.brand,
      } as const;
    case 'neutral':
      return {
        backgroundColor: tokens.color.background.neutralTertiary,
        borderColor: tokens.color.border.neutralSecondary,
        color: tokens.color.text.default,
        ['--btn-hover-bg' as never]: tokens.color.background.neutralTertiaryHover,
        ['--btn-hover-border' as never]: tokens.color.border.neutralSecondary,
      } as const;
    case 'subtle':
      // Figma: Subtle default has no bg/border.
      return {
        backgroundColor: 'transparent',
        borderColor: 'transparent',
        color: tokens.color.text.neutral,
        ['--btn-hover-bg' as never]: tokens.color.background.defaultSecondary,
        ['--btn-hover-border' as never]: tokens.color.border.default,
      } as const;
  }
}

function getSizeClass(size: ButtonSize, kind: 'default' | 'icon') {
  // Figma:
  // - Text button: Medium 40px, Small 32px
  // - Icon button: Medium 44px, Small 36px
  if (kind === 'icon') {
    return size === 'sm' ? 'h-9 w-9 p-0' : 'h-11 w-11 p-0';
  }

  return size === 'sm' ? 'h-8 px-3 text-sds-body-small' : 'h-10 px-3 text-sds-body';
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      label,
      icon,
      iconStart,
      iconEnd,
      disabled = false,
      variant = 'primary',
      size = 'md',
      tone = 'default',
      className,
      type = 'button',
      ...props
    },
    ref,
  ) => {
    const resolvedIconStart = iconStart ?? icon;
    const hasLabel = Boolean(label);
    const hasAnyIcon = Boolean(resolvedIconStart) || Boolean(iconEnd);
    const kind: 'default' | 'icon' = hasAnyIcon && !hasLabel ? 'icon' : 'default';

    const variantStyle = getVariantStyle(variant, tone, disabled, kind);

    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled}
        className={cn(
          'inline-flex items-center justify-center select-none whitespace-nowrap',
          kind === 'icon' || variant !== 'subtle'
            ? 'border-[length:var(--sds-size-stroke-border)] border-solid'
            : 'border-0',
          'rounded-[var(--sds-size-radius-200)]',
          'gap-[var(--sds-size-space-200)]',
          kind === 'default' ? 'px-[var(--sds-size-space-300)]' : undefined,
          getSizeClass(size, kind),
          'font-sds-body',
          disabled
            ? 'cursor-not-allowed opacity-100'
            : 'cursor-pointer transition-colors hover:bg-[var(--btn-hover-bg)] hover:border-[color:var(--btn-hover-border)]',
          className,
        )}
        style={variantStyle as React.CSSProperties}
        aria-disabled={disabled || undefined}
        {...props}
      >
        {resolvedIconStart ? (
          <span aria-hidden className="inline-flex items-center justify-center size-4">
            {resolvedIconStart}
          </span>
        ) : null}
        {hasLabel ? <span>{label}</span> : null}
        {iconEnd ? (
          <span aria-hidden className="inline-flex items-center justify-center size-4">
            {iconEnd}
          </span>
        ) : null}
      </button>
    );
  },
);

Button.displayName = 'Button';

