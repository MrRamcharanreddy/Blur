import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users,
  Coffee,
  MapPin,
  Clock,
  Check,
  X,
  Plus,
  MessageCircle,
  ArrowRight,
} from 'lucide-react';
import { useRooms } from '../context/RoomContext';
import { useGamification } from '../context/GamificationContext';
import { useQuests } from '../context/QuestContext';
import { useIdentity } from '../context/IdentityContext';
import { useGeolocation } from '../hooks/useGeolocation';
import toast from 'react-hot-toast';
import {
  collection,
  addDoc,
  query,
  where,
  orderBy,
  onSnapshot,
  serverTimestamp,
  doc,
  updateDoc,
  GeoPoint,
} from 'firebase/firestore';
import { db } from '../config/firebase';

const REQUEST_TYPES = [
  {
    id: 'COFFEE',
    label: 'Coffee Break',
    icon: <Coffee size={18} />,
    color: 'text-[#FFB800]',
    bg: 'bg-[#FFB800]/20',
    border: 'border-[#FFB800]',
  },
  {
    id: 'WALK',
    label: 'Walk & Talk',
    icon: <Users size={18} />,
    color: 'text-[#39FF14]',
    bg: 'bg-[#39FF14]/20',
    border: 'border-[#39FF14]',
  },
  {
    id: 'STUDY',
    label: 'Study Buddy',
    icon: <MapPin size={18} />,
    color: 'text-[#00D4FF]',
    bg: 'bg-[#00D4FF]/20',
    border: 'border-[#00D4FF]',
  },
  {
    id: 'CHAT',
    label: 'Just Chat',
    icon: <MessageCircle size={18} />,
    color: 'text-[#FF006E]',
    bg: 'bg-[#FF006E]/20',
    border: 'border-[#FF006E]',
  },
];

