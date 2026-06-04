import React from "react";
import { Text } from "react-native";

import { cn } from "@/utils/cn";
import type { TypographyProps } from "./Typography.types";
import { getFontFamily, variantStyles } from "./typographyData";

const Typography = React.forwardRef<Text, TypographyProps>(
  ({ children, className, fontWeight, variant, style, ...props }, ref) => {
    const variantClass = variantStyles[variant];
    const fontFamily = getFontFamily(variant, fontWeight);

    // Build the style object with fontFamily
    const combinedStyle = [{ fontFamily }, style];

    return (
      <Text
        ref={ref}
        className={cn(variantClass, className)}
        style={combinedStyle}
        {...props}
      >
        {children}
      </Text>
    );
  },
);

Typography.displayName = "Typography";

export default Typography;
