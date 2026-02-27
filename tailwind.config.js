/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx,html}',
  ],
  theme: {
    extend: {
      colors: {
        // Figma SDS 색상 토큰을 그대로 노출
        'sds-bg-default': 'var(--sds-color-background-default-default)',
        'sds-bg-default-hover': 'var(--sds-color-background-default-default-hover)',
        'sds-bg-default-secondary': 'var(--sds-color-background-default-secondary)',
        'sds-bg-default-secondary-hover': 'var(--sds-color-background-default-secondary-hover)',
        'sds-bg-default-tertiary': 'var(--sds-color-background-default-tertiary)',
        'sds-bg-default-tertiary-hover': 'var(--sds-color-background-default-tertiary-hover)',
        'sds-bg-disabled': 'var(--sds-color-background-disabled-default)',

        'sds-bg-brand': 'var(--sds-color-background-brand-default)',
        'sds-bg-brand-hover': 'var(--sds-color-background-brand-hover)',
        'sds-bg-brand-secondary': 'var(--sds-color-background-brand-secondary)',
        'sds-bg-brand-secondary-hover': 'var(--sds-color-background-brand-secondary-hover)',

        'sds-bg-neutral': 'var(--sds-color-background-neutral-default)',
        'sds-bg-neutral-hover': 'var(--sds-color-background-neutral-hover)',
        'sds-bg-neutral-secondary': 'var(--sds-color-background-neutral-secondary)',
        'sds-bg-neutral-secondary-hover': 'var(--sds-color-background-neutral-secondary-hover)',
        'sds-bg-neutral-tertiary': 'var(--sds-color-background-neutral-tertiary)',
        'sds-bg-neutral-tertiary-hover': 'var(--sds-color-background-neutral-tertiary-hover)',

        'sds-bg-positive': 'var(--sds-color-background-positive-default)',
        'sds-bg-positive-hover': 'var(--sds-color-background-positive-hover)',
        'sds-bg-positive-secondary': 'var(--sds-color-background-positive-secondary)',
        'sds-bg-positive-secondary-hover': 'var(--sds-color-background-positive-secondary-hover)',
        'sds-bg-positive-tertiary': 'var(--sds-color-background-positive-tertiary)',
        'sds-bg-positive-tertiary-hover': 'var(--sds-color-background-positive-tertiary-hover)',

        'sds-bg-warning': 'var(--sds-color-background-warning-default)',
        'sds-bg-warning-hover': 'var(--sds-color-background-warning-hover)',
        'sds-bg-warning-secondary': 'var(--sds-color-background-warning-secondary)',
        'sds-bg-warning-tertiary': 'var(--sds-color-background-warning-tertiary)',
        'sds-bg-warning-tertiary-hover': 'var(--sds-color-background-warning-tertiary-hover)',

        'sds-bg-danger': 'var(--sds-color-background-danger-default)',
        'sds-bg-danger-hover': 'var(--sds-color-background-danger-hover)',
        'sds-bg-danger-secondary': 'var(--sds-color-background-danger-secondary)',
        'sds-bg-danger-secondary-hover': 'var(--sds-color-background-danger-secondary-hover)',
        'sds-bg-danger-tertiary': 'var(--sds-color-background-danger-tertiary)',
        'sds-bg-danger-tertiary-hover': 'var(--sds-color-background-danger-tertiary-hover)',

        'sds-text-default': 'var(--sds-color-text-default-default)',
        'sds-text-default-secondary': 'var(--sds-color-text-default-secondary)',
        'sds-text-default-tertiary': 'var(--sds-color-text-default-tertiary)',
        'sds-text-disabled': 'var(--sds-color-text-disabled-default)',

        'sds-text-brand': 'var(--sds-color-text-brand-default)',
        'sds-text-brand-secondary': 'var(--sds-color-text-brand-secondary)',
        'sds-text-brand-tertiary': 'var(--sds-color-text-brand-tertiary)',
        'sds-text-brand-on-brand': 'var(--sds-color-text-brand-on-brand)',

        'sds-text-neutral': 'var(--sds-color-text-neutral-default)',
        'sds-text-neutral-secondary': 'var(--sds-color-text-neutral-secondary)',
        'sds-text-neutral-tertiary': 'var(--sds-color-text-neutral-tertiary)',
        'sds-text-neutral-on-neutral': 'var(--sds-color-text-neutral-on-neutral)',

        'sds-text-danger': 'var(--sds-color-text-danger-default)',
        'sds-text-danger-secondary': 'var(--sds-color-text-danger-secondary)',
        'sds-text-danger-tertiary': 'var(--sds-color-text-danger-tertiary)',

        'sds-text-warning': 'var(--sds-color-text-warning-default)',
        'sds-text-warning-secondary': 'var(--sds-color-text-warning-secondary)',
        'sds-text-warning-tertiary': 'var(--sds-color-text-warning-tertiary)',

        'sds-text-positive': 'var(--sds-color-text-positive-default)',
        'sds-text-positive-secondary': 'var(--sds-color-text-positive-secondary)',
        'sds-text-positive-tertiary': 'var(--sds-color-text-positive-tertiary)',
      },
      fontFamily: {
        'sds-title-hero': 'var(--sds-typography-title-hero-font-family)',
        'sds-title-page': 'var(--sds-typography-title-page-font-family)',
        'sds-subtitle': 'var(--sds-typography-subtitle-font-family)',
        'sds-heading': 'var(--sds-typography-heading-font-family)',
        'sds-subheading': 'var(--sds-typography-subheading-font-family)',
        'sds-body': 'var(--sds-typography-body-font-family)',
        'sds-code': 'var(--sds-typography-code-font-family)',
        'sds-mono': 'var(--sds-typography-family-mono)',
      },
      fontSize: {
        'sds-title-hero': 'var(--sds-typography-title-hero-size)',
        'sds-title-page': 'var(--sds-typography-title-page-size-base)',
        'sds-subtitle': 'var(--sds-typography-subtitle-size-base)',
        'sds-heading': 'var(--sds-typography-heading-size-base)',
        'sds-subheading': 'var(--sds-typography-subheading-size-medium)',
        'sds-body': 'var(--sds-typography-body-size-medium)',
        'sds-body-small': 'var(--sds-typography-body-size-small)',
        'sds-code': 'var(--sds-typography-code-size-base)',
      },
      fontWeight: {
        'sds-body-regular': 'var(--sds-typography-body-font-weight-regular)',
        'sds-body-strong': 'var(--sds-typography-body-font-weight-strong)',
        'sds-mono-regular': 'var(--sds-typography-weight-regular)',
        'sds-mono-bold': 'var(--sds-typography-weight-bold)',
      },
    },
  },
  plugins: [],
};

