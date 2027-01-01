import {
  Timestamp,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore/lite';
import {
  OperationType,
  auth,
  db,
  handleFirestoreError,
} from '../firebase';
import {
  LeaderboardEntry,
  RankedExamMode,
  validateUsername,
} from '../utils/lgsRanking';

export interface StudentProfileDoc {
  uid: string;
  username: string;
  targetScore: number;
  createdAtMs: number;
  updatedAtMs: number;
}

const PROFILES_COLLECTION = 'student_profiles';
const RESULTS_COLLECTION = 'exam_results';

function makeSafeId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 10);
  return `${prefix}_${Date.now()}_${rand}`.replace(/[^a-zA-Z0-9_-]/g, '');
}

export async function fetchStudentProfile(
  uid: string
): Promise<StudentProfileDoc | null> {
  const path = `${PROFILES_COLLECTION}/${uid}`;
  try {
    const snap = await getDoc(doc(db, PROFILES_COLLECTION, uid));
    if (!snap.exists()) return null;
    const data = snap.data();
    return {
      uid: String(data.uid ?? uid),
      username: String(data.username ?? ''),
      targetScore: typeof data.targetScore === 'number' ? data.targetScore : 450,
      createdAtMs: data.createdAt instanceof Timestamp ? data.createdAt.toMillis() : Date.now(),
      updatedAtMs: data.updatedAt instanceof Timestamp ? data.updatedAt.toMillis() : Date.now(),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function saveStudentUsername(
  uid: string,
  rawUsername: string,
  targetScore = 450
): Promise<StudentProfileDoc> {
  const validation = validateUsername(rawUsername);
  if (!validation.valid) {
    throw new Error(validation.error ?? 'Geçersiz kullanıcı adı.');
  }

  const safeTarget = Math.min(500, Math.max(100, Math.round(targetScore)));
  const path = `${PROFILES_COLLECTION}/${uid}`;

  try {
    const existingSnap = await getDoc(doc(db, PROFILES_COLLECTION, uid));
    if (existingSnap.exists()) {
      await updateDoc(doc(db, PROFILES_COLLECTION, uid), {
        username: validation.cleaned,
        targetScore: safeTarget,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(doc(db, PROFILES_COLLECTION, uid), {
        uid,
        username: validation.cleaned,
        targetScore: safeTarget,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    return {
      uid,
      username: validation.cleaned,
      targetScore: safeTarget,
      createdAtMs: Date.now(),
      updatedAtMs: Date.now(),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export interface SubmitExamPayload {
  username: string;
  examMode: RankedExamMode;
  examTitle: string;
  score: number;
  totalNet: number;
  correct: number;
  wrong: number;
  blank: number;
  durationSeconds: number;
  turkceNet: number;
  matematikNet: number;
  fenNet: number;
  inkilapNet: number;
  dinNet: number;
  ingilizceNet: number;
}

export async function submitExamResult(
  payload: SubmitExamPayload
): Promise<string> {
  const user = auth.currentUser;
  if (!user) {
    throw new Error('Sonucunu sıralamaya kaydetmek için önce giriş yapmalısın.');
  }

  const validation = validateUsername(payload.username);
  if (!validation.valid) {
    throw new Error(validation.error ?? 'Geçersiz kullanıcı adı.');
  }

  const clampNet = (n: number) => Math.min(20, Math.max(0, Number(n.toFixed(2))));
  const resultId = makeSafeId('lgs');
  const path = `${RESULTS_COLLECTION}/${resultId}`;

  const sanitizedTitle = payload.examTitle.trim().slice(0, 80);
  const safeCorrect = Math.min(90, Math.max(0, Math.round(payload.correct)));
  const safeWrong = Math.min(90 - safeCorrect, Math.max(0, Math.round(payload.wrong)));
  const safeBlank = Math.min(90 - safeCorrect - safeWrong, Math.max(0, Math.round(payload.blank)));
  const safeTotalNet = Math.min(90, Math.max(0, Number(payload.totalNet.toFixed(2))));
  const safeScore = Math.min(500, Math.max(100, Number(payload.score.toFixed(2))));
  const safeDuration = Math.min(86400, Math.max(0, Math.round(payload.durationSeconds)));

  try {
    await setDoc(doc(db, RESULTS_COLLECTION, resultId), {
      userId: user.uid,
      username: validation.cleaned,
      examMode: payload.examMode,
      examTitle: sanitizedTitle.length >= 3 ? sanitizedTitle : 'LGS Genel Deneme',
      score: safeScore,
      totalNet: safeTotalNet,
      correct: safeCorrect,
      wrong: safeWrong,
      blank: safeBlank,
      durationSeconds: safeDuration,
      turkceNet: clampNet(payload.turkceNet),
      matematikNet: clampNet(payload.matematikNet),
      fenNet: clampNet(payload.fenNet),
      inkilapNet: clampNet(payload.inkilapNet),
      dinNet: clampNet(payload.dinNet),
      ingilizceNet: clampNet(payload.ingilizceNet),
      createdAt: serverTimestamp(),
    });
    return resultId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchLeaderboard(
  examMode: RankedExamMode
): Promise<LeaderboardEntry[]> {
  try {
    const q = query(
      collection(db, RESULTS_COLLECTION),
      where('examMode', '==', examMode),
      limit(100)
    );
    const snap = await getDocs(q);
    return snap.docs.map((docSnap) => {
      const data = docSnap.data();
      return {
        id: docSnap.id,
        userId: String(data.userId ?? ''),
        username: String(data.username ?? 'Öğrenci'),
        examMode:
          data.examMode === 'aralik-genel-1'
            ? 'aralik-genel-1'
            : data.examMode === 'karma-tum'
              ? 'karma-tum'
              : data.examMode === 'yeni-nesil-1-2'
                ? 'yeni-nesil-1-2'
                : data.examMode === 'yeni-nesil-7-sinif'
                  ? 'yeni-nesil-7-sinif'
                  : 'genel-unite-1',
        examTitle: String(data.examTitle ?? 'Genel Deneme'),
        score: typeof data.score === 'number' ? data.score : 100,
        totalNet: typeof data.totalNet === 'number' ? data.totalNet : 0,
        correct: typeof data.correct === 'number' ? data.correct : 0,
        wrong: typeof data.wrong === 'number' ? data.wrong : 0,
        blank: typeof data.blank === 'number' ? data.blank : 0,
        durationSeconds:
          typeof data.durationSeconds === 'number' ? data.durationSeconds : 0,
        turkceNet: typeof data.turkceNet === 'number' ? data.turkceNet : 0,
        matematikNet:
          typeof data.matematikNet === 'number' ? data.matematikNet : 0,
        fenNet: typeof data.fenNet === 'number' ? data.fenNet : 0,
        inkilapNet: typeof data.inkilapNet === 'number' ? data.inkilapNet : 0,
        dinNet: typeof data.dinNet === 'number' ? data.dinNet : 0,
        ingilizceNet:
          typeof data.ingilizceNet === 'number' ? data.ingilizceNet : 0,
        createdAtMs:
          data.createdAt instanceof Timestamp ? data.createdAt.toMillis() : 0,
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, RESULTS_COLLECTION);
  }
}

export async function deleteMyExamResult(resultId: string): Promise<void> {
  const path = `${RESULTS_COLLECTION}/${resultId}`;
  try {
    await deleteDoc(doc(db, RESULTS_COLLECTION, resultId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
