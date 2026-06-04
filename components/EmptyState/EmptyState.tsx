import EmptyStateImage from "@/assets/images/empty-state.png";
import { Image } from "expo-image";
import React from "react";
import { View } from "react-native";
import Typography from "../Typography/Typography";

interface EmptyStateProps {
  title?: string;
  description?: string;
  compact?: boolean;
}

const EmptyState: React.FC<EmptyStateProps> = ({
  title = "No data available",
  description = "There is no data to display at the moment.",
  compact = false,
}) => {
  return (
    <View
      className={`flex-1 items-center justify-center px-6 ${compact ? "py-4" : "py-12"}`}
    >
      <Image
        source={EmptyStateImage}
        style={{
          width: 200,
          height: 200,
          marginBottom: 16,
        }}
        contentFit="contain"
      />
      <Typography
        variant="body1"
        fontWeight="semibold"
        className="mb-1 text-center"
      >
        {title}
      </Typography>
      <Typography
        variant="body3"
        className="text-medium text-center"
        fontWeight="medium"
      >
        {description}
      </Typography>
    </View>
  );
};

export default EmptyState;
