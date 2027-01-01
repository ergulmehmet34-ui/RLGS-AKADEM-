import { useEffect, useState } from 'react';
import { Pause, Play, RotateCcw, Wifi, WifiOff, BatteryCharging, BatteryLow, Sparkles, ShieldAlert } from 'lucide-react';

interface UnitAnimationStageProps {
  unitId: number;
  accent: string;
}

interface SceneCaption {
  title: string;
  en: string;
  tr: string;
}

const UNIT_SCENES: Record<number, SceneCaption[]> = {
  1: [
    {
      title: '1. Tanışma',
      en: 'Lina sat alone at lunch and read a book.',
      tr: 'Lina öğle yemeğinde tek başına oturup kitap okuyordu.',
    },
    {
      title: '2. Paylaşım',
      en: 'She gave me half of her sandwich without a word.',
      tr: 'Hiç konuşmadan sandviçinin yarısını benimle paylaştı.',
    },
    {
      title: '3. Davet',
      en: '"Would you like to come over?" — "I\'d love to!"',
      tr: '"Bize gelmek ister misin?" — "Çok isterim!"',
    },
  ],
  2: [
    {
      title: '1. Müzik Ritmi',
      en: "I'm crazy about music. I go to concerts twice a month.",
      tr: 'Müziğe bayılırım. Ayda iki kez konsere giderim.',
    },
    {
      title: '2. Tarz ve Tercih',
      en: 'I prefer casual clothes to formal ties.',
      tr: 'Gündelik kıyafetleri kravata tercih ederim.',
    },
    {
      title: '3. Boş Zaman',
      en: 'Pop is the most popular; jazz has only 3 students.',
      tr: 'En popüler tür pop; caz yalnızca 3 öğrenci tarafından seçildi.',
    },
  ],
  3: [
    {
      title: '1. First: Doğrama',
      en: 'First, chop two peppers and three tomatoes.',
      tr: 'Önce iki biber ve üç domatesi doğra.',
    },
    {
      title: '2. Then: Kızartma',
      en: 'Then, heat some oil in a pan and fry the peppers.',
      tr: 'Sonra tavada biraz yağ ısıtıp biberleri kızart.',
    },
    {
      title: '3. After that: Domates',
      en: 'After that, add the tomatoes and cook for ten minutes.',
      tr: 'Ondan sonra domatesleri ekleyip 10 dakika pişir.',
    },
    {
      title: '4. Next & Finally: Yumurta',
      en: 'Break three eggs, stir slowly, then serve with bread!',
      tr: 'Üç yumurta kır, yavaşça karıştır ve ekmekle servis et!',
    },
  ],
  4: [
    {
      title: '1. Arama Çalıyor',
      en: 'Ring ring! "Good afternoon, Dr Soylu\'s office."',
      tr: 'Çalıyor! "İyi günler, Dr. Soylu\'nun muayenehanesi."',
    },
    {
      title: '2. Gizli Mesaj: CALL ME',
      en: '222(C) 2(A) 555(L) 555(L) · 6(M) 33(E)',
      tr: 'Eski telefon tuşlarıyla: CALL ME',
    },
    {
      title: '3. Gizli Mesaj: AFTER SCHOOL',
      en: '2-333-8-33-777 · 7777-222-44-666-666-555',
      tr: 'Tam mesaj: CALL ME AFTER SCHOOL',
    },
  ],
  5: [
    {
      title: '1. Çevrim İçi',
      en: 'Always use a strong password and ask before downloading.',
      tr: 'Her zaman güçlü şifre kullan, indirmeden önce sor.',
    },
    {
      title: '2. Çevrim Dışı Hafta',
      en: 'On the third day, we played board games and read books!',
      tr: 'Üçüncü gün kutu oyunu oynadık ve kitap okuduk!',
    },
    {
      title: '3. Dengeli Kullanım',
      en: 'Now I use the Internet for one hour a day.',
      tr: 'Artık günde bir saat internet kullanıyorum.',
    },
  ],
  6: [
    {
      title: '1. Skydiving',
      en: 'You need a parachute when jumping out of a plane.',
      tr: 'Uçaktan atlarken paraşüte ihtiyacın olur.',
    },
    {
      title: '2. Kayaking',
      en: 'You sit in a small boat and use a paddle.',
      tr: 'Küçük bir teknede oturup kürek kullanırsın.',
    },
    {
      title: '3. Cesaret Adımı',
      en: '"I was terrified. But it was more exciting than scary!"',
      tr: '"Çok korkmuştum ama korkutucudan çok heyecan vericiydi!"',
    },
  ],
  7: [
    {
      title: '1. Kapadokya',
      en: 'We got up at four and watched hot-air balloons!',
      tr: 'Saat dörtte kalkıp sıcak hava balonlarını izledik!',
    },
    {
      title: '2. Göbeklitepe',
      en: 'It is more than eleven thousand years old.',
      tr: 'On bir bin yıldan daha eski bir antik alan.',
    },
    {
      title: '3. Uzungöl',
      en: 'Green mountains, quiet lake and a small souvenir.',
      tr: 'Yeşil dağlar, sakin göl ve küçük bir hatıra eşyası.',
    },
  ],
  8: [
    {
      title: '1. Pırıl Görevde',
      en: 'On the first day, Pırıl vacuumed the carpets.',
      tr: 'İlk gün Pırıl halıları süpürdü. Kedi pek sevmedi!',
    },
    {
      title: '2. Pil Bitti!',
      en: 'On Sunday, its battery was dead. The house was messy!',
      tr: 'Pazar günü pili bitti ve ev yeniden dağıldı.',
    },
    {
      title: '3. İş Bölümü',
      en: 'Now we share the chores, and Pırıl vacuums.',
      tr: 'Artık ev işlerini paylaşıyoruz, Pırıl ise süpürüyor.',
    },
  ],
  9: [
    {
      title: '1. Dans Eden Üzümler',
      en: 'Gas bubbles lift the raisins up, pop at the top, and they sink!',
      tr: 'Gaz kabarcıkları üzümleri yukarı taşır, tepede patlar ve üzümler iner!',
    },
    {
      title: '2. Aziz Sancar',
      en: 'He studied how cells repair damaged DNA and won the Nobel Prize.',
      tr: 'Hücrelerin hasarlı DNA\'yı nasıl onardığını keşfetti ve Nobel kazandı.',
    },
    {
      title: '3. Laboratuvar Güvenliği',
      en: 'Put on your lab coat, gloves and goggles first!',
      tr: 'Önce önlüğünü, eldivenini ve koruyucu gözlüğünü tak!',
    },
  ],
  10: [
    {
      title: '1. DROP — Çök',
      en: 'Drop to your knees when the ground shakes.',
      tr: 'Yer sarsıldığında hemen dizlerinin üstüne çök.',
    },
    {
      title: '2. COVER — Kapan',
      en: 'Cover your head and get under a strong table.',
      tr: 'Başını koru ve sağlam bir masanın altına gir.',
    },
    {
      title: '3. HOLD ON — Tutun',
      en: 'Hold on until the shaking stops, then use the stairs!',
      tr: 'Sarsıntı durana kadar tutun, sonra merdivenleri kullan!',
    },
  ],
};

