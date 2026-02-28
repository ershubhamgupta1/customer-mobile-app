import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ScrollView,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const ReelsScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {/* Video Content Section */}
        <View style={styles.videoSection}>
          <View style={styles.videoContainer}>
            <View style={styles.videoPlaceholder}>
              <Ionicons name="play" size={60} color="white" />
            </View>
            
            {/* Video Interaction Buttons */}
            <View style={styles.videoActions}>
              <TouchableOpacity style={styles.actionButton}>
                <Ionicons name="heart-outline" size={24} color="white" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionButton}>
                <Ionicons name="share-outline" size={24} color="white" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionButton}>
                <Ionicons name="cart-outline" size={24} color="white" />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Product Information */}
        <View style={styles.productSection}>
          <Text style={styles.brandName}>Luxe Attire</Text>
          <Text style={styles.productName}>Premium Silk Summer Collection</Text>
          
          <View style={styles.priceContainer}>
            <Text style={styles.currentPrice}>₹2,499</Text>
            <Text style={styles.originalPrice}>₹4,999</Text>
            <View style={styles.discountBadge}>
              <Text style={styles.discountText}>50% OFF</Text>
            </View>
          </View>

          <TouchableOpacity style={styles.buyButton}>
            <Text style={styles.buyButtonText}>Buy Now</Text>
          </TouchableOpacity>
        </View>

        {/* Trust Meter */}
        <View style={styles.trustSection}>
          <Text style={styles.trustTitle}>TRUST METER</Text>
          <View style={styles.trustContent}>
            <Ionicons name="checkmark-circle" size={16} color="#4CAF50" />
            <Text style={styles.trustText}>Verified GST & Physical Store</Text>
          </View>
        </View>

        {/* Categories */}
        <View style={styles.categoriesSection}>
          <Text style={styles.categoriesTitle}>Explore Categories</Text>
          <View style={styles.categoriesGrid}>
            <TouchableOpacity style={styles.categoryItem}>
              <View style={styles.categoryIcon}>
                <Ionicons name="shirt-outline" size={24} color="black" />
              </View>
              <Text style={styles.categoryName}>Fashion</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.categoryItem}>
              <View style={styles.categoryIcon}>
                <Ionicons name="phone-portrait-outline" size={24} color="black" />
              </View>
              <Text style={styles.categoryName}>Gadgets</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.categoryItem}>
              <View style={styles.categoryIcon}>
                <Ionicons name="home-outline" size={24} color="black" />
              </View>
              <Text style={styles.categoryName}>Decor</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.categoryItem}>
              <View style={styles.categoryIcon}>
                <Ionicons name="sparkles-outline" size={24} color="black" />
              </View>
              <Text style={styles.categoryName}>Beauty</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Login Prompt */}
        <View style={styles.loginSection}>
          <Text style={styles.loginTitle}>Unlock Full Access</Text>
          <Text style={styles.loginSubtitle}>
            Login / Sign Up to view business profiles, save wishlists and place orders
          </Text>
          <TouchableOpacity 
            style={styles.loginButton}
            onPress={() => navigation.navigate('Login')}
          >
            <Text style={styles.loginButtonText}>Login / Sign Up</Text>
          </TouchableOpacity>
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
  scrollContainer: {
    flexGrow: 1,
    paddingBottom: 20,
  },
  videoSection: {
    marginBottom: 20,
  },
  videoContainer: {
    position: 'relative',
  },
  videoPlaceholder: {
    height: 300,
    backgroundColor: '#333',
    alignItems: 'center',
    justifyContent: 'center',
  },
  videoActions: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    gap: 20,
  },
  actionButton: {
    width: 50,
    height: 50,
    backgroundColor: 'rgba(0,0,0,0.3)',
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
  },
  productSection: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  brandName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'black',
    marginBottom: 5,
  },
  productName: {
    fontSize: 14,
    color: '#666',
    marginBottom: 15,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  currentPrice: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'black',
    marginRight: 10,
  },
  originalPrice: {
    fontSize: 16,
    color: '#999',
    textDecorationLine: 'line-through',
    marginRight: 10,
  },
  discountBadge: {
    backgroundColor: '#FF4444',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  discountText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
  buyButton: {
    backgroundColor: 'black',
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  buyButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  trustSection: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#f8f8f8',
    marginBottom: 20,
  },
  trustTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#666',
    marginBottom: 10,
  },
  trustContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  trustText: {
    marginLeft: 8,
    fontSize: 14,
    color: '#333',
  },
  categoriesSection: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  categoriesTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: 'black',
    marginBottom: 15,
  },
  categoriesGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  categoryItem: {
    alignItems: 'center',
    width: '22%',
  },
  categoryIcon: {
    width: 50,
    height: 50,
    backgroundColor: '#f5f5f5',
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  categoryName: {
    fontSize: 12,
    color: '#333',
    textAlign: 'center',
  },
  loginSection: {
    paddingHorizontal: 20,
    alignItems: 'center',
    paddingVertical: 30,
  },
  loginTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: 'black',
    marginBottom: 10,
  },
  loginSubtitle: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 20,
  },
  loginButton: {
    backgroundColor: 'black',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 8,
  },
  loginButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
});

export default ReelsScreen;
