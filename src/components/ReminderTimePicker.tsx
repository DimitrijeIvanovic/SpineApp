import AppButton from "@/components/AppButton";
import { View } from "react-native";

interface ReminderTimePickerProps {
  currentTime: string;
  onChange: (newTime: string) => void;
}

const REMINDER_TIMES: string[] = ["08:00", "12:00", "20:00", "22:00"];

const ReminderTimePicker = ({
  currentTime,
  onChange,
}: ReminderTimePickerProps) => {
  return (
    <View className="flex-row flex-wrap gap-2">
      {REMINDER_TIMES.map((time) => (
        <AppButton
          key={time}
          title={time}
          variant="chip"
          size="sm"
          disabled={currentTime === time}
          onPress={() => onChange(time)}
        />
      ))}
    </View>
  );
};

export default ReminderTimePicker;
