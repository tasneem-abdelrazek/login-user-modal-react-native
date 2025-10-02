import { useState } from "react";
import { View, TextInput, Text, Button, StyleSheet, TouchableOpacity } from "react-native";

export default function LoginForm({ onSubmit }) {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // Errors 
  const [usernameError, setUsernameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  // Validate functions
  const validateUsername = (value) => {
    if (!value || value.length < 3) {
      setUsernameError("Username must be more than 2 characters");
      return false;
    } else {
      setUsernameError("");
      return true;
    }
  };

  const validateEmail = (value) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) {
      setEmailError("Invalid email format");
      return false;
    } else {
      setEmailError("");
      return true;
    }
  };

  const validatePhone = (value) => {
    if (!/^\d+$/.test(value)) {
      setPhoneError("Phone must be a number");
      return false;
    } else {
      setPhoneError("");
      return true;
    }
  };

  const validatePassword = (value) => {
    if (!value || value.length < 9) {
      setPasswordError("Password must be more than 8 characters");
      return false;
    } else {
      setPasswordError("");
      return true;
    }
  };

  const handleSubmit = () => {
    const isUsernameValid = validateUsername(username);
    const isEmailValid = validateEmail(email);
    const isPhoneValid = validatePhone(phone);
    const isPasswordValid = validatePassword(password);

    if (isUsernameValid && isEmailValid && isPhoneValid && isPasswordValid) {
      onSubmit({ username, email, phone, password });
    }
  };

  return (
    <View>
      <TextInput
        style={styles.input}
        placeholder="Username"
        value={username}
        onChangeText={(value) => {
          setUsername(value);
          validateUsername(value);
        }}
      />
      {usernameError ? <Text style={styles.error}>{usernameError}</Text> : null}

      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={(value) => {
          setEmail(value);
          validateEmail(value);
        }}
        keyboardType="email-address"
      />
      {emailError ? <Text style={styles.error}>{emailError}</Text> : null}

      <TextInput
        style={styles.input}
        placeholder="Phone"
        value={phone}
        onChangeText={(value) => {
          setPhone(value);
          validatePhone(value);
        }}
        keyboardType="numeric"
      />
      {phoneError ? <Text style={styles.error}>{phoneError}</Text> : null}

      <View style={styles.passwordContainer}>
        <TextInput
          style={styles.passwordInput}
          placeholder="Password"
          value={password}
          onChangeText={(value) => {
            setPassword(value);
            validatePassword(value);
          }}
          secureTextEntry={!showPassword}
        />
        <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
          <Text style={styles.showHide}>{showPassword ? "Hide" : "Show"}</Text>
        </TouchableOpacity>
      </View>
      {passwordError ? <Text style={styles.error}>{passwordError}</Text> : null}

      <Button title="Submit" onPress={handleSubmit} />
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 5,
    borderRadius: 5,
  },
  passwordContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
    marginBottom: 5,
  },
  passwordInput: {
    flex: 1,
    padding: 10,
  },
  showHide: {
    color: "blue",
    marginRight: 10,
  },
  error: {
    color: "red",
    marginBottom: 10,
  },
});

