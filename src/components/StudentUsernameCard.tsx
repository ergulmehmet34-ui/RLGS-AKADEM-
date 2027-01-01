import { FormEvent, useEffect, useState } from 'react';
import { Check, LogIn, LogOut, Pencil, User } from 'lucide-react';
import { useStudentAuth } from '../contexts/AuthContext';
import {
  USERNAME_MAX_LENGTH,
  USERNAME_MIN_LENGTH,
  validateUsername,
} from '../utils/lgsRanking';

interface StudentUsernameCardProps {
  targetScore?: number;
  compact?: boolean;
  heading?: string;
  description?: string;
  onProfileSaved?: (username: string) => void;
}

export default function StudentUsernameCard({
  targetScore = 450,
  compact = false,
  heading = 'Google Hesabı',
  description = 'Genel denemelere katılmak ve sonuçlarını sıralamada görmek için yalnızca Google hesabınla giriş yapman yeterli.',
  onProfileSaved,
}: StudentUsernameCardProps) {
  const {
    user,
    profile,
    authReady,
    profileLoading,
    authError,
    signInGoogle,
    signOutStudent,
    updateUsername,
  } = useStudentAuth();

  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState('');
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [savedToast, setSavedToast] = useState(false);

  useEffect(() => {
    if (profile?.username) {
      setDraft(profile.username);
    }
  }, [profile?.username]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSavedToast(false);

    const check = validateUsername(draft);
    if (!check.valid) {
      setErrorMsg(check.error ?? 'Geçersiz kullanıcı adı.');
      return;
    }

    setSaving(true);
    try {
      const saved = await updateUsername(check.cleaned, targetScore);
      setEditing(false);
      setSavedToast(true);
      onProfileSaved?.(saved.username);
      window.setTimeout(() => setSavedToast(false), 2500);
    } catch (error) {
      setErrorMsg(
        error instanceof Error
          ? error.message
          : 'Kullanıcı adı kaydedilemedi. Lütfen tekrar dene.'
      );
    } finally {
      setSaving(false);
    }
  };

  if (!authReady || profileLoading) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <p className="text-sm text-slate-500 dark:text-slate-400">Hesap bilgileri yükleniyor...</p>
      </div>
    );
  }

  // Not signed in
  if (!user) {
    return (
      <div
        className={`rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 ${
          compact ? 'p-4' : 'p-6'
        }`}
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-xl">
            <p className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
              <User className="h-4 w-4 text-[#0F2D59] dark:text-amber-400" aria-hidden="true" />
              {heading}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-400">
              {description}
            </p>
            {authError && (
              <p className="mt-2 text-xs font-medium text-red-700 dark:text-red-400">{authError}</p>
            )}
          </div>
          <button
            type="button"
            onClick={() => void signInGoogle()}
            className="inline-flex h-10 items-center justify-center gap-2 self-start rounded-lg bg-[#0F2D59] px-5 text-sm font-medium text-white transition-colors hover:bg-[#193d73] whitespace-nowrap shrink-0 sm:self-auto"
          >
            <LogIn className="h-4 w-4" aria-hidden="true" />
            Google ile Giriş Yap
          </button>
        </div>
      </div>
    );
  }

  const showForm = !profile || editing;

  return (
    <div
      className={`rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 ${
        compact ? 'p-4' : 'p-6'
      }`}
    >
      {showForm ? (
        <form onSubmit={(e) => void handleSubmit(e)} className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
                {profile ? 'Kullanıcı Adını Güncelle' : 'Kullanıcı Adını Oluştur'}
              </p>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                Sıralamada e-posta adresin değil, yalnızca bu kullanıcı adı görünür (
                {USERNAME_MIN_LENGTH}–{USERNAME_MAX_LENGTH} karakter).
              </p>
            </div>
            <button
              type="button"
              onClick={() => void signOutStudent()}
              className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              Çıkış
            </button>
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row">
            <label htmlFor="student-username-input" className="sr-only">
              Kullanıcı adı
            </label>
            <input
              id="student-username-input"
              type="text"
              value={draft}
              maxLength={USERNAME_MAX_LENGTH}
              onChange={(e) => {
                setDraft(e.target.value);
                setErrorMsg(null);
              }}
              placeholder="Örn: Efe8A, ZeynepLGS"
              className="h-10 flex-1 rounded-lg border border-slate-300 bg-[#F8FAFC] px-3.5 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:border-[#0F2D59] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:bg-slate-900"
            />
            <div className="flex items-center gap-2">
              <button
                type="submit"
                disabled={saving}
                className="inline-flex h-10 items-center justify-center rounded-lg bg-[#0F2D59] px-5 text-sm font-medium text-white transition-colors hover:bg-[#193d73] disabled:opacity-60 whitespace-nowrap shrink-0"
              >
                {saving ? 'Kaydediliyor...' : 'Kaydet'}
              </button>
              {profile && editing && (
                <button
                  type="button"
                  onClick={() => {
                    setEditing(false);
                    setDraft(profile.username);
                    setErrorMsg(null);
                  }}
                  className="inline-flex h-10 items-center rounded-lg border border-slate-300 bg-white px-3.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  Vazgeç
                </button>
              )}
            </div>
          </div>

          {errorMsg && (
            <p className="text-xs font-medium text-red-700 dark:text-red-400">{errorMsg}</p>
          )}
        </form>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-800/70 dark:bg-emerald-950/40 dark:text-emerald-300">
              <User className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Sıralama Kullanıcı Adın</p>
              <p className="flex items-center gap-2 font-display text-base font-bold text-slate-900 dark:text-slate-100">
                {profile.username}
                {savedToast && (
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    Kaydedildi
                  </span>
                )}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setDraft(profile.username);
                setEditing(true);
              }}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
              Adı Değiştir
            </button>
            <button
              type="button"
              onClick={() => void signOutStudent()}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:bg-slate-800"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              Çıkış
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