const CompanyRequest = () => {
  const [activeTab, setActiveTab] = useState('BROWSE'); // BROWSE, MY_REQUESTS
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [requests, setRequests] = useState([]);
  const { performAction } = useGamification();
  const { trackAction } = useQuests();
  const { user, profile } = useIdentity();
  const { position } = useGeolocation();
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const interval = setInterval(() => setNow(Date.now()), 60000);
    return () => clearInterval(interval);
  }, []);

  // Fetch requests
  useEffect(() => {
    const requestsRef = collection(db, 'requests');
    const nowTime = new Date();

    const q = query(requestsRef, where('expiresAt', '>', nowTime), orderBy('expiresAt', 'asc'));

    const unsubscribe = onSnapshot(q, snapshot => {
      const newRequests = snapshot.docs.map(doc => {
        const data = doc.data();
        return {
          id: doc.id,
          ...data,
          expiresAt: data.expiresAt?.toDate(),
        };
      });
      setRequests(newRequests);
    });

    return unsubscribe;
  }, []);

  const handleCreateRequest = async e => {
    e.preventDefault();
    if (!user || !position) {
      toast.error('You need to be logged in and have location enabled.');
      return;
    }

    const formData = new FormData(e.target);
    const type = formData.get('type');
    const message = formData.get('message');
    const locationName = formData.get('location');

    try {
      const requestData = {
        type,
        author: profile?.username || 'Anonymous',
        authorId: user.uid,
        message,
        locationName,
        location: new GeoPoint(position.lat, position.lng),
        createdAt: serverTimestamp(),
        expiresAt: new Date(Date.now() + 60 * 60000), // 1 hour
        status: 'OPEN',
      };

      await addDoc(collection(db, 'requests'), requestData);

      setShowCreateModal(false);
      performAction('POST'); // Award points for creating
      toast.success('Request posted! Expires in 1 hour.');
    } catch (error) {
      console.error('Error creating request:', error);
      toast.error('Failed to post request.');
    }
  };

  const navigate = useNavigate();
  const { createNewRoom } = useRooms();

  const handleAccept = async request => {
    if (!user) return;

    try {
      // 1. Create a private chat room
      const roomName = `${request.type} with ${request.author}`;
      const roomId = await createNewRoom(roomName, 'private', {
        capacity: 2,
        duration: 2 * 60 * 60 * 1000, // 2 hours
        metadata: { requestId: request.id },
      });

      if (!roomId) throw new Error('Failed to create room');

      // 2. Update the request with accepted status and roomId
      const reqRef = doc(db, 'requests', request.id);
      await updateDoc(reqRef, {
        status: 'ACCEPTED',
        acceptedBy: user.uid,
        acceptedByName: profile?.username || 'Anonymous',
        roomId: roomId,
      });

      performAction('COMMENT'); // Award points for accepting
      trackAction('ACCEPT_REQUEST'); // Track for weekly quest
      toast.success('Request accepted! Redirecting to chat...');

      // 3. Navigate to the chat room
      navigate(`/room/${roomId}`);
    } catch (error) {
      console.error('Error accepting request:', error);
      toast.error('Failed to accept request.');
    }
  };

  const getTypeInfo = typeId => REQUEST_TYPES.find(t => t.id === typeId) || REQUEST_TYPES[0];

  const displayedRequests =
    activeTab === 'BROWSE'
      ? requests.filter(r => r.status === 'OPEN' && r.authorId !== user?.uid)
      : requests.filter(r => r.authorId === user?.uid || r.acceptedBy === user?.uid);

  return (
    <div className="pb-24 pt-4 px-4 max-w-md mx-auto min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-black text-white tracking-tighter mb-1">
            COMPANY{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)]">
              REQUESTS
            </span>
          </h1>
          <p className="text-xs text-[var(--text-secondary)] font-medium">
            Find someone to hang out with safely.
          </p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)] text-white p-3 rounded-full hover:scale-110 transition-transform shadow-[0_0_20px_rgba(0,212,255,0.4)]"
        >
          <Plus size={24} />
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 mb-6 border-b border-[var(--glass-border)]">
        <button
          className={`pb-3 text-sm font-bold transition-all relative ${activeTab === 'BROWSE' ? 'text-white' : 'text-[var(--text-muted)]'}`}
          onClick={() => setActiveTab('BROWSE')}
        >
          Browse Requests
          {activeTab === 'BROWSE' && (
            <div className="absolute bottom-0 left-0 w-full h-[3px] bg-[var(--primary)] rounded-t-full shadow-[0_0_10px_var(--primary)]" />
          )}
        </button>
        <button
          className={`pb-3 text-sm font-bold transition-all relative ${activeTab === 'MY_REQUESTS' ? 'text-white' : 'text-[var(--text-muted)]'}`}
          onClick={() => setActiveTab('MY_REQUESTS')}
        >
          My Requests
          {activeTab === 'MY_REQUESTS' && (
            <div className="absolute bottom-0 left-0 w-full h-[3px] bg-[var(--secondary)] rounded-t-full shadow-[0_0_10px_var(--secondary)]" />
          )}
        </button>
      </div>

      {/* Request List */}
      <div className="space-y-4">
        {displayedRequests.map(req => {
          const typeInfo = getTypeInfo(req.type);
          const timeLeft = Math.max(0, Math.floor((req.expiresAt - now) / 60000));

          return (
            <div
              key={req.id}
              className="card bg-[var(--glass-bg)] border border-[var(--glass-border)] p-5 relative overflow-hidden group hover:border-[var(--primary)] hover:shadow-[0_0_20px_rgba(0,212,255,0.15)] transition-all duration-300"
            >
              <div
                className={`absolute top-0 left-0 w-1 h-full ${typeInfo.bg.replace('/20', '')}`}
              ></div>

              <div className="flex justify-between items-start mb-3 pl-2">
                <div className="flex items-center gap-3">
                  <div
                    className={`p-2 rounded-xl ${typeInfo.bg} ${typeInfo.color} border ${typeInfo.border}`}
                  >
                    {typeInfo.icon}
                  </div>
                  <div>
                    <span className={`text-sm font-bold ${typeInfo.color} block`}>
                      {typeInfo.label}
                    </span>
                    <span className="text-xs text-[var(--text-secondary)]">by {req.author}</span>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 text-[10px] font-bold text-[var(--text-muted)] bg-black/40 px-3 py-1.5 rounded-full border border-[var(--glass-border)]">
                  <Clock size={12} />
                  <span>{timeLeft}m left</span>
                </div>
              </div>

              <p className="text-[15px] text-white mb-4 pl-2 font-medium leading-relaxed">
                {req.message}
              </p>

              <div className="flex items-center justify-between pl-2">
                <div className="flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
                  <MapPin size={14} className="text-[var(--primary)]" />
                  <span className="font-semibold">{req.locationName}</span>
                </div>
                {req.status === 'OPEN' && req.authorId !== user?.uid && (
                  <button
                    onClick={() => handleAccept(req)}
                    className="bg-[var(--glass-bg)] border border-[var(--glass-border)] hover:bg-[var(--primary)] hover:text-black hover:border-[var(--primary)] text-white text-xs font-bold py-2 px-5 rounded-xl transition-all flex items-center gap-2 shadow-lg"
                  >
                    <Check size={14} /> Accept
                  </button>
                )}
                {req.status === 'ACCEPTED' && (
                  <div className="flex items-center gap-2">
                    <span className="text-[var(--success)] text-xs font-bold flex items-center gap-1.5 bg-[rgba(57,255,20,0.1)] px-3 py-1.5 rounded-lg border border-[var(--success)]">
                      <Check size={14} /> Accepted
                    </span>
                    {req.roomId && (
                      <button
                        onClick={() => navigate(`/room/${req.roomId}`)}
                        className="bg-[var(--primary)] text-black text-xs font-bold px-3 py-1.5 rounded-lg flex items-center gap-1 hover:scale-105 transition-transform"
                      >
                        <MessageCircle size={14} /> Chat
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {displayedRequests.length === 0 && (
          <div className="text-center py-12 px-6">
            <div className="bg-[var(--glass-bg)] border border-[var(--glass-border)] rounded-2xl p-8 flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-[rgba(255,255,255,0.05)] flex items-center justify-center mb-4">
                <Coffee size={32} className="text-[var(--text-muted)]" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">No active requests</h3>
              <p className="text-[var(--text-muted)] text-sm mb-6">
                {activeTab === 'BROWSE'
                  ? 'There are no open requests nearby. Why not create one?'
                  : "You haven't created or accepted any requests yet."}
              </p>
              {activeTab === 'BROWSE' && (
                <button
                  onClick={() => setShowCreateModal(true)}
                  className="px-6 py-2 rounded-full bg-[var(--primary)] text-black font-bold text-sm hover:scale-105 transition-transform shadow-[0_0_15px_rgba(0,212,255,0.4)]"
                >
                  Create Request
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Create Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-md z-[60] flex items-end sm:items-center justify-center p-4 animate-fade-in">
          <div className="bg-[#0a0a0f] border border-[var(--glass-border)] w-full max-w-md rounded-[24px] p-6 animate-slide-up shadow-2xl relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-20 bg-[var(--primary)] opacity-10 blur-[50px] pointer-events-none"></div>

            <div className="flex justify-between items-center mb-6 relative z-10">
              <h2 className="text-xl font-black text-white flex items-center gap-2">
                <Plus className="text-[var(--primary)]" /> New Request
              </h2>
              <button
                onClick={() => setShowCreateModal(false)}
                className="text-[var(--text-muted)] hover:text-white transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleCreateRequest} className="space-y-5 relative z-10">
              <div>
                <label className="block text-xs font-bold text-[var(--text-secondary)] mb-3 uppercase tracking-wider">
                  Request Type
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {REQUEST_TYPES.map(type => (
                    <label key={type.id} className="cursor-pointer group">
                      <input
                        type="radio"
                        name="type"
                        value={type.id}
                        className="peer hidden"
                        defaultChecked={type.id === 'COFFEE'}
                      />
                      <div
                        className={`flex items-center gap-3 p-3 rounded-xl bg-[var(--glass-bg)] border border-[var(--glass-border)] peer-checked:border-[${type.color.split('-')[1]}] peer-checked:bg-[${type.color.split('-')[1]}]/10 transition-all group-hover:bg-[rgba(255,255,255,0.05)]`}
                      >
                        <div className={`${type.color}`}>{type.icon}</div>
                        <span className="text-xs font-bold text-gray-300 group-hover:text-white transition-colors">
                          {type.label}
                        </span>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[var(--text-secondary)] mb-2 uppercase tracking-wider">
                  Location
                </label>
                <div className="relative">
                  <MapPin
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--primary)]"
                  />
                  <input
                    name="location"
                    required
                    placeholder="e.g., Campus Library, Starbucks"
                    className="w-full bg-black/40 border border-[var(--glass-border)] rounded-xl py-3 pl-10 pr-4 text-sm text-white focus:border-[var(--primary)] outline-none transition-colors placeholder:text-[var(--text-muted)]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[var(--text-secondary)] mb-2 uppercase tracking-wider">
                  Message
                </label>
                <textarea
                  name="message"
                  required
                  placeholder="What are you looking for?"
                  rows="3"
                  className="w-full bg-black/40 border border-[var(--glass-border)] rounded-xl p-4 text-sm text-white focus:border-[var(--primary)] outline-none resize-none transition-colors placeholder:text-[var(--text-muted)]"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)] text-white font-bold py-4 rounded-xl hover:scale-[1.02] transition-transform shadow-[0_0_20px_rgba(0,212,255,0.3)]"
              >
                Post Request
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CompanyRequest;
