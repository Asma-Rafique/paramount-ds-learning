import { cn } from "@/utils/cn";
import React from "react";
import { TouchableOpacity, View } from "react-native";
import Typography from "../Typography/Typography";
import { TabBarProps } from "./TabBar.types";

export const TabBar = ({
  tabs,
  activeTab,
  onTabChange,
  className,
}: TabBarProps) => {
  return (
    <View
      className={cn("w-full border-b border-borderLight bg-white", className)}
    >
      <View className="flex-row items-center w-full gap-6">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.value;

          return (
            <TouchableOpacity
              key={tab.value}
              onPress={() => onTabChange(tab.value)}
              activeOpacity={0.7}
              className="flex-1"
            >
              <View className="items-center">
                <Typography
                  variant="body3"
                  fontWeight="semibold"
                  className={cn(
                    "px-4 py-3",
                    isActive ? "text-primary-600" : "text-medium",
                  )}
                >
                  {tab.label}
                </Typography>
                {isActive ? (
                  <View className="h-[2px] w-full bg-primary-500" />
                ) : (
                  <View className="h-[2px] w-full bg-transparent" />
                )}
              </View>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* <View className="h-px w-full bg-gray-200" /> */}
    </View>
  );
};
