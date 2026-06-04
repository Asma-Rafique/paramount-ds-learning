import { PasswordHidden, PasswordShow } from "@/assets/icons";
import { usePasswordValidation } from "@/hooks/usePasswordValidation";
import { useUrlValidation } from "@/hooks/useUrlValidation";
import { cn } from "@/utils/cn";

import { cva } from "class-variance-authority";
import { type JSX, forwardRef, useEffect, useRef, useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";

export interface InputProps extends React.ComponentProps<typeof TextInput> {
  variant?: "default";
  inputSize?: "md" | "sm" | "lg" | "xs";
  passwordWithIcon?: boolean;
  // When provided, password visibility becomes controlled by parent
  controlledPasswordVisible?: boolean;
  onTogglePasswordVisibility?: () => void;
  leftIcon?: JSX.Element;
  rightIcon?: JSX.Element;
  label?: string;
  labelStyles?: string;
  min?: number;
  isError?: boolean;
  leftIconStyles?: string;
  rightIconStyles?: string;
  errorMessage?: string;
  renderEmailChange?: () => JSX.Element;
  parentStyles?: string;
  addAsterisk?: boolean;
  focusInput?: boolean;
  setFocusInputFalse?: () => void;
  // Password validation props
  showPasswordStrength?: boolean;
  confirmPassword?: string;
  isConfirmPasswordField?: boolean;
  // URL validation props
  isUrlField?: boolean;
  urlValidation?: boolean;
  rightLabelElement?: JSX.Element;
  setUrlError?: (error: boolean) => void;
  // Web-specific props that need to be handled
  name?: string;
  type?: string;
  disabled?: boolean;
  required?: boolean;
  onKeyDown?: (e: any) => void;
  onChange?: (e: any) => void;
  // Explicitly include placeholder prop
  placeholder?: string;
}

const labelSize = {
  lg: "text-base leading-[20px] font-medium",
  sm: "text-sm font-medium  leading-[20px]",
  md: "text-sm font-medium  leading-[20px]",
  xs: "text-xs font-medium leading-[14px]",
};

const fontSizeMap = {
  lg: 18, // text-lg
  md: 16, // text-base
  sm: 14, // text-sm
  xs: 12, // text-xs
};

const inputVariants = cva(
  "border-borderDark flex w-full border bg-[#ffff] px-3",
  {
    variants: {
      variant: {
        default: "",
      },
      inputSize: {
        lg: "h-[52px] rounded-md text-lg leading-[20px] font-normal",
        md: "h-[44px] rounded-md text-base font-normal",
        xs: "h-[30px] rounded-sm text-xs leading-[12px] font-normal",
        sm: "h-[36px] rounded-sm text-sm leading-[18px] font-normal",
      },
    },
    defaultVariants: {
      variant: "default",
      inputSize: "md",
    },
  },
);

const Input = forwardRef<TextInput, InputProps>(
  (
    {
      className,
      name,
      type,
      variant,
      inputSize,
      passwordWithIcon,
      controlledPasswordVisible,
      onTogglePasswordVisibility,
      leftIcon,
      rightIcon,
      label,
      labelStyles,
      renderEmailChange,
      min,
      disabled,
      isError,
      errorMessage,
      addAsterisk,
      required,
      focusInput = false,
      setFocusInputFalse = () => {},
      parentStyles = "",
      rightIconStyles = "h-[20px] w-[20px] ml-2",
      leftIconStyles = "h-[20px] w-[20px] mr-2",
      rightLabelElement = <></>,
      // Password validation props
      showPasswordStrength = false,
      confirmPassword = "",
      isConfirmPasswordField = false,
      // URL validation props
      isUrlField = false,
      urlValidation = false,
      value,
      onChange,
      onKeyDown,
      placeholder,
      multiline,
      ...props
    },
    ref,
  ) => {
    const [isFocused, setIsFocused] = useState(false);
    const showAsterisk = required && addAsterisk && !label?.includes("*");
    const showToggleIcon = type === "password" && passwordWithIcon;
    const [passwordVisible, setPasswordVisibility] = useState(false);
    const internalRef = useRef<TextInput>(null);
    const inputRef = ref || internalRef;

    const {
      urlError,
      hasUrlError,
      handleUrlChange,
      handleUrlKeyDown,
      handleUrlFocus,
    } = useUrlValidation({
      isUrlField,
      urlValidation,
      value: value as string,
      onChange,
    });

    const { passwordStrength, passwordMismatch, getBorderColor } =
      usePasswordValidation({
        type,
        value,
        showPasswordStrength,
        confirmPassword,
        isConfirmPasswordField,
      });
    // Handle input changes - use URL handler if URL field, otherwise use original onChange
    const handleInputChange = (text: string) => {
      if (isUrlField && handleUrlChange) {
        // Create a mock event for URL validation
        const mockEvent = { target: { value: text } } as any;
        handleUrlChange(mockEvent);
      } else if (onChange) {
        // Create a mock event for onChange
        const mockEvent = { target: { value: text } } as any;
        onChange(mockEvent);
      }
    };

    // Handle key down events - combine URL handler with original onKeyDown
    const handleKeyDown = (e: any) => {
      // Handle URL-specific key events if it's a URL field
      if (isUrlField) {
        handleUrlKeyDown(e);
      }

      // Call original onKeyDown if provided
      if (onKeyDown) {
        onKeyDown(e);
      }
    };

    const handleDivClick = () => {
      if (typeof inputRef === "object" && inputRef?.current) {
        inputRef.current.focus();
      }
    };

    const handleFocus = () => {
      setIsFocused(true);
      // Handle URL-specific focus behavior
      if (isUrlField) {
        handleUrlFocus(inputRef as any);
      }
    };

    useEffect(() => {
      if (focusInput) {
        if (typeof inputRef === "object" && inputRef?.current) {
          inputRef.current.focus();
          // Handle URL-specific focus behavior
          if (isUrlField) {
            handleUrlFocus(inputRef as any);
          }
        }
        setFocusInputFalse();
      }
      return () => {
        setFocusInputFalse();
      };
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [focusInput]);

    // Determine if there's an error (original error, password error, or URL error)
    const hasError = isError || hasUrlError;
    const displayErrorMessage = errorMessage || urlError;

    return (
      <TouchableOpacity
        className={cn(
          "relative flex flex-col p-0 gap-2",
          disabled && "cursor-not-allowed",
          parentStyles,
        )}
        onPress={handleDivClick}
        activeOpacity={1}
      >
        {label && (
          <Text
            className={cn(labelSize[inputSize || "md"], labelStyles)}
            style={{ fontFamily: "Manrope_500Medium", fontWeight: "500" }}
          >
            {label}
            {rightLabelElement}
            {showAsterisk && (
              <Text
                className="text-danger-500 font-medium"
                style={{ fontFamily: "Manrope_500Medium" }}
              >
                *
              </Text>
            )}
          </Text>
        )}
        <View
          className={cn(
            "flex flex-row",
            multiline ? "items-start" : "items-center",
            inputVariants({ variant, inputSize }),
            getBorderColor(isFocused, hasError),
            multiline && "min-h-[36px]",
            isFocused ? "border-primary-300 border-2" : "",
            isError && "border-danger-400 border-2",
            disabled && "bg-gray-50 opacity-40",
            type === "date" ? "py-8" : "",
            className,
          )}
          style={multiline ? { height: "auto" } : undefined}
        >
          {leftIcon && (
            <View
              className={cn(
                leftIconStyles,
                disabled && "opacity-30",
                "justify-center items-center",
              )}
            >
              {leftIcon}
            </View>
          )}
          <TextInput
            ref={inputRef as React.RefObject<TextInput>}
            secureTextEntry={
              showToggleIcon
                ? !(controlledPasswordVisible ?? passwordVisible)
                : type === "password"
            }
            editable={!disabled}
            value={value}
            placeholder={placeholder}
            placeholderTextColor="#9CA3AF"
            onChangeText={handleInputChange}
            onKeyPress={handleKeyDown}
            style={{
              flex: 1,
              height: multiline ? undefined : "100%",
              minHeight: multiline
                ? fontSizeMap[inputSize || "md"] * 2
                : undefined,
              paddingVertical: multiline ? 8 : 0,
              paddingHorizontal: 0,
              fontSize: fontSizeMap[inputSize || "md"],
              color: "#000000",
              backgroundColor: "transparent",
              textAlign: "left",
              textAlignVertical: multiline ? "top" : "center",
            }}
            multiline={multiline}
            onFocus={handleFocus}
            onBlur={() => setIsFocused(false)}
            {...props}
          />
          {showToggleIcon && (
            <TouchableOpacity
              onPress={() =>
                onTogglePasswordVisibility
                  ? onTogglePasswordVisibility()
                  : setPasswordVisibility((prev) => !prev)
              }
              className={cn(
                "justify-center items-center ml-2",
                disabled && "opacity-30",
              )}
              activeOpacity={0.7}
            >
              {(controlledPasswordVisible ?? passwordVisible) ? (
                <PasswordShow height={16} width={22} />
              ) : (
                <PasswordHidden height={16} width={22} />
              )}
            </TouchableOpacity>
          )}
          {rightIcon && (
            <View
              className={cn(
                rightIconStyles,
                disabled && "opacity-30",
                "justify-center items-center",
              )}
            >
              {rightIcon}
            </View>
          )}
          {renderEmailChange && renderEmailChange()}
        </View>

        {type === "password" && showPasswordStrength && passwordStrength && (
          <View className="mt-1">
            <Text
              className={cn("text-xs", passwordStrength.color)}
              style={{ fontFamily: "Manrope_400Regular" }}
            >
              {passwordStrength.message}
            </Text>
          </View>
        )}
        {/* Password mismatch error */}
        {isConfirmPasswordField && passwordMismatch && (
          <View className="mt-1">
            <Text
              className="text-danger-500 text-xs"
              style={{ fontFamily: "Manrope_400Regular" }}
            >
              Passwords do not match
            </Text>
          </View>
        )}

        {hasError && displayErrorMessage && (
          <View className="">
            <View className="flex items-start gap-1">
              {/* <img src={InformationRed} /> */}
              <Text
                className="text-danger-400 text-xs"
                style={{ fontFamily: "Manrope_400Regular" }}
              >
                {displayErrorMessage}
              </Text>
            </View>
          </View>
        )}
      </TouchableOpacity>
    );
  },
);

Input.displayName = "Input";

export { Input, inputVariants, labelSize };
