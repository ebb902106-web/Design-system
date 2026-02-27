import * as React from 'react';

import { cn } from '../utils/cn';
import tokens from '../../theme.js';

export type InputFieldState = 'default' | 'error';

export type InputFieldProps = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  'disabled' | 'size'
> & {
  label?: string;
  hint?: string;
  errorMessage?: string;
  state?: InputFieldState;
  disabled?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
};

function getContainerStyle(disabled: boolean, state: InputFieldState) {
  if (disabled) {
    return {
      backgroundColor: tokens.color.background.disabled,
      borderColor: tokens.color.border.disabled,
      color: tokens.color.text.disabledOnDisabled ?? tokens.color.text.disabled,
    } as const;
  }

  if (state === 'error') {
    return {
      backgroundColor: tokens.color.background.default,
      borderColor: tokens.color.border.danger,
      color: tokens.color.text.default,
    } as const;
  }

  return {
    backgroundColor: tokens.color.background.default,
    borderColor: tokens.color.border.default,
    color: tokens.color.text.default,
  } as const;
}

export const InputField = React.forwardRef<HTMLInputElement, InputFieldProps>(
  (
    {
      className,
      label,
      hint,
      errorMessage,
      state: stateProp,
      disabled = false,
      leftIcon,
      rightIcon,
      id,
      placeholder,
      'aria-invalid': ariaInvalid,
      ...props
    },
    ref,
  ) => {
    const state: InputFieldState =
      stateProp ?? (errorMessage ? 'error' : 'default');

    const describedByIds: string[] = [];
    const hintId = id ? `${id}__hint` : undefined;
    const errorId = id ? `${id}__error` : undefined;
    if (hint && hintId) describedByIds.push(hintId);
    if (errorMessage && errorId) describedByIds.push(errorId);

    const containerStyle = getContainerStyle(disabled, state);
    const isInvalid =
      ariaInvalid === true || ariaInvalid === 'true' || state === 'error';

    return (
      <div className={cn('flex flex-col', 'gap-[var(--sds-size-space-200,8px)]')}>
        {label ? (
          <label
            htmlFor={id}
            className={cn(
              'font-sds-body text-sds-body',
              disabled ? 'text-sds-text-disabled' : 'text-sds-text-default',
            )}
          >
            {label}
          </label>
        ) : null}

        <div
          className={cn(
            'flex items-center w-full',
            'border',
            'rounded-[var(--sds-size-radius-200)]',
            'px-[var(--sds-size-space-300,12px)]',
            'h-11',
            disabled ? 'cursor-not-allowed' : 'cursor-text',
            'focus-within:outline-none focus-within:ring-2 focus-within:ring-[color:var(--sds-color-border-brand-default)] focus-within:ring-offset-2 focus-within:ring-offset-[color:var(--sds-color-background-default-default)]',
            className,
          )}
          style={containerStyle as React.CSSProperties}
          data-node-name="InputField"
        >
          {leftIcon ? (
            <span
              aria-hidden
              className={cn(
                'inline-flex items-center justify-center',
                'mr-[var(--sds-size-space-200,8px)]',
                disabled ? 'text-sds-text-disabled' : 'text-sds-text-default-secondary',
              )}
            >
              {leftIcon}
            </span>
          ) : null}

          <input
            ref={ref}
            id={id}
            disabled={disabled}
            placeholder={placeholder}
            className={cn(
              'w-full bg-transparent outline-none',
              'font-sds-body text-sds-body',
              disabled ? 'text-sds-text-disabled' : 'text-sds-text-default',
              'placeholder:text-sds-text-default-tertiary',
            )}
            aria-invalid={isInvalid || undefined}
            aria-describedby={describedByIds.length ? describedByIds.join(' ') : undefined}
            {...props}
          />

          {rightIcon ? (
            <span
              aria-hidden
              className={cn(
                'inline-flex items-center justify-center',
                'ml-[var(--sds-size-space-200,8px)]',
                disabled ? 'text-sds-text-disabled' : 'text-sds-text-default-secondary',
              )}
            >
              {rightIcon}
            </span>
          ) : null}
        </div>

        {errorMessage ? (
          <div
            id={errorId}
            className="font-sds-body text-sds-body text-sds-text-danger"
          >
            {errorMessage}
          </div>
        ) : hint ? (
          <div
            id={hintId}
            className="font-sds-body text-sds-body text-sds-text-default-tertiary"
          >
            {hint}
          </div>
        ) : null}
      </div>
    );
  },
);

InputField.displayName = 'InputField';

