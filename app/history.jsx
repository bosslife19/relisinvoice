import React, { useState, useCallback } from "react";
import { 
  View, 
  Text, 
  StyleSheet, 
  FlatList, 
  TouchableOpacity, 
  SafeAreaView, 
  Alert,
  ActivityIndicator 
} from "react-native";
import { Stack, useFocusEffect } from "expo-router";
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function HistoryScreen() {
  const [history, setHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // useFocusEffect triggers every time the user navigates to this tab
  useFocusEffect(
    useCallback(() => {
      loadHistory();
    }, [])
  );

  const loadHistory = async () => {
    try {
      setIsLoading(true);
      const savedData = await AsyncStorage.getItem('invoice_history');
      if (savedData) {
        setHistory(JSON.parse(savedData));
      }
    } catch (error) {
      Alert.alert("Error", "Could not load invoice history.");
    } finally {
      setIsLoading(false);
    }
  };

  const deleteInvoice = (id) => {
    Alert.alert(
      "Confirm Deletion",
      "Are you sure you want to remove this record?",
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "Delete", 
          style: "destructive", 
          onPress: async () => {
            try {
              const updatedHistory = history.filter(item => item.id !== id);
              setHistory(updatedHistory);
              await AsyncStorage.setItem('invoice_history', JSON.stringify(updatedHistory));
            } catch (e) {
              Alert.alert("Error", "Failed to delete item.");
            }
          } 
        }
      ]
    );
  };

  const renderHistoryItem = ({ item }) => (
    <View style={styles.historyCard}>
      <View style={styles.cardLeft}>
        <Text style={styles.clientName}>{item.client}</Text>
        <Text style={styles.dateText}>{item.date}</Text>
        <Text style={styles.itemCountText}>{item.items?.length || 0} items</Text>
      </View>
      <View style={styles.cardRight}>
        <Text style={styles.amountText}>₦{item.total.toLocaleString()}</Text>
        <TouchableOpacity 
          onPress={() => deleteInvoice(item.id)}
          style={styles.deleteButton}
        >
          <Text style={styles.deleteText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ 
        title: "Invoice History",
        headerShadowVisible: false,
      }} />
      
      <View style={styles.content}>
        <View style={styles.headerRow}>
          <Text style={styles.title}>Recent Records</Text>
          {history.length > 0 && (
            <Text style={styles.countBadge}>{history.length}</Text>
          )}
        </View>

        {isLoading ? (
          <ActivityIndicator color="#10b981" style={{ marginTop: 50 }} />
        ) : (
          <FlatList
            data={history}
            keyExtractor={(item) => item.id}
            renderItem={renderHistoryItem}
            contentContainerStyle={styles.listContainer}
            ListEmptyComponent={
              <View style={styles.emptyContainer}>
                <Text style={styles.emptyText}>No records found</Text>
                <Text style={styles.emptySubText}>New invoices will appear here once saved.</Text>
              </View>
            }
          />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0f172a" },
  content: { flex: 1, padding: 20 },
  headerRow: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    marginBottom: 20, 
    justifyContent: 'space-between' 
  },
  title: { color: "#f8fafc", fontSize: 22, fontWeight: "800" },
  countBadge: { 
    backgroundColor: "#1e293b", 
    color: "#10b981", 
    paddingHorizontal: 12, 
    paddingVertical: 4, 
    borderRadius: 20, 
    fontSize: 12, 
    fontWeight: "bold",
    borderWidth: 1,
    borderColor: "#334155"
  },
  listContainer: { paddingBottom: 40 },
  historyCard: { 
    backgroundColor: "#1e293b", 
    padding: 18, 
    borderRadius: 16, 
    flexDirection: "row", 
    justifyContent: "space-between", 
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#334155"
  },
  clientName: { color: "#f8fafc", fontSize: 17, fontWeight: "600" },
  dateText: { color: "#64748b", fontSize: 13, marginTop: 4 },
  itemCountText: { color: "#10b981", fontSize: 11, fontWeight: '700', marginTop: 4, textTransform: 'uppercase' },
  amountText: { color: "#f8fafc", fontSize: 18, fontWeight: "700", textAlign: "right" },
  deleteButton: { marginTop: 10, alignSelf: 'flex-end' },
  deleteText: { color: "#ef4444", fontSize: 12, fontWeight: "600" },
  emptyContainer: { alignItems: 'center', marginTop: 60 },
  emptyText: { color: "#f8fafc", fontSize: 18, fontWeight: "600" },
  emptySubText: { color: "#64748b", fontSize: 14, marginTop: 8, textAlign: 'center' }
});