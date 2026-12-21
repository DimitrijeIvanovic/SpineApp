import { Button, View } from "react-native";
import type { Sorting } from "../../types/types";

interface SortPickerProps {
  currentSorting: Sorting;
  onChange: (newSort: Sorting) => void;
}

const SortPicker = ({ currentSorting, onChange }: SortPickerProps) => {
  return (
    <View>
      <Button
        title="Newest"
        onPress={() => onChange("added_at")}
        disabled={currentSorting === "added_at"}
      />
      <Button
        title="Title"
        onPress={() => onChange("title")}
        disabled={currentSorting === "title"}
      />
      <Button
        title="Author"
        onPress={() => onChange("author")}
        disabled={currentSorting === "author"}
      />
      <Button
        title="Pages"
        onPress={() => onChange("total_pages")}
        disabled={currentSorting === "total_pages"}
      />
    </View>
  );
};

export default SortPicker;
