import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ScrollView,
  Image,
  FlatList,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const ShopProfileScreen = ({ route, navigation }) => {
  const insets = useSafeAreaInsets();
  const [isFollowing, setIsFollowing] = useState(false);
  const [activeTab, setActiveTab] = useState('posts');
  
  const shop = !route.params?.shop || 
    {
    id: '1',
    name: 'Urban Threads',
    location: 'Chandni Chowk, Delhi',
    posts: '1.2k',
    followers: '15.2k',
    rating: '4.8',
    description: 'Premium streetwear & oversized essentials. Based in Chandni Chowk. Shipping nationwide.',
    avatar: 'https://picsum.photos/seed/urban/120/120',
    level: 'Level 5 Seller',
    orders: '2,500+',
    gstStatus: 'Active',
    socials: '10k+ Badge',
    physicalShop: true,
  };

  // Mock posts data - expanded for testing scrolling
  const posts = [
    { id: '1', image: 'https://picsum.photos/seed/post1/150/150' },
    { id: '2', image: 'https://picsum.photos/seed/post2/150/150' },
    { id: '3', image: 'https://picsum.photos/seed/post3/150/150' },
    { id: '4', image: 'https://picsum.photos/seed/post4/150/150' },
    { id: '5', image: 'https://picsum.photos/seed/post5/150/150' },
    { id: '6', image: 'https://picsum.photos/seed/post6/150/150' },
    { id: '7', image: 'https://picsum.photos/seed/post7/150/150' },
    { id: '8', image: 'https://picsum.photos/seed/post8/150/150' },
    { id: '9', image: 'https://picsum.photos/seed/post9/150/150' },
    { id: '10', image: 'https://picsum.photos/seed/post10/150/150' },
    { id: '11', image: 'https://picsum.photos/seed/post11/150/150' },
    { id: '12', image: 'https://picsum.photos/seed/post12/150/150' },
    { id: '13', image: 'https://picsum.photos/seed/post13/150/150' },
    { id: '14', image: 'https://picsum.photos/seed/post14/150/150' },
    { id: '15', image: 'https://picsum.photos/seed/post15/150/150' },
    { id: '16', image: 'https://picsum.photos/seed/post16/150/150' },
    { id: '17', image: 'https://picsum.photos/seed/post17/150/150' },
    { id: '18', image: 'https://picsum.photos/seed/post18/150/150' },
    { id: '19', image: 'https://picsum.photos/seed/post19/150/150' },
    { id: '20', image: 'https://picsum.photos/seed/post20/150/150' },
    { id: '21', image: 'https://picsum.photos/seed/post21/150/150' },
    { id: '22', image: 'https://picsum.photos/seed/post22/150/150' },
    { id: '23', image: 'https://picsum.photos/seed/post23/150/150' },
    { id: '24', image: 'https://picsum.photos/seed/post24/150/150' },
    { id: '25', image: 'https://picsum.photos/seed/post25/150/150' },
    { id: '26', image: 'https://picsum.photos/seed/post26/150/150' },
    { id: '27', image: 'https://picsum.photos/seed/post27/150/150' },
    { id: '28', image: 'https://picsum.photos/seed/post28/150/150' },
    { id: '29', image: 'https://picsum.photos/seed/post29/150/150' },
    { id: '30', image: 'https://picsum.photos/seed/post30/150/150' },
  ];

  const renderPost = ({ item }) => (
    <TouchableOpacity style={styles.igPostItem}>
      <Image source={{ uri: item.image }} style={styles.igPostImage} />
    </TouchableOpacity>
  );

  const tabs = [
    { id: 'posts', name: 'Posts', icon: 'grid' },
    { id: 'reels', name: 'Reels', icon: 'play-circle' },
    { id: 'tagged', name: 'Tagged', icon: 'pricetag' },
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'posts':
        return (
          <View style={styles.igPostsSection}>
            <FlatList
              data={posts}
              renderItem={renderPost}
              keyExtractor={(item) => item.id}
              numColumns={3}
              scrollEnabled={true}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.igPostsGrid}
              removeClippedSubviews={true}
              maxToRenderPerBatch={10}
              windowSize={10}
              initialNumToRender={15}
            />
          </View>
        );
      case 'reels':
        return (
          <View style={styles.igTabContent}>
            <Text style={styles.igTabContentText}>Reels content coming soon</Text>
          </View>
        );
      case 'tagged':
        return (
          <View style={styles.igTabContent}>
            <Text style={styles.igTabContentText}>Tagged content coming soon</Text>
          </View>
        );
      default:
        return null;
    }
  };

  
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      {/* Instagram-style Header */}
      <View style={styles.igHeader}>
        <TouchableOpacity style={styles.igHeaderButton} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <View style={styles.igHeaderCenter}>
          <Text style={styles.igHeaderTitle}>{shop.name}</Text>
          <View style={styles.igVerifiedBadge}>
            <Ionicons name="checkmark" size={12} color="#fff" />
          </View>
        </View>
        <TouchableOpacity style={styles.igHeaderButton}>
          <Ionicons name="ellipsis-vertical" size={24} color="#000" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={posts}
        renderItem={renderPost}
        keyExtractor={(item) => item.id}
        numColumns={3}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.igPostsGrid}
        removeClippedSubviews={true}
        maxToRenderPerBatch={10}
        windowSize={10}
        initialNumToRender={15}
        ListHeaderComponent={
          <View>
            {/* Profile Header */}
            <View style={styles.igProfileHeader}>
              <View style={styles.igProfileInfo}>
                <View style={styles.igAvatarContainer}>
                  <Image source={{ uri: shop.avatar }} style={styles.igProfileImage} />
                  <TouchableOpacity style={styles.igEditButton}>
                    <Ionicons name="camera" size={16} color="#fff" />
                  </TouchableOpacity>
                </View>
                <View style={styles.igProfileDetails}>
              <View style={styles.igStatsContainer}>
                <TouchableOpacity style={styles.igStatItem}>
                  <Text style={styles.igStatNumber}>{shop.posts}</Text>
                  <Text style={styles.igStatLabel}>posts</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.igStatItem}>
                  <Text style={styles.igStatNumber}>{shop.followers}</Text>
                  <Text style={styles.igStatLabel}>followers</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.igStatItem}>
                  <Text style={styles.igStatNumber}>{shop.rating}</Text>
                  <Text style={styles.igStatLabel}>rating</Text>
                </TouchableOpacity>
              </View>
                  {/* <View style={styles.igFollowContainer}>
                    <TouchableOpacity 
                      style={[styles.igFollowButton, isFollowing && styles.igFollowingButton]}
                      onPress={() => setIsFollowing(!isFollowing)}
                    >
                      <Text style={[styles.igFollowButtonText, isFollowing && styles.igFollowingButtonText]}>
                        {isFollowing ? 'Following' : 'Follow'}
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.igMessageButton}>
                      <Ionicons name="mail-outline" size={20} color="#000" />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.igMoreButton}>
                      <Ionicons name="person-add" size={20} color="#000" />
                    </TouchableOpacity>
                  </View> */}
                </View>
              </View>
              
              {/* Instagram-style Stats */}
            </View>

            {/* Bio Section */}
            <View style={styles.igBioSection}>
              <Text style={styles.igBio}>{shop.description}</Text>
            </View>

            {/* Action Buttons */}
            <View style={styles.actionButtons}>
              <TouchableOpacity 
                style={[styles.followButton, isFollowing && styles.followingButton]}
                onPress={() => setIsFollowing(!isFollowing)}
              >
                <Text style={[styles.followButtonText, isFollowing && styles.followingButtonText]}>
                  {isFollowing ? 'Following' : 'Follow'}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.messageButton}>
                <Text style={styles.messageButtonText}>Message</Text>
              </TouchableOpacity>
            </View>

            {/* Trust Meter */}
            <View style={styles.trustSection}>
              <View style={styles.trustHeader}>
                <Text style={styles.trustTitle}>SHOP TRUST METER</Text>
                <View style={styles.levelBadge}>
                  <Text style={styles.levelText}>Level 5 Seller</Text>
                </View>
              </View>

              <View style={styles.trustGrid}>
                <View style={styles.trustItem}>
                  <Ionicons name="storefront" size={20} color="#333" />
                  <View style={styles.trustItemContent}>
                    <Text style={styles.trustItemTitle}>Physical Shop</Text>
                    <Text style={styles.trustItemSubtitle}>Verified</Text>
                  </View>
                </View>
                <View style={styles.trustItem}>
                  <Ionicons name="cube" size={20} color="#333" />
                  <View style={styles.trustItemContent}>
                    <Text style={styles.trustItemTitle}>Orders</Text>
                    <Text style={styles.trustItemSubtitle}>2,500+</Text>
                  </View>
                </View>
                <View style={styles.trustItem}>
                  <Ionicons name="document-text" size={20} color="#333" />
                  <View style={styles.trustItemContent}>
                    <Text style={styles.trustItemTitle}>GST Status</Text>
                    <Text style={styles.trustItemSubtitle}>Active</Text>
                  </View>
                </View>
                <View style={styles.trustItem}>
                  <Ionicons name="people" size={20} color="#333" />
                  <View style={styles.trustItemContent}>
                    <Text style={styles.trustItemTitle}>Socials</Text>
                    <Text style={styles.trustItemSubtitle}>10k+ Badge</Text>
                  </View>
                </View>
              </View>
            </View>

            {/* Instagram Tabs */}
            <View style={styles.igTabsContainer}>
              <View style={styles.igTabsHeader}>
                <View style={styles.igTabsLine} />
                {tabs.map((tab) => (
                  <TouchableOpacity 
                    key={tab.id} 
                    style={[styles.igTab, activeTab === tab.id && styles.igTabActive]}
                    onPress={() => setActiveTab(tab.id)}
                  >
                    <Text style={[styles.igTabText, activeTab === tab.id && styles.igTabTextActive]}>
                      {tab.name}
                    </Text>
                    {activeTab === tab.id && <View style={styles.igTabActiveLine} />}
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </View>
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  // Instagram Header Styles
  igHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingVertical: 12,
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight || 0) + 12 : 12,
    // borderBottomWidth: 1,
    // borderBottomColor: '#dbdbdb',
    backgroundColor: '#fff',
  },
  igHeaderButton: {
    padding: 5,
  },
  igHeaderCenter: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  igHeaderTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
    marginRight: 5,
  },
  igVerifiedBadge: {
    backgroundColor: '#0095f6',
    borderRadius: 10,
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollView: {
    flex: 1,
  },
  // Instagram Profile Header Styles
  igProfileHeader: {
    padding: 15,
  },
  igProfileInfo: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  igAvatarContainer: {
    position: 'relative',
    marginRight: 15,
  },
  igProfileImage: {
    width: 90,
    height: 90,
    borderRadius: 45,
  },
  igEditButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#000',
    borderRadius: 15,
    width: 30,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  igProfileDetails: {
    flex: 1,
  },
  igUsername: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginBottom: 8,
  },
  igFollowContainer: {
    flexDirection: 'row',
    gap: 10,
  },
  igFollowButton: {
    backgroundColor: '#0095f6',
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  igFollowingButton: {
    backgroundColor: '#f0f0f0',
  },
  igFollowButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  igFollowingButtonText: {
    color: '#000',
  },
  igMessageButton: {
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    padding: 8,
  },
  igMoreButton: {
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    padding: 8,
  },
  // Instagram Stats Styles
  igStatsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 15,
    // borderTopWidth: 1,
    borderTopColor: '#dbdbdb',
  },
  igStatItem: {
    alignItems: 'center',
  },
  igStatNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 2,
  },
  igStatLabel: {
    fontSize: 12,
    color: '#666',
  },
  // Instagram Bio Styles
  igBioSection: {
    padding: 15,
    borderTopWidth: 1,
    borderTopColor: '#dbdbdb',
    backgroundColor: '#fff',
  },
  igBio: {
    fontSize: 14,
    color: '#000',
    lineHeight: 18,
    marginBottom: 10,
  },
  igEditProfileButton: {
    alignSelf: 'flex-start',
  },
  igEditProfileText: {
    color: '#0095f6',
    fontSize: 14,
    fontWeight: '600',
  },
  // Instagram Highlights Styles
  igHighlightsSection: {
    padding: 15,
    backgroundColor: '#fff',
  },
  igSectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
    marginBottom: 10,
  },
  igHighlightsScroll: {
    flexDirection: 'row',
  },
  igHighlightItem: {
    alignItems: 'center',
    marginRight: 10,
  },
  igHighlightCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#f0f0f0',
    borderWidth: 2,
    borderColor: '#dbdbdb',
    marginBottom: 4,
  },
  igHighlightText: {
    fontSize: 12,
    color: '#000',
  },
  // Instagram Posts Styles
  igPostsSection: {
    flex: 1,
    backgroundColor: '#fff',
  },
  igPostsGrid: {
    padding: 1,
  },
  igPostItem: {
    width: '33.33%',
    aspectRatio: 1,
    padding: 1,
  },
  igPostImage: {
    width: '100%',
    height: '100%',
    borderRadius: 2,
  },
  // Instagram Tabs Styles
  igTabsContainer: {
    backgroundColor: '#fff',
  },
  igTabsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    // borderBottomWidth: 1,
    // borderBottomColor: '#dbdbdb',
    position: 'relative',
  },
  igTabsLine: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: '#dbdbdb',
  },
  igTab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
    position: 'relative',
  },
  igTabActive: {
    // Active tab will have the line below
  },
  igTabText: {
    fontSize: 12,
    color: '#8e8e8e',
    fontWeight: '600',
  },
  igTabTextActive: {
    color: '#000',
    fontWeight: '600',
  },
  igTabActiveLine: {
    position: 'absolute',
    bottom: 0,
    left: '15%',
    right: '15%',
    height: 2,
    backgroundColor: '#000',
  },
  igTabContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
  },
  igTabContentText: {
    fontSize: 16,
    color: '#8e8e8e',
  },
  // Trust Meter Styles
  trustSection: {
    margin: 20,
    padding: 20,
    backgroundColor: '#f8f9fa',
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 12,
  },
  trustHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  trustTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  levelBadge: {
    backgroundColor: '#333',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 4,
  },
  levelText: {
    color: 'white',
    fontSize: 11,
    fontWeight: '600',
  },
  trustGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  trustItem: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '48%',
    marginBottom: 15,
  },
  trustItemContent: {
    marginLeft: 12,
  },
  trustItemTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 2,
  },
  trustItemSubtitle: {
    fontSize: 12,
    color: '#666',
  },
  shopFrontContainer: {
    marginTop: 15,
  },
  shopFrontLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 10,
  },
  shopFrontPlaceholder: {
    width: '100%',
    height: 150,
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  shopFrontPlaceholderText: {
    fontSize: 12,
    color: '#999',
  },
  postsSection: {
    padding: 20,
  },
  postsGrid: {
    gap: 2,
  },
  postItem: {
    flex: 1,
    aspectRatio: 1,
  },
  postImage: {
    width: '100%',
    height: '100%',
    borderRadius: 2,
  },
  bottomActions: {
    flexDirection: 'row',
    padding: 15,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    backgroundColor: 'white',
  },
  followButton: {
    flex: 1,
    backgroundColor: '#333',
    paddingVertical: 6,
    borderRadius: 8,
    alignItems: 'center',
    marginLeft: 10,
  },
  followingButton: {
    backgroundColor: '#f0f0f0',
  },
  followButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  followingButtonText: {
    color: '#333',
  },
  messageButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
    paddingVertical: 6,
    borderRadius: 8,
    marginRight: 10
  },
  messageButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
    marginLeft: 8,
  },
  callButton: {
    width: 50,
    height: 50,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 5,
  },

});

export default ShopProfileScreen;
