import AppButton from "@/components/AppButton";
import { Text, View } from "react-native";
import type { Sorting } from "../../types/types";

interface SortPickerProps {
  currentSorting: Sorting;
  onChange: (newSort: Sorting) => void;
}

const SortPicker = ({ currentSorting, onChange }: SortPickerProps) => {
  return (
    <View className="mb-3 flex-row flex-wrap items-center gap-2">
      <Text className="text-sm text-muted">Sort by</Text>
      <AppButton
        title="Newest"
        variant="chip"
        size="sm"
        onPress={() => onChange("added_at")}
        disabled={currentSorting === "added_at"}
      />
      <AppButton
        title="Title"
        variant="chip"
        size="sm"
        onPress={() => onChange("title")}
        disabled={currentSorting === "title"}
      />
      <AppButton
        title="Author"
        variant="chip"
        size="sm"
        onPress={() => onChange("author")}
        disabled={currentSorting === "author"}
      />
      <AppButton
        title="Pages"
        variant="chip"
        size="sm"
        onPress={() => onChange("total_pages")}
        disabled={currentSorting === "total_pages"}
      />
    </View>
  );
};

export default SortPicker;