function FriendshipScene({ step }: { step: number }) {
  return (
    <svg viewBox="0 0 420 200" className="h-full w-full" role="img" aria-label="Friendship animasyon sahnesi">
      <rect width="420" height="200" fill="#FDF3EF" />
      <circle cx="70" cy="40" r="24" fill="#FDE1D5" />
      <circle cx="350" cy="160" r="32" fill="#FBE5DA" />
      {/* Speech bubbles */}
      <g className={step === 2 ? 'su8-float' : 'su8-float-slow'}>
        <rect x="30" y="24" width="152" height="36" rx="14" fill="#FFFFFF" stroke="#C85A32" strokeWidth="2" />
        <polygon points="105,60 115,72 122,60" fill="#FFFFFF" stroke="#C85A32" strokeWidth="2" />
        <rect x="104" y="57" width="19" height="5" fill="#FFFFFF" />
        <text x="106" y="46" textAnchor="middle" fill="#0F2D59" fontSize="11.5" fontWeight="700">
          {step === 0 ? 'Sit with me!' : step === 1 ? 'Half for you!' : 'Would you like to come?'}
        </text>
      </g>
      <g className="su8-float">
        <rect x="242" y="34" width="144" height="36" rx="14" fill="#F59E0B" />
        <polygon points="292,70 282,82 308,70" fill="#F59E0B" />
        <text x="314" y="56" textAnchor="middle" fill="#0F2D59" fontSize="11.5" fontWeight="700">
          {step === 0 ? 'Hi! I am Lina.' : step === 1 ? 'You are generous!' : "I'd love to!"}
        </text>
      </g>
      {/* Left friend */}
      <g transform="translate(120, 96)">
        <path d="M-24 68 C-24 38, 24 38, 24 68 Z" fill="#C85A32" />
        <circle cx="0" cy="18" r="21" fill="#F4C7A1" stroke="#0F2D59" strokeWidth="2" />
        <path d="M-21 15 C-18 -8, 18 -8, 21 15 C14 5, -14 5, -21 15 Z" fill="#3B2F2F" />
        <circle cx="-7" cy="18" r="2.2" fill="#0F2D59" />
        <circle cx="7" cy="18" r="2.2" fill="#0F2D59" />
        <path d="M-6 26 Q0 32 6 26" fill="none" stroke="#0F2D59" strokeWidth="2" strokeLinecap="round" />
      </g>
      {/* Right friend */}
      <g transform="translate(300, 96)">
        <path d="M-24 68 C-24 38, 24 38, 24 68 Z" fill="#2F847B" />
        <path d="M-22 14 C-25 42, -16 48, -10 40 L10 40 C16 48, 25 42, 22 14 Z" fill="#6E4427" />
        <circle cx="0" cy="18" r="21" fill="#F6D0B1" stroke="#0F2D59" strokeWidth="2" />
        <path d="M-21 14 C-16 -6, 16 -6, 21 14 C12 6, -12 6, -21 14 Z" fill="#6E4427" />
        <circle cx="-7" cy="18" r="2.2" fill="#0F2D59" />
        <circle cx="7" cy="18" r="2.2" fill="#0F2D59" />
        <path d="M-6 26 Q0 32 6 26" fill="none" stroke="#0F2D59" strokeWidth="2" strokeLinecap="round" />
      </g>
      {/* Center prop: sandwich / envelope / book */}
      <g transform="translate(210, 126)" className="su8-float-slow">
        {step === 2 ? (
          <g>
            <rect x="-24" y="-15" width="48" height="30" rx="5" fill="#FDE68A" stroke="#0F2D59" strokeWidth="2" />
            <polyline points="-22,-13 0,4 22,-13" fill="none" stroke="#0F2D59" strokeWidth="2" />
          </g>
        ) : step === 1 ? (
          <g>
            <polygon points="-24,10 0,-18 24,10" fill="#FBBF24" stroke="#0F2D59" strokeWidth="2" />
            <line x1="-18" y1="3" x2="18" y2="3" stroke="#16A34A" strokeWidth="3.5" />
            <line x1="-14" y1="-2" x2="14" y2="-2" stroke="#DC2626" strokeWidth="2.5" />
          </g>
        ) : (
          <g>
            <rect x="-20" y="-14" width="40" height="28" rx="4" fill="#FFFFFF" stroke="#0F2D59" strokeWidth="2" />
            <line x1="0" y1="-14" x2="0" y2="14" stroke="#0F2D59" strokeWidth="2" />
            <line x1="-14" y1="-5" x2="-5" y2="-5" stroke="#94A3B8" strokeWidth="2" />
            <line x1="5" y1="-5" x2="14" y2="-5" stroke="#94A3B8" strokeWidth="2" />
          </g>
        )}
      </g>
      <rect x="0" y="164" width="420" height="36" fill="#0F2D59" opacity="0.08" />
    </svg>
  );
}

