import { createContext, useContext, useState, useEffect } from 'react';
import {
  collection,
  query,
  where,
  orderBy,
  limit,
  onSnapshot,
  addDoc,
  serverTimestamp,
  GeoPoint,
  updateDoc,
  doc,
  deleteDoc,
  increment,
} from 'firebase/firestore';
import { db } from '../config/firebase';
import { useAuth } from './AuthContext';
import { useGeolocation } from '../hooks/useGeolocation';
import { getDistance, formatDistance } from '../utils/geoUtils';

const PostContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const usePosts = () => useContext(PostContext);

export const PostProvider = ({ children }) => {
  const [posts, setPosts] = useState([]);
  const { user, profile } = useAuth();
  const { position } = useGeolocation();
  const [loading, setLoading] = useState(true);

  // Real-time listener for posts
  useEffect(() => {
    if (!user) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (loading) setLoading(false);
      return;
    }

    setLoading(true);

    // Query posts that haven't expired yet
    const postsRef = collection(db, 'posts');
    const now = new Date();

    const q = query(
      postsRef,
      where('expiresAt', '>', now),
      orderBy('expiresAt', 'asc'),
      orderBy('timestamp', 'desc'),
      limit(50)
    );

    // Real-time listener
    const unsubscribe = onSnapshot(
      q,
      snapshot => {
        const newPosts = snapshot.docs.map(doc => {
          const data = doc.data();

          // Calculate distance if we have user position
          let distance = null;
          let distanceKm = null;
          if (position && data.location) {
            distanceKm = getDistance(
              position.lat,
              position.lng,
              data.location.latitude,
              data.location.longitude
            );
            distance = formatDistance(distanceKm);
          }

          return {
            id: doc.id,
            ...data,
            distance,
            distanceKm,
            timestamp: data.timestamp?.toDate() || new Date(),
            expiresAt: data.expiresAt?.toDate() || new Date(),
          };
        });

        // Filter to only show posts within 50km radius (safe max for city-wide)
        // The specific user radius (e.g. 5km, 10km) is handled in the UI layer
        const nearbyPosts = position
          ? newPosts.filter(p => p.distanceKm === null || p.distanceKm < 50)
          : newPosts;

        setPosts(nearbyPosts);
        setLoading(false);
      },
      error => {
        console.error('Error fetching posts:', error);
        if (error.code === 'failed-precondition') {
          console.warn('Firestore index missing. Check console for link to create it.');
        }
        setLoading(false);
      }
    );

    return unsubscribe;
  }, [user, position, loading]);

  // Create a new post
  const createPost = async (content, type = 'RUMOR') => {
    if (!user || !profile) {
      throw new Error('Must be authenticated to post');
    }

    if (!position) {
      throw new Error('Location access required to post');
    }

    if (!content || content.trim().length === 0) {
      throw new Error('Post content cannot be empty');
    }

    if (content.length > 500) {
      throw new Error('Post content must be less than 500 characters');
    }

    try {
      // Calculate expiration time (24 hours from now, or 1 AM if Midnight Mode)
      const expiresAt = getExpirationTime();

      const postData = {
        content: content.trim(),
        type,
        authorId: user.uid,
        authorName: profile.username || 'Anonymous',
        location: new GeoPoint(position.lat, position.lng),
        timestamp: serverTimestamp(),
        hype: 0,
        expiresAt,
      };

      const docRef = await addDoc(collection(db, 'posts'), postData);

      return docRef.id;
    } catch (error) {
      console.error('Error creating post:', error);
      throw error;
    }
  };

  // Hype a post (like/upvote)
  const hypePost = async postId => {
    if (!user) return;

    try {
      const postRef = doc(db, 'posts', postId);
      await updateDoc(postRef, {
        hype: increment(1),
      });
    } catch (error) {
      console.error('Error hyping post:', error);
    }
  };

  // Delete own post
  const deletePost = async postId => {
    if (!user) return;

    try {
      const post = posts.find(p => p.id === postId);
      if (post && post.authorId === user.uid) {
        const postRef = doc(db, 'posts', postId);
        await deleteDoc(postRef);
      }
    } catch (error) {
      console.error('Error deleting post:', error);
    }
  };

  const value = {
    posts,
    loading,
    createPost,
    hypePost,
    deletePost,
    hasLocationAccess: !!position,
  };

  return <PostContext.Provider value={value}>{children}</PostContext.Provider>;
};

/**
 * Calculate post expiration time
 * - Regular posts: 24 hours from now
 * - Midnight Mode posts: Expire at 1 AM
 */
function getExpirationTime() {
  const now = new Date();
  const hour = now.getHours();

  // If in Midnight Mode (10 PM - 1 AM), expire at 1 AM
  if (hour >= 22 || hour < 1) {
    const expiry = new Date(now);

    // If before 1 AM, expire today at 1 AM
    if (hour < 1) {
      expiry.setHours(1, 0, 0, 0);
    } else {
      // If after 10 PM, expire tomorrow at 1 AM
      expiry.setDate(expiry.getDate() + 1);
      expiry.setHours(1, 0, 0, 0);
    }

    return expiry;
  }

  // Regular post: expire in 24 hours
  const expiry = new Date(now.getTime() + 24 * 60 * 60 * 1000);
  return expiry;
}
