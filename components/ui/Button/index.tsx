interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: "primary" | "ghost";
}

export default function Button({ children, variant = "primary", className = "", ...props }: ButtonProps) {
  const base = "px-6 py-2 rounded-full font-semibold transition-colors cursor-pointer";
  const variants = {
    primary: "bg-secondary text-background hover:opacity-80",
    ghost: "border border-border text-text hover:bg-surface",
  };

  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}