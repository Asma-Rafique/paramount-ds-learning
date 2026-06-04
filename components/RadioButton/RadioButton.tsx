import { colorPalette } from "@/constants/colorPalette";
import { cn } from "@/utils/cn";
import React, { forwardRef } from "react";
import { TouchableOpacity, View } from "react-native";

interface RadioButtonProps {
  value?: boolean;
  onValueChange?: (value: boolean) => void;
  disabled?: boolean;
  inputSize?: "sm" | "lg";
  testID?: string;
  className?: string;
}

const RadioButton = forwardRef<View, RadioButtonProps>(
  (
    {
      value = false,
      onValueChange,
      disabled = false,
      inputSize = "sm",
      testID,
      className,
      ...props
    },
    ref,
  ) => {
    const handlePress = () => {
      if (!disabled && onValueChange) {
        onValueChange(!value);
      }
    };

    const sizeConfig = {
      sm: {
        circleSize: 16,
        innerCircleSize: 12,
      },
      lg: {
        circleSize: 24,
        innerCircleSize: 14,
      },
    };

    const config = sizeConfig[inputSize];

    // Get the first theme color (index 0) for primary
    const primaryColor = colorPalette[0][500];
    const borderUnchecked = "#E5E7EB";

    return (
      <TouchableOpacity
        ref={ref as any}
        onPress={handlePress}
        disabled={disabled}
        activeOpacity={0.8}
        testID={testID}
        className={cn("cursor-pointer", disabled && "opacity-50", className)}
        {...props}
      >
        <View
          style={{
            width: config.circleSize,
            height: config.circleSize,
            minWidth: config.circleSize,
            minHeight: config.circleSize,
            borderRadius: config.circleSize / 2,
            borderWidth: 1,
            borderColor: value ? primaryColor : borderUnchecked,
            backgroundColor: "transparent",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          {value && (
            <View
              style={{
                width: config.innerCircleSize,
                height: config.innerCircleSize,
                minWidth: config.innerCircleSize,
                minHeight: config.innerCircleSize,
                borderRadius: config.innerCircleSize / 2,
                backgroundColor: primaryColor,
              }}
            />
          )}
        </View>
      </TouchableOpacity>
    );
  },
);

RadioButton.displayName = "RadioButton";

export default RadioButton;
