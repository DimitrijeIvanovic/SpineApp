import { Button, View } from "react-native";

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
    <View>
      {REMINDER_TIMES.map((time) => (
        <Button
          key={time}
          title={time}
          disabled={currentTime === time}
          onPress={() => onChange(time)}
        />
      ))}
    </View>
  );
};

export default ReminderTimePicker;
