/**
 * Advanced HomeScreen Example
 * Shows how to add interactive like and comment features
 * Copy features from here to integrate into your HomeScreen
 */

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Modal,
  TextInput,
  FlatList,
} from 'react-native';
import { Heart, MessageCircle } from 'lucide-react-native';
import { likePost, commentOnPost, fetchPosts } from '../services/api';

// ============================================
// INTERACTIVE POST ITEM WITH LIKE & COMMENT
// ============================================

export const InteractivePostItem = ({ item, onRefresh }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(item.likes || 0);
  const [showCommentModal, setShowCommentModal] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [comments, setComments] = useState([]);

  // ✨ Handle Like Button Press
  const handleLike = async () => {
    try {
      setIsLoading(true);
      
      if (!isLiked) {
        // Like the post
        await likePost(item.id);
        setIsLiked(true);
        setLikeCount(likeCount + 1);
        
        // Visual feedback
        alert('Liked! ❤️');
      } else {
        // Unlike the post
        setIsLiked(false);
        setLikeCount(likeCount - 1);
        alert('Unliked 🤍');
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to like post: ' + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  // ✨ Handle Comment Submit
  const handleCommentSubmit = async () => {
    if (!commentText.trim()) {
      Alert.alert('Error', 'Please enter a comment');
      return;
    }

    try {
      setIsLoading(true);
      
      const result = await commentOnPost(item.id, commentText);
      
      // Add comment to local state
      setComments([
        ...comments,
        {
          id: result.comment.id,
          text: commentText,
          timestamp: new Date(),
        }
      ]);

      setCommentText('');
      Alert.alert('Success', 'Comment added!');
    } catch (error) {
      Alert.alert('Error', 'Failed to comment: ' + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={styles.postContainer}>
      {/* Post Header */}
      <View style={styles.postHeader}>
        <View style={styles.userInfo}>
          <Text style={styles.username}>{item.user}</Text>
          <Text style={styles.timestamp}>
            {item.timestamp ? new Date(item.timestamp).toLocaleDateString() : 'Today'}
          </Text>
        </View>
      </View>

      {/* Post Content */}
      <Text style={styles.caption}>{item.caption}</Text>

      {/* Like and Comment Section */}
      <View style={styles.engagementSection}>
        {/* Like Button */}
        <TouchableOpacity 
          style={styles.actionButton}
          onPress={handleLike}
          disabled={isLoading}
        >
          <Heart 
            color={isLiked ? '#ff0000' : 'white'} 
            size={24}
            fill={isLiked ? '#ff0000' : 'none'}
          />
          <Text style={styles.actionText}>{likeCount} likes</Text>
        </TouchableOpacity>

        {/* Comment Button */}
        <TouchableOpacity 
          style={styles.actionButton}
          onPress={() => setShowCommentModal(true)}
        >
          <MessageCircle color="white" size={24} />
          <Text style={styles.actionText}>{comments.length + item.comments} comments</Text>
        </TouchableOpacity>
      </View>

      {/* Comment Modal */}
      <Modal
        visible={showCommentModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowCommentModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {/* Header */}
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Comments</Text>
              <TouchableOpacity onPress={() => setShowCommentModal(false)}>
                <Text style={styles.closeButton}>✕</Text>
              </TouchableOpacity>
            </View>

            {/* Comments List */}
            <FlatList
              data={comments}
              keyExtractor={(item) => item.id}
              renderItem={({ item: comment }) => (
                <View style={styles.commentItem}>
                  <Text style={styles.commentText}>{comment.text}</Text>
                </View>
              )}
              style={styles.commentsList}
            />

            {/* Comment Input */}
            <View style={styles.commentInputContainer}>
              <TextInput
                style={styles.commentInput}
                placeholder="Add a comment..."
                placeholderTextColor="#999999"
                value={commentText}
                onChangeText={setCommentText}
                multiline
              />
              <TouchableOpacity 
                style={styles.sendButton}
                onPress={handleCommentSubmit}
                disabled={isLoading}
              >
                <Text style={styles.sendButtonText}>Send</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

// ============================================
// STYLES
// ============================================

const styles = StyleSheet.create({
  postContainer: {
    backgroundColor: '#1a1a1a',
    marginBottom: 10,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#333333',
  },
  postHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    marginBottom: 10,
  },
  userInfo: {
    flex: 1,
  },
  username: {
    color: '#ffffff',
    fontWeight: '600',
    fontSize: 14,
  },
  timestamp: {
    color: '#999999',
    fontSize: 12,
    marginTop: 2,
  },
  caption: {
    color: '#ffffff',
    paddingHorizontal: 12,
    marginBottom: 12,
    lineHeight: 20,
  },
  engagementSection: {
    flexDirection: 'row',
    paddingHorizontal: 12,
    gap: 20,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  actionText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '500',
  },

  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#000000',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '80%',
    paddingTop: 20,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#333333',
  },
  modalTitle: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
  },
  closeButton: {
    color: '#ffffff',
    fontSize: 24,
  },
  commentsList: {
    flex: 1,
    paddingHorizontal: 16,
  },
  commentItem: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#222222',
  },
  commentText: {
    color: '#ffffff',
    fontSize: 14,
    lineHeight: 20,
  },
  commentInputContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#333333',
    gap: 8,
  },
  commentInput: {
    flex: 1,
    backgroundColor: '#1a1a1a',
    color: '#ffffff',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    maxHeight: 100,
  },
  sendButton: {
    justifyContent: 'center',
    paddingHorizontal: 16,
    backgroundColor: '#ff592f',
    borderRadius: 20,
  },
  sendButtonText: {
    color: '#ffffff',
    fontWeight: '600',
  },
});

export default InteractivePostItem;

// ============================================
// HOW TO USE IN YOUR HOMESCREEN
// ============================================

/*
1. Import the InteractivePostItem:
   import { InteractivePostItem } from '../components/InteractivePostItem';

2. Replace your PostItem component with:
   renderItem={({ item }) => <InteractivePostItem item={item} />}

3. The component handles:
   - Like button with count updates
   - Comment modal popup
   - Submit comments to API
   - Real-time UI updates

4. All API calls are handled automatically!
*/
