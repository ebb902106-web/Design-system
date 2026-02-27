import * as React from 'react';

type IconProps = {
  className?: string;
  title?: string;
};

function Svg({
  className,
  title,
  children,
  viewBox = '0 0 24 24',
}: React.PropsWithChildren<IconProps & { viewBox?: string }>) {
  return (
    <svg
      className={className}
      viewBox={viewBox}
      width="24"
      height="24"
      role={title ? 'img' : 'presentation'}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {title ? <title>{title}</title> : null}
      {children}
    </svg>
  );
}

const stroke = 'var(--sds-color-icon-default-default)';

export function IconLightning({ className, title = 'Lightning' }: IconProps) {
  return (
    <Svg className={className} title={title}>
      <path
        d="M13 2L3 14h7l-1 8 12-14h-7l-1-6z"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function IconCursor({ className, title = 'Cursor' }: IconProps) {
  return (
    <Svg className={className} title={title}>
      <path
        d="M4 3l7 18 2-7 7-2L4 3z"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M13 14l4 4"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </Svg>
  );
}

export function IconDatabase({ className, title = 'Database' }: IconProps) {
  return (
    <Svg className={className} title={title}>
      <ellipse cx="12" cy="5" rx="7" ry="3" stroke={stroke} strokeWidth="1.5" />
      <path
        d="M5 5v6c0 1.7 3.1 3 7 3s7-1.3 7-3V5"
        stroke={stroke}
        strokeWidth="1.5"
      />
      <path
        d="M5 11v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"
        stroke={stroke}
        strokeWidth="1.5"
      />
    </Svg>
  );
}

export function IconLayers({ className, title = 'Layers' }: IconProps) {
  return (
    <Svg className={className} title={title}>
      <path
        d="M12 3l9 5-9 5-9-5 9-5z"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M3 12l9 5 9-5"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M3 16l9 5 9-5"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function IconSparkles({ className, title = 'Sparkles' }: IconProps) {
  return (
    <Svg className={className} title={title}>
      <path
        d="M12 2l1.2 4.1L17.3 7.3l-4.1 1.2L12 12.6l-1.2-4.1L6.7 7.3l4.1-1.2L12 2z"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M5 14l.7 2.4L8 17l-2.3.7L5 20l-.7-2.3L2 17l2.3-.6L5 14z"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M19 14l.6 2.1L22 17l-2.4.7L19 20l-.7-2.3L16 17l2.3-.6L19 14z"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function IconUsers({ className, title = 'Users' }: IconProps) {
  return (
    <Svg className={className} title={title}>
      <path
        d="M16 11a3 3 0 1 0-6 0 3 3 0 0 0 6 0z"
        stroke={stroke}
        strokeWidth="1.5"
      />
      <path
        d="M4 20c.8-3.2 4-5 7-5s6.2 1.8 7 5"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M7.5 10.5a2.5 2.5 0 1 0-5 0 2.5 2.5 0 0 0 5 0z"
        stroke={stroke}
        strokeWidth="1.5"
      />
    </Svg>
  );
}

