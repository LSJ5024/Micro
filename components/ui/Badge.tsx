const VARIANTS = {
  positive: 'bg-green-100 text-[#16A34A] dark:bg-green-900/30',
  negative: 'bg-red-100 text-[#DC2626] dark:bg-red-900/30',
  neutral: 'bg-gray-100 text-gray-500 dark:bg-gray-700',
} as const;

export function Badge({ children, variant = 'neutral' }: { children: React.ReactNode; variant?: keyof typeof VARIANTS }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${VARIANTS[variant]}`}>
      {children}
    </span>
  );
}
