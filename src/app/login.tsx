import AppButton from "@/components/AppButton";
import { COLORS } from "@/constants/colors";
import { AuthContext } from "@/context/AuthContext";
import { useContext, useState } from "react";
import { Text, TextInput, View } from "react-native";

const Login = () => {
  const { signIn, signUp } = useContext(AuthContext);
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState<boolean>(false);

  const onSignIn = async () => {
    setBusy(true);
    setError(await signIn(email, password));
    setBusy(false);
  };

  const onSignUp = async () => {
    setBusy(true);
    setError(await signUp(email, password));
    setBusy(false);
  };

  return (
    <View className="flex-1 justify-center bg-paper px-6">
      <Text className="text-center text-4xl font-bold text-accent">
        SpineApp
      </Text>
      <Text className="mb-10 mt-1 text-center text-base text-muted">
        Your personal reading tracker
      </Text>

      <View className="gap-3">
        <TextInput
          className="rounded-xl border border-line bg-card h-12 px-4 text-[16px] text-ink"
          placeholderTextColor={COLORS.muted}
          placeholder="E-mail"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
        />
        <TextInput
          className="rounded-xl border border-line bg-card h-12 px-4 text-[16px] text-ink"
          placeholderTextColor={COLORS.muted}
          placeholder="Password (at least 6 characters)"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />
        {error && <Text className="text-danger">{error}</Text>}
        <AppButton
          title="Sign in"
          className="mt-2"
          onPress={onSignIn}
          disabled={busy}
        />
        <AppButton
          title="Sign up"
          variant="secondary"
          onPress={onSignUp}
          disabled={busy}
        />
      </View>
    </View>
  );
};

export default Login;
