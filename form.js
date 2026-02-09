// Page formulaire
import { useState } from "react";
import { View } from "react-native";
import { useRouter } from "expo-router";
import { ContactFormSchema } from "../features/form/form.schema";

// components
import Screen from "../components/Screen";
import Title from "../components/Title";
import AppText from "../components/AppText";
import AppButton from "../components/AppButton";
import AppInput from "../components/AppInput";

export default function Form() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = () => {
    // limpiar error anterior
    setError("");

    const result = ContactFormSchema.safeParse({
      name,
      email,
      message,
    });

    if (!result.success) {
      console.warn("Form validation failed", result.error);

      // Zod usa `issues`
      const errorMessage =
        result.error?.issues?.[0]?.message || "Invalid form data";

      setError(errorMessage);
      return;
    }

    console.log("Form valid", result.data);

    // éxito
    alert("Message envoyé avec succès");

    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <Screen>
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          paddingHorizontal: 20,
        }}
      >
        <View
          style={{
            width: "100%",
            maxWidth: 420,
            gap: 16,
          }}
        >
          <Title>One message away from expert guidance!</Title>

          <AppInput
            placeholder="Full Name"
            value={name}
            onChangeText={setName}
            placeholderTextColor="gray"
          />

          <AppInput
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
            placeholderTextColor="gray"
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <AppInput
            placeholder="Your message"
            value={message}
            onChangeText={setMessage}
            placeholderTextColor="gray"
            multiline
          />

          {error ? (
            <AppText style={{ color: "red", marginBottom: 10 }}>
              {error}
            </AppText>
          ) : null}

          <AppButton title="Send" onPress={handleSubmit} />
        </View>
      </View>
    </Screen>
  );
}