function TeenLifeScene({ step }: { step: number }) {
  const bars = [
    { h: 78, color: '#C85A32', label: 'pop', delay: '0s' },
    { h: 56, color: '#D4A017', label: 'rap', delay: '0.18s' },
    { h: 46, color: '#2B629D', label: 'rock', delay: '0.32s' },
    { h: 32, color: '#6E5299', label: 'cls', delay: '0.12s' },
    { h: 22, color: '#2F8546', label: 'jazz', delay: '0.28s' },
  ];
  return (
    <svg viewBox="0 0 420 200" className="h-full w-full" role="img" aria-label="Teen Life müzik animasyonu">
      <rect width="420" height="200" fill="#F5F2FA" />
      {/* Floating music notes */}
      <g className="su8-float" transform="translate(65, 52)">
        <circle cx="0" cy="18" r="6" fill="#6E5299" />
        <line x1="5" y1="18" x2="5" y2="-6" stroke="#6E5299" strokeWidth="3" />
        <path d="M5 -6 L18 -10 L18 -2 L5 2 Z" fill="#6E5299" />
      </g>
      <g className="su8-float-slow" transform="translate(345, 44)">
        <circle cx="0" cy="16" r="5" fill="#C85A32" />
        <line x1="4.5" y1="16" x2="4.5" y2="-6" stroke="#C85A32" strokeWidth="2.8" />
        <circle cx="16" cy="12" r="5" fill="#C85A32" />
        <line x1="20.5" y1="12" x2="20.5" y2="-10" stroke="#C85A32" strokeWidth="2.8" />
        <line x1="4" y1="-6" x2="21" y2="-10" stroke="#C85A32" strokeWidth="4" />
      </g>
      {/* Headphones */}
      <g transform="translate(120, 108)" className="su8-float">
        <path d="M-36 0 A36 36 0 0 1 36 0" fill="none" stroke="#0F2D59" strokeWidth="8" strokeLinecap="round" />
        <rect x="-46" y="-4" width="16" height="36" rx="7" fill="#6E5299" stroke="#0F2D59" strokeWidth="2.5" />
        <rect x="30" y="-4" width="16" height="36" rx="7" fill="#6E5299" stroke="#0F2D59" strokeWidth="2.5" />
        <circle cx="0" cy="14" r="14" fill="#FFFFFF" stroke="#6E5299" strokeWidth="2" />
        <text x="0" y="18" textAnchor="middle" fill="#0F2D59" fontSize="9.5" fontWeight="700">
          {step === 1 ? 'CASUAL' : step === 2 ? '40' : 'LIVE'}
        </text>
      </g>
      {/* Animated equalizer bars */}
      <g transform="translate(215, 154)">
        <rect x="-12" y="-104" width="150" height="122" rx="12" fill="#FFFFFF" stroke="#DDD6FE" strokeWidth="2" />
        {bars.map((b, i) => (
          <g key={b.label} transform={`translate(${i * 27 + 6}, 0)`}>
            <rect
              x="0"
              y={-b.h}
              width="16"
              height={b.h}
              rx="4"
              fill={b.color}
              className="su8-eq-bar"
              style={{ animationDelay: b.delay }}
            />
            <text x="8" y="12" textAnchor="middle" fill="#475569" fontSize="8.5" fontWeight="700">
              {b.label}
            </text>
          </g>
        ))}
        <text x="64" y="-88" textAnchor="middle" fill="#0F2D59" fontSize="9.5" fontWeight="700">
          {step === 2 ? 'Pop: 14 · Rap: 10 · Rock: 8' : 'Teen Music Survey'}
        </text>
      </g>
    </svg>
  );
}

