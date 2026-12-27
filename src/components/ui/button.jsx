import React from "react";

const variants = {
  default: "bg-primary text-primary-foreground hover:brightness-95",
  destructive: "bg-destructive text-destructive-foreground hover:brightness-95",
  outline:
    "border border-input bg-background text-foreground hover:bg-accent",
  secondary:
    "bg-secondary text-secondary-foreground hover:bg-secondary/80",
  ghost: "text-foreground hover:bg-accent",
  link: "text-primary underline-offset-4 hover:underline",
};

const sizes = {
  default: "h-10 px-4 py-2",
  sm: "h-9 rounded-md px-3",
  lg: "h-11 rounded-md px-8",
  icon: "h-10 w-10",
};

export const Button = React.forwardRef(function Button(
  {
    asChild = false,
    className = "",
    children,
    variant = "default",
    size = "default",
    type = "button",
    ...props
  },
  ref,
) {
  const buttonClassName = `inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 ${variants[variant]} ${sizes[size]} ${className}`.trim();

  if (asChild) {
    const child = React.Children.only(children);
    return React.cloneElement(child, {
      ...props,
      className: [buttonClassName, child.props.className]
        .filter(Boolean)
        .join(" "),
      ref,
    });
  }

  return (
    <button
      ref={ref}
      type={type}
      className={buttonClassName}
      {...props}
    >
      {children}
    </button>
  );
});
