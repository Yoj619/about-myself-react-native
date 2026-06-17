import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type FacebookPost = {
  id: string;
  authorName: string;
  authorAvatar: string;
  timestamp: string;
  content: string;
  image?: string;
  likes: number;
  comments: number;
};

const POSTS: FacebookPost[] = [
  {
    id: '1',
    authorName: 'React Native Community',
    authorAvatar: 'https://i.pravatar.cc/100?img=12',
    timestamp: '2 hrs ago',
    content:
      "Expo Router v3 is absolutely amazing! Building tab-based navigation has never been this seamless. Check out the file-based routing architecture if you haven't yet! 🚀 #Expo #ReactNative",
    image: 'https://picsum.photos/seed/codescreen/800/560',
    likes: 142,
    comments: 24,
  },
  {
    id: '2',
    authorName: 'Code Explorer',
    authorAvatar: 'https://i.pravatar.cc/100?img=45',
    timestamp: '5 hrs ago',
    content:
      'Just finished integrating light and dark mode using the useColorScheme() hook. Highly recommend testing your component contrast on both modes before pushing to staging! 🌗',
    likes: 56,
    comments: 8,
  },
];

function PostHeader({ avatar, name, timestamp }: { avatar: string; name: string; timestamp: string }) {
  return (
    <View style={styles.header}>
      <Image source={{ uri: avatar }} style={styles.avatar} />
      <View>
        <Text style={styles.authorName}>{name}</Text>
        <Text style={styles.timestamp}>{timestamp}</Text>
      </View>
    </View>
  );
}

function PostStats({ likes, comments }: { likes: number; comments: number }) {
  return (
    <View style={styles.statsRow}>
      <View style={styles.likesBadge}>
        <View style={styles.likeIconCircle}>
          <Ionicons name="thumbs-up" size={11} color="#FFFFFF" />
        </View>
        <Text style={styles.statsText}>{likes}</Text>
      </View>
      <Text style={styles.statsText}>{comments} comments</Text>
    </View>
  );
}

function PostActions() {
  const [liked, setLiked] = useState(false);

  return (
    <View style={styles.actionsRow}>
      <TouchableOpacity style={styles.actionButton} onPress={() => setLiked((prev) => !prev)}>
        <Ionicons
          name={liked ? 'thumbs-up' : 'thumbs-up-outline'}
          size={20}
          color={liked ? '#2E89FF' : '#B0B3B8'}
        />
        <Text style={[styles.actionText, liked && styles.actionTextActive]}>Like</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.actionButton}>
        <Ionicons name="chatbubble-outline" size={20} color="#B0B3B8" />
        <Text style={styles.actionText}>Comment</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.actionButton}>
        <Ionicons name="share-outline" size={20} color="#B0B3B8" />
        <Text style={styles.actionText}>Share</Text>
      </TouchableOpacity>
    </View>
  );
}

function PostCard({ post }: { post: FacebookPost }) {
  return (
    <View style={styles.postCard}>
      <PostHeader avatar={post.authorAvatar} name={post.authorName} timestamp={post.timestamp} />
      <Text style={styles.postContent}>{post.content}</Text>
      {post.image ? <Image source={{ uri: post.image }} style={styles.postImage} /> : null}
      <PostStats likes={post.likes} comments={post.comments} />
      <View style={styles.divider} />
      <PostActions />
    </View>
  );
}

export default function FacebookScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.feed} showsVerticalScrollIndicator={false}>
        {POSTS.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#18191A',
  },
  feed: {
    paddingBottom: 24,
  },
  postCard: {
    borderBottomWidth: 8,
    borderBottomColor: '#0E0E0F',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 10,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#3A3B3C',
  },
  authorName: {
    color: '#E4E6EB',
    fontSize: 16,
    fontWeight: '700',
  },
  timestamp: {
    color: '#909294',
    fontSize: 13,
    marginTop: 2,
  },
  postContent: {
    color: '#E4E6EB',
    fontSize: 15,
    lineHeight: 21,
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  postImage: {
    width: '100%',
    aspectRatio: 1.45,
    backgroundColor: '#3A3B3C',
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  likesBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  likeIconCircle: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#2E89FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  statsText: {
    color: '#B0B3B8',
    fontSize: 14,
  },
  divider: {
    height: 1,
    backgroundColor: '#3A3B3C',
    marginHorizontal: 16,
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 6,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  actionText: {
    color: '#B0B3B8',
    fontSize: 15,
    fontWeight: '600',
  },
  actionTextActive: {
    color: '#2E89FF',
  },
});