function KitchenScene({ step }: { step: number }) {
  return (
    <svg viewBox="0 0 420 200" className="h-full w-full" role="img" aria-label="In the Kitchen menemen animasyonu">
      <rect width="420" height="200" fill="#FCF5EC" />
      {/* Counter */}
      <rect x="0" y="156" width="420" height="44" fill="#E9D5C0" />
      {/* Steam plumes */}
      {step >= 1 && (
        <g stroke="#B86B1E" strokeWidth="3.5" fill="none" strokeLinecap="round">
          <path d="M180 86 Q172 68 182 52" className="su8-steam" style={{ animationDelay: '0s' }} />
          <path d="M210 82 Q220 62 208 44" className="su8-steam" style={{ animationDelay: '0.5s' }} />
          <path d="M240 86 Q234 68 244 52" className="su8-steam" style={{ animationDelay: '1.0s' }} />
        </g>
      )}
      {/* Pan */}
      <g transform="translate(210, 134)">
        <line x1="78" y1="0" x2="146" y2="-18" stroke="#4A2E1B" strokeWidth="10" strokeLinecap="round" />
        <ellipse cx="0" cy="0" rx="84" ry="26" fill="#334155" stroke="#0F2D59" strokeWidth="3" />
        <ellipse cx="0" cy="-2" rx="72" ry="19" fill={step >= 2 ? '#DC2626' : step === 1 ? '#FDE68A' : '#1E293B'} />
        {/* Peppers */}
        <circle cx="-30" cy="-3" r="6" fill="#16A34A" />
        <circle cx="-8" cy="2" r="5" fill="#16A34A" />
        <circle cx="24" cy="-4" r="6" fill="#16A34A" />
        {/* Tomatoes */}
        {step >= 2 && (
          <g>
            <circle cx="-18" cy="4" r="7" fill="#EF4444" />
            <circle cx="10" cy="-5" r="7" fill="#EF4444" />
            <circle cx="38" cy="2" r="6" fill="#EF4444" />
          </g>
        )}
        {/* Eggs */}
        {step >= 3 && (
          <g className="su8-float-slow">
            <ellipse cx="-24" cy="-4" rx="14" ry="9" fill="#FFFFFF" />
            <circle cx="-24" cy="-4" r="5" fill="#F59E0B" />
            <ellipse cx="18" cy="2" rx="14" ry="9" fill="#FFFFFF" />
            <circle cx="18" cy="2" r="5" fill="#F59E0B" />
          </g>
        )}
      </g>
      {/* Cutting board on left */}
      <g transform="translate(64, 144)">
        <rect x="-36" y="-8" width="72" height="18" rx="6" fill="#B86B1E" />
        <circle cx="-16" cy="-14" r="8" fill="#EF4444" stroke="#7F1D1D" strokeWidth="1.5" />
        <rect x="6" y="-20" width="18" height="10" rx="5" fill="#16A34A" stroke="#14532D" strokeWidth="1.5" />
      </g>
      {/* Step badge */}
      <rect x="128" y="18" width="164" height="28" rx="14" fill="#0F2D59" />
      <text x="210" y="36" textAnchor="middle" fill="#FDE68A" fontSize="11.5" fontWeight="700">
        {step === 0
          ? 'Step 1: Chop peppers'
          : step === 1
          ? 'Step 2: Fry in oil'
          : step === 2
          ? 'Step 3: Add tomatoes'
          : 'Step 4: Break eggs & serve!'}
      </text>
    </svg>
  );
}

function PhoneScene({ step }: { step: number }) {
  const keys = ['1', '2 ABC', '3 DEF', '4 GHI', '5 JKL', '6 MNO', '7 PQRS', '8 TUV', '9 WXYZ'];
  const activeKey = step === 1 ? '2 ABC' : step === 2 ? '7 PQRS' : '5 JKL';
  return (
    <svg viewBox="0 0 420 200" className="h-full w-full" role="img" aria-label="On the Phone animasyon sahnesi">
      <rect width="420" height="200" fill="#EEF8F1" />
      {/* Pulse rings */}
      <circle cx="110" cy="100" r="46" fill="none" stroke="#2F8546" strokeWidth="3" className="su8-pulse-ring" />
      <circle cx="110" cy="100" r="46" fill="none" stroke="#2F8546" strokeWidth="2.5" className="su8-pulse-ring" style={{ animationDelay: '0.65s' }} />
      {/* Phone icon */}
      <g transform="translate(110, 100)">
        <rect x="-34" y="-56" width="68" height="112" rx="14" fill="#0F2D59" />
        <rect x="-28" y="-42" width="56" height="80" rx="6" fill="#FFFFFF" />
        <circle cx="0" cy="-12" r="14" fill="#2F8546" />
        <path d="M-6 -14 C-4 -10, 2 -6, 6 -8" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
        <text x="0" y="18" textAnchor="middle" fill="#0F2D59" fontSize="8" fontWeight="700">
          {step === 0 ? 'CALLING...' : 'MESSAGE!'}
        </text>
        <circle cx="0" cy="47" r="4" fill="#94A3B8" />
      </g>
      {/* Keypad cipher */}
      <g transform="translate(204, 24)">
        <rect x="0" y="0" width="184" height="152" rx="14" fill="#FFFFFF" stroke="#2F8546" strokeWidth="2" />
        <text x="92" y="20" textAnchor="middle" fill="#0F2D59" fontSize="10" fontWeight="700">
          {step === 0 ? 'Old Phone Keypad' : step === 1 ? 'CALL ME' : 'CALL ME AFTER SCHOOL'}
        </text>
        {keys.map((k, idx) => {
          const col = idx % 3;
          const row = Math.floor(idx / 3);
          const isLit = step > 0 && k === activeKey;
          return (
            <g key={k} transform={`translate(${14 + col * 54}, ${30 + row * 37})`}>
              <rect
                width="48"
                height="30"
                rx="7"
                fill={isLit ? '#2F8546' : '#F1F5F9'}
                stroke={isLit ? '#166534' : '#CBD5E1'}
                strokeWidth="1.5"
              />
              <text
                x="24"
                y="19"
                textAnchor="middle"
                fill={isLit ? '#FFFFFF' : '#0F2D59'}
                fontSize="8.5"
                fontWeight="700"
              >
                {k}
              </text>
            </g>
          );
        })}
      </g>
    </svg>
  );
}

