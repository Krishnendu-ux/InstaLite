import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  FlatList,
  Image,
  StatusBar,
  SafeAreaView,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { 
  Heart, 
  MessageCircle, 
  Send, 
  Home, 
  Search, 
  PlusSquare, 
  Clapperboard, 
  User 
} from 'lucide-react-native';
import { fetchPosts, fetchStories } from '../services/api';

// --- STATE MANAGEMENT MOVED TO COMPONENT ---
// (Previously hardcoded, now fetched from API)

// --- SUB-COMPONENTS ---

// ✅ navigation is passed as a prop so the + button can navigate to CameraScreen
const Header = ({ navigation }) => (
  <View style={styles.header}>
    <TouchableOpacity onPress={() => navigation.navigate('Camera')}>
      <PlusSquare color="white" size={24} />
    </TouchableOpacity>

    <Text style={styles.logo}>Instagram</Text>

    <TouchableOpacity>
      <Heart color="white" size={24} />
    </TouchableOpacity>
  </View>
);

const StoriesSection = ({ stories }) => (
  <View>
    <ScrollView 
      horizontal 
      showsHorizontalScrollIndicator={false} 
      style={styles.storyContainer}
    >
      {stories?.map((story) => (
        <View key={story.id} style={styles.storyItem}>
          <View style={styles.storyBorder}>
            <Image source={story.img} style={styles.storyImage} />
          </View>
          <Text style={styles.storyText}>{story.name}</Text>
        </View>
      ))}
    </ScrollView>
  </View>
);

const PostItem = ({ item }) => (
  <View style={styles.postCard}>
    <View style={styles.postHeader}>
      <Image source={item.profile} style={styles.profileImage} />
      <Text style={styles.username}>{item.user}</Text>
    </View>

    <Image source={item.postImage} style={styles.postImage} />

    <View style={styles.actions}>
      <TouchableOpacity style={styles.actionIcon}><Heart color="white" size={24} /></TouchableOpacity>
      <TouchableOpacity style={styles.actionIcon}><MessageCircle color="white" size={24} /></TouchableOpacity>
      <TouchableOpacity style={styles.actionIcon}><Send color="white" size={24} /></TouchableOpacity>
    </View>

    {/* Like and comment counts */}
    <View style={styles.statsContainer}>
      <Text style={styles.stats}>{item.likes} likes  •  {item.comments} comments</Text>
    </View>

    <View style={styles.captionContainer}>
      <Text style={styles.caption}>
        <Text style={styles.boldText}>{item.user} </Text>
        {item.caption}
      </Text>
    </View>
  </View>
);

// --- MAIN SCREEN ---

export default function HomeScreen({ navigation }) {
  const [posts, setPosts] = useState([]);
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch posts and stories from API when component mounts
  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Fetch posts from API service
      const postsData = await fetchPosts();
      setPosts(postsData);

      // Fetch stories from API service  
      const storiesData = await fetchStories();
      setStories(storiesData);
    } catch (err) {
      setError(err.message);
      Alert.alert('Error', 'Failed to load posts: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#ff592f" />
          <Text style={styles.loadingText}>Loading posts...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <PostItem item={item} />}
        ListHeaderComponent={
          <>
            {/* ✅ Pass navigation into Header so + button works */}
            <Header navigation={navigation} />
            <StoriesSection stories={stories} />
          </>
        }
        showsVerticalScrollIndicator={false}
        refreshing={loading}
        onRefresh={loadData}
      />

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity><Home color="white" size={26} /></TouchableOpacity>
        <TouchableOpacity><Search color="white" size={26} /></TouchableOpacity>
        <TouchableOpacity><Send color="white" size={26} /></TouchableOpacity>
        <TouchableOpacity><Clapperboard color="white" size={26} /></TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('Profile')}><User color="white" size={26} /></TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  header: {
    marginTop: 28,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#000000',
  },
  logo: {
    color: '#ffffff',
    marginTop: 0,
    fontSize: 24,
    fontWeight: 'bold',
    fontFamily: 'serif',
  },
  storyContainer: {
    color: '#ffffff',
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: '#000000',
  },
  storyItem: {
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  storyBorder: {
    padding: 3,
    borderRadius: 40,
    borderWidth: 2,
    borderColor: '#ff592f', 
  },
  storyImage: {
    width: 65,
    height: 65,
    borderRadius: 35,
  },
  storyText: {
    color: '#ffffff',
    marginTop: 5,
    fontSize: 12,
  },
  postCard: {
    marginTop: 10,
  },
  postHeader: {
    color: '#ffffff',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
  },
  profileImage: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: 10,
  },
  username: {
    fontWeight: '600',
    color: '#ffffff',
  },
  postImage: {
    width: '100%',
    height: 400,
    resizeMode: 'cover',
  },
  actions: {
    flexDirection: 'row',
    paddingHorizontal: 12,
    paddingVertical: 10,
    alignItems: 'center',
  },
  actionIcon: {
    fontSize: 24,
    marginRight: 18,
  },
  caption: {
    paddingHorizontal: 12,
    marginBottom: 10,
    color: '#ffffff',
    fontSize: 14,
  },
  captionContainer: {
    paddingHorizontal: 12,
    marginBottom: 10,
    color: '#ffffff',
  },
  boldText: {
    fontWeight: 'bold',
    color: '#ffffff',
  },
  statsContainer: {
    paddingHorizontal: 12,
    marginBottom: 5,
  },
  stats: {
    color: '#999999',
    fontSize: 12,
    fontWeight: '500',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: '#ffffff',
    marginTop: 10,
    fontSize: 16,
  },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 10,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderColor: '#000000',
    backgroundColor: '#000000',
    marginBottom: 15,
  },
});