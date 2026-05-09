import React, { useState } from 'react';
import { StyleSheet, Text, View, Image, FlatList, TextInput, Button, Alert, Platform, TouchableOpacity } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

// Εισαγωγές για την πλοήγηση
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const RESTAURANTS_DATA = [
  { 
    id: '1', name: 'Το Καλό Στέκι', rating: '4.8', cuisine: 'Ελληνικ', 
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=500',
    description: 'Παραδοσιακές γεύσεις φτιαγμένες με μεράκι.'
  },
  { 
    id: '2', name: 'Sushi Bar', rating: '4.5', cuisine: 'Ιαπωνική', 
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=500',
    description: 'Φρέσκο σούσι και αυθεντικές ασιατικές επιλογές.'
  },
  { 
    id: '3', name: 'Bella Pizza', rating: '4.2', cuisine: 'Ιταλική', 
    image: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=500',
    description: 'Αυθεντική ναπολιτάνικη πίτσα ψημένη στον ξυλόφουρνο.'
  },
];

// ==========================================
// ΟΘΟΝΗ 1: Αρχική (Λίστα & Αναζήτηση)
// ==========================================
function HomeScreen({ navigation }) {
  const [searchText, setSearchText] = useState('');

  const filteredRestaurants = RESTAURANTS_DATA.filter(restaurant => 
    restaurant.name.toLowerCase().includes(searchText.toLowerCase())
  );

  const renderItem = ({ item }) => (
    // Χρησιμοποιούμε TouchableOpacity για να "ακούμε" το πάτημα στην κάρτα
    <TouchableOpacity 
      style={styles.card}
      activeOpacity={0.8}
      onPress={() => {
        // Πλοήγηση στην Οθόνη Details και μεταφορά όλων των δεδομένων του εστιατορίου
        navigation.navigate('Details', { restaurant: item });
      }}
    >
      <Image source={{ uri: item.image }} style={styles.cardImage} />
      <View style={styles.cardBody}>
        <Text style={styles.restaurantTitle}>{item.name}</Text>
        <View style={styles.infoRow}>
          <View style={styles.badge}>
            <Text style={styles.infoText}>⭐ {item.rating}</Text>
          </View>
          <Text style={styles.infoText}>🍳 {item.cuisine}</Text>
        </View>
        <Text style={styles.linkText}>Δείτε περισσότερα &gt;</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <TextInput 
        style={styles.searchInput} 
        placeholder="Αναζήτηση Εστιατορίου..." 
        value={searchText}
        onChangeText={setSearchText}
      />
      <FlatList
        data={filteredRestaurants} 
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <Text style={styles.emptyMessage}>Δεν βρέθηκαν εστιατόρια.</Text>
        }
      />
    </View>
  );
}

// ==========================================
// ΟΘΟΝΗ 2: Λεπτομέρειες Εστιατορίου
// ==========================================
function DetailsScreen({ route }) {
  // Λαμβάνουμε τα δεδομένα (parameters) που στείλαμε από την HomeScreen
  const { restaurant } = route.params;

  const handleReservation = () => {
    if (Platform.OS === 'web') {
      alert(`Επιτυχία: Η κράτησή σας στο "${restaurant.name}" ολοκληρώθηκε!`);
    } else {
      Alert.alert('Επιτυχία', `Η κράτησή σας στο "${restaurant.name}" ολοκληρώθηκε!`);
    }
  };

  return (
    <View style={styles.detailsContainer}>
      <Image source={{ uri: restaurant.image }} style={styles.detailsImage} />
      
      <View style={styles.detailsBody}>
        <Text style={styles.detailsTitle}>{restaurant.name}</Text>
        
        <View style={styles.infoRow}>
          <Text style={styles.detailsInfoText}>Βαθμολογία: ⭐ {restaurant.rating} / 5</Text>
          <Text style={styles.detailsInfoText}>Κουζίνα: 🍳 {restaurant.cuisine}</Text>
        </View>
        
        <Text style={styles.detailsDescription}>{restaurant.description}</Text>
        
        <View style={styles.buttonWrapper}>
          <Button 
            title="Ολοκληρωση Κρατησης" 
            onPress={handleReservation} 
            color="#1a73e8"
          />
        </View>
      </View>
    </View>
  );
}

// ==========================================
// ΚΕΝΤΡΙΚΟΣ NAVIGATOR (App)
// ==========================================
const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      {/* Το NavigationContainer περιβάλλει όλη τη δομή πλοήγησης */}
      <NavigationContainer>
        <Stack.Navigator 
          initialRouteName="Home"
          // Κοινές ρυθμίσεις για τον header όλων των οθονών
          screenOptions={{
            headerStyle: { backgroundColor: '#1a73e8' },
            headerTintColor: '#fff',
            headerTitleStyle: { fontWeight: 'bold' },
          }}
        >
          {/* Δήλωση των Οθονών */}
          <Stack.Screen 
            name="Home" 
            component={HomeScreen} 
            options={{ title: 'Ανακάλυψε Εστιατόρια' }} 
          />
          <Stack.Screen 
            name="Details" 
            component={DetailsScreen} 
            // Δυναμικός τίτλος οθόνης με βάση την παράμετρο που περάσαμε!
            options={({ route }) => ({ title: route.params.restaurant.name })} 
          />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

// ==========================================
// STYLES
// ==========================================
const styles = StyleSheet.create({
  // Στυλ Αρχικής Οθόνης
  container: { flex: 1, backgroundColor: '#f8f9fa', paddingHorizontal: 15, paddingTop: 15 },
  searchInput: { width: '100%', height: 45, borderColor: '#dadce0', borderWidth: 1, borderRadius: 8, paddingHorizontal: 15, marginBottom: 15, backgroundColor: '#fff', fontSize: 16 },
  listContent: { paddingBottom: 20 },
  card: { backgroundColor: '#fff', borderRadius: 15, overflow: 'hidden', marginBottom: 20, elevation: 3, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4 },
  cardImage: { width: '100%', height: 160 },
  cardBody: { padding: 15 },
  restaurantTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 8, color: '#202124' },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  infoText: { fontSize: 14, color: '#5f6368', fontWeight: '500' },
  badge: { backgroundColor: '#e8f0fe', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 5 },
  linkText: { color: '#1a73e8', fontWeight: 'bold', marginTop: 5, textAlign: 'right' },
  emptyMessage: { textAlign: 'center', marginTop: 50, fontSize: 16, color: '#999' },
  
  // Στυλ Οθόνης Λεπτομερειών
  detailsContainer: { flex: 1, backgroundColor: '#fff' },
  detailsImage: { width: '100%', height: 250 },
  detailsBody: { padding: 20 },
  detailsTitle: { fontSize: 26, fontWeight: 'bold', marginBottom: 15, color: '#202124' },
  detailsInfoText: { fontSize: 16, color: '#3c4043', marginBottom: 10, fontWeight: '500' },
  detailsDescription: { fontSize: 16, color: '#5f6368', lineHeight: 24, marginTop: 15, marginBottom: 30 },
  buttonWrapper: { borderRadius: 8, overflow: 'hidden' }
});