function InternetScene({ step, offline, onToggleOffline }: { step: number; offline: boolean; onToggleOffline: () => void }) {
  const isOffline = offline || step === 1;
  return (
    <div className="relative h-full w-full">
      <svg viewBox="0 0 420 200" className="h-full w-full" role="img" aria-label="The Internet animasyon sahnesi">
        <rect width="420" height="200" fill={isOffline ? '#F8FAFC' : '#EEF4FA'} />
        {/* Laptop */}
        <g transform="translate(150, 96)">
          <rect x="-70" y="-44" width="140" height="86" rx="10" fill="#0F2D59" />
          <rect x="-62" y="-36" width="124" height="70" rx="5" fill={isOffline ? '#E2E8F0' : '#DBEAFE'} />
          <path d="M-84 42 H84 L74 56 H-74 Z" fill="#334155" />
          {!isOffline ? (
            <>
              <circle cx="0" cy="4" r="18" fill="none" stroke="#2B629D" strokeWidth="3" className="su8-pulse-ring" />
              <circle cx="0" cy="4" r="6" fill="#2B629D" />
              <text x="0" y="-18" textAnchor="middle" fill="#0F2D59" fontSize="10" fontWeight="700">
                ONLINE · SAFE
              </text>
            </>
          ) : (
            <>
              <text x="0" y="-4" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="700">
                OFFLINE WEEK
              </text>
              <text x="0" y="13" textAnchor="middle" fill="#2F8546" fontSize="9.5" fontWeight="700">
                Time to read &amp; play!
              </text>
            </>
          )}
        </g>
        {/* Right side shield or book */}
        <g transform="translate(322, 98)" className="su8-float">
          {isOffline ? (
            <g>
              <rect x="-32" y="-26" width="64" height="52" rx="8" fill="#FDE68A" stroke="#0F2D59" strokeWidth="2.5" />
              <line x1="0" y1="-26" x2="0" y2="26" stroke="#0F2D59" strokeWidth="2.5" />
              <text x="0" y="42" textAnchor="middle" fill="#0F2D59" fontSize="10" fontWeight="700">
                Read a Book
              </text>
            </g>
          ) : (
            <g>
              <path d="M0 -34 L30 -20 V6 C30 24 14 36 0 42 C-14 36 -30 24 -30 6 V-20 Z" fill="#2B629D" stroke="#0F2D59" strokeWidth="2.5" />
              <rect x="-10" y="-2" width="20" height="16" rx="3" fill="#FDE68A" />
              <path d="M-6 -2 V-9 A6 6 0 0 1 6 -9 V-2" fill="none" stroke="#FDE68A" strokeWidth="3" />
              <text x="0" y="58" textAnchor="middle" fill="#0F2D59" fontSize="10" fontWeight="700">
                Strong Lock
              </text>
            </g>
          )}
        </g>
      </svg>
      <button
        type="button"
        onClick={onToggleOffline}
        className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white/95 px-2.5 py-1.5 text-[11px] font-semibold text-slate-800 shadow-sm hover:bg-slate-50"
      >
        {isOffline ? <WifiOff className="h-3.5 w-3.5 text-slate-500" /> : <Wifi className="h-3.5 w-3.5 text-blue-600" />}
        {isOffline ? 'Online Yap' : 'Offline Dene'}
      </button>
    </div>
  );
}

