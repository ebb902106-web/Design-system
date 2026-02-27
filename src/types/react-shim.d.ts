declare module 'react' {
  export type ReactNode = any;
  export type CSSProperties = Record<string, any>;

  export type ButtonHTMLAttributes<T> = Record<string, any>;
  export type InputHTMLAttributes<T> = Record<string, any>;

  export function forwardRef<T, P>(
    render: (props: P, ref: any) => any,
  ): any;
}

declare module 'react/jsx-runtime' {
  export const Fragment: any;
  export const jsx: any;
  export const jsxs: any;
}

declare module '*.js' {
  const value: any;
  export default value;
}

declare namespace JSX {
  interface IntrinsicElements {
    [elemName: string]: any;
  }
}

