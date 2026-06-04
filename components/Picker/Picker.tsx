import ChevronDown from "@/assets/icons/svg/ChevronDown";
import { cn } from "@/utils/cn";
import { cva } from "class-variance-authority";
import React from "react";
import {
  FlatList,
  Modal,
  Pressable,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export interface PickerItem {
  label: string;
  value: string | number;
  style?: any;
}

export interface PickerProps {
  variant?: "default";
  inputSize?: "md" | "sm" | "lg" | "xs";
  label?: string;
  labelStyles?: string;
  rightLabelElement?: React.ReactNode;
  isError?: boolean;
  errorMessage?: string;
  parentStyles?: string;
  addAsterisk?: boolean;
  required?: boolean;
  disabled?: boolean;
  placeholder?: string;
  selectedValue?: string | number;
  onValueChange?: (itemValue: string | number, itemIndex: number) => void;
  items?: PickerItem[];
  className?: string;
  children?: React.ReactNode;
  mode?: "dropdown" | "dialog";
  style?: any;
  modalTitle?: string;
}

const labelSize = {
  lg: "text-base leading-[20px] font-medium",
  sm: "text-sm font-medium leading-[20px]",
  md: "text-sm font-medium leading-[20px]",
  xs: "text-xs font-medium leading-[14px]",
};

const fontSizeMap = {
  lg: 18,
  md: 16,
  sm: 14,
  xs: 12,
};

const pickerVariants = cva(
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

type InternalPickerComponent = React.FC<PickerProps> & {
  Item: React.FC<PickerItem>;
};

const Picker: InternalPickerComponent = ({
  className,
  variant,
  inputSize,
  label,
  labelStyles,
  rightLabelElement,
  isError,
  errorMessage,
  addAsterisk,
  required,
  disabled,
  placeholder,
  selectedValue,
  onValueChange,
  items,
  parentStyles = "",
  children,
  modalTitle,
}) => {
  const [isFocused, setIsFocused] = React.useState(false);
  const [isOpen, setIsOpen] = React.useState(false);
  const showAsterisk = required && addAsterisk && !label?.includes("*");

  const getBorderColor = (focused: boolean, hasError: boolean) => {
    if (hasError) return "border-danger-400 border-2";
    if (focused) return "border-primary-300 border-2";
    return "";
  };

  const hasError = isError;
  const displayErrorMessage = errorMessage;

  // Normalize options from children or items prop
  const childItems: PickerItem[] = React.useMemo(() => {
    if (!children) return [];
    const array = React.Children.toArray(
      children,
    ) as React.ReactElement<PickerItem>[];
    return array
      .map((el) => {
        if (!React.isValidElement(el)) return null;
        const { label, value } = (el.props || {}) as PickerItem;
        if (label === undefined || value === undefined) return null;
        return { label: String(label), value } as PickerItem;
      })
      .filter(Boolean) as PickerItem[];
  }, [children]);

  const options: PickerItem[] = items && items.length > 0 ? items : childItems;

  const selectedOption = React.useMemo(() => {
    if (selectedValue === undefined || selectedValue === null) return undefined;
    return options.find((opt) => String(opt.value) === String(selectedValue));
  }, [options, selectedValue]);

  const handleSelect = (value: string | number) => {
    if (!onValueChange) return;
    const index = options.findIndex((o) => String(o.value) === String(value));
    onValueChange(value, index >= 0 ? index : 0);
  };

  const renderSelectedLabel = () => {
    if (selectedOption) return selectedOption.label;
    if (placeholder) return placeholder;
    return "Select";
  };

  return (
    <TouchableOpacity
      className={cn(
        "relative flex flex-col gap-2",
        disabled && "cursor-not-allowed",
        parentStyles,
      )}
      activeOpacity={1}
    >
      {label && (
        <View className="flex flex-row items-center justify-between">
          <Text
            className={cn(labelSize[inputSize || "md"], labelStyles)}
            style={{ fontFamily: "Manrope_500Medium", fontWeight: "500" }}
          >
            {label}
            {showAsterisk && (
              <Text
                style={{ fontFamily: "Manrope_500Medium", fontWeight: "500" }}
                className="text-danger-500 font-medium"
              >
                *
              </Text>
            )}
          </Text>
          {rightLabelElement}
        </View>
      )}
      <View
        className={cn(
          "flex flex-row items-center",
          pickerVariants({ variant, inputSize }),
          getBorderColor(isFocused || false, hasError || false),
          isFocused ? "border-primary-300 border-2" : "",
          isError && "border-danger-400 border-2",
          disabled && "bg-gray-50 opacity-40",
          className,
        )}
      >
        <Pressable
          disabled={disabled}
          onPress={() => {
            if (disabled) return;
            setIsFocused(true);
            setIsOpen(true);
          }}
          className="flex w-full flex-row items-center justify-between"
          style={{ height: "100%", paddingVertical: 0 }}
        >
          <Text
            className={cn(
              "",
              !selectedOption && placeholder ? "text-gray-400" : "text-black",
            )}
            style={{
              fontSize: fontSizeMap[inputSize || "md"],
              fontFamily: "Manrope_500Medium",
              fontWeight: "500",
            }}
            numberOfLines={1}
          >
            {renderSelectedLabel()}
          </Text>
          <View className="ml-2">
            <ChevronDown color="#6B7280" size={16} />
          </View>
        </Pressable>
      </View>

      <Modal visible={isOpen} transparent animationType="fade">
        <Pressable
          style={{
            flex: 1,
            backgroundColor: "rgba(0,0,0,0.35)",
            justifyContent: "center",
            alignItems: "center",
          }}
          onPress={() => {
            setIsOpen(false);
            setIsFocused(false);
          }}
        >
          <View
            className="bg-white rounded-md"
            style={{
              marginHorizontal: 16,
              maxHeight: 360,
              width: "90%",
              overflow: "hidden",
            }}
          >
            {modalTitle && (
              <View className="px-4 py-3 border-b border-gray-100">
                <Text
                  className="text-base text-gray-500"
                  style={{
                    fontFamily: "Manrope_500Medium",
                    fontWeight: "500",
                  }}
                >
                  {modalTitle}
                </Text>
              </View>
            )}
            <FlatList
              data={options}
              keyExtractor={(item, idx) => `${item.value}-${idx}`}
              renderItem={({ item }) => (
                <Pressable
                  onPress={() => {
                    setIsOpen(false);
                    setIsFocused(false);
                    handleSelect(item.value);
                  }}
                  className={cn(
                    "px-4 py-3",
                    String(item.value) === String(selectedValue)
                      ? "bg-primary-100"
                      : "bg-white",
                  )}
                >
                  <Text className="text-base text-black">{item.label}</Text>
                </Pressable>
              )}
              ItemSeparatorComponent={() => (
                <View style={{ height: 1 }} className="bg-gray-100" />
              )}
            />
          </View>
        </Pressable>
      </Modal>

      {/* Error messages */}
      {hasError && displayErrorMessage && (
        <View className="">
          <View className="flex items-start gap-1">
            <Text
              style={{ fontFamily: "Manrope_500Medium", fontWeight: "500" }}
              className="text-danger-500 text-xs"
            >
              {displayErrorMessage}
            </Text>
          </View>
        </View>
      )}
    </TouchableOpacity>
  );
};

Picker.displayName = "Picker";

export { labelSize, Picker, pickerVariants };

// Enable <Picker.Item /> JSX without rendering anything directly
const PickerItemComponent: React.FC<PickerItem> = () => null;
PickerItemComponent.displayName = "Picker.Item";
Picker.Item = PickerItemComponent;
