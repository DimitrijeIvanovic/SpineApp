import { Button, View } from "react-native";
import type { StatusFilterValue } from "../../types/types";

interface StatusFilterProps {
  currentChoice: StatusFilterValue;
  onChange: (value: StatusFilterValue) => void;
}

const StatusFilter = ({ currentChoice, onChange }: StatusFilterProps) => {
  return (
    <View>
      <Button
        title="All"
        onPress={(e) => onChange("all")}
        disabled={currentChoice === "all"}
      />
      <Button
        title="To Read"
        onPress={() => onChange("to_read")}
        disabled={currentChoice === "to_read"}
      />
      <Button
        title="Reading"
        onPress={() => onChange("reading")}
        disabled={currentChoice === "reading"}
      />
      <Button
        title="Read"
        onPress={() => onChange("read")}
        disabled={currentChoice === "read"}
      />
    </View>
  );
};

export default StatusFilter;
