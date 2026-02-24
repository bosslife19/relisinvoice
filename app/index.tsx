import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StatusBar,
} from "react-native";

export default function App() {
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [tax, setTax] = useState("");
  const [discount, setDiscount] = useState("");
  const [total, setTotal] = useState(null);

  const calculateInvoice = () => {
    const p = parseFloat(price) || 0;
    const q = parseFloat(quantity) || 0;
    const t = parseFloat(tax) || 0;
    const d = parseFloat(discount) || 0;

    const subtotal = p * q;
    const taxAmount = (subtotal * t) / 100;
    const discountAmount = (subtotal * d) / 100;
    const finalTotal = subtotal + taxAmount - discountAmount;

    setTotal(finalTotal.toFixed(2));
  };

  return (
    <ScrollView style={styles.container}>
      <StatusBar barStyle="light-content" />

      <View style={styles.header}>
        <Text style={styles.logo}>URR</Text>
        <Text style={styles.title}>Invoice Calculator</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Item Price</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          placeholder="Enter price"
          placeholderTextColor="#aaa"
          value={price}
          onChangeText={setPrice}
        />

        <Text style={styles.label}>Quantity</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          placeholder="Enter quantity"
          placeholderTextColor="#aaa"
          value={quantity}
          onChangeText={setQuantity}
        />

        <Text style={styles.label}>Tax (%)</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          placeholder="Enter tax percentage"
          placeholderTextColor="#aaa"
          value={tax}
          onChangeText={setTax}
        />

        <Text style={styles.label}>Discount (%)</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          placeholder="Enter discount percentage"
          placeholderTextColor="#aaa"
          value={discount}
          onChangeText={setDiscount}
        />

        <TouchableOpacity style={styles.button} onPress={calculateInvoice}>
          <Text style={styles.buttonText}>Calculate</Text>
        </TouchableOpacity>

        {total && (
          <View style={styles.resultBox}>
            <Text style={styles.resultText}>Total Amount:</Text>
            <Text style={styles.total}>₦ {total}</Text>
          </View>
        )}
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          © 2026 Universal Relis Resources (URR)
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f2027",
  },
  header: {
    alignItems: "center",
    paddingTop: 80,
    paddingBottom: 30,
  },
  logo: {
    fontSize: 45,
    fontWeight: "bold",
    color: "#00d4ff",
  },
  title: {
    fontSize: 22,
    color: "#fff",
    marginTop: 10,
  },
  card: {
    backgroundColor: "#203a43",
    margin: 20,
    padding: 20,
    borderRadius: 15,
  },
  label: {
    color: "#fff",
    marginTop: 15,
    marginBottom: 5,
  },
  input: {
    backgroundColor: "#2c5364",
    padding: 12,
    borderRadius: 10,
    color: "#fff",
  },
  button: {
    backgroundColor: "#00d4ff",
    padding: 15,
    borderRadius: 12,
    marginTop: 25,
    alignItems: "center",
  },
  buttonText: {
    fontWeight: "bold",
    color: "#000",
  },
  resultBox: {
    marginTop: 25,
    alignItems: "center",
  },
  resultText: {
    color: "#ccc",
    fontSize: 16,
  },
  total: {
    fontSize: 28,
    color: "#00ffcc",
    fontWeight: "bold",
    marginTop: 5,
  },
  footer: {
    alignItems: "center",
    marginTop: 20,
    marginBottom: 30,
  },
  footerText: {
    color: "#888",
  },
});