import type { PropsWithChildren } from "react";
import { Pressable, Text } from "react-native";

type Props = PropsWithChildren<{
  onPress: () => void;
  color?: string;
  disabled?: boolean;
  variant?: "solid" | "outline";
}>;

export function PrimaryButton({
  children,
  onPress,
  color = "#0F766E",
  disabled = false,
  variant = "solid"
}: Props) {
  const isOutline = variant === "outline";

  return (
    <Pressable
      disabled={disabled}
      onPress={onPress}
      className="items-center justify-center rounded-2xl px-4 py-3"
      style={{
        backgroundColor: isOutline ? "transparent" : color,
        borderColor: color,
        borderWidth: isOutline ? 1 : 0,
        opacity: disabled ? 0.45 : 1
      }}
    >
      <Text
        className="text-sm font-bold"
        style={{ color: isOutline ? color : "#FFFFFF" }}
      >
        {children}
      </Text>
    </Pressable>
  );
}

