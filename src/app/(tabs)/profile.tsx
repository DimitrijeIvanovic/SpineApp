import { useContext } from "react";
import { Button } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AuthContext } from "../../context/AuthContext";

export default function Profile() {
  const { signOut } = useContext(AuthContext);
  return (
    <SafeAreaView>
      <Button title="Sign Out" onPress={signOut} />
    </SafeAreaView>
  );
}
