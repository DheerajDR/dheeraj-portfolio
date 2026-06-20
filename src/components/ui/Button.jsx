export function Button({ as: Component = 'a', className = '', variant = 'primary', children, ...props }) {
  const styles = {
    primary:
      'bg-accent-teal text-ink-950 hover:bg-accent-blue focus-visible:outline-accent-blue',
    secondary:
      'border border-slate-300/30 bg-slate-900/30 text-slate-100 hover:border-accent-teal hover:text-accent-teal dark:text-slate-100 light-button',
  };

  return (
    <Component
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-5 py-2.5 font-mono text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
