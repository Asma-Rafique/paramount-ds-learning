import Typography from "@/components/Typography/Typography";
import { cn } from "@/utils/cn";
import React, { forwardRef } from "react";
import { TouchableOpacity, View } from "react-native";

import RadioButton from "../RadioButton/RadioButton";

interface RadioGroupProps {
  value?: boolean;
  onValueChange?: (value: boolean) => void;
  disabled?: boolean;
  inputSize?: "sm" | "lg";
  label?: string;
  labelStyles?: string;
  subLabel?: string;
  testID?: string;
  id?: string;
}

const RadioGroup = forwardRef<View, RadioGroupProps>(
  (
    { label, disabled, id, inputSize = "sm", labelStyles, subLabel, ...props },
    ref,
  ) => {
    const labelSize = inputSize === "sm" ? "body2" : "body1";
    const helperTextSize = inputSize === "sm" ? "text-xs" : "text-sm";

    const handleWrapperPress = () => {
      if (!disabled && props.onValueChange) {
        props.onValueChange(!props.value);
      }
    };

    return (
      <TouchableOpacity
        ref={ref as any}
        className="flex-row items-center cursor-pointer"
        onPress={handleWrapperPress}
        activeOpacity={0.7}
        disabled={disabled}
      >
        <RadioButton
          value={props.value}
          onValueChange={props.onValueChange}
          disabled={disabled}
          inputSize={inputSize}
          testID={id}
        />
        {label && (
          <View className="pl-2">
            <Typography
              variant={labelSize}
              fontWeight="medium"
              className={cn("cursor-pointer text-black", labelStyles)}
            >
              {label}
            </Typography>
            {subLabel && (
              <Typography
                variant="caption"
                className={cn("text-gray-700", helperTextSize)}
              >
                {subLabel}
              </Typography>
            )}
          </View>
        )}
      </TouchableOpacity>
    );
  },
);

RadioGroup.displayName = "RadioGroup";

export default RadioGroup;
