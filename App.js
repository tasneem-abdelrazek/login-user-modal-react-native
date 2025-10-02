import { useState } from "react";
import { SafeAreaView, StyleSheet, Text } from "react-native";
import LoginForm from "./components/LoginForm";
import UserModal from "./components/UserModal";

export default function App() {
  const [userData, setUserData] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

  const handleLogin = (data) => {
    setUserData(data);
    setModalVisible(true);
  };

  return (
    <SafeAreaView style={styles.container}>
    <Text style={styles.title}>Login Form</Text>
      <LoginForm onSubmit={handleLogin} />
      <UserModal
        visible={modalVisible}
        data={userData}
        onClose={() => setModalVisible(false)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    padding: 20,
    margin:5,
  },

  title: {
    fontSize: 20,
    textAlign: "center",
    color: "blue",
    margin:10,
  },
});
