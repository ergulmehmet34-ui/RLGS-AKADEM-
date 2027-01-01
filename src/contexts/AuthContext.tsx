import {
  ReactNode,
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react';
import {
  User,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import { auth, googleProvider } from '../firebase';
import {
  StudentProfileDoc,
  fetchStudentProfile,
  saveStudentUsername,
} from '../services/rankingService';
import {
  USERNAME_MAX_LENGTH,
  USERNAME_MIN_LENGTH,
} from '../utils/lgsRanking';

interface AuthContextValue {
  user: User | null;
  profile: StudentProfileDoc | null;
  authReady: boolean;
  profileLoading: boolean;
  authError: string | null;
  signInGoogle: () => Promise<void>;
  signOutStudent: () => Promise<void>;
  updateUsername: (username: string, targetScore?: number) => Promise<StudentProfileDoc>;
  clearAuthError: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function buildSafeUsernameFromGoogle(nextUser: User): string {
  const emailLocal = nextUser.email?.split('@')[0] ?? '';
  const candidates = [nextUser.displayName ?? '', emailLocal];
  for (const raw of candidates) {
    const cleaned = raw
      .replace(/[^a-zA-Z0-9çÇğĞıİöÖşŞüÜ_\- ]/g, '')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, USERNAME_MAX_LENGTH)
      .trim();
    if (cleaned.length >= USERNAME_MIN_LENGTH) {
      return cleaned;
    }
  }
  return `Ogrenci_${nextUser.uid.replace(/[^a-zA-Z0-9]/g, '').slice(0, 6) || 'LGS'}`;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<StudentProfileDoc | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [profileLoading, setProfileLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      setAuthError(null);
      if (nextUser) {
        setProfileLoading(true);
        try {
          let loaded = await fetchStudentProfile(nextUser.uid);
          if (!loaded) {
            const autoName = buildSafeUsernameFromGoogle(nextUser);
            try {
              loaded = await saveStudentUsername(nextUser.uid, autoName, 450);
            } catch {
              loaded = null;
            }
          }
          setProfile(loaded);
        } catch {
          setProfile(null);
        } finally {
          setProfileLoading(false);
          setAuthReady(true);
        }
      } else {
        setProfile(null);
        setProfileLoading(false);
        setAuthReady(true);
      }
    });
    return unsubscribe;
  }, []);

  const signInGoogle = async () => {
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      const msg =
        error instanceof Error ? error.message : 'Giriş yapılırken bir hata oluştu.';
      if (msg.includes('popup-closed-by-user')) {
        setAuthError('Giriş penceresi kapatıldı. Tekrar deneyebilirsin.');
      } else {
        setAuthError('Google ile giriş yapılamadı. Lütfen tekrar dene.');
      }
    }
  };

  const signOutStudent = async () => {
    setAuthError(null);
    try {
      await signOut(auth);
      setProfile(null);
    } catch {
      setAuthError('Çıkış yapılırken bir hata oluştu.');
    }
  };

  const updateUsername = async (username: string, targetScore = 450) => {
    if (!user) {
      throw new Error('Kullanıcı adı oluşturmak için önce giriş yapmalısın.');
    }
    const saved = await saveStudentUsername(user.uid, username, targetScore);
    setProfile(saved);
    return saved;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        authReady,
        profileLoading,
        authError,
        signInGoogle,
        signOutStudent,
        updateUsername,
        clearAuthError: () => setAuthError(null),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useStudentAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useStudentAuth must be used inside AuthProvider');
  }
  return ctx;
}
