import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ScrollView,
  TouchableOpacity,
  Image,
  TextInput,
  Alert,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const CartScreen = () => {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: 'Classic White Shirt',
      price: 29.99,
      originalPrice: 49.99,
      size: 'M',
      color: 'White',
      quantity: 1,
      image: 'https://picsum.photos/seed/shirt1/100/100',
      shopName: 'Fashion Hub',
      discount: 40
    },
    {
      id: 2,
      name: 'Blue Denim Jeans',
      price: 39.99,
      originalPrice: 59.99,
      size: '32',
      color: 'Blue',
      quantity: 2,
      image: 'https://picsum.photos/seed/jeans1/100/100',
      shopName: 'Denim Store',
      discount: 33
    },
    {
      id: 3,
      name: 'Black Leather Jacket',
      price: 89.99,
      originalPrice: 129.99,
      size: 'L',
      color: 'Black',
      quantity: 1,
      image: 'https://picsum.photos/seed/jacket1/100/100',
      shopName: 'Leather World',
      discount: 31
    }
  ]);

  const [promoCode, setPromoCode] = useState('');
  const [selectedPayment, setSelectedPayment] = useState('card');
  const [distance, setDistance] = useState(12.5); // Default distance as per the image
  const [deliveryInstructions, setDeliveryInstructions] = useState('');
  const [callBeforeDelivery, setCallBeforeDelivery] = useState(false);
  const [leaveAtDoor, setLeaveAtDoor] = useState(false);

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return;
    
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const removeItem = (id) => {
    Alert.alert(
      'Remove Item',
      'Are you sure you want to remove this item from your cart?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          onPress: () => {
            setCartItems(prevItems => prevItems.filter(item => item.id !== id));
          },
          style: 'destructive'
        }
      ]
    );
  };

  const calculateSubtotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const calculateDiscount = () => {
    return cartItems.reduce((total, item) => {
      const itemDiscount = (item.originalPrice - item.price) * item.quantity;
      return total + itemDiscount;
    }, 0);
  };

  const calculateDeliveryFee = () => {
    if (distance <= 5) {
      return 0; // Free
    } else if (distance <= 10) {
      return 30;
    } else if (distance <= 15) {
      return 60;
    } else {
      return 100;
    }
  };

  const calculateTotal = () => {
    const subtotal = calculateSubtotal();
    const deliveryFee = calculateDeliveryFee();
    return subtotal + deliveryFee;
  };

  const applyPromoCode = () => {
    if (promoCode.trim()) {
      Alert.alert('Promo Code Applied', `Promo code "${promoCode}" has been applied successfully!`);
      setPromoCode('');
    }
  };

  const proceedToCheckout = () => {
    Alert.alert('Checkout', 'Proceeding to checkout...');
  };

  const clearAllItems = () => {
    Alert.alert(
      'Clear Cart',
      'Are you sure you want to remove all items from your cart?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear All',
          onPress: () => {
            setCartItems([]);
          },
          style: 'destructive'
        }
      ]
    );
  };

  const showMoreOptions = () => {
    Alert.alert(
      'More Options',
      'Choose an action',
      [
        { text: 'Share Cart', onPress: () => console.log('Share cart') },
        { text: 'Save for Later', onPress: () => console.log('Save for later') },
        { text: 'Cancel', style: 'cancel' }
      ]
    );
  };

  if (cartItems.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" />
        <View style={styles.emptyContainer}>
          <Ionicons name="cart-outline" size={80} color="#ccc" />
          <Text style={styles.emptyTitle}>Your cart is empty</Text>
          <Text style={styles.emptySubtitle}>Add some items to get started</Text>
          <TouchableOpacity
            style={styles.shopButton}
            onPress={() => navigation?.navigate('Home')}
          >
            <Text style={styles.shopButtonText}>Continue Shopping</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      {/* Sticky Header */}
      <View style={styles.stickyHeader}>
        <View style={styles.mainHeader}>
          <TouchableOpacity style={styles.headerButton} onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={24} color="#333" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Shopping Cart</Text>
          <TouchableOpacity style={styles.headerButton} onPress={showMoreOptions}>
            <Ionicons name="ellipsis-vertical" size={24} color="#333" />
          </TouchableOpacity>
        </View>
        
        <View style={styles.subHeader}>
          <Text style={styles.itemsCount}>Your Items ({cartItems.length})</Text>
          <TouchableOpacity onPress={clearAllItems}>
            <Text style={styles.clearAllText}>Clear All</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView 
        style={styles.scrollView} 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.itemsContainer}>
          {cartItems.map((item) => (
            <View key={item.id} style={styles.cartItem}>
              <Image source={{ uri: item.image }} style={styles.itemImage} />
              
              <View style={styles.itemDetails}>
                <View style={styles.itemHeader}>
                  <Text style={styles.itemName} numberOfLines={2}>{item.name}</Text>
                  <TouchableOpacity onPress={() => removeItem(item.id)}>
                    <Ionicons name="close-circle" size={24} color="#666" />
                  </TouchableOpacity>
                </View>
                
                <Text style={styles.shopName}>{item.shopName}</Text>
                
                <View style={styles.variantInfo}>
                  <Text style={styles.variantText}>Size: {item.size}</Text>
                  <Text style={styles.variantText}>Color: {item.color}</Text>
                </View>
                
                <View style={styles.priceRow}>
                  <View style={styles.priceContainer}>
                    <Text style={styles.currentPrice}>${item.price}</Text>
                    {/* <Text style={styles.originalPrice}>${item.originalPrice}</Text> */}
                    <Text style={styles.discountBadge}>-{item.discount}%</Text>
                  </View>
                  
                  <View style={styles.quantityContainer}>
                    <TouchableOpacity
                      style={styles.quantityButton}
                      onPress={() => updateQuantity(item.id, item.quantity - 1)}
                    >
                      <Ionicons name="remove" size={16} color="#333" />
                    </TouchableOpacity>
                    <Text style={styles.quantityText}>{item.quantity}</Text>
                    <TouchableOpacity
                      style={styles.quantityButton}
                      onPress={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      <Ionicons name="add" size={16} color="#333" />
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.deliverySection}>
          <Text style={styles.sectionTitle}>Delivery Address</Text>
          <View style={styles.addressContainer}>
            <View style={styles.addressHeader}>
              <Ionicons name="location" size={20} color="#333" />
              <Text style={styles.addressTitle}>Home</Text>
              <TouchableOpacity style={styles.changeButton}>
                <Text style={styles.changeButtonText}>Change</Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.addressText}>123 Main Street, Apt 4B</Text>
            <Text style={styles.addressText}>New York, NY 10001</Text>
            <Text style={styles.addressText}>Phone: (555) 123-4567</Text>
          </View>
          
          <View style={styles.deliveryInfo}>
            <View style={styles.deliveryItem}>
              <Ionicons name="car" size={16} color="#666" />
              <Text style={styles.deliveryLabel}>Distance:</Text>
              <Text style={styles.deliveryValue}>{distance} km</Text>
            </View>
            <View style={styles.deliveryItem}>
              <Ionicons name="time" size={16} color="#666" />
              <Text style={styles.deliveryLabel}>Est. Time:</Text>
              <Text style={styles.deliveryValue}>25-35 min</Text>
            </View>
          </View>
        </View>

        <View style={styles.deliveryFeeCalculationSection}>
          <Text style={styles.sectionTitle}>Delivery Fee Calculation</Text>
          
          <View style={styles.feeTable}>
            <View style={styles.feeTableRow}>
              <Text style={styles.feeRangeText}>0-5 km</Text>
              <Text style={styles.feePriceText}>Free</Text>
            </View>
            <View style={styles.feeTableRow}>
              <Text style={styles.feeRangeText}>5-10 km</Text>
              <Text style={styles.feePriceText}>₹30</Text>
            </View>
            <View style={styles.feeTableRow}>
              <Text style={styles.feeRangeText}>10-15 km</Text>
              <Text style={styles.feePriceText}>₹60</Text>
            </View>
            <View style={styles.feeTableRow}>
              <Text style={styles.feeRangeText}>15+ km</Text>
              <Text style={styles.feePriceText}>₹100</Text>
            </View>
          </View>
          
          <View style={styles.yourDeliveryFeeSection}>
            <Text style={styles.yourFeeTitle}>Your Delivery Fee</Text>
            <View style={styles.yourFeeContent}>
              <Text style={styles.yourFeeAmount}>₹{calculateDeliveryFee()}</Text>
              <Text style={styles.yourFeeDistance}>{distance} km distance</Text>
            </View>
          </View>
        </View>

        <View style={styles.deliveryInstructionsSection}>
          <Text style={styles.sectionTitle}>Delivery Instructions</Text>
          <TextInput
            style={styles.instructionsInput}
            placeholder="Add instructions for delivery (Optional)"
            multiline
            numberOfLines={4}
            textAlignVertical="top"
            value={deliveryInstructions}
            onChangeText={setDeliveryInstructions}
          />
          <TouchableOpacity 
            style={[styles.instructionButton, callBeforeDelivery && styles.instructionButtonSelected]}
            onPress={() => setCallBeforeDelivery(!callBeforeDelivery)}
          >
            <Ionicons name="call-outline" size={20} color={callBeforeDelivery ? "#fff" : "#333"} />
            <Text style={[styles.instructionButtonText, callBeforeDelivery && styles.instructionButtonTextSelected]}>Call before delivery</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.instructionButton, leaveAtDoor && styles.instructionButtonSelected]}
            onPress={() => setLeaveAtDoor(!leaveAtDoor)}
          >
            <Ionicons name="home-outline" size={20} color={leaveAtDoor ? "#fff" : "#333"} />
            <Text style={[styles.instructionButtonText, leaveAtDoor && styles.instructionButtonTextSelected]}>Leave at door</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.sellerInfoSection}>
          <Text style={styles.sectionTitle}>Seller Information</Text>
          {cartItems.map((item, index) => (
            <View key={item.id} style={styles.sellerCard}>
              <View style={styles.sellerHeader}>
                <View style={styles.sellerAvatar}>
                  <Ionicons name="storefront" size={24} color="#333" />
                </View>
                <View style={styles.sellerDetails}>
                  <Text style={styles.sellerName}>{item.shopName}</Text>
                  <View style={styles.sellerRating}>
                    <Ionicons name="star" size={12} color="#ffa500" />
                    <Text style={styles.ratingText}>4.8 (234 reviews)</Text>
                  </View>
                </View>
                <TouchableOpacity style={styles.contactButton}>
                  <Ionicons name="call" size={20} color="#333" />
                </TouchableOpacity>
              </View>
              <Text style={styles.sellerLocation}>📍 1.2 km away</Text>
            </View>
          ))}
        </View>

        <View style={styles.paymentSection}>
          <Text style={styles.sectionTitle}>Payment Method</Text>
          <View style={styles.paymentOptions}>
            <TouchableOpacity 
              style={styles.paymentOption}
              onPress={() => setSelectedPayment('card')}
            >
              <View style={styles.paymentRadio}>
                {selectedPayment === 'card' && <View style={styles.radioSelected} />}
              </View>
              <Ionicons name="card" size={20} color="#333" />
              <Text style={styles.paymentText}>Credit/Debit Card</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.paymentOption}
              onPress={() => setSelectedPayment('wallet')}
            >
              <View style={styles.paymentRadio}>
                {selectedPayment === 'wallet' && <View style={styles.radioSelected} />}
              </View>
              <Ionicons name="wallet" size={20} color="#333" />
              <Text style={styles.paymentText}>Digital Wallet</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.paymentOption}
              onPress={() => setSelectedPayment('cash')}
            >
              <View style={styles.paymentRadio}>
                {selectedPayment === 'cash' && <View style={styles.radioSelected} />}
              </View>
              <Ionicons name="cash" size={20} color="#333" />
              <Text style={styles.paymentText}>Cash on Delivery</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.promoSection}>
          <Text style={styles.sectionTitle}>Promo Code</Text>
          <View style={styles.promoInputContainer}>
            <TextInput
              style={styles.promoInput}
              placeholder="Enter promo code"
              value={promoCode}
              onChangeText={setPromoCode}
            />
            <TouchableOpacity style={styles.applyButton} onPress={applyPromoCode}>
              <Text style={styles.applyButtonText}>Apply</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.policySection}>
          <Text style={styles.sectionTitle}>Order Policy</Text>
          <View style={styles.policyItem}>
            <Ionicons name="checkmark-circle" size={16} color="#4caf50" />
            <Text style={styles.policyText}>30-day return policy</Text>
          </View>
          <View style={styles.policyItem}>
            <Ionicons name="checkmark-circle" size={16} color="#4caf50" />
            <Text style={styles.policyText}>Quality guarantee</Text>
          </View>
          <View style={styles.policyItem}>
            <Ionicons name="checkmark-circle" size={16} color="#4caf50" />
            <Text style={styles.policyText}>Secure payment</Text>
          </View>
          <View style={styles.policyItem}>
            <Ionicons name="information-circle" size={16} color="#2196f3" />
            <Text style={styles.policyText}>By placing order, you agree to our Terms & Conditions</Text>
          </View>
        </View>

        <View style={styles.summarySection}>
          <Text style={styles.sectionTitle}>Order Summary</Text>
          
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Subtotal</Text>
            <Text style={styles.summaryValue}>${calculateSubtotal().toFixed(2)}</Text>
          </View>
          
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Discount</Text>
            <Text style={styles.summaryValueDiscount}>-${calculateDiscount().toFixed(2)}</Text>
          </View>
          
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Delivery Fee</Text>
            <Text style={styles.summaryValue}>${calculateDeliveryFee().toFixed(2)}</Text>
          </View>
          
          <View style={[styles.summaryRow, styles.totalRow]}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>${calculateTotal().toFixed(2)}</Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.checkoutSection}>
        <View style={styles.checkoutInfo}>
          <Text style={styles.checkoutTotal}>${calculateTotal().toFixed(2)}</Text>
          <Text style={styles.checkoutItems}>{cartItems.length} items</Text>
        </View>
        <TouchableOpacity style={styles.checkoutButton} onPress={proceedToCheckout}>
          <Text style={styles.checkoutButtonText}>Proceed to Checkout</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  stickyHeader: {
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
    zIndex: 100,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight || 0 : 0,
  },
  mainHeader: {
    backgroundColor: 'white',
    paddingHorizontal: 20,
    paddingVertical: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerButton: {
    padding: 5,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  subHeader: {
    backgroundColor: 'white',
    paddingHorizontal: 20,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  itemsCount: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
  },
  clearAllText: {
    fontSize: 14,
    color: '#ff4444',
    fontWeight: '500',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  itemsContainer: {
    padding: 20,
  },
  cartItem: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    flexDirection: 'row',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  itemImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    backgroundColor: '#f0f0f0',
  },
  itemDetails: {
    flex: 1,
    marginLeft: 15,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  itemName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    flex: 1,
    marginRight: 10,
  },
  shopName: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  variantInfo: {
    flexDirection: 'row',
    marginTop: 5,
  },
  variantText: {
    fontSize: 12,
    color: '#666',
    marginRight: 15,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  currentPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  originalPrice: {
    fontSize: 14,
    color: '#999',
    textDecorationLine: 'line-through',
    marginLeft: 8,
  },
  discountBadge: {
    backgroundColor: '#ff4444',
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    marginLeft: 8,
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 6,
  },
  quantityButton: {
    padding: 8,
  },
  quantityText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    paddingHorizontal: 12,
  },
  deliverySection: {
    backgroundColor: 'white',
    margin: 20,
    marginTop: 0,
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  addressContainer: {
    marginBottom: 15,
  },
  addressHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  addressTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginLeft: 8,
    flex: 1,
  },
  changeButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 6,
  },
  changeButtonText: {
    fontSize: 12,
    color: '#333',
    fontWeight: '500',
  },
  addressText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 2,
    marginLeft: 28,
  },
  deliveryInfo: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  deliveryItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  deliveryLabel: {
    fontSize: 12,
    color: '#666',
    marginLeft: 6,
  },
  deliveryValue: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333',
    marginLeft: 4,
  },
  deliveryFeeCalculationSection: {
    backgroundColor: 'white',
    margin: 20,
    marginTop: 0,
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  feeTable: {
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    marginBottom: 20,
  },
  feeTableRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  feeRangeText: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
  },
  feePriceText: {
    fontSize: 14,
    color: '#333',
    fontWeight: '600',
  },
  yourDeliveryFeeSection: {
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    padding: 15,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  yourFeeTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 10,
  },
  yourFeeContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  yourFeeAmount: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  yourFeeDistance: {
    fontSize: 12,
    color: '#666',
  },
  deliveryInstructionsSection: {
    backgroundColor: 'white',
    margin: 20,
    marginTop: 0,
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  instructionsInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 14,
    minHeight: 100,
    backgroundColor: '#f8f9fa',
    marginBottom: 15,
  },
  instructionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 12,
    marginBottom: 10,
    backgroundColor: 'white',
  },
  instructionButtonSelected: {
    backgroundColor: '#333',
    borderColor: '#333',
  },
  instructionButtonText: {
    fontSize: 14,
    color: '#333',
    marginLeft: 10,
    fontWeight: '500',
  },
  instructionButtonTextSelected: {
    color: '#fff',
  },
  sellerInfoSection: {
    backgroundColor: 'white',
    margin: 20,
    marginTop: 0,
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sellerCard: {
    marginBottom: 15,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  sellerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  sellerAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  sellerDetails: {
    flex: 1,
    marginLeft: 12,
  },
  sellerName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  sellerRating: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  ratingText: {
    fontSize: 12,
    color: '#666',
    marginLeft: 4,
  },
  contactButton: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
  },
  sellerLocation: {
    fontSize: 12,
    color: '#666',
    marginLeft: 52,
  },
  paymentSection: {
    backgroundColor: 'white',
    margin: 20,
    marginTop: 0,
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  paymentOptions: {
    gap: 12,
  },
  paymentOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
  },
  paymentRadio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#ddd',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  radioSelected: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#333',
  },
  paymentText: {
    fontSize: 14,
    color: '#333',
    marginLeft: 12,
    flex: 1,
  },
  policySection: {
    backgroundColor: 'white',
    margin: 20,
    marginTop: 0,
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  policyItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  policyText: {
    fontSize: 12,
    color: '#666',
    marginLeft: 8,
    flex: 1,
  },
  promoSection: {
    backgroundColor: 'white',
    margin: 20,
    marginTop: 0,
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  promoInputContainer: {
    flexDirection: 'row',
    gap: 10,
  },
  promoInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 14,
  },
  applyButton: {
    backgroundColor: '#333',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    justifyContent: 'center',
  },
  applyButtonText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 14,
  },
  summarySection: {
    backgroundColor: 'white',
    margin: 20,
    marginTop: 0,
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  summaryLabel: {
    fontSize: 14,
    color: '#666',
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  summaryValueDiscount: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ff4444',
  },
  totalRow: {
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    paddingTop: 12,
    marginTop: 5,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  totalValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  checkoutSection: {
    backgroundColor: 'white',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  checkoutInfo: {
    alignItems: 'flex-start',
  },
  checkoutTotal: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  checkoutItems: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  checkoutButton: {
    backgroundColor: '#333',
    paddingHorizontal: 25,
    paddingVertical: 15,
    borderRadius: 8,
    minWidth: 180,
  },
  checkoutButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
    textAlign: 'center',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 20,
    marginBottom: 10,
  },
  emptySubtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 30,
  },
  shopButton: {
    backgroundColor: '#333',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 8,
  },
  shopButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default CartScreen;
