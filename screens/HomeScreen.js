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
  Image,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const HomeScreen = ({ navigation }) => {
  const [selectedCity, setSelectedCity] = useState('Delhi');
  const [selectedTab, setSelectedTab] = useState('Trending');
  const [searchQuery, setSearchQuery] = useState('');

  const cities = ['Delhi (NCR Region)', 'Chandigarh (The City Beautiful)'];
  const tabs = ['Trending', 'New Arrivals', 'Nearby Shops'];
  
  const recentSearches = ['Oversized Hoodies', 'Sneakers Delhi'];
  
  const shopsInDelhi = [
    {
      id: '1',
      name: 'Urban Threads',
      location: 'Chandni Chowk',
      distance: '1.2 km away',
      badge: 'Fast Delivery',
      followers: '15.2k followers',
      avatar: 'https://picsum.photos/seed/urban/40/40',
    },
    {
      id: '2',
      name: 'Luxe Wear',
      location: 'Hauz Khas',
      distance: '4.5 km away',
      badge: 'Top Rated',
      followers: '8.9k followers',
      avatar: 'https://picsum.photos/seed/luxe/40/40',
    },
  ];
  
  const popularCategories = [
    { id: '1', name: 'Streetwear' },
    { id: '2', name: 'Accessories' },
  ];
  
  const trendingReels = [
    {
      id: '1',
      title: 'Cargo Pant Style',
      shop: 'Urban Threads',
      price: '₹1,299',
      plays: '12.4k',
    },
    {
      id: '2',
      title: 'Linen Summer Shirt',
      shop: 'Luxe Wear',
      price: '₹899',
      plays: '8.1k',
    },
  ];

  const featuredShops = [
    {
      id: '1',
      name: 'Moda India',
      location: 'Connaught Place',
    },
    {
      id: '2',
      name: 'The Attic',
      location: 'Hauz Khas',
    },
    {
      id: '3',
      name: 'Dapper L',
      location: 'Khan Market',
    },
  ];

  const renderTrendingReel = ({ item }) => (
    <View style={styles.reelCard}>
      <View style={styles.reelPreview}>
        <Ionicons name="play-circle" size={40} color="white" />
        <Text style={styles.playCount}>{item.plays}</Text>
      </View>
      <Text style={styles.reelTitle}>{item.title}</Text>
      <Text style={styles.reelShop}>{item.shop}</Text>
      <Text style={styles.reelPrice}>{item.price}</Text>
    </View>
  );

  const renderFeaturedShop = ({ item }) => (
    <View style={styles.shopCard}>
      <View style={styles.shopAvatar} />
      <Text style={styles.shopName}>{item.name}</Text>
      <Text style={styles.shopLocation}>{item.location}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.logo}>E-Kom</Text>
        <TouchableOpacity 
          style={styles.citySelector}
          onPress={() => setSelectedCity(selectedCity === 'Delhi (NCR Region)' ? 'Chandigarh (The City Beautiful)' : 'Delhi (NCR Region)')}
        >
          <Text style={styles.cityText}>{selectedCity.includes('Delhi') ? 'Delhi' : 'Chandigarh'}</Text>
          <Ionicons name="chevron-down" size={16} color="black" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {/* City Selection */}
        <View style={styles.citySection}>
          <Text style={styles.cityQuestion}>Where are you shopping from?</Text>
          <View style={styles.cityOptions}>
            {cities.map((city) => (
              <TouchableOpacity
                key={city}
                style={[
                  styles.cityOption,
                  selectedCity === city && styles.cityOptionSelected,
                ]}
                onPress={() => setSelectedCity(city)}
              >
                <Text
                  style={[
                    styles.cityOptionText,
                    selectedCity === city && styles.cityOptionTextSelected,
                  ]}
                >
                  {city}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color="#666" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search for products or shops..."
            placeholderTextColor="#999"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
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
          <View style={styles.shopsHeader}>
            <Text style={styles.shopsTitle}>SHOPS IN DELHI</Text>
            <TouchableOpacity>
              <Text style={styles.viewMapText}>View Map</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.shopsList}>
            {shopsInDelhi.map((shop) => (
              <TouchableOpacity 
                key={shop.id} 
                style={styles.shopCard}
                onPress={() => navigation.navigate('ShopProfile', { shop })}
              >
                <View style={styles.shopAvatar}>
                  <Image source={{ uri: shop.avatar }} style={styles.avatarImage} />
                </View>
                <View style={styles.shopInfo}>
                  <Text style={styles.shopName}>{shop.name}</Text>
                  <Text style={styles.shopLocation}>{shop.location}</Text>
                  <View style={styles.shopMeta}>
                    <Text style={styles.shopDistance}>{shop.distance}</Text>
                    <View style={styles.shopBadge}>
                      <Text style={styles.badgeText}>{shop.badge}</Text>
                    </View>
                  </View>
                  <Text style={styles.shopFollowers}>{shop.followers}</Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color="#666" />
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Popular Categories */}
        <View style={styles.categoriesSection}>
          <Text style={styles.categoriesTitle}>POPULAR CATEGORIES</Text>
          <View style={styles.categoriesList}>
            {popularCategories.map((category) => (
              <TouchableOpacity key={category.id} style={styles.categoryCard}>
                <Text style={styles.categoryName}>{category.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Tabs */}
        <View style={styles.tabsContainer}>
          {tabs.map((tab) => (
            <TouchableOpacity
              key={tab}
              style={[
                styles.tab,
                selectedTab === tab && styles.tabSelected,
              ]}
              onPress={() => setSelectedTab(tab)}
            >
              <Text
                style={[
                  styles.tabText,
                  selectedTab === tab && styles.tabTextSelected,
                ]}
              >
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Trending Content */}
        {selectedTab === 'Trending' && (
          <View style={styles.trendingSection}>
            <Text style={styles.sectionTitle}>Trending Reel Preview</Text>
            <FlatList
              data={trendingReels}
              renderItem={renderTrendingReel}
              keyExtractor={(item) => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.reelsList}
            />
          </View>
        )}

        {/* Featured Shops */}
        <View style={styles.featuredSection}>
          <View style={styles.featuredHeader}>
            <Text style={styles.sectionTitle}>Featured Shops in Delhi</Text>
            <TouchableOpacity>
              <Text style={styles.viewAll}>View All</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            data={featuredShops}
            renderItem={renderFeaturedShop}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.shopsList}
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
  citySection: {
    marginTop: 20,
    marginBottom: 20,
  },
  cityQuestion: {
    fontSize: 16,
    fontWeight: '600',
    color: 'black',
    marginBottom: 15,
  },
  cityOptions: {
    gap: 10,
  },
  cityOption: {
    padding: 15,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
  },
  cityOptionSelected: {
    borderColor: 'black',
    backgroundColor: '#f8f8f8',
  },
  cityOptionText: {
    fontSize: 14,
    color: '#333',
  },
  cityOptionTextSelected: {
    color: 'black',
    fontWeight: '600',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 12,
    marginBottom: 20,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 14,
    color: '#333',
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
  tabsContainer: {
    flexDirection: 'row',
    marginBottom: 20,
    gap: 5,
  },
  tab: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: '#f5f5f5',
  },
  tabSelected: {
    backgroundColor: 'black',
  },
  tabText: {
    fontSize: 14,
    color: '#666',
  },
  tabTextSelected: {
    color: 'white',
    fontWeight: '600',
  },
  trendingSection: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: 'black',
    marginBottom: 15,
  },
  reelsList: {
    gap: 15,
  },
  reelCard: {
    width: 150,
  },
  reelPreview: {
    width: 150,
    height: 200,
    backgroundColor: '#333',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  playCount: {
    color: 'white',
    fontSize: 12,
    marginTop: 5,
  },
  reelTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: 'black',
    marginBottom: 2,
  },
  reelShop: {
    fontSize: 12,
    color: '#666',
    marginBottom: 2,
  },
  reelPrice: {
    fontSize: 14,
    fontWeight: '600',
    color: 'black',
  },
  featuredSection: {
    marginBottom: 30,
  },
  featuredHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  viewAll: {
    fontSize: 14,
    color: '#007AFF',
  },
  shopsList: {
    gap: 15,
  },
  shopCard: {
    alignItems: 'center',
    width: 100,
  },
  shopAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#ddd',
    marginBottom: 8,
  },
  shopName: {
    fontSize: 12,
    fontWeight: '600',
    color: 'black',
    textAlign: 'center',
    marginBottom: 2,
  },
  shopLocation: {
    fontSize: 10,
    color: '#666',
    textAlign: 'center',
  },
  // New sections styles
  shopsSection: {
    marginBottom: 25,
  },
  shopsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  shopsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  viewMapText: {
    fontSize: 14,
    color: '#007AFF',
    fontWeight: '500',
  },
  shopsList: {
    gap: 15,
  },
  shopCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#f0f0f0',
    marginBottom: 10,
  },
  shopAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#f0f0f0',
    marginRight: 15,
    overflow: 'hidden',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
    borderRadius: 25,
  },
  shopInfo: {
    flex: 1,
  },
  shopName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 2,
  },
  shopLocation: {
    fontSize: 12,
    color: '#666',
    marginBottom: 5,
  },
  shopMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 3,
  },
  shopDistance: {
    fontSize: 11,
    color: '#666',
  },
  shopBadge: {
    backgroundColor: '#e8f5e8',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  badgeText: {
    fontSize: 10,
    color: '#4caf50',
    fontWeight: '600',
  },
  shopFollowers: {
    fontSize: 11,
    color: '#666',
  },
  categoriesSection: {
    marginBottom: 25,
  },
  categoriesTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 15,
  },
  categoriesList: {
    flexDirection: 'row',
    gap: 15,
  },
  categoryCard: {
    backgroundColor: '#f5f5f5',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    minWidth: 100,
    alignItems: 'center',
  },
  categoryName: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
  },
});

export default HomeScreen;
