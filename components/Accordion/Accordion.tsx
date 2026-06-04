import ChevronUp from "@/assets/icons/svg/ChevronUp";
import { ReactNode, useRef, useState } from "react";
import { Animated, Pressable, StyleSheet, View } from "react-native";
import Typography from "../Typography/Typography";

export interface AccordionItem {
  title: string;
  content: ReactNode;
  subTitle?: string;
  isDefaultOpen?: boolean;
}

export interface AccordionProps {
  items: AccordionItem[];
  className?: string;
}

export default function Accordion({ items }: AccordionProps) {
  return (
    <View className="gap-4">
      {items.map((item, index) => (
        <AccordionItemComponent key={index} item={item} />
      ))}
    </View>
  );
}

interface AccordionItemProps {
  item: AccordionItem;
}

function AccordionItemComponent({ item }: AccordionItemProps) {
  const [isOpen, setIsOpen] = useState(item.isDefaultOpen ?? false);
  const rotation = useRef(
    new Animated.Value(item.isDefaultOpen ? 0 : 180),
  ).current;
  const contentOpacity = useRef(
    new Animated.Value(item.isDefaultOpen ? 1 : 0),
  ).current;
  const contentHeight = useRef(
    new Animated.Value(item.isDefaultOpen ? 100000 : 0),
  ).current;

  const toggleAccordion = () => {
    const nextIsOpen = !isOpen;
    setIsOpen(nextIsOpen);

    Animated.parallel([
      Animated.timing(rotation, {
        toValue: nextIsOpen ? 0 : 180,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(contentOpacity, {
        toValue: nextIsOpen ? 1 : 0,
        duration: 300,
        useNativeDriver: false,
      }),
      Animated.timing(contentHeight, {
        toValue: nextIsOpen ? 10000 : 0,
        duration: 300,
        useNativeDriver: false,
      }),
    ]).start();
  };

  const iconRotation = rotation.interpolate({
    inputRange: [0, 180],
    outputRange: ["0deg", "180deg"],
  });

  return (
    <View>
      <Pressable onPress={toggleAccordion}>
        <View className="flex-row justify-between items-center gap-4">
          <View className="flex-1 gap-1">
            <Typography variant="body1" fontWeight="semibold">
              {item.title}
            </Typography>
            {item.subTitle && (
              <Typography
                variant="body3"
                fontWeight="medium"
                className="text-medium"
              >
                {item.subTitle}
              </Typography>
            )}
          </View>
          <Animated.View style={{ transform: [{ rotate: iconRotation }] }}>
            <ChevronUp />
          </Animated.View>
        </View>
      </Pressable>

      <Animated.View
        style={[
          styles.content,
          {
            maxHeight: contentHeight,
            opacity: contentOpacity,
          },
        ]}
      >
        <View className="pb-4">{item.content}</View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    overflow: "hidden",
  },
});
