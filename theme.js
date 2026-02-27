// Figma SDS 기반 디자인 토큰 맵
// - 실제 값은 CSS 변수(theme.css)에 있고
// - JS에서는 var(--token) 형태로만 참조합니다.

export const tokens = {
  color: {
    background: {
      default: 'var(--sds-color-background-default-default)',
      defaultHover: 'var(--sds-color-background-default-default-hover)',
      secondary: 'var(--sds-color-background-default-secondary)',
      secondaryHover: 'var(--sds-color-background-default-secondary-hover)',
      tertiary: 'var(--sds-color-background-default-tertiary)',
      tertiaryHover: 'var(--sds-color-background-default-tertiary-hover)',
      disabled: 'var(--sds-color-background-disabled-default)',

      brand: 'var(--sds-color-background-brand-default)',
      brandHover: 'var(--sds-color-background-brand-hover)',
      brandSecondary: 'var(--sds-color-background-brand-secondary)',
      brandSecondaryHover: 'var(--sds-color-background-brand-secondary-hover)',

      neutral: 'var(--sds-color-background-neutral-default)',
      neutralHover: 'var(--sds-color-background-neutral-hover)',
      neutralSecondary: 'var(--sds-color-background-neutral-secondary)',
      neutralSecondaryHover: 'var(--sds-color-background-neutral-secondary-hover)',
      neutralTertiary: 'var(--sds-color-background-neutral-tertiary)',
      neutralTertiaryHover: 'var(--sds-color-background-neutral-tertiary-hover)',

      positive: 'var(--sds-color-background-positive-default)',
      positiveHover: 'var(--sds-color-background-positive-hover)',
      positiveSecondary: 'var(--sds-color-background-positive-secondary)',
      positiveSecondaryHover: 'var(--sds-color-background-positive-secondary-hover)',
      positiveTertiary: 'var(--sds-color-background-positive-tertiary)',
      positiveTertiaryHover: 'var(--sds-color-background-positive-tertiary-hover)',

      warning: 'var(--sds-color-background-warning-default)',
      warningHover: 'var(--sds-color-background-warning-hover)',
      warningSecondary: 'var(--sds-color-background-warning-secondary)',
      warningTertiary: 'var(--sds-color-background-warning-tertiary)',
      warningTertiaryHover: 'var(--sds-color-background-warning-tertiary-hover)',

      danger: 'var(--sds-color-background-danger-default)',
      dangerHover: 'var(--sds-color-background-danger-hover)',
      dangerSecondary: 'var(--sds-color-background-danger-secondary)',
      dangerSecondaryHover: 'var(--sds-color-background-danger-secondary-hover)',
      dangerTertiary: 'var(--sds-color-background-danger-tertiary)',
      dangerTertiaryHover: 'var(--sds-color-background-danger-tertiary-hover)',

      scrim: 'var(--sds-color-background-utilities-scrim)',
      blanket: 'var(--sds-color-background-utilities-blanket)',
      overlay: 'var(--sds-color-background-utilities-overlay)',
    },
    border: {
      default: 'var(--sds-color-border-default-default)',
      defaultSecondary: 'var(--sds-color-border-default-secondary)',
      defaultTertiary: 'var(--sds-color-border-default-tertiary)',
      disabled: 'var(--sds-color-border-disabled-default)',

      brand: 'var(--sds-color-border-brand-default)',
      brandSecondary: 'var(--sds-color-border-brand-secondary)',
      brandTertiary: 'var(--sds-color-border-brand-tertiary)',

      neutral: 'var(--sds-color-border-neutral-default)',
      neutralSecondary: 'var(--sds-color-border-neutral-secondary)',
      neutralTertiary: 'var(--sds-color-border-neutral-tertiary)',

      positive: 'var(--sds-color-border-positive-default)',
      positiveSecondary: 'var(--sds-color-border-positive-secondary)',
      positiveTertiary: 'var(--sds-color-border-positive-tertiary)',

      warning: 'var(--sds-color-border-warning-default)',
      warningSecondary: 'var(--sds-color-border-warning-secondary)',
      warningTertiary: 'var(--sds-color-border-warning-tertiary)',

      danger: 'var(--sds-color-border-danger-default)',
      dangerSecondary: 'var(--sds-color-border-danger-secondary)',
      dangerTertiary: 'var(--sds-color-border-danger-tertiary)',

      swatch: 'var(--sds-color-border-utilities-swatch)',
    },
    text: {
      default: 'var(--sds-color-text-default-default)',
      defaultSecondary: 'var(--sds-color-text-default-secondary)',
      defaultTertiary: 'var(--sds-color-text-default-tertiary)',
      disabled: 'var(--sds-color-text-disabled-default)',
      disabledOnDisabled: 'var(--sds-color-text-disabled-on-disabled)',

      brand: 'var(--sds-color-text-brand-default)',
      brandSecondary: 'var(--sds-color-text-brand-secondary)',
      brandTertiary: 'var(--sds-color-text-brand-tertiary)',
      brandOnBrand: 'var(--sds-color-text-brand-on-brand)',
      brandOnBrandSecondary: 'var(--sds-color-text-brand-on-brand-secondary)',
      brandOnBrandTertiary: 'var(--sds-color-text-brand-on-brand-tertiary)',

      neutral: 'var(--sds-color-text-neutral-default)',
      neutralSecondary: 'var(--sds-color-text-neutral-secondary)',
      neutralTertiary: 'var(--sds-color-text-neutral-tertiary)',
      neutralOnNeutral: 'var(--sds-color-text-neutral-on-neutral)',
      neutralOnNeutralSecondary: 'var(--sds-color-text-neutral-on-neutral-secondary)',
      neutralOnNeutralTertiary: 'var(--sds-color-text-neutral-on-neutral-tertiary)',

      danger: 'var(--sds-color-text-danger-default)',
      dangerSecondary: 'var(--sds-color-text-danger-secondary)',
      dangerTertiary: 'var(--sds-color-text-danger-tertiary)',
      dangerOnDanger: 'var(--sds-color-text-danger-on-danger)',
      dangerOnDangerSecondary: 'var(--sds-color-text-danger-on-danger-secondary)',
      dangerOnDangerTertiary: 'var(--sds-color-text-danger-on-danger-tertiary)',

      warning: 'var(--sds-color-text-warning-default)',
      warningSecondary: 'var(--sds-color-text-warning-secondary)',
      warningTertiary: 'var(--sds-color-text-warning-tertiary)',
      warningOnWarning: 'var(--sds-color-text-warning-on-warning)',
      warningOnWarningSecondary: 'var(--sds-color-text-warning-on-warning-secondary)',
      warningOnWarningTertiary: 'var(--sds-color-text-warning-on-warning-tertiary)',

      positive: 'var(--sds-color-text-positive-default)',
      positiveSecondary: 'var(--sds-color-text-positive-secondary)',
      positiveTertiary: 'var(--sds-color-text-positive-tertiary)',
      positiveOnPositive: 'var(--sds-color-text-positive-on-positive)',
      positiveOnPositiveSecondary: 'var(--sds-color-text-positive-on-positive-secondary)',
      positiveOnPositiveTertiary: 'var(--sds-color-text-positive-on-positive-tertiary)',
    },
    icon: {
      default: 'var(--sds-color-icon-default-default)',
      defaultSecondary: 'var(--sds-color-icon-default-secondary)',
      defaultTertiary: 'var(--sds-color-icon-default-tertiary)',
      disabled: 'var(--sds-color-icon-disabled-default)',
      disabledOnDisabled: 'var(--sds-color-icon-disabled-on-disabled)',

      brand: 'var(--sds-color-icon-brand-default)',
      brandSecondary: 'var(--sds-color-icon-brand-secondary)',
      brandOnBrand: 'var(--sds-color-icon-brand-on-brand)',
      brandOnBrandSecondary: 'var(--sds-color-icon-brand-on-brand-secondary)',
      brandOnBrandTertiary: 'var(--sds-color-icon-brand-on-brand-tertiary)',

      neutral: 'var(--sds-color-icon-neutral-default)',
      neutralSecondary: 'var(--sds-color-icon-neutral-secondary)',
      neutralTertiary: 'var(--sds-color-icon-neutral-tertiary)',
      neutralOnNeutral: 'var(--sds-color-icon-neutral-on-neutral)',
      neutralOnNeutralSecondary: 'var(--sds-color-icon-neutral-on-neutral-secondary)',
      neutralOnNeutralTertiary: 'var(--sds-color-icon-neutral-on-neutral-tertiary)',

      positive: 'var(--sds-color-icon-positive-default)',
      positiveSecondary: 'var(--sds-color-icon-positive-secondary)',
      positiveTertiary: 'var(--sds-color-icon-positive-tertiary)',
      positiveOnPositive: 'var(--sds-color-icon-positive-on-positive)',
      positiveOnPositiveSecondary: 'var(--sds-color-icon-positive-on-positive-secondary)',
      positiveOnPositiveTertiary: 'var(--sds-color-icon-positive-on-positive-tertiary)',

      warning: 'var(--sds-color-icon-warning-default)',
      warningSecondary: 'var(--sds-color-icon-warning-secondary)',
      warningTertiary: 'var(--sds-color-icon-warning-tertiary)',
      warningOnWarning: 'var(--sds-color-icon-warning-on-warning)',
      warningOnWarningSecondary: 'var(--sds-color-icon-warning-on-warning-secondary)',
      warningOnWarningTertiary: 'var(--sds-color-icon-warning-on-warning-tertiary)',

      danger: 'var(--sds-color-icon-danger-default)',
      dangerSecondary: 'var(--sds-color-icon-danger-secondary)',
      dangerTertiary: 'var(--sds-color-icon-danger-tertiary)',
      dangerOnDanger: 'var(--sds-color-icon-danger-on-danger)',
      dangerOnDangerSecondary: 'var(--sds-color-icon-danger-on-danger-secondary)',
      dangerOnDangerTertiary: 'var(--sds-color-icon-danger-on-danger-tertiary)',
    },
  },
  typography: {
    titleHero: {
      fontFamily: 'var(--sds-typography-title-hero-font-family)',
      fontSize: 'var(--sds-typography-title-hero-size)',
      fontWeight: 'var(--sds-typography-title-hero-font-weight)',
    },
    titlePage: {
      fontFamily: 'var(--sds-typography-title-page-font-family)',
      fontSize: 'var(--sds-typography-title-page-size-base)',
      fontWeight: 'var(--sds-typography-title-page-font-weight)',
    },
    subtitle: {
      fontFamily: 'var(--sds-typography-subtitle-font-family)',
      fontSize: 'var(--sds-typography-subtitle-size-base)',
      fontWeight: 'var(--sds-typography-subtitle-font-weight)',
    },
    heading: {
      fontFamily: 'var(--sds-typography-heading-font-family)',
      fontSize: 'var(--sds-typography-heading-size-base)',
      fontWeight: 'var(--sds-typography-heading-font-weight)',
    },
    subheading: {
      fontFamily: 'var(--sds-typography-subheading-font-family)',
      fontSize: 'var(--sds-typography-subheading-size-medium)',
      fontWeight: 'var(--sds-typography-subheading-font-weight)',
    },
    body: {
      base: {
        fontFamily: 'var(--sds-typography-body-font-family)',
        fontSize: 'var(--sds-typography-body-size-medium)',
        fontWeight: 'var(--sds-typography-body-font-weight-regular)',
      },
      strong: {
        fontFamily: 'var(--sds-typography-body-font-family)',
        fontSize: 'var(--sds-typography-body-size-medium)',
        fontWeight: 'var(--sds-typography-body-font-weight-strong)',
      },
      emphasis: {
        fontFamily: 'var(--sds-typography-body-font-family)',
        fontSize: 'var(--sds-typography-body-size-medium)',
        fontStyle: 'var(--sds-typography-body-font-style-italic)',
        fontWeight: 'var(--sds-typography-body-font-weight-regular)',
      },
      link: {
        fontFamily: 'var(--sds-typography-body-font-family)',
        fontSize: 'var(--sds-typography-body-size-medium)',
        fontWeight: 'var(--sds-typography-body-font-weight-regular)',
      },
      small: {
        fontFamily: 'var(--sds-typography-body-font-family)',
        fontSize: 'var(--sds-typography-body-size-small)',
        fontWeight: 'var(--sds-typography-body-font-weight-regular)',
      },
      smallStrong: {
        fontFamily: 'var(--sds-typography-body-font-family)',
        fontSize: 'var(--sds-typography-body-size-small)',
        fontWeight: 'var(--sds-typography-body-font-weight-strong)',
      },
    },
    code: {
      fontFamily: 'var(--sds-typography-code-font-family)',
      fontSize: 'var(--sds-typography-code-size-base)',
      fontWeight: 'var(--sds-typography-code-font-weight)',
    },
    mono: {
      fontFamily: 'var(--sds-typography-family-mono)',
      regularWeight: 'var(--sds-typography-weight-regular)',
      boldWeight: 'var(--sds-typography-weight-bold)',
      scale03: 'var(--sds-typography-scale-03)',
    },
  },
};

export default tokens;

