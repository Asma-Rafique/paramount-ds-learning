import React from "react";
import { View } from "react-native";
import Typography from "../Typography/Typography";
import type { InfoRowProps } from "./InfoRow.types";

const InfoRow = ({ label, value }: InfoRowProps) => {
  return (
    <View className="flex-row items-start justify-between gap-3">
      <Typography
        variant="body3"
        fontWeight="medium"
        className="text-medium flex-shrink"
      >
        {label}
      </Typography>
      <Typography variant="body3" className="flex-1 text-right">
        {value}
      </Typography>
    </View>
  );
};

export default InfoRow;
