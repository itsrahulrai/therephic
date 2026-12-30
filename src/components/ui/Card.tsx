import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "elevated" | "outlined";
  hover?: boolean;
  padding?: "none" | "sm" | "md" | "lg";
}

const variantStyles = {
  default: "bg-white shadow-sm",
  elevated: "bg-white shadow-lg hover:shadow-xl",
  outlined: "bg-white border border-gray-200",
};

const paddingStyles = {
  none: "p-0",
  sm: "p-4",
  md: "p-6",
  lg: "p-8",
};

export default function Card({
  variant = "default",
  hover = false,
  padding = "md",
  className = "",
  children,
  ...props
}: CardProps) {
  const classes = cn(
    "rounded-2xl transition-all duration-300",
    variantStyles[variant],
    paddingStyles[padding],
    hover && "hover:-translate-y-2 hover:shadow-xl cursor-pointer",
    className
  );

  return (
    <div className={classes} {...props}>
      {children}
    </div>
  );
}