import { cn } from "@/utils/cn";
import { cva } from "class-variance-authority";
import { type JSX, useEffect, useRef, useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";

export interface TextAreaProps extends React.ComponentProps<typeof TextInput> {
  variant?: "default";
  textareaSize?: "md" | "sm" | "lg" | "xs";
  label?: string;
  labelStyles?: string;
  isError?: boolean;
  errorMessage?: string;
  parentStyles?: string;
  addAsterisk?: boolean;
  focusInput?: boolean;
  setFocusInputFalse?: () => void;
  minHeight?: string;
  rightLabelElement?: JSX.Element;
  required?: boolean;
  disabled?: boolean;
  name?: string;
}

const labelSize = {
  lg: "text-base leading-[20px] font-medium",
  sm: "text-sm font-medium  leading-[20px]",
  md: "text-sm font-medium  leading-[20px]",
  xs: "text-xs font-medium leading-[14px]",
};

const textareaVariants = cva(
  "border-borderDark flex w-full border bg-[#ffff] px-[12px] py-[8px]",
  {
    variants: {
      variant: {
        default: "",
      },
      textareaSize: {
        lg: "min-h-[120px] rounded-md text-lg leading-[24px] font-normal",
        md: "min-h-[100px] rounded-md text-base leading-[22px] font-normal",
        sm: "min-h-[80px] rounded-sm text-sm leading-[20px] font-normal",
        xs: "min-h-[60px] rounded-sm text-xs leading-[18px] font-normal",
      },
    },
    defaultVariants: {
      variant: "default",
      textareaSize: "md",
    },
  },
);

const TextArea = ({
  className,
  name,
  variant,
  textareaSize,
  label,
  labelStyles,
  disabled,
  isError,
  errorMessage,
  addAsterisk,
  required,
  rightLabelElement = <></>,
  focusInput = false,
  setFocusInputFalse = () => {},
  parentStyles = "",
  minHeight,
  value,
  onChangeText,
  ...props
}: TextAreaProps) => {
  const [isFocused, setIsFocused] = useState(false);
  const showAsterisk = required && addAsterisk && !label?.includes("*");
  const textareaRef = useRef<TextInput>(null);

  const handleDivClick = () => {
    // When the TouchableOpacity is clicked, focus the textarea element
    if (textareaRef.current && !disabled) {
      textareaRef.current.focus();
    }
  };

  useEffect(() => {
    if (focusInput) {
      if (textareaRef.current) {
        textareaRef.current.focus();
      }
      setFocusInputFalse();
    }
    return () => {
      setFocusInputFalse();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focusInput]);

  // Get min height based on size variant
  const getMinHeight = () => {
    if (minHeight) return parseInt(minHeight);
    switch (textareaSize) {
      case "lg":
        return 120;
      case "md":
        return 100;
      case "sm":
        return 80;
      case "xs":
        return 60;
      default:
        return 100;
    }
  };

  // Get font size based on size variant
  const getFontSize = () => {
    switch (textareaSize) {
      case "lg":
        return 18;
      case "md":
        return 16;
      case "sm":
        return 14;
      case "xs":
        return 12;
      default:
        return 16;
    }
  };

  // Get line height based on size variant
  const getLineHeight = () => {
    switch (textareaSize) {
      case "lg":
        return 24;
      case "md":
        return 22;
      case "sm":
        return 20;
      case "xs":
        return 18;
      default:
        return 22;
    }
  };

  return (
    <TouchableOpacity
      className={cn(
        "relative flex flex-col gap-2",
        disabled && "cursor-not-allowed",
        parentStyles,
      )}
      onPress={handleDivClick}
      activeOpacity={1}
    >
      {label && (
        <Text
          id={name}
          className={cn(labelSize[textareaSize || "md"], labelStyles)}
        >
          {label}{" "}
          {showAsterisk && (
            <Text className="text-danger-500 font-medium">*</Text>
          )}
          {rightLabelElement}
        </Text>
      )}

      <View
        className={cn(
          textareaVariants({ variant, textareaSize }),
          isFocused ? "border-primary-300 border-2" : "",
          isError && "border-danger-400 border-2",
          disabled && "bg-gray-50 opacity-30",
          className,
        )}
      >
        <TextInput
          ref={textareaRef}
          editable={!disabled}
          multiline
          //   className="border"
          textAlignVertical="top"
          value={value as string}
          onChangeText={onChangeText}
          style={{
            minHeight: getMinHeight(),
            fontSize: getFontSize(),
            lineHeight: getLineHeight(),
            paddingTop: 0,
            paddingBottom: 0,
            paddingLeft: 0,
            paddingRight: 0,
            width: "100%",
            textAlignVertical: "top",
          }}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholderTextColor="#989E9D"
          {...props}
        />
      </View>

      {isError && errorMessage && (
        <View className="absolute bottom-[-24px]">
          <View className="flex items-center gap-1">
            <Text className="text-danger-400 text-xs">{errorMessage}</Text>
          </View>
        </View>
      )}
    </TouchableOpacity>
  );
};

TextArea.displayName = "TextArea";

export { TextArea };
