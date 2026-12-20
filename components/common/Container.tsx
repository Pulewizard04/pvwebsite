import React from "react";

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
}

const Container = ({ children, className = "", size = "xl" }: ContainerProps) => {
  const sizes = {
    sm: "max-w-2xl",
    md: "max-w-4xl",
    lg: "max-w-6xl",
    xl: "max-w-7xl",
  };

  return (
    <div className={`mx-auto px-6 md:px-8 lg:px-12 ${sizes[size]} ${className}`}>
      {children}
    </div>
  );
};

export default Container;