function AdventuresScene() {
  return (
    <svg viewBox="0 0 420 200" className="h-full w-full" role="img" aria-label="Adventures paraşüt ve kano animasyonu">
      <rect width="420" height="200" fill="#FDF1EC" />
      {/* Mountains */}
      <polygon points="0,165 90,72 190,165" fill="#D9B6A8" />
      <polygon points="120,165 235,54 340,165" fill="#C49A8A" />
      <polygon points="270,165 360,82 420,165" fill="#D9B6A8" />
      {/* Swaying parachute */}
      <g transform="translate(135, 22)" className="su8-sway">
        <path d="M-36 30 A36 30 0 0 1 36 30 Z" fill="#C8502C" stroke="#0F2D59" strokeWidth="2.5" />
        <path d="M-12 30 A14 30 0 0 1 12 30 Z" fill="#FDE68A" />
        <line x1="-28" y1="30" x2="-4" y2="70" stroke="#0F2D59" strokeWidth="1.5" />
        <line x1="28" y1="30" x2="4" y2="70" stroke="#0F2D59" strokeWidth="1.5" />
        <circle cx="0" cy="72" r="6" fill="#0F2D59" />
        <line x1="0" y1="78" x2="0" y2="92" stroke="#0F2D59" strokeWidth="3" />
      </g>
      {/* River */}
      <rect x="0" y="154" width="420" height="46" fill="#3B82F6" />
      <path d="M0 162 Q40 156 80 162 T160 162 T240 162 T320 162 T400 162" fill="none" stroke="#93C5FD" strokeWidth="3" />
      {/* Bobbing kayak */}
      <g transform="translate(275, 152)" className="su8-kayak">
        <path d="M-36 0 Q0 14 36 0 L28 -8 H-28 Z" fill="#F59E0B" stroke="#0F2D59" strokeWidth="2" />
        <circle cx="0" cy="-16" r="7" fill="#0F2D59" />
        <line x1="-22" y1="-8" x2="22" y2="-16" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
      </g>
    </svg>
  );
}

function TourismScene() {
  return (
    <svg viewBox="0 0 420 200" className="h-full w-full" role="img" aria-label="Tourism Kapadokya balon animasyonu">
      <rect width="420" height="200" fill="#E6F5F4" />
      {/* Sun */}
      <circle cx="352" cy="44" r="22" fill="#FBBF24" opacity="0.85" />
      {/* Fairy chimneys */}
      <path d="M0 200 V156 Q48 148 76 122 L92 156 Q135 160 175 132 L192 162 Q245 152 290 128 L308 164 Q360 154 420 144 V200 Z" fill="#D2A985" />
      {/* Big balloon */}
      <g transform="translate(200, 74)" className="su8-float">
        <path d="M-28 0 A28 28 0 1 1 28 0 C28 18 12 28 8 34 H-8 C-12 28 -28 18 -28 0 Z" fill="#C85A32" stroke="#0F2D59" strokeWidth="2" />
        <path d="M-12 -24 C-6 0 -6 22 -4 34 H4 C6 22 6 0 12 -24 Z" fill="#FDE68A" />
        <line x1="-7" y1="34" x2="-6" y2="44" stroke="#0F2D59" strokeWidth="1.5" />
        <line x1="7" y1="34" x2="6" y2="44" stroke="#0F2D59" strokeWidth="1.5" />
        <rect x="-8" y="44" width="16" height="10" rx="2" fill="#78350F" />
      </g>
      {/* Left balloon */}
      <g transform="translate(96, 90)" className="su8-float-slow">
        <path d="M-18 0 A18 18 0 1 1 18 0 C18 12 8 18 5 22 H-5 C-8 18 -18 12 -18 0 Z" fill="#2F847B" stroke="#0F2D59" strokeWidth="1.8" />
        <rect x="-5" y="26" width="10" height="7" rx="1.5" fill="#78350F" />
      </g>
      {/* Right balloon */}
      <g transform="translate(310, 82)" className="su8-float" style={{ animationDelay: '0.8s' }}>
        <path d="M-16 0 A16 16 0 1 1 16 0 C16 10 7 16 4 20 H-4 C-7 16 -16 10 -16 0 Z" fill="#6E5299" stroke="#0F2D59" strokeWidth="1.8" />
        <rect x="-4" y="24" width="8" height="6" rx="1.5" fill="#78350F" />
      </g>
      <rect x="18" y="16" width="136" height="24" rx="12" fill="#FFFFFF" stroke="#2F847B" strokeWidth="1.5" />
      <text x="86" y="32" textAnchor="middle" fill="#0F2D59" fontSize="10" fontWeight="700">
        Cappadocia · 04:00 a.m.
      </text>
    </svg>
  );
}

