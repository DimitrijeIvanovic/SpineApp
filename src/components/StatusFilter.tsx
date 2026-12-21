import AppButton from "@/components/AppButton";
import { View } from "react-native";
import type { StatusFilterValue } from "../../types/types";

interface StatusFilterProps {
  currentChoice: StatusFilterValue;
  onChange: (value: StatusFilterValue) => void;
}

const StatusFilter = ({ currentChoice, onChange }: StatusFilterProps) => {
  return (
    <View className="mb-2 flex-row flex-wrap gap-2">
      <AppButton
        title="All"
        variant="chip"
        size="sm"
        onPress={() => onChange("all")}
        disabled={currentChoice === "all"}
      />
      <AppButton
        title="To read"
        variant="chip"
        size="sm"
        onPress={() => onChange("to_read")}
        disabled={currentChoice === "to_read"}
      />
      <AppButton
        title="Reading"
        variant="chip"
        size="sm"
        onPress={() => onChange("reading")}
        disabled={currentChoice === "reading"}
      />
      <AppButton
        title="Read"
        variant="chip"
        size="sm"
        onPress={() => onChange("read")}
        disabled={currentChoice === "read"}
      />
    </View>
  );
};

export default StatusFilter;
