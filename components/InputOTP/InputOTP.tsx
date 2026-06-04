import { cn } from "@/utils/cn";
import * as Clipboard from "expo-clipboard";
import React, { type FC, useEffect, useRef, useState } from "react";
import { Platform, TextInput, View } from "react-native";

interface InputOTPProps {
  slots?: number;
  onChange?: (value: string) => void;
  className?: string;
  required?: boolean;
}

const InputOTP: FC<InputOTPProps> = ({ slots = 4, onChange, className }) => {
  const inputRefs = useRef<(TextInput | null)[]>([]);
  const [inputValues, setInputValues] = useState<string[]>(
    new Array(slots).fill(""),
  );
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);
  const clipboardRef = useRef<string>("");

  // Helper function to update values and trigger onChange
  const updateValues = (newValues: string[]) => {
    setInputValues(newValues);
    onChange?.(newValues.join(""));
  };

  // Handle input change for each slot
  const handleChange = (text: string, index: number) => {
    if (/^[0-9]?$/.test(text)) {
      const newValues = [...inputValues];
      newValues[index] = text;
      updateValues(newValues);

      // Move focus to the next input if available
      if (text && index < slots - 1) {
        inputRefs.current[index + 1]?.focus();
      }
    }
  };

  // Handle paste event
  const handlePaste = (text: string, index: number) => {
    const digits = text.replace(/\D/g, ""); // Remove non-digits

    if (digits.length === 0) return;

    const newValues = [...inputValues];

    // Fill the slots starting from the current index
    for (let i = 0; i < digits.length && index + i < slots; i++) {
      newValues[index + i] = digits[i];
    }

    updateValues(newValues);

    // Focus on the next empty slot or the last filled slot
    const nextFocusIndex = Math.min(index + digits.length, slots - 1);
    inputRefs.current[nextFocusIndex]?.focus();
  };

  // Handle Backspace key to move focus back
  const handleKeyPress = (event: any, index: number) => {
    if (event.nativeEvent.key === "Backspace") {
      event.preventDefault();
      const newValues = [...inputValues];

      // If current field has a value, clear it and move to previous (if any)
      if (newValues[index]) {
        newValues[index] = "";
        updateValues(newValues);
        if (index > 0) {
          inputRefs.current[index - 1]?.focus();
        }
      } else if (index > 0) {
        // If current field is empty, move to previous field and clear it
        newValues[index - 1] = "";
        updateValues(newValues);
        inputRefs.current[index - 1]?.focus();
      }
    }
  };

  // Ensure focus starts at the first slot
  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  return (
    <View className={cn("flex flex-row gap-2 justify-between", className)}>
      {inputValues.map((_, index) => (
        <TextInput
          key={index}
          ref={(el) => {
            inputRefs.current[index] = el;
          }}
          value={inputValues[index]}
          onChangeText={async (text) => {
            // Detect paste operation
            if (text.length > 1) {
              handlePaste(text, index);
            } else {
              // On iOS, check clipboard when text changes to detect paste
              if (Platform.OS === "ios" && text && !inputValues[index]) {
                try {
                  const clipboardText = await Clipboard.getStringAsync();
                  const digits = clipboardText.replace(/\D/g, "");
                  // If clipboard has multiple digits and matches expected OTP length, likely a paste
                  if (digits.length >= slots && /^[0-9]$/.test(text)) {
                    // Use clipboard content if it's different from what we stored
                    if (clipboardRef.current !== clipboardText) {
                      clipboardRef.current = clipboardText;
                      handlePaste(clipboardText, index);
                      return;
                    }
                  } else if (
                    digits.length > 1 &&
                    digits.length <= slots &&
                    /^[0-9]$/.test(text)
                  ) {
                    // Clipboard has multiple digits but less than slots
                    if (clipboardRef.current !== clipboardText) {
                      clipboardRef.current = clipboardText;
                      handlePaste(clipboardText, index);
                      return;
                    }
                  }
                } catch {
                  // Clipboard access failed, fall through to normal handling
                }
              }
              handleChange(text, index);
            }
          }}
          onKeyPress={(event) => handleKeyPress(event, index)}
          onFocus={async () => {
            setFocusedIndex(index);
            // On iOS, store clipboard content when input is focused
            if (Platform.OS === "ios") {
              try {
                const clipboardText = await Clipboard.getStringAsync();
                clipboardRef.current = clipboardText;
              } catch {
                // Ignore clipboard errors
              }
            }
          }}
          onBlur={() => setFocusedIndex(null)}
          keyboardType="numeric"
          selectTextOnFocus
          style={{
            height: 44,
            width: 48,
            textAlign: "center",
            fontWeight: "600",
            paddingHorizontal: 0,
            paddingVertical: 0,
            ...(Platform.OS === "ios" && {
              textAlign: "center",
              paddingLeft: 0,
              paddingRight: 0,
              paddingTop: 0,
              paddingBottom: 8,
            }),
          }}
          className={cn(
            "h-11 w-12 rounded-md border bg-white text-base",
            focusedIndex === index
              ? "border-primary-300 border-2"
              : "border-gray-300",
          )}
        />
      ))}
    </View>
  );
};

export default InputOTP;