function ChoresScene({ charged, onToggleCharged }: { charged: boolean; onToggleCharged: () => void }) {
  return (
    <div className="relative h-full w-full">
      <svg viewBox="0 0 420 200" className="h-full w-full" role="img" aria-label="Chores Pırıl robot süpürge animasyonu">
        <rect width="420" height="200" fill="#F9F6EA" />
        {/* Rug */}
        <rect x="64" y="136" width="292" height="34" rx="10" fill="#E9DFC0" stroke="#8C6F17" strokeWidth="2" />
        {/* Wall clock/note */}
        <rect x="34" y="24" width="110" height="30" rx="8" fill="#FFFFFF" stroke="#8C6F17" strokeWidth="1.8" />
        <text x="89" y="43" textAnchor="middle" fill="#0F2D59" fontSize="10" fontWeight="700">
          {charged ? 'Pırıl: Vacuuming!' : 'Battery Dead!'}
        </text>
        {/* Robot vacuum */}
        <g transform="translate(106, 128)" className={charged ? 'su8-robot-sweep' : ''}>
          <rect x="0" y="0" width="66" height="22" rx="11" fill="#0F2D59" />
          <rect x="8" y="-6" width="50" height="10" rx="5" fill="#2F847B" />
          <circle cx="33" cy="11" r="4" fill={charged ? '#4ADE80' : '#EF4444'} />
          <text x="33" y="-12" textAnchor="middle" fill="#0F2D59" fontSize="9.5" fontWeight="700">
            Pırıl
          </text>
        </g>
        {/* Startled cat silhouette */}
        <g transform="translate(332, 118)" className={charged ? 'su8-float' : ''}>
          <polygon points="-14,-16 -10,-30 -2,-18" fill="#475569" />
          <polygon points="14,-16 10,-30 2,-18" fill="#475569" />
          <circle cx="0" cy="-10" r="14" fill="#475569" />
          <circle cx="-5" cy="-11" r="2.2" fill="#FDE68A" />
          <circle cx="5" cy="-11" r="2.2" fill="#FDE68A" />
          <ellipse cx="0" cy="14" rx="14" ry="12" fill="#475569" />
        </g>
      </svg>
      <button
        type="button"
        onClick={onToggleCharged}
        className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white/95 px-2.5 py-1.5 text-[11px] font-semibold text-slate-800 shadow-sm hover:bg-slate-50"
      >
        {charged ? (
          <BatteryCharging className="h-3.5 w-3.5 text-emerald-600" />
        ) : (
          <BatteryLow className="h-3.5 w-3.5 text-rose-600" />
        )}
        {charged ? 'Pili Bitir' : 'Şarj Et'}
      </button>
    </div>
  );
}

function ScienceScene({ fizzy, onToggleFizzy }: { fizzy: boolean; onToggleFizzy: () => void }) {
  const bubbles = [
    { x: 186, delay: '0s', r: 3.5 },
    { x: 204, delay: '0.4s', r: 2.5 },
    { x: 220, delay: '0.8s', r: 4 },
    { x: 236, delay: '0.2s', r: 3 },
    { x: 196, delay: '1.2s', r: 2.5 },
    { x: 228, delay: '1.5s', r: 3.5 },
  ];
  return (
    <div className="relative h-full w-full">
      <svg viewBox="0 0 420 200" className="h-full w-full" role="img" aria-label="Science dans eden kuru üzümler deneyi">
        <rect width="420" height="200" fill="#ECF6F7" />
        {/* Glass */}
        <g transform="translate(0, 0)">
          <rect x="166" y="42" width="88" height="128" rx="8" fill="#FFFFFF" fillOpacity="0.65" stroke="#1E737D" strokeWidth="3.5" />
          <rect x="170" y="64" width="80" height="102" rx="4" fill="#A5F3FC" fillOpacity="0.55" />
          {/* Bubbles */}
          {fizzy &&
            bubbles.map((b, i) => (
              <circle
                key={i}
                cx={b.x}
                cy="158"
                r={b.r}
                fill="#FFFFFF"
                stroke="#0E7490"
                strokeWidth="0.8"
                className="su8-bubble"
                style={{ animationDelay: b.delay }}
              />
            ))}
          {/* Dancing raisins */}
          <ellipse cx="192" cy="154" rx="8" ry="5.5" fill="#4C1D95" className={fizzy ? 'su8-raisin' : ''} style={{ animationDelay: '0s' }} />
          <ellipse cx="212" cy="154" rx="9" ry="5.5" fill="#581C87" className={fizzy ? 'su8-raisin' : ''} style={{ animationDelay: '0.9s' }} />
          <ellipse cx="230" cy="154" rx="7.5" ry="5" fill="#3B0764" className={fizzy ? 'su8-raisin' : ''} style={{ animationDelay: '1.8s' }} />
        </g>
        {/* DNA badge */}
        <g transform="translate(86, 102)" className="su8-float-slow">
          <rect x="-56" y="-28" width="112" height="56" rx="10" fill="#FFFFFF" stroke="#1E737D" strokeWidth="2" />
          <text x="0" y="-6" textAnchor="middle" fill="#1E737D" fontSize="10.5" fontWeight="700">
            Aziz Sancar
          </text>
          <text x="0" y="10" textAnchor="middle" fill="#0F2D59" fontSize="9.5" fontWeight="600">
            DNA Repair · 2015
          </text>
        </g>
        <text x="336" y="96" textAnchor="middle" fill="#0F2D59" fontSize="10.5" fontWeight="700">
          {fizzy ? 'Bubbles lift raisins!' : 'Still water — sink'}
        </text>
        <text x="336" y="114" textAnchor="middle" fill="#1E737D" fontSize="9.5" fontWeight="600">
          Dancing Raisins Lab
        </text>
      </svg>
      <button
        type="button"
        onClick={onToggleFizzy}
        className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white/95 px-2.5 py-1.5 text-[11px] font-semibold text-slate-800 shadow-sm hover:bg-slate-50"
      >
        <Sparkles className="h-3.5 w-3.5 text-teal-600" />
        {fizzy ? 'Suyu Durdur' : 'Maden Suyu Ekle'}
      </button>
    </div>
  );
}

