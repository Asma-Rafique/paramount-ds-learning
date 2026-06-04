import { ChevronLeft } from "@/assets/icons";
import Typography from "@/components/Typography/Typography";
import { router } from "expo-router";
import React from "react";
import { TouchableOpacity, View } from "react-native";

interface HeaderProps {
  title: string;
}

const Header: React.FC<HeaderProps> = ({ title }) => {
  return (
    <View className="bg-white border-b border-gray-200 px-4 py-3 flex-row items-center justify-between w-full">
      <TouchableOpacity onPress={() => router.back()} className="p-2">
        <ChevronLeft width={14} height={14} />
      </TouchableOpacity>

      <Typography variant="body1" fontWeight="semibold">
        {title}
      </Typography>
      <View className="w-4" />
    </View>
  );
};

export default Header;
