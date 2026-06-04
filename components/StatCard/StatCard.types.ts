import { ComponentType } from "react";

export interface StatCardProps {
  id: number;
  title: string;
  count: number | string;
  icon: ComponentType<any>;
  className?: string;
  iconProps?: {
    color?: string;
    size?: number;
  };
}
