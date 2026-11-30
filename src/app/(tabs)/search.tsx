import { Link } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Search() {
  return (
    <SafeAreaView>
      <Link href={"/scan"}>Scan barcode</Link>
    </SafeAreaView>
  );
}
