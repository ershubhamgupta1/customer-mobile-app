import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ScrollView,
  FlatList,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const SearchScreen = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('Trending');

  const filters = ['Trending', 'New Arrivals', 'Nearby Shops'];
  
  const recentSearches = ['Oversized Hoodies', 'Nike Dunks', 'Urban Threads'];
  
  const shops = [
    {
      id: '1',
      name: 'Urban Threads',
      location: 'Chandni Chowk',
      distance: '1.2 km away',
      badge: 'Fast Delivery',
      followers: '15.2k followers',
    },
    {
      id: '2',
      name: 'Luxe Wear',
      location: 'Hauz Khas',
      distance: '4.5 km away',
      badge: 'Top Rated',
      followers: '8.0k followers',
    },
  ];

  const categories = [
    { id: '1', name: 'Streetwear' },
    { id: '2', name: 'Accessories' },
  ];

  const renderShop = ({ item }) => (
    <TouchableOpacity 
      style={styles.shopCard}
      onPress={() => navigation.navigate('ShopProfile', { shop: item })}
    >
      <View style={styles.shopInfo}>
        <Text style={styles.shopName}>{item.name}</Text>
        <Text style={styles.shopLocation}>{item.location}</Text>
        <View style={styles.shopMeta}>
          <Text style={styles.shopDistance}>{item.distance}</Text>
          <Text style={styles.shopBadge}>{item.badge}</Text>
        </View>
        <Text style={styles.shopFollowers}>{item.followers}</Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color="#666" />
    </TouchableOpacity>
  );

  const renderCategory = ({ item }) => (
    <TouchableOpacity style={styles.categoryCard}>
      <Text style={styles.categoryName}>{item.name}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.logo}>E-Kom</Text>
        <TouchableOpacity style={styles.citySelector}>
          <Text style={styles.cityText}>Select City</Text>
          <Ionicons name="chevron-down" size={16} color="black" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color="#666" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search products, shops or styles..."
            placeholderTextColor="#999"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* Filter Buttons */}
        <View style={styles.filterContainer}>
          {filters.map((filter) => (
            <TouchableOpacity
              key={filter}
              style={[
                styles.filterButton,
                selectedFilter === filter && styles.filterButtonSelected,
              ]}
              onPress={() => setSelectedFilter(filter)}
            >
              <Text
                style={[
                  styles.filterButtonText,
                  selectedFilter === filter && styles.filterButtonTextSelected,
                ]}
              >
                {filter}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Recently Searched */}
        <View style={styles.recentSection}>
          <View style={styles.recentHeader}>
            <Text style={styles.recentTitle}>RECENTLY SEARCHED</Text>
            <TouchableOpacity>
              <Text style={styles.clearAll}>Clear All</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.recentTags}>
            {recentSearches.map((tag) => (
              <TouchableOpacity key={tag} style={styles.recentTag}>
                <Text style={styles.recentTagText}>{tag}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Shops in Delhi */}
        <View style={styles.shopsSection}>
          <Text style={styles.sectionTitle}>SHOPS IN DELHI</Text>
          <FlatList
            data={shops}
            renderItem={renderShop}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
          />
        </View>

        {/* Popular Categories */}
        <View style={styles.categoriesSection}>
          <Text style={styles.sectionTitle}>POPULAR CATEGORIES</Text>
          <FlatList
            data={categories}
            renderItem={renderCategory}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesList}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight || 0) + 15 : 15,
  },
  logo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'black',
  },
  citySelector: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cityText: {
    fontSize: 14,
    color: 'black',
    marginRight: 4,
  },
  scrollContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 12,
    marginTop: 20,
    marginBottom: 20,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 14,
    color: '#333',
  },
  filterContainer: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 20,
  },
  filterButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: '#f5f5f5',
  },
  filterButtonSelected: {
    backgroundColor: 'black',
  },
  filterButtonText: {
    fontSize: 14,
    color: '#666',
  },
  filterButtonTextSelected: {
    color: 'white',
    fontWeight: '600',
  },
  recentSection: {
    marginBottom: 20,
  },
  recentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  recentTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#666',
  },
  clearAll: {
    fontSize: 12,
    color: '#007AFF',
  },
  recentTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  recentTag: {
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
  },
  recentTagText: {
    fontSize: 12,
    color: '#333',
  },
  shopsSection: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: 'black',
    marginBottom: 15,
  },
  shopCard: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  shopInfo: {
    flex: 1,
  },
  shopName: {
    fontSize: 16,
    fontWeight: '600',
    color: 'black',
    marginBottom: 4,
  },
  shopLocation: {
    fontSize: 14,
    color: '#666',
    marginBottom: 6,
  },
  shopMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 4,
  },
  shopDistance: {
    fontSize: 12,
    color: '#666',
  },
  shopBadge: {
    backgroundColor: '#e8f5e8',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  shopBadgeText: {
    fontSize: 10,
    color: '#4CAF50',
    fontWeight: '600',
  },
  shopFollowers: {
    fontSize: 12,
    color: '#666',
  },
  categoriesSection: {
    marginBottom: 30,
  },
  categoriesList: {
    gap: 15,
  },
  categoryCard: {
    backgroundColor: '#f5f5f5',
    paddingVertical: 15,
    paddingHorizontal: 25,
    borderRadius: 8,
  },
  categoryName: {
    fontSize: 14,
    fontWeight: '600',
    color: 'black',
  },
});

export default SearchScreen;
