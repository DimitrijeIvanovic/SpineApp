import { searchBooks } from "@/services/openLibrary";
import { Link } from "expo-router";
import { Button } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Search() {
  const onTestSearch = async () => {
    try {
      const result = await searchBooks("Dune");
      console.log(result[0].title);
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <SafeAreaView>
      <Link href={"/scan"}>Scan barcode</Link>
      <Button title="Search for a book" onPress={() => onTestSearch()}></Button>
    </SafeAreaView>
  );
}
