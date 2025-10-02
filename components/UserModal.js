import { Modal, View, Text, Button, StyleSheet } from "react-native";

export default function UserModal({ visible, data, onClose }) {
  if (!data) return null;

  return (
    <Modal visible={visible} animationType="slide" transparent={true}>
      <View style={styles.container}>
        <View style={styles.modalBox}>
          <Text style={styles.title}>User Data</Text>
          <Text>Username: {data.username}</Text>
          <Text>Email: {data.email}</Text>
          <Text>Phone: {data.phone}</Text>
          <Text>Password: {data.password}</Text>

          <Button title="Close" onPress={onClose} />
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
    padding: 20,
  },
  modalBox: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 20,
  },
  title: {
    fontWeight: "bold",
    fontSize: 18,
    color: "blue",
    marginBottom: 10,
  },
});
