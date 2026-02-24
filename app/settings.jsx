import React, { useState, useEffect } from "react";
import { 
  View, 
  Text, 
  StyleSheet, 
  Switch, 
  TouchableOpacity, 
  TextInput, 
  ScrollView, 
  Alert,
  ActivityIndicator
} from "react-native";
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function SettingsScreen() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [businessName, setBusinessName] = useState("Universal Relis Resources");
  const [isLoading, setIsLoading] = useState(true);

  // Load settings on mount
  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const savedName = await AsyncStorage.getItem('business_name');
      if (savedName) setBusinessName(savedName);
    } catch (e) {
      console.error("Failed to load settings");
    } finally {
      setIsLoading(false);
    }
  };

  const handleNameChange = async (name) => {
    setBusinessName(name);
    try {
      await AsyncStorage.setItem('business_name', name);
    } catch (e) {
      // Silent fail or toast notification
    }
  };

  const clearAllHistory = () => {
    Alert.alert(
      "Reset Data",
      "This will permanently delete ALL saved invoices. This action cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "Delete Everything", 
          style: "destructive", 
          onPress: async () => {
            try {
              await AsyncStorage.removeItem('invoice_history');
              Alert.alert("Success", "All records have been cleared.");
            } catch (e) {
              Alert.alert("Error", "Failed to clear history.");
            }
          } 
        }
      ]
    );
  };

  if (isLoading) {
    return (
      <View style={[styles.container, { justifyContent: 'center' }]}>
        <ActivityIndicator color="#10b981" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {/* Profile Header */}
      <View style={styles.header}>
        <View style={styles.profileCircle}>
          <Text style={styles.profileInitial}>
            {businessName.charAt(0).toUpperCase()}
          </Text>
        </View>
        <Text style={styles.businessTitle}>{businessName}</Text>
        <Text style={styles.businessSub}>Business Profile</Text>
      </View>

      {/* Business Info Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Business Info</Text>
        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>Display Name</Text>
          <TextInput 
            style={styles.settingInput} 
            value={businessName} 
            onChangeText={handleNameChange}
            placeholder="Enter Company Name"
            placeholderTextColor="#64748b"
          />
        </View>
      </View>

      {/* App Preferences Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>App Preferences</Text>
        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>Dark Mode (Auto)</Text>
          <Switch 
            value={isDarkMode} 
            onValueChange={setIsDarkMode}
            trackColor={{ false: "#334155", true: "#10b981" }}
            thumbColor={isDarkMode ? "#f8fafc" : "#94a3b8"}
          />
        </View>
        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>Currency</Text>
          <Text style={styles.settingValue}>NGN (₦)</Text>
        </View>
      </View>

      {/* Danger Zone */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: '#ef4444' }]}>Data Management</Text>
        <TouchableOpacity style={styles.dangerButton} onPress={clearAllHistory}>
          <Text style={styles.dangerText}>Clear All Invoice History</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Version 1.0.2 Production</Text>
        <Text style={styles.footerText}>© 2026 Universal Relis Resources</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0f172a" },
  header: { alignItems: "center", paddingVertical: 40, backgroundColor: "#1e293b", borderBottomWidth: 1, borderBottomColor: "#334155" },
  profileCircle: { width: 80, height: 80, borderRadius: 40, backgroundColor: "#10b981", justifyContent: "center", alignItems: "center", marginBottom: 15, elevation: 5, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 4 },
  profileInitial: { fontSize: 32, fontWeight: "900", color: "#0f172a" },
  businessTitle: { color: "#f8fafc", fontSize: 22, fontWeight: "700", textAlign: 'center', paddingHorizontal: 20 },
  businessSub: { color: "#64748b", fontSize: 14, marginTop: 4 },
  section: { marginTop: 30, paddingHorizontal: 20 },
  sectionTitle: { color: "#10b981", fontSize: 11, fontWeight: "900", textTransform: "uppercase", marginBottom: 12, letterSpacing: 1.5 },
  settingRow: { 
    flexDirection: "row", 
    justifyContent: "space-between", 
    alignItems: "center", 
    backgroundColor: "#1e293b", 
    padding: 16, 
    borderRadius: 14, 
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#334155"
  },
  settingLabel: { color: "#f8fafc", fontSize: 15, fontWeight: '500' },
  settingValue: { color: "#64748b", fontWeight: '600' },
  settingInput: { color: "#10b981", fontWeight: "600", textAlign: "right", flex: 1, marginLeft: 20 },
  dangerButton: { padding: 16, borderRadius: 14, borderWidth: 1, borderColor: "#ef4444", alignItems: "center", backgroundColor: 'rgba(239, 68, 68, 0.05)' },
  dangerText: { color: "#ef4444", fontWeight: "700" },
  footer: { marginTop: 50, marginBottom: 40, alignItems: 'center' },
  footerText: { color: "#475569", fontSize: 12, marginBottom: 4 }
});