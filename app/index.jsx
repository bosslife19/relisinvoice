import React, { useState } from "react";
import { 
  View, Text, StyleSheet, TextInput, TouchableOpacity, 
  Alert, ScrollView, KeyboardAvoidingView, Platform 
} from "react-native";
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function InvoiceScreen() {
  const [client, setClient] = useState("");
  const [itemName, setItemName] = useState("");
  const [price, setPrice] = useState("");
  const [qty, setQty] = useState("");
  const [taxRate, setTaxRate] = useState("7.5");
  const [items, setItems] = useState([]);

  const addItem = () => {
    if (!itemName || !price || !qty) return Alert.alert("Required", "Please fill all fields");
    setItems([...items, { id: Date.now().toString(), name: itemName, price: parseFloat(price), qty: parseInt(qty) }]);
    setItemName(""); setPrice(""); setQty("");
  };

  const calculateSubtotal = () => items.reduce((acc, item) => acc + (item.price * item.qty), 0);
  const subtotal = calculateSubtotal();
  const taxAmount = (subtotal * parseFloat(taxRate || 0)) / 100;
  const total = subtotal + taxAmount;

  // --- NEW: SAVE TO ASYNC STORAGE ---
  const saveInvoice = async () => {
    if (items.length === 0 || !client) {
      return Alert.alert("Missing Data", "Add a client name and at least one item to save.");
    }

    const newInvoice = {
      id: `INV-${Date.now()}`, // Unique ID for deletion/lookup
      client,
      subtotal,
      taxRate,
      total,
      date: new Date().toLocaleDateString(),
      items: items, 
    };

    try {
      // 1. Get existing history
      const existingHistory = await AsyncStorage.getItem('invoice_history');
      const history = existingHistory ? JSON.parse(existingHistory) : [];
      
      // 2. Add new invoice to the top
      const updatedHistory = [newInvoice, ...history];
      
      // 3. Save back to storage
      await AsyncStorage.setItem('invoice_history', JSON.stringify(updatedHistory));
      
      Alert.alert("Success", "Invoice saved to records.");
      
      // 4. Clear Form
      setItems([]);
      setClient("");
    } catch (error) {
      Alert.alert("System Error", "Could not save invoice to device storage.");
    }
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={styles.container}>
      <ScrollView contentContainerStyle={{ paddingBottom: 40, paddingHorizontal: 20, paddingTop: 20 }}>
        
        <Text style={styles.sectionLabel}>Client Details</Text>
        <TextInput 
          style={styles.input} 
          placeholder="Client Name" 
          placeholderTextColor="#64748b"
          value={client} 
          onChangeText={setClient} 
        />

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Add Line Item</Text>
          <TextInput 
            style={styles.darkInput} 
            placeholder="Item Description" 
            placeholderTextColor="#64748b"
            value={itemName} 
            onChangeText={setItemName} 
          />
          <View style={styles.row}>
            <TextInput 
              style={[styles.darkInput, { flex: 2, marginRight: 10 }]} 
              placeholder="Price (₦)" 
              keyboardType="numeric"
              value={price} 
              onChangeText={setPrice} 
            />
            <TextInput 
              style={[styles.darkInput, { flex: 1 }]} 
              placeholder="Qty" 
              keyboardType="numeric"
              value={qty} 
              onChangeText={setQty} 
            />
          </View>
          <TouchableOpacity style={styles.addButton} onPress={addItem}>
            <Text style={styles.buttonText}>Add to List</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionLabel}>Current Invoice Items</Text>
        {items.map((item) => (
          <View key={item.id} style={styles.itemRow}>
            <View>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.itemSub}>{item.qty} units × ₦{item.price.toLocaleString()}</Text>
            </View>
            <Text style={styles.itemTotal}>₦{(item.price * item.qty).toLocaleString()}</Text>
          </View>
        ))}

        <View style={styles.summaryCard}>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Subtotal</Text>
            <Text style={styles.summaryValue}>₦{subtotal.toLocaleString()}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Tax ({taxRate}%)</Text>
            <TextInput 
               style={styles.taxInput} 
               value={taxRate} 
               onChangeText={setTaxRate} 
               keyboardType="numeric"
            />
          </View>
          <View style={styles.divider} />
          <View style={styles.summaryRow}>
            <Text style={styles.grandTotalLabel}>Grand Total</Text>
            <Text style={styles.grandTotalValue}>₦{total.toLocaleString()}</Text>
          </View>

          {/* SAVE BUTTON */}
          <TouchableOpacity style={styles.finalizeButton} onPress={saveInvoice}>
            <Text style={styles.finalizeButtonText}>FINALIZE & SAVE</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0f172a" },
  sectionLabel: { color: "#94a3b8", fontSize: 11, fontWeight: '800', textTransform: 'uppercase', marginBottom: 10, letterSpacing: 1.5 },
  input: { backgroundColor: "#1e293b", color: "#f8fafc", padding: 15, borderRadius: 12, marginBottom: 20, borderWidth: 1, borderColor: "#334155" },
  card: { backgroundColor: "#1e293b", padding: 20, borderRadius: 16, marginBottom: 25, borderLeftWidth: 4, borderLeftColor: "#10b981" },
  cardTitle: { color: "#f8fafc", fontWeight: '700', marginBottom: 15 },
  darkInput: { backgroundColor: "#0f172a", color: "#f8fafc", padding: 12, borderRadius: 8, marginBottom: 10 },
  row: { flexDirection: 'row' },
  addButton: { backgroundColor: "#10b981", padding: 15, borderRadius: 10, alignItems: 'center', marginTop: 5 },
  buttonText: { color: "#0f172a", fontWeight: '800' },
  itemRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: "#1e293b" },
  itemName: { color: "#f8fafc", fontWeight: '600' },
  itemSub: { color: "#64748b", fontSize: 12 },
  itemTotal: { color: "#f8fafc", fontWeight: '700' },
  summaryCard: { marginTop: 30, backgroundColor: "#1e293b", padding: 20, borderRadius: 20, borderWidth: 1, borderColor: '#334155' },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  summaryLabel: { color: "#94a3b8" },
  summaryValue: { color: "#f8fafc", fontWeight: '600' },
  taxInput: { color: "#10b981", fontWeight: 'bold', textAlign: 'right', width: 50, borderBottomWidth: 1, borderBottomColor: '#10b981' },
  divider: { height: 1, backgroundColor: "#334155", marginVertical: 15 },
  grandTotalLabel: { color: "#f8fafc", fontSize: 18, fontWeight: '800' },
  grandTotalValue: { color: "#10b981", fontSize: 22, fontWeight: '900' },
  finalizeButton: { backgroundColor: '#f8fafc', padding: 18, borderRadius: 12, marginTop: 25, alignItems: 'center' },
  finalizeButtonText: { color: '#0f172a', fontWeight: '900', letterSpacing: 1 },
});