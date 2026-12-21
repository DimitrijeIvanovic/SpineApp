import { Button, View } from "react-native";
import type { BookStatus } from "../../types/types";

interface StatusPickerProps {
  currentStatus: BookStatus;
  onChange: (newStatus: BookStatus) => void;
}

const StatusPicker = ({ currentStatus, onChange }: StatusPickerProps) => {
  return (
    <View>
      <Button
        title="To read"
        onPress={() => onChange("to_read")}
        disabled={currentStatus === "to_read"}
      />
      <Button
        title="Reading"
        onPress={() => onChange("reading")}
        disabled={currentStatus === "reading"}
      />
      <Button
        title="Read"
        onPress={() => onChange("read")}
        disabled={currentStatus === "read"}
      />
    </View>
  );
};

export default StatusPicker;
