import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Circle,
  Flame,
  Lock,
  Minus,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Snowflake,
  Unlock,
} from 'lucide-react';
import { PageRoute } from '../types/lgs';

interface GasPressureLabPageProps {
  onNavigate: (route: PageRoute) => void;
}

type InfoTab = 'missions' | 'principles' | 'quiz';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  history: { x: number; y: number }[];
}

interface Ripple {
  x: number;
  y: number;
  age: number;
}

interface QuizItem {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const QUIZ_ITEMS: QuizItem[] = [
  {
    id: 'gq1',
    question:
      'Sıcaklık ve gaz miktarı sabit tutularak kapalı bir kaptaki piston aşağı itilip hacim yarıya indirilirse gaz basıncı nasıl değişir?',
    options: [
      'Yarıya düşer',
      'Değişmez',
      'İki katına çıkar',
      'Sıfır olur',
    ],
    correctIndex: 2,
    explanation:
      'Sabit sıcaklık ve tanecik sayısında hacim ile basınç ters orantılıdır. Hacim yarıya inerse birim yüzeye saniyede yapılan çarpışma sayısı iki katına çıkar ve basınç iki kat artar.',
  },
  {
    id: 'gq2',
    question:
      'Deodorant ve parfüm kutularının üzerinde "Ateşe atmayınız" uyarısının bulunmasının temel nedeni aşağıdakilerden hangisidir?',
    options: [
      'Sıcaklık arttıkça gazın hacmi sabit kaldığı için basıncının tehlikeli biçimde artması',
      'Sıcaklık arttıkça gaz taneciklerinin kütlesinin artması',
      'Sıcaklık arttıkça kutudaki tanecik sayısının azalması',
      'Dışarıdaki açık hava basıncının sıfırlanması',
    ],
    correctIndex: 0,
    explanation:
      'Metal kutu sabit hacimlidir. Isıtıldığında gaz taneciklerinin hızı ve çeperlere çarpma sıklığı artar; iç basınç kutunun dayanımını aşarak patlamaya yol açabilir.',
  },
  {
    id: 'gq3',
    question:
      'Hacmi ve sıcaklığı sabit kapalı bir kaba pompa ile bir miktar daha gaz eklendiğinde aşağıdakilerden hangisi gerçekleşir?',
    options: [
      'Gaz basıncı azalır.',
      'Taneciklerin ortalama hızı artar.',
      'Birim yüzeye çarpan tanecik sayısı arttığı için basınç artar.',
      'Gaz basıncı değişmez.',
    ],
    correctIndex: 2,
    explanation:
      'Tanecik sayısı (N) arttıkça aynı hacimde çeperlere yapılan toplam çarpışma sayısı yükselir ve gaz basıncı doğru orantılı olarak artar.',
  },
  {
    id: 'gq4',
    question:
      'Aşağıdakilerden hangisi kapalı kaptaki gaz basıncıyla ilgili doğru bir ifadedir?',
    options: [
      'Gaz basıncı yalnızca kabın alt yüzeyine uygulanır.',
      'Gaz tanecikleri yalnızca dikey yönde hareket eder.',
      'Gazlar bulundukları kabın her noktasına eşit basınç uygular.',
      'Sıcaklık düştükçe gaz tanecikleri hızlanır.',
    ],
    correctIndex: 2,
    explanation:
      'Gaz tanecikleri her yöne rastgele ve hızlı hareket ettikleri için kabın tüm iç yüzeylerine eşit basınç uygularlar.',
  },
  {
    id: 'gq5',
    question:
      'Kışın soğuk havalarda otomobil lastiklerinin bir miktar inmiş gibi görünmesinin nedeni nedir?',
    options: [
      'Hava soğudukça lastik içindeki gaz taneciklerinin yavaşlaması ve basıncın düşmesi',
      'Soğuk havada yerçekiminin artması',
      'Lastiğin içindeki gazın buharlaşması',
      'Açık hava basıncının lastiği genişletmesi',
    ],
    correctIndex: 0,
    explanation:
      'Sıcaklık azaldığında gaz taneciklerinin hareket hızı ve çeperlere çarpma etkisi azalır; bu nedenle kapalı lastik içindeki basınç düşer.',
  },
];

// Canvas sabit ölçüleri
const CANVAS_W = 680;
const CANVAS_H = 400;
const BOX_LEFT = 120;
const BOX_RIGHT = 520;
const BOX_BOTTOM = 336;
const BOX_MAX_TOP = 64; // V = 5.0 L iken piston alt sınırı
const BOX_MIN_HEIGHT = 54; // V = 1.0 L için minimum iç yükseklik
const BOX_MAX_HEIGHT = BOX_BOTTOM - BOX_MAX_TOP; // 272px

function volumeToHeightPx(volumeL: number): number {
  const ratio = (volumeL - 1.0) / 4.0;
  return BOX_MIN_HEIGHT + ratio * (BOX_MAX_HEIGHT - BOX_MIN_HEIGHT);
}

function heightPxToVolume(heightPx: number): number {
  const ratio = (heightPx - BOX_MIN_HEIGHT) / (BOX_MAX_HEIGHT - BOX_MIN_HEIGHT);
  const v = 1.0 + ratio * 4.0;
  return Math.max(1.0, Math.min(5.0, Math.round(v * 10) / 10));
}

function tempToSpeedPx(tempC: number): number {
  const kelvin = Math.max(120, tempC + 273.15);
  return 68 * Math.sqrt(kelvin / 298.15); // 25°C'de ~68 px/s taban, ama ölçeklenmiş
}

function tempToParticleColor(tempC: number): string {
  if (tempC < 0) return '#0284C7';
  if (tempC < 45) return '#0EA5E9';
  if (tempC < 110) return '#F59E0B';
  return '#DC2626';
}

function createParticle(topY: number, speed: number): Particle {
  const radius = 5;
  const x = BOX_LEFT + radius + 8 + Math.random() * (BOX_RIGHT - BOX_LEFT - radius * 2 - 16);
  const y = topY + radius + 8 + Math.random() * Math.max(16, BOX_BOTTOM - topY - radius * 2 - 16);
  const angle = Math.random() * Math.PI * 2;
  return {
    x,
    y,
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    radius,
    history: [],
  };
}

function formatTr(n: number, digits = 1): string {
  if (!Number.isFinite(n)) return '0';
  return n.toLocaleString('tr-TR', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

export default function GasPressureLabPage({ onNavigate }: GasPressureLabPageProps) {
  const [volumeL, setVolumeL] = useState(3.0);
  const [tempC, setTempC] = useState(25);
  const [particleCount, setParticleCount] = useState(30);
  const [isLocked, setIsLocked] = useState(false);

  const [isPlaying, setIsPlaying] = useState(true);
  const [showRipples, setShowRipples] = useState(true);
  const [showVectors, setShowVectors] = useState(false);
  const [showTrails, setShowTrails] = useState(false);

  const [collisionsPerSec, setCollisionsPerSec] = useState(0);
  const [pressureHistory, setPressureHistory] = useState<number[]>([]);
  const [infoTab, setInfoTab] = useState<InfoTab>('missions');
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [achievedMissions, setAchievedMissions] = useState<Record<string, boolean>>({});

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const ripplesRef = useRef<Ripple[]>([]);
  const collisionTimesRef = useRef<number[]>([]);
  const draggingPistonRef = useRef(false);
  const reducedMotionRef = useRef(false);

  // Güncel state değerlerini RAF döngüsü için ref ile tut
  const simRef = useRef({
    volumeL,
    tempC,
    particleCount,
    isPlaying,
    showRipples,
    showVectors,
    showTrails,
  });
  simRef.current = {
    volumeL,
    tempC,
    particleCount,
    isPlaying,
    showRipples,
    showVectors,
    showTrails,
  };

  useEffect(() => {
    reducedMotionRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  // İdeal gaz yasası bazlı eğitim basıncı (referans: 30 tanecik, 3.0 L, 25°C -> ~100 kPa)
  const kelvin = tempC + 273.15;
  const pressureKpa = (particleCount / 30) * (kelvin / 298.15) * (3.0 / volumeL) * 100;
  const isDanger = pressureKpa >= 300;
  const isElevated = pressureKpa >= 180 && pressureKpa < 300;

  // Başlangıç taneciklerini oluştur ve sayı değiştiğinde eşitle
  useEffect(() => {
    const innerH = volumeToHeightPx(volumeL);
    const topY = BOX_BOTTOM - innerH;
    const speed = tempToSpeedPx(tempC) * 2.1;
    const list = particlesRef.current;

    if (list.length < particleCount) {
      const toAdd = particleCount - list.length;
      for (let i = 0; i < toAdd; i += 1) {
        list.push(createParticle(topY, speed));
      }
    } else if (list.length > particleCount) {
      list.length = particleCount;
    }
  }, [particleCount, volumeL, tempC]);

  // Sıcaklık değiştiğinde mevcut taneciklerin hız büyüklüğünü güncelle
  useEffect(() => {
    const targetSpeed = tempToSpeedPx(tempC) * 2.1;
    for (const p of particlesRef.current) {
      const curSpeed = Math.hypot(p.vx, p.vy);
      if (curSpeed < 0.01) {
        const angle = Math.random() * Math.PI * 2;
        p.vx = Math.cos(angle) * targetSpeed;
        p.vy = Math.sin(angle) * targetSpeed;
      } else {
        const scale = targetSpeed / curSpeed;
        p.vx *= scale;
        p.vy *= scale;
      }
    }
  }, [tempC]);

  // Basınç geçmişini kaydet (canlı grafik)
  useEffect(() => {
    setPressureHistory((prev) => {
      const next = [...prev, pressureKpa];
      return next.length > 36 ? next.slice(next.length - 36) : next;
    });
  }, [pressureKpa]);

  // Görev takibi
  useEffect(() => {
    setAchievedMissions((prev) => {
      const next = { ...prev };
      if (volumeL <= 1.5) next.m1 = true;
      if (tempC >= 150) next.m2 = true;
      if (particleCount >= 60) next.m3 = true;
      if (pressureKpa >= 300) next.m4 = true;
      if (
        next.m1 === prev.m1 &&
        next.m2 === prev.m2 &&
        next.m3 === prev.m3 &&
        next.m4 === prev.m4
      ) {
        return prev;
      }
      return next;
    });
  }, [volumeL, tempC, particleCount, pressureKpa]);

  // Ana Canvas fizik ve çizim döngüsü
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = CANVAS_W * dpr;
    canvas.height = CANVAS_H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    let rafId = 0;
    let lastTime = performance.now();
    let lastStatsUpdate = lastTime;

    const render = (now: number) => {
      const dt = Math.min(0.04, (now - lastTime) / 1000);
      lastTime = now;

      const s = simRef.current;
      const isDark = document.documentElement.classList.contains('dark');
      const innerH = volumeToHeightPx(s.volumeL);
      const pistonBottomY = BOX_BOTTOM - innerH;
      const pistonTopY = pistonBottomY - 22;

      const stepActive = s.isPlaying && !reducedMotionRef.current;
      if (stepActive) {
        for (const p of particlesRef.current) {
          p.x += p.vx * dt;
          p.y += p.vy * dt;

          // Duvar çarpışmaları
          if (p.x - p.radius <= BOX_LEFT + 3) {
            p.x = BOX_LEFT + 3 + p.radius;
            p.vx = Math.abs(p.vx);
            collisionTimesRef.current.push(now);
            if (s.showRipples) ripplesRef.current.push({ x: BOX_LEFT + 3, y: p.y, age: 0 });
          } else if (p.x + p.radius >= BOX_RIGHT - 3) {
            p.x = BOX_RIGHT - 3 - p.radius;
            p.vx = -Math.abs(p.vx);
            collisionTimesRef.current.push(now);
            if (s.showRipples) ripplesRef.current.push({ x: BOX_RIGHT - 3, y: p.y, age: 0 });
          }

          if (p.y + p.radius >= BOX_BOTTOM - 3) {
            p.y = BOX_BOTTOM - 3 - p.radius;
            p.vy = -Math.abs(p.vy);
            collisionTimesRef.current.push(now);
            if (s.showRipples) ripplesRef.current.push({ x: p.x, y: BOX_BOTTOM - 3, age: 0 });
          } else if (p.y - p.radius <= pistonBottomY + 2) {
            p.y = pistonBottomY + 2 + p.radius;
            p.vy = Math.abs(p.vy);
            collisionTimesRef.current.push(now);
            if (s.showRipples) ripplesRef.current.push({ x: p.x, y: pistonBottomY + 2, age: 0 });
          }

          if (s.showTrails) {
            p.history.push({ x: p.x, y: p.y });
            if (p.history.length > 10) p.history.shift();
          } else if (p.history.length > 0) {
            p.history.length = 0;
          }
        }

        // Çarpışma halkalarını güncelle
        const nextRipples: Ripple[] = [];
        for (const r of ripplesRef.current) {
          const age = r.age + dt * 2.4;
          if (age < 1) nextRipples.push({ ...r, age });
        }
        ripplesRef.current = nextRipples.slice(-40);
      } else {
        // Sadece piston daraltıldıysa tanecikleri içeride tut
        for (const p of particlesRef.current) {
          if (p.y - p.radius < pistonBottomY + 2) {
            p.y = pistonBottomY + 2 + p.radius;
          }
        }
      }

      // Saniyedeki çarpışma istatistiği
      if (now - lastStatsUpdate > 250) {
        const cutoff = now - 1000;
        collisionTimesRef.current = collisionTimesRef.current.filter((t) => t >= cutoff);
        setCollisionsPerSec(collisionTimesRef.current.length);
        lastStatsUpdate = now;
      }

      // Çizim: arka plan
      ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);
      ctx.fillStyle = isDark ? '#0B1220' : '#F8FAFC';
      ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

      // Hafif laboratuvar ızgarası
      ctx.strokeStyle = isDark ? 'rgba(51,65,85,0.28)' : 'rgba(203,213,225,0.5)';
      ctx.lineWidth = 1;
      for (let gx = 0; gx < CANVAS_W; gx += 28) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, CANVAS_H);
        ctx.stroke();
      }
      for (let gy = 0; gy < CANVAS_H; gy += 28) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(CANVAS_W, gy);
        ctx.stroke();
      }

      // İç gaz alanı hafif renk tonu (sıcaklığa göre)
      const roomTint =
        s.tempC < 0
          ? isDark
            ? 'rgba(14,165,233,0.12)'
            : 'rgba(186,230,253,0.35)'
          : s.tempC > 90
          ? isDark
            ? 'rgba(239,68,68,0.12)'
            : 'rgba(254,202,202,0.32)'
          : s.tempC > 40
          ? isDark
            ? 'rgba(245,158,11,0.10)'
            : 'rgba(254,243,199,0.40)'
          : isDark
          ? 'rgba(56,189,248,0.06)'
          : 'rgba(224,242,254,0.30)';
      ctx.fillStyle = roomTint;
      ctx.fillRect(BOX_LEFT, pistonBottomY, BOX_RIGHT - BOX_LEFT, BOX_BOTTOM - pistonBottomY);

      // Çarpışma halkaları
      if (s.showRipples) {
        for (const r of ripplesRef.current) {
          const radius = 4 + r.age * 14;
          const alpha = (1 - r.age) * 0.7;
          ctx.beginPath();
          ctx.arc(r.x, r.y, radius, 0, Math.PI * 2);
          ctx.strokeStyle =
            s.tempC > 100
              ? `rgba(220, 38, 38, ${alpha})`
              : `rgba(2, 132, 199, ${alpha})`;
          ctx.lineWidth = 2;
          ctx.stroke();
        }
      }

      // Tanecik izleri ve tanecikler
      const pColor = tempToParticleColor(s.tempC);
      for (const p of particlesRef.current) {
        if (s.showTrails && p.history.length > 1) {
          ctx.beginPath();
          ctx.moveTo(p.history[0].x, p.history[0].y);
          for (let i = 1; i < p.history.length; i += 1) {
            ctx.lineTo(p.history[i].x, p.history[i].y);
          }
          ctx.strokeStyle = pColor;
          ctx.globalAlpha = 0.25;
          ctx.lineWidth = 2;
          ctx.stroke();
          ctx.globalAlpha = 1;
        }

        if (s.showVectors) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x + p.vx * 0.12, p.y + p.vy * 0.12);
          ctx.strokeStyle = isDark ? '#FDE68A' : '#B45309';
          ctx.lineWidth = 1.6;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = pColor;
        ctx.fill();
        // Parlama
        ctx.beginPath();
        ctx.arc(p.x - 1.7, p.y - 1.7, 1.7, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255,255,255,0.65)';
        ctx.fill();
      }

      // Sol hacim cetveli (L)
      ctx.font = '600 11px ui-monospace, SFMono-Regular, monospace';
      ctx.textAlign = 'right';
      for (let v = 1; v <= 5; v += 1) {
        const y = BOX_BOTTOM - volumeToHeightPx(v);
        ctx.strokeStyle = isDark ? '#475569' : '#94A3B8';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(BOX_LEFT - 12, y);
        ctx.lineTo(BOX_LEFT - 2, y);
        ctx.stroke();
        ctx.fillStyle = isDark ? '#94A3B8' : '#475569';
        ctx.fillText(`${v} L`, BOX_LEFT - 16, y + 4);
      }

      // Isıtıcı / Soğutucu taban
      const baseCenterX = (BOX_LEFT + BOX_RIGHT) / 2;
      if (s.tempC > 40) {
        const flameIntensity = Math.min(1, (s.tempC - 40) / 180);
        const flicker = stepActive ? Math.sin(now * 0.015) * 3 : 0;
        for (let i = -2; i <= 2; i += 1) {
          const fx = baseCenterX + i * 36;
          ctx.beginPath();
          ctx.moveTo(fx - 10, BOX_BOTTOM + 24);
          ctx.quadraticCurveTo(fx, BOX_BOTTOM + 6 - flameIntensity * 14 + flicker, fx + 10, BOX_BOTTOM + 24);
          ctx.fillStyle = i % 2 === 0 ? '#F97316' : '#F59E0B';
          ctx.fill();
        }
        ctx.fillStyle = isDark ? '#CBD5E1' : '#334155';
        ctx.font = '600 11px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('Isıtıcı Açık (Sıcaklık Artıyor)', baseCenterX, BOX_BOTTOM + 44);
      } else if (s.tempC < 10) {
        ctx.fillStyle = '#38BDF8';
        ctx.fillRect(baseCenterX - 96, BOX_BOTTOM + 12, 192, 14);
        ctx.fillStyle = '#0284C7';
        ctx.fillRect(baseCenterX - 96, BOX_BOTTOM + 22, 192, 4);
        ctx.fillStyle = isDark ? '#7DD3FC' : '#0369A1';
        ctx.font = '600 11px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('Soğutucu / Buz Banyosu', baseCenterX, BOX_BOTTOM + 44);
      } else {
        ctx.fillStyle = isDark ? '#334155' : '#CBD5E1';
        ctx.fillRect(BOX_LEFT - 14, BOX_BOTTOM + 8, BOX_RIGHT - BOX_LEFT + 28, 12);
        ctx.fillStyle = isDark ? '#94A3B8' : '#475569';
        ctx.font = '600 11px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('Oda Sıcaklığı / Yalıtımlı Taban', baseCenterX, BOX_BOTTOM + 40);
      }

      // Silindir kap dış duvarları
      ctx.strokeStyle = isDark ? '#CBD5E1' : '#334155';
      ctx.lineWidth = 6;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(BOX_LEFT, BOX_MAX_TOP - 28);
      ctx.lineTo(BOX_LEFT, BOX_BOTTOM);
      ctx.lineTo(BOX_RIGHT, BOX_BOTTOM);
      ctx.lineTo(BOX_RIGHT, BOX_MAX_TOP - 28);
      ctx.stroke();

      // Piston kolu ve piston gövdesi
      const rodX = baseCenterX;
      ctx.fillStyle = isDark ? '#64748B' : '#94A3B8';
      ctx.fillRect(rodX - 7, Math.max(8, pistonTopY - 46), 14, Math.min(46, pistonTopY - 8));

      // Piston tutamacı
      ctx.fillStyle = '#0F2D59';
      ctx.beginPath();
      ctx.roundRect(rodX - 38, Math.max(6, pistonTopY - 56), 76, 14, 5);
      ctx.fill();

      // Hareketli piston başı
      ctx.fillStyle = isDark ? '#1E3A5F' : '#0F2D59';
      ctx.fillRect(BOX_LEFT + 3, pistonTopY, BOX_RIGHT - BOX_LEFT - 6, 22);
      ctx.strokeStyle = isDark ? '#94A3B8' : '#475569';
      ctx.lineWidth = 2;
      ctx.strokeRect(BOX_LEFT + 3, pistonTopY, BOX_RIGHT - BOX_LEFT - 6, 22);

      // Piston etiket
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 11px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(
        isLocked ? 'Sabit Piston (Kilitli)' : 'Hareketli Piston (Yukarı/Aşağı Sürükle)',
        baseCenterX,
        pistonTopY + 15
      );

      // Sağ taraf Manometre + Termometre göstergeleri
      const liveP = (s.particleCount / 30) * ((s.tempC + 273.15) / 298.15) * (3.0 / s.volumeL) * 100;
      const gX = 602;
      const gY = 132;
      const gR = 46;

      // Bağlantı borusu
      ctx.strokeStyle = isDark ? '#CBD5E1' : '#334155';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(BOX_RIGHT, 286);
      ctx.lineTo(gX, 286);
      ctx.lineTo(gX, gY + gR);
      ctx.stroke();

      // Manometre kadranı
      ctx.beginPath();
      ctx.arc(gX, gY, gR, 0, Math.PI * 2);
      ctx.fillStyle = isDark ? '#0F172A' : '#FFFFFF';
      ctx.fill();
      ctx.lineWidth = 4;
      ctx.strokeStyle = liveP >= 300 ? '#DC2626' : isDark ? '#CBD5E1' : '#334155';
      ctx.stroke();

      // Yay
      ctx.beginPath();
      ctx.arc(gX, gY, 36, Math.PI * 0.78, Math.PI * 2.22);
      ctx.strokeStyle = isDark ? '#334155' : '#E2E8F0';
      ctx.lineWidth = 5;
      ctx.stroke();

      const pNorm = Math.min(1, liveP / 400);
      ctx.beginPath();
      ctx.arc(gX, gY, 36, Math.PI * 0.78, Math.PI * (0.78 + pNorm * 1.44));
      ctx.strokeStyle = liveP >= 300 ? '#DC2626' : liveP >= 180 ? '#D97706' : '#0284C7';
      ctx.lineWidth = 5;
      ctx.stroke();

      // İbre
      const needleAngle = Math.PI * (0.78 + pNorm * 1.44);
      ctx.beginPath();
      ctx.moveTo(gX, gY);
      ctx.lineTo(gX + Math.cos(needleAngle) * 30, gY + Math.sin(needleAngle) * 30);
      ctx.strokeStyle = '#DC2626';
      ctx.lineWidth = 2.8;
      ctx.lineCap = 'round';
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(gX, gY, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = isDark ? '#E2E8F0' : '#1E293B';
      ctx.fill();

      ctx.fillStyle = isDark ? '#E2E8F0' : '#0F172A';
      ctx.font = '700 12px ui-monospace, SFMono-Regular, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`${Math.round(liveP)} kPa`, gX, gY + 26);

      ctx.fillStyle = isDark ? '#94A3B8' : '#64748B';
      ctx.font = '600 11px sans-serif';
      ctx.fillText('Manometre', gX, gY - gR - 10);

      // Mini Termometre (sağ alt)
      const tX = 602;
      const tTop = 216;
      const tH = 98;
      ctx.fillStyle = isDark ? '#1E293B' : '#E2E8F0';
      ctx.beginPath();
      ctx.roundRect(tX - 8, tTop, 16, tH, 8);
      ctx.fill();

      const tNorm = Math.max(0.08, Math.min(1, (s.tempC + 100) / 350));
      const fillH = tNorm * (tH - 12);
      ctx.fillStyle = s.tempC < 10 ? '#0284C7' : s.tempC > 60 ? '#DC2626' : '#F59E0B';
      ctx.beginPath();
      ctx.roundRect(tX - 4, tTop + tH - fillH - 4, 8, fillH + 4, 4);
      ctx.fill();

      ctx.beginPath();
      ctx.arc(tX, tTop + tH + 6, 12, 0, Math.PI * 2);
      ctx.fillStyle = s.tempC < 10 ? '#0284C7' : s.tempC > 60 ? '#DC2626' : '#F59E0B';
      ctx.fill();

      ctx.fillStyle = isDark ? '#E2E8F0' : '#0F172A';
      ctx.font = '700 11px ui-monospace, SFMono-Regular, monospace';
      ctx.fillText(`${s.tempC}°C`, tX, tTop - 8);

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, [isLocked]);

  // Pistonu canvas üzerinden sürükle
  const handleCanvasPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (isLocked || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * CANVAS_W;
    const y = ((e.clientY - rect.top) / rect.height) * CANVAS_H;
    const pistonBottomY = BOX_BOTTOM - volumeToHeightPx(volumeL);
    if (x >= BOX_LEFT && x <= BOX_RIGHT && y >= pistonBottomY - 68 && y <= pistonBottomY + 26) {
      draggingPistonRef.current = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
  };

  const handleCanvasPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!draggingPistonRef.current || isLocked || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const y = ((e.clientY - rect.top) / rect.height) * CANVAS_H;
    const nextHeight = BOX_BOTTOM - y;
    setVolumeL(heightPxToVolume(nextHeight));
  };

  const handleCanvasPointerUp = () => {
    draggingPistonRef.current = false;
  };

  const applyPreset = (preset: 'compress' | 'heat' | 'pump' | 'cool') => {
    if (preset === 'compress') {
      setIsLocked(false);
      setVolumeL(1.5);
      setTempC(25);
      setParticleCount(30);
    } else if (preset === 'heat') {
      setIsLocked(true);
      setVolumeL(2.5);
      setTempC(200);
      setParticleCount(35);
    } else if (preset === 'pump') {
      setIsLocked(true);
      setVolumeL(3.0);
      setTempC(25);
      setParticleCount(70);
    } else {
      setIsLocked(false);
      setVolumeL(3.0);
      setTempC(-60);
      setParticleCount(30);
    }
  };

  const handleReset = () => {
    setVolumeL(3.0);
    setTempC(25);
    setParticleCount(30);
    setIsLocked(false);
    setIsPlaying(true);
    setPressureHistory([100]);
  };

  // Basınç trend grafiği noktaları
  const chartPoints = useMemo(() => {
    if (pressureHistory.length < 2) return '';
    const maxP = Math.max(200, ...pressureHistory);
    return pressureHistory
      .map((p, idx) => {
        const x = (idx / Math.max(1, pressureHistory.length - 1)) * 280;
        const y = 66 - (p / maxP) * 58;
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(' ');
  }, [pressureHistory]);

  const missions = [
    {
      id: 'm1',
      title: 'Hacmi 1.5 L veya altına indir (Sıkıştır)',
      hint: 'Pistonu aşağı sürükleyerek veya Hacim (V) sürgüsünü sola çekerek çarpışma sıklığını gözlemle.',
    },
    {
      id: 'm2',
      title: 'Sıcaklığı 150 °C üzerine çıkar',
      hint: 'Isıtıcıyı devreye alarak taneciklerin hızlanmasını ve basıncın yükselmesini izle.',
    },
    {
      id: 'm3',
      title: 'Kaba en az 60 tanecik gaz ekle',
      hint: 'Gaz Pompala düğmesiyle veya Tanecik Sayısı sürgüsüyle N ≥ 60 yap.',
    },
    {
      id: 'm4',
      title: 'Yüksek basınç uyarısını tetikle (P ≥ 300 kPa)',
      hint: 'Deodorant kutusu deneyi gibi: hacmi küçült, ısıt veya gaz ekleyerek basıncı 300 kPa üzerine çıkar.',
    },
  ];

  const quizCorrectCount = QUIZ_ITEMS.filter((q) => quizAnswers[q.id] === q.correctIndex).length;
  const quizAnsweredCount = Object.keys(quizAnswers).length;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10 space-y-8">
      {/* Üst gezinme */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onNavigate({ name: 'experiments' })}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Deneylere Dön
        </button>

        <button
          type="button"
          onClick={() => onNavigate({ name: 'gas-pressure' })}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-700 hover:text-sky-800 dark:text-sky-400 dark:hover:text-sky-300 transition-colors cursor-pointer"
        >
          Gaz Basıncı Konu Anlatımı
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Başlık */}
      <header className="space-y-2 max-w-3xl">
        <p className="text-xs font-semibold tracking-wide text-sky-700 dark:text-sky-400">
          8. Sınıf Fen Bilimleri · 3. Ünite · Kapalı Kaplarda Gaz Basıncı
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100 [text-wrap:balance]">
          İnteraktif Gaz Basıncı Simülasyonu
        </h1>
        <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-400">
          Pistonu yukarı-aşağı sürükle, sıcaklığı değiştir veya kaba yeni gaz tanecikleri pompala.
          Çarpışma sayısının ve manometre değerinin nasıl anında değiştiğini gözlemle.
        </p>
      </header>

      {/* İki Bölgeli Simülasyon Alanı */}
      <section className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        {/* SOL: Canlı Canvas Tanecik Simülasyonu */}
        <div className="lg:col-span-7 space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div
                className={`inline-flex items-center gap-1.5 font-semibold ${
                  isDanger
                    ? 'text-rose-700 dark:text-rose-400'
                    : isElevated
                    ? 'text-amber-700 dark:text-amber-400'
                    : 'text-sky-700 dark:text-sky-400'
                }`}
              >
                {isDanger ? (
                  <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                )}
                <span>
                  {isDanger
                    ? 'Yüksek Basınç Uyarısı (≥ 300 kPa)'
                    : isElevated
                    ? 'Basınç Artıyor'
                    : 'Normal Basınç Aralığı'}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setIsLocked((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                {isLocked ? (
                  <>
                    <Lock className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                    Pistonu Aç
                  </>
                ) : (
                  <>
                    <Unlock className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" aria-hidden="true" />
                    Pistonu Kilitle
                  </>
                )}
              </button>
            </div>

            <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
              <canvas
                ref={canvasRef}
                onPointerDown={handleCanvasPointerDown}
                onPointerMove={handleCanvasPointerMove}
                onPointerUp={handleCanvasPointerUp}
                onPointerLeave={handleCanvasPointerUp}
                className={`block h-auto w-full touch-none ${
                  isLocked ? 'cursor-default' : 'cursor-ns-resize'
                }`}
                style={{ aspectRatio: `${CANVAS_W} / ${CANVAS_H}` }}
                aria-label="Kapalı kapta gaz tanecikleri ve basınç animasyonu"
              />
            </div>

            {/* Oynatma ve görünüm kontrolleri */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#0F2D59] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#173f78] cursor-pointer dark:bg-sky-600 dark:hover:bg-sky-500"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="h-4 w-4" aria-hidden="true" />
                      Duraklat
                    </>
                  ) : (
                    <>
                      <Play className="h-4 w-4" aria-hidden="true" />
                      Oynat
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setParticleCount((n) => Math.min(90, n + 5))}
                  className="inline-flex h-10 items-center gap-1 rounded-lg border border-emerald-300 bg-emerald-50 px-3 text-xs sm:text-sm font-semibold text-emerald-900 hover:bg-emerald-100 cursor-pointer dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  Gaz Pompala
                </button>

                <button
                  type="button"
                  onClick={() => setParticleCount((n) => Math.max(10, n - 5))}
                  className="inline-flex h-10 items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 text-xs sm:text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <Minus className="h-4 w-4" aria-hidden="true" />
                  Azalt
                </button>

                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs sm:text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  Sıfırla
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-slate-600 dark:text-slate-400">
                <label className="inline-flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showRipples}
                    onChange={(e) => setShowRipples(e.target.checked)}
                    className="accent-sky-600"
                  />
                  Çarpışma
                </label>
                <label className="inline-flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showVectors}
                    onChange={(e) => setShowVectors(e.target.checked)}
                    className="accent-sky-600"
                  />
                  Hız Oku
                </label>
                <label className="inline-flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showTrails}
                    onChange={(e) => setShowTrails(e.target.checked)}
                    className="accent-sky-600"
                  />
                  İz
                </label>
              </div>
            </div>
          </div>

          {/* Anlık Ölçüm Şeridi */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { label: 'Gaz Basıncı (P)', value: `${formatTr(pressureKpa, 1)} kPa` },
              { label: 'Hacim (V)', value: `${formatTr(volumeL, 1)} L` },
              { label: 'Sıcaklık (T)', value: `${tempC} °C (${Math.round(kelvin)} K)` },
              { label: 'Çarpışma / sn', value: `${collisionsPerSec}` },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900"
              >
                <p className="text-xs text-slate-500 dark:text-slate-400">{stat.label}</p>
                <p className="mt-1 font-mono text-sm sm:text-base font-bold text-slate-900 tabular-nums dark:text-slate-100">
                  {stat.value}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* SAĞ: Değişken Kontrol Paneli ve Canlı Grafik */}
        <aside className="lg:col-span-5 space-y-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 dark:border-slate-800">
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                Deney Değişkenleri
              </h2>
              <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                P ∝ (N · T) / V
              </span>
            </div>

            {/* Hızlı Senaryolar */}
            <div className="space-y-2">
              <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                Hızlı Senaryolar
              </p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => applyPreset('compress')}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:border-sky-500 hover:text-sky-700 cursor-pointer dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200"
                >
                  Hacmi Sıkıştır
                </button>
                <button
                  type="button"
                  onClick={() => applyPreset('heat')}
                  className="inline-flex items-center justify-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:border-orange-500 hover:text-orange-700 cursor-pointer dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200"
                >
                  <Flame className="h-3.5 w-3.5 text-orange-500" aria-hidden="true" />
                  Kutu Isıtma
                </button>
                <button
                  type="button"
                  onClick={() => applyPreset('pump')}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:border-emerald-500 hover:text-emerald-700 cursor-pointer dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200"
                >
                  Lastiğe Hava Bas
                </button>
                <button
                  type="button"
                  onClick={() => applyPreset('cool')}
                  className="inline-flex items-center justify-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:border-sky-500 hover:text-sky-700 cursor-pointer dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200"
                >
                  <Snowflake className="h-3.5 w-3.5 text-sky-500" aria-hidden="true" />
                  Buz Banyosu
                </button>
              </div>
            </div>

            {/* Slider 1: Hacim */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <label htmlFor="gas-vol" className="font-semibold text-slate-800 dark:text-slate-200">
                  Kap Hacmi (V) {isLocked ? '· Kilitli' : ''}
                </label>
                <span className="font-mono font-bold text-sky-700 tabular-nums dark:text-sky-400">
                  {formatTr(volumeL, 1)} L
                </span>
              </div>
              <input
                id="gas-vol"
                type="range"
                min={1.0}
                max={5.0}
                step={0.1}
                disabled={isLocked}
                value={volumeL}
                onChange={(e) => setVolumeL(Number(e.target.value))}
                className="w-full accent-sky-600 cursor-pointer disabled:opacity-50"
              />
              <div className="flex justify-between text-[11px] font-mono text-slate-400 tabular-nums">
                <span>1,0 L (Ters orantı)</span>
                <span>3,0 L</span>
                <span>5,0 L</span>
              </div>
            </div>

            {/* Slider 2: Sıcaklık */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <label htmlFor="gas-temp" className="font-semibold text-slate-800 dark:text-slate-200">
                  Sıcaklık (T)
                </label>
                <span className="font-mono font-bold text-amber-700 tabular-nums dark:text-amber-400">
                  {tempC} °C
                </span>
              </div>
              <input
                id="gas-temp"
                type="range"
                min={-100}
                max={250}
                step={5}
                value={tempC}
                onChange={(e) => setTempC(Number(e.target.value))}
                className="w-full accent-amber-600 cursor-pointer"
              />
              <div className="flex justify-between text-[11px] font-mono text-slate-400 tabular-nums">
                <span>-100 °C</span>
                <span>25 °C</span>
                <span>250 °C</span>
              </div>
            </div>

            {/* Slider 3: Tanecik Sayısı */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <label htmlFor="gas-count" className="font-semibold text-slate-800 dark:text-slate-200">
                  Tanecik Sayısı (N)
                </label>
                <span className="font-mono font-bold text-emerald-700 tabular-nums dark:text-emerald-400">
                  {particleCount} adet
                </span>
              </div>
              <input
                id="gas-count"
                type="range"
                min={10}
                max={90}
                step={2}
                value={particleCount}
                onChange={(e) => setParticleCount(Number(e.target.value))}
                className="w-full accent-emerald-600 cursor-pointer"
              />
              <div className="flex justify-between text-[11px] font-mono text-slate-400 tabular-nums">
                <span>10</span>
                <span>50</span>
                <span>90</span>
              </div>
            </div>
          </div>

          {/* Canlı Basınç Değişim Grafiği */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2.5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                Anlık Basınç Değişimi
              </h3>
              <span className="font-mono text-xs font-semibold text-sky-700 tabular-nums dark:text-sky-400">
                {formatTr(pressureKpa, 1)} kPa
              </span>
            </div>
            <svg
              viewBox="0 0 280 72"
              className="h-[72px] w-full rounded-lg bg-slate-50 border border-slate-100 dark:bg-slate-950/60 dark:border-slate-800"
              role="img"
              aria-label="Basınç değişim grafiği"
            >
              <line x1="0" y1="36" x2="280" y2="36" className="stroke-slate-200 dark:stroke-slate-800" strokeDasharray="4 4" />
              {chartPoints && (
                <polyline
                  points={chartPoints}
                  fill="none"
                  stroke={isDanger ? '#DC2626' : '#0284C7'}
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )}
            </svg>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Hacim azalınca, sıcaklık veya tanecik sayısı artınca basınç yükselir; çeperlerin her
              noktasına aynı basınç uygulanır.
            </p>
          </div>
        </aside>
      </section>

      {/* Alt Etkinlik Sekmeleri */}
      <section className="space-y-5">
        <div
          role="tablist"
          aria-label="Deney etkinlikleri"
          className="flex flex-wrap gap-2 border-b border-slate-200 pb-3 dark:border-slate-800"
        >
          {[
            {
              key: 'missions' as const,
              label: `Gözlem Görevleri (${Object.values(achievedMissions).filter(Boolean).length}/4)`,
            },
            { key: 'principles' as const, label: '3 Temel İlişki & Örnekler' },
            { key: 'quiz' as const, label: 'Hızlı Test (5 Soru)' },
          ].map((tab) => {
            const active = infoTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setInfoTab(tab.key)}
                className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#0F2D59] text-white dark:bg-sky-600'
                    : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {infoTab === 'missions' && (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {missions.map((m) => {
              const done = Boolean(achievedMissions[m.id]);
              return (
                <div
                  key={m.id}
                  className={`rounded-xl border p-4 transition-colors ${
                    done
                      ? 'border-emerald-300 bg-emerald-50/70 dark:border-emerald-800 dark:bg-emerald-950/20'
                      : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {done ? (
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    ) : (
                      <Circle className="mt-0.5 h-5 w-5 shrink-0 text-slate-400" />
                    )}
                    <div className="space-y-1">
                      <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                        {m.title}
                      </h3>
                      <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {m.hint}
                      </p>
                      <p
                        className={`text-xs font-semibold ${
                          done ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-500'
                        }`}
                      >
                        {done ? 'Tamamlandı' : 'Simülatörde dene'}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {infoTab === 'principles' && (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {[
              {
                title: '1. Hacim – Basınç (Ters Orantı)',
                body: 'Sıcaklık ve gaz miktarı sabitken hacim küçüldükçe tanecikler daha sık çarpışır; basınç artar. Ucu kapalı şırıngayı sıkıştırmak buna örnektir.',
              },
              {
                title: '2. Sıcaklık – Basınç (Doğru Orantı)',
                body: 'Hacim ve tanecik sayısı sabitken sıcaklık arttıkça tanecikler hızlanır ve çeperlere daha güçlü çarpar. Deodorant kutularının ateşe atılmaması bu yüzdendir.',
              },
              {
                title: '3. Miktar – Basınç (Doğru Orantı)',
                body: 'Hacim ve sıcaklık sabitken kaba yeni gaz eklendikçe çarpışma sayısı ve basınç yükselir. Bisiklet veya otomobil lastiğini şişirmek bu ilkedir.',
              },
            ].map((card) => (
              <div
                key={card.title}
                className="rounded-xl border border-slate-200 bg-white p-5 space-y-2 dark:border-slate-800 dark:bg-slate-900"
              >
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                  {card.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {card.body}
                </p>
              </div>
            ))}
          </div>
        )}

        {infoTab === 'quiz' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
              <p className="text-slate-600 dark:text-slate-400">
                Cevaplanan: <strong className="tabular-nums">{quizAnsweredCount} / {QUIZ_ITEMS.length}</strong>
                <span className="mx-2" aria-hidden="true">·</span>
                Doğru: <strong className="tabular-nums text-emerald-700 dark:text-emerald-400">{quizCorrectCount}</strong>
              </p>
              {quizAnsweredCount > 0 && (
                <button
                  type="button"
                  onClick={() => setQuizAnswers({})}
                  className="text-xs font-semibold text-sky-700 hover:underline cursor-pointer dark:text-sky-400"
                >
                  Testi Sıfırla
                </button>
              )}
            </div>

            {QUIZ_ITEMS.map((item, qIdx) => {
              const chosen = quizAnswers[item.id];
              const isAnswered = chosen !== undefined;
              const isCorrect = chosen === item.correctIndex;
              return (
                <article
                  key={item.id}
                  className="rounded-xl border border-slate-200 bg-white p-5 space-y-3 dark:border-slate-800 dark:bg-slate-900"
                >
                  <h3 className="text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100 leading-snug">
                    {qIdx + 1}. {item.question}
                  </h3>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {item.options.map((opt, idx) => {
                      let cls =
                        'border-slate-200 bg-slate-50 text-slate-700 hover:border-sky-400 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200';
                      if (isAnswered) {
                        if (idx === item.correctIndex) {
                          cls =
                            'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold dark:border-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-300';
                        } else if (idx === chosen) {
                          cls =
                            'border-rose-400 bg-rose-50 text-rose-900 dark:border-rose-700 dark:bg-rose-950/40 dark:text-rose-300';
                        } else {
                          cls =
                            'border-slate-200 bg-white text-slate-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-500';
                        }
                      }
                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={isAnswered}
                          onClick={() =>
                            setQuizAnswers((prev) => ({ ...prev, [item.id]: idx }))
                          }
                          className={`rounded-lg border px-3.5 py-2.5 text-left text-sm transition-colors cursor-pointer disabled:cursor-default ${cls}`}
                        >
                          {String.fromCharCode(65 + idx)}) {opt}
                        </button>
                      );
                    })}
                  </div>
                  {isAnswered && (
                    <p
                      className={`text-xs sm:text-sm leading-relaxed ${
                        isCorrect
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'text-rose-700 dark:text-rose-400'
                      }`}
                    >
                      <strong>{isCorrect ? 'Doğru! ' : 'Yanlış. '}</strong>
                      {item.explanation}
                    </p>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
