import { ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
}

export function Container({ children }: ContainerProps) {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-900">
      {children}
    </div>
  );
}