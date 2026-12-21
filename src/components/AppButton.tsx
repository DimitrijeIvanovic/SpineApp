// [AI] Gestylede knop. Vervangt de standaard <Button>, die je op iOS bijna niet kunt stylen.
// Zelfde props als <Button> (title, onPress, disabled), plus variant en size voor het uiterlijk.
// Bij variant "chip" (de keuzeknoppen) betekent disabled: "deze keuze is geselecteerd".
import { Pressable, Text } from "react-native";

type ButtonVariant = "primary" | "secondary" | "danger" | "chip";
type ButtonSize = "md" | "sm";

interface AppButtonProps {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

const CONTAINER_CLASSES: Record<ButtonVariant, string> = {
  primary: "bg-accent",
  secondary: "border border-line bg-card",
  danger: "border border-danger bg-card",
  chip: "border border-line bg-card",
};

const TEXT_CLASSES: Record<ButtonVariant, string> = {
  primary: "text-white",
  secondary: "text-ink",
  danger: "text-danger",
  chip: "text-ink",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  md: "px-5 py-3",
  sm: "px-3.5 py-1.5",
};

const AppButton = ({
  title,
  onPress,
  disabled = false,
  variant = "primary",
  size = "md",
  className = "",
}: AppButtonProps) => {
  const isSelectedChip = variant === "chip" && disabled;
  const containerClass = isSelectedChip
    ? "border border-accent bg-accent"
    : CONTAINER_CLASSES[variant];
  const textClass = isSelectedChip ? "text-white" : TEXT_CLASSES[variant];
  const shapeClass = variant === "chip" ? "rounded-full" : "rounded-xl";
  const disabledClass = disabled && variant !== "chip" ? "opacity-50" : "";
  const textSizeClass = size === "sm" ? "text-sm" : "text-base";

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      className={`items-center justify-center active:opacity-70 ${shapeClass} ${SIZE_CLASSES[size]} ${containerClass} ${disabledClass} ${className}`}
    >
      <Text className={`font-semibold ${textSizeClass} ${textClass}`}>
        {title}
      </Text>
    </Pressable>
  );
};

export default AppButton;
