import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  onAuthStateChanged, 
  signInWithPopup, 
  signOut,
  User
} from 'firebase/auth';
import { 
  collection, 
  doc, 
  setDoc,
  updateDoc, 
  deleteDoc, 
  onSnapshot, 
  query, 
  orderBy, 
  serverTimestamp 
} from 'firebase/firestore';
import { auth, db, googleProvider, handleFirestoreError, OperationType } from '../firebase';
import { Poster, PosterCategory, UserSession } from '../types';
import { starterTemplates } from '../utils/starterTemplates';

interface AppContextType {
  user: UserSession | null;
  authLoading: boolean;
  posters: Poster[];
  postersLoading: boolean;
  signIn: () => Promise<UserSession>;
  logout: () => Promise<void>;
  createPoster: (posterData: { title: string; category: PosterCategory; description: string; imageUrl: string }) => Promise<void>;
  editPoster: (id: string, posterData: { title: string; category: PosterCategory; description: string; imageUrl: string }) => Promise<void>;
  removePoster: (id: string) => Promise<void>;
  seedStarterTemplates: () => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserSession | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [posters, setPosters] = useState<Poster[]>([]);
  const [postersLoading, setPostersLoading] = useState(true);

  // 1. Listen to Authentication changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser: User | null) => {
      if (firebaseUser) {
        setUser({
          uid: firebaseUser.uid,
          email: firebaseUser.email,
          displayName: firebaseUser.displayName,
          photoURL: firebaseUser.photoURL,
        });
      } else {
        setUser(null);
      }
      setAuthLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // 2. Read Posters in real-time from Firestore (Real-time synchronization)
  useEffect(() => {
    const postersCollection = 'posters';
    const q = query(
      collection(db, postersCollection),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const list: Poster[] = [];
        snapshot.forEach((docSnap) => {
          list.push({
            id: docSnap.id,
            ...docSnap.data(),
          } as Poster);
        });
        setPosters(list);
        setPostersLoading(false);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, postersCollection);
        setPostersLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  // 3. Auth Actions
  const signIn = async (): Promise<UserSession> => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const sessionUser: UserSession = {
        uid: result.user.uid,
        email: result.user.email,
        displayName: result.user.displayName,
        photoURL: result.user.photoURL,
      };
      setUser(sessionUser);
      return sessionUser;
    } catch (error) {
      console.error('Sign in failed:', error);
      throw error;
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
      setUser(null);
    } catch (error) {
      console.error('Sign out failed:', error);
      throw error;
    }
  };

  // 4. Poster Writes (Create)
  const createPoster = async (posterData: { title: string; category: PosterCategory; description: string; imageUrl: string }) => {
    const postersCollection = 'posters';
    // Generate a secure custom ID instead of auto-ID to enforce ID validation controls if needed
    const newPosterRef = doc(collection(db, postersCollection));
    const posterId = newPosterRef.id;

    const payload = {
      title: posterData.title,
      category: posterData.category,
      description: posterData.description,
      imageUrl: posterData.imageUrl,
      ownerId: user ? user.uid : 'anonymous',
      ownerEmail: user ? (user.email || '') : 'Guest User',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };

    try {
      await setDoc(newPosterRef, payload);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `${postersCollection}/${posterId}`);
    }
  };

  // 5. Poster Updates (Update)
  const editPoster = async (id: string, posterData: { title: string; category: PosterCategory; description: string; imageUrl: string }) => {
    const postersCollection = 'posters';
    const posterRef = doc(db, postersCollection, id);

    const payload = {
      title: posterData.title,
      category: posterData.category,
      description: posterData.description,
      imageUrl: posterData.imageUrl,
      updatedAt: serverTimestamp(),
    };

    try {
      await updateDoc(posterRef, payload);
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `${postersCollection}/${id}`);
    }
  };

  // 6. Poster Deletions (Delete)
  const removePoster = async (id: string) => {
    const postersCollection = 'posters';
    const posterRef = doc(db, postersCollection, id);

    try {
      await deleteDoc(posterRef);
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `${postersCollection}/${id}`);
    }
  };

  // 7. Seed template posters
  const seedStarterTemplates = async () => {
    if (!user) throw new Error('Sign in to seed sample posters.');
    
    for (const template of starterTemplates) {
      const postersCollection = 'posters';
      const newPosterRef = doc(collection(db, postersCollection));
      const payload = {
        title: template.title,
        category: template.category,
        description: template.description,
        imageUrl: template.imageUrl,
        ownerId: user.uid,
        ownerEmail: user.email || '',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      try {
        await setDoc(newPosterRef, payload);
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, `${postersCollection}/${newPosterRef.id}`);
      }
    }
  };

  return (
    <AppContext.Provider value={{
      user,
      authLoading,
      posters,
      postersLoading,
      signIn,
      logout,
      createPoster,
      editPoster,
      removePoster,
      seedStarterTemplates
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
