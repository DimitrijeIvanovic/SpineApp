import AppButton from "@/components/AppButton";
import { View } from "react-native";
import type { BookStatus } from "../../types/types";

interface StatusPickerProps {
  currentStatus: BookStatus;
  onChange: (newStatus: BookStatus) => void;
}

const StatusPicker = ({ currentStatus, onChange }: StatusPickerProps) => {
  return (
    <View className="flex-row flex-wrap gap-2">
      <AppButton
        title="To read"
        variant="chip"
        size="sm"
        onPress={() => onChange("to_read")}
        disabled={currentStatus === "to_read"}
      />
      <AppButton
        title="Reading"
        variant="chip"
        size="sm"
        onPress={() => onChange("reading")}
        disabled={currentStatus === "reading"}
      />
      <AppButton
        title="Read"
        variant="chip"
        size="sm"
        onPress={() => onChange("read")}
        disabled={currentStatus === "read"}
      />
    </View>
  );
};

export default StatusPicker;