function NaturalForcesScene({ tremor, onToggleTremor, step }: { tremor: boolean; onToggleTremor: () => void; step: number }) {
  return (
    <div className="relative h-full w-full">
      <svg viewBox="0 0 420 200" className="h-full w-full" role="img" aria-label="Natural Forces yanardağ ve deprem güvenliği animasyonu">
        <rect width="420" height="200" fill="#FCEEF0" />
        <g className={tremor ? 'su8-shake' : ''}>
          {/* Volcano */}
          <polygon points="48,168 118,62 156,62 224,168" fill="#57534E" stroke="#0F2D59" strokeWidth="2.5" />
          <polygon points="118,62 156,62 146,84 126,84" fill="#DC2626" />
          <circle cx="137" cy="48" r="12" fill="#F97316" className="su8-lava" />
          <circle cx="122" cy="34" r="7" fill="#FB923C" className="su8-lava" style={{ animationDelay: '0.4s' }} />
          <circle cx="152" cy="32" r="8" fill="#EF4444" className="su8-lava" style={{ animationDelay: '0.9s' }} />
          {/* Safety Table */}
          <g transform="translate(298, 128)">
            <rect x="-54" y="0" width="108" height="10" rx="3" fill="#92400E" />
            <rect x="-48" y="10" width="8" height="32" fill="#78350F" />
            <rect x="40" y="10" width="8" height="32" fill="#78350F" />
            <circle cx="0" cy="24" r="8" fill="#0F2D59" />
            <text x="0" y="-16" textAnchor="middle" fill="#9D2433" fontSize="11" fontWeight="800">
              {step === 0 ? 'DROP' : step === 1 ? 'COVER' : 'HOLD ON'}
            </text>
          </g>
        </g>
        <rect x="0" y="168" width="420" height="32" fill="#9D2433" opacity="0.14" />
      </svg>
      <button
        type="button"
        onClick={onToggleTremor}
        className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white/95 px-2.5 py-1.5 text-[11px] font-semibold text-slate-800 shadow-sm hover:bg-slate-50"
      >
        <ShieldAlert className="h-3.5 w-3.5 text-rose-600" />
        {tremor ? 'Sarsıntıyı Durdur' : 'Tatbikat Sarsıntısı'}
      </button>
    </div>
  );
}

export default function UnitAnimationStage({ unitId, accent }: UnitAnimationStageProps) {
  const scenes = UNIT_SCENES[unitId] ?? UNIT_SCENES[1];
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const [replayKey, setReplayKey] = useState(0);
  const [offline, setOffline] = useState(false);
  const [charged, setCharged] = useState(true);
  const [fizzy, setFizzy] = useState(true);
  const [tremor, setTremor] = useState(false);

  useEffect(() => {
    setStep(0);
    setPaused(false);
    setOffline(false);
    setCharged(true);
    setFizzy(true);
    setTremor(false);
  }, [unitId]);

  const currentScene = scenes[step] ?? scenes[0];

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-4 py-2.5 dark:border-slate-800">
        <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
          Etkileşimli Sahne
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
            {paused ? 'Oynat' : 'Duraklat'}
          </button>
          <button
            type="button"
            onClick={() => setReplayKey((k) => k + 1)}
            className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Tekrar
          </button>
        </div>
      </div>

      <div key={`${unitId}-${replayKey}`} className={`aspect-[21/10] w-full ${paused ? 'su8-paused' : ''}`}>
        {unitId === 1 && <FriendshipScene step={step} />}
        {unitId === 2 && <TeenLifeScene step={step} />}
        {unitId === 3 && <KitchenScene step={step} />}
        {unitId === 4 && <PhoneScene step={step} />}
        {unitId === 5 && (
          <InternetScene step={step} offline={offline} onToggleOffline={() => setOffline((v) => !v)} />
        )}
        {unitId === 6 && <AdventuresScene />}
        {unitId === 7 && <TourismScene />}
        {unitId === 8 && <ChoresScene charged={charged} onToggleCharged={() => setCharged((v) => !v)} />}
        {unitId === 9 && <ScienceScene fizzy={fizzy} onToggleFizzy={() => setFizzy((v) => !v)} />}
        {unitId === 10 && (
          <NaturalForcesScene tremor={tremor} onToggleTremor={() => setTremor((v) => !v)} step={step} />
        )}
      </div>

      <div className="border-t border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/80">
        <div className="flex flex-wrap gap-1.5">
          {scenes.map((sc, i) => {
            const active = i === step;
            return (
              <button
                key={sc.title}
                type="button"
                onClick={() => setStep(i)}
                style={active ? { backgroundColor: accent, borderColor: accent } : undefined}
                className={`rounded-md border px-2.5 py-1 text-xs font-semibold transition-colors ${
                  active
                    ? 'text-white'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {sc.title}
              </button>
            );
          })}
        </div>
        <p className="mt-2.5 text-sm font-semibold text-slate-900 dark:text-slate-100">
          {currentScene.en}
        </p>
        <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
          {currentScene.tr}
        </p>
      </div>
    </div>
  );
}
