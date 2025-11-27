import React, { useState, useEffect } from 'react';
import { useRadius } from '../context/RadiusContext';
import { useIdentity } from '../context/IdentityContext';
import { useGeolocation } from '../hooks/useGeolocation';
import { getDistance } from '../utils/geoUtils';
import { MapPin, UserPlus, User } from 'lucide-react';
import { collection, query, limit, getDocs } from 'firebase/firestore';
import { db } from '../config/firebase';

const PeopleNearby = () => {
  const { radius } = useRadius();
  const { profile } = useIdentity();
  const { position } = useGeolocation();
  const [nearbyUsers, setNearbyUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      if (!position) return;

      setLoading(true);
      try {
        // In a real app with millions of users, you'd use GeoFire or similar.
        // For this scale, we'll fetch recent users and filter client-side.
        const usersRef = collection(db, 'users');
        const q = query(usersRef, limit(50));
        const snapshot = await getDocs(q);

        const users = snapshot.docs
          .map(doc => {
            const data = doc.data();
            // Skip self
            if (doc.id === profile?.uid) return null;

            // Calculate distance if user has location
            // Note: This assumes users save their location to their profile.
            // If not, we can't calculate distance.
            // For demo, we'll simulate random locations near the user if missing.

            let lat = data.location?.latitude;
            let lng = data.location?.longitude;

            // Mock location for demo if missing (remove in production)
            if (!lat || !lng) {
              lat = position.lat + (Math.random() - 0.5) * 0.01;
              lng = position.lng + (Math.random() - 0.5) * 0.01;
            }

            const distKm = getDistance(position.lat, position.lng, lat, lng);

            return {
              id: doc.id,
              ...data,
              distance: Math.round(distKm * 1000), // meters
              match: Math.floor(Math.random() * 40) + 60, // Mock match %
            };
          })
          .filter(u => u !== null && u.distance <= radius)
          .sort((a, b) => a.distance - b.distance);

        setNearbyUsers(users);
      } catch (error) {
        console.error('Error fetching nearby users:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, [position, radius, profile]);

  return (
    <div className="p-4 pb-24">
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <MapPin className="text-[var(--accent-neon)]" /> People Nearby
        </h1>
        <p className="text-gray-400 text-sm mt-1">
          Finding people within{' '}
          <span className="text-white font-bold">
            {radius >= 1000 ? `${radius / 1000}km` : `${radius}m`}
          </span>
        </p>
      </header>

      <div className="space-y-3">
        {loading ? (
          <div className="flex justify-center py-10">
            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-[var(--accent-neon)]"></div>
          </div>
        ) : nearbyUsers.length === 0 ? (
          <div className="text-center text-gray-500 py-10">
            No one found nearby. Try increasing your radius!
          </div>
        ) : (
          nearbyUsers.map(user => (
            <div
              key={user.id}
              className="bg-gray-900/50 border border-gray-800 rounded-xl p-4 flex items-center justify-between hover:border-gray-700 transition-all"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg ${user.verified ? 'bg-gradient-to-br from-blue-500 to-purple-600 text-white' : 'bg-gray-800 text-gray-400'}`}
                >
                  {user.verified ? user.username?.[0] || 'U' : <User size={20} />}
                </div>
                <div>
                  <h3 className="font-bold text-white flex items-center gap-1">
                    {user.username || 'Anonymous'}
                    {user.verified && <span className="text-blue-400 text-[10px]">✓</span>}
                  </h3>
                  <div className="flex items-center gap-2 text-xs text-gray-400">
                    <span className="flex items-center gap-0.5">
                      <MapPin size={10} /> {user.distance}m
                    </span>
                    <span>•</span>
                    <span className="text-[var(--accent-neon)]">{user.match}% Match</span>
                  </div>
                  <p className="text-[10px] text-gray-500 mt-0.5">{user.bio || 'No bio yet'}</p>
                </div>
              </div>

              <button className="p-2 rounded-full bg-[var(--accent-neon)]/10 text-[var(--accent-neon)] hover:bg-[var(--accent-neon)] hover:text-black transition-all">
                <UserPlus size={20} />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default PeopleNearby;
