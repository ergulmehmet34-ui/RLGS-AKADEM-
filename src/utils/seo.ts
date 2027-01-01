import { SUBJECTS } from '../data/subjects';
import { PageRoute } from '../types/lgs';

export interface RouteSeoMeta {
  title: string;
  description: string;
}

const DEFAULT_META: RouteSeoMeta = {
  title: 'RLGS Akademi — LGS Tüm Dersler Eğitim Platformu',
  description:
    "LGS'ye hazırlanan 8. sınıf öğrencileri için tüm derslerde konu anlatımları, etkileşimli testler, denemeler, puan hesaplama ve çalışma planı platformu.",
};

const STATIC_ROUTE_META: Partial<Record<PageRoute['name'], RouteSeoMeta>> = {
  home: DEFAULT_META,
  subjects: {
    title: 'LGS Tüm Dersler ve Konu Anlatımları | RLGS Akademi',
    description:
      'Türkçe, Matematik, Fen Bilimleri, T.C. İnkılap Tarihi, Din Kültürü ve İngilizce ünitelerini konu özetleri ve testlerle çalış.',
  },
  exams: {
    title: 'LGS Denemeleri ve Konu Testleri | RLGS Akademi',
    description:
      'Ücretsiz LGS genel denemeleri, branş testleri ve yeni nesil soruları çöz; netini, tahmini puanını ve sıralamanı anında gör.',
  },
  'exam-print': {
    title: 'Yazdırılabilir LGS Deneme Kitapçığı | RLGS Akademi',
    description:
      'Yeni nesil LGS ve 7. sınıf denemelerini yazdırılabilir kitapçık düzeninde görüntüle, PDF olarak indir ve optikle çöz.',
  },
  calculator: {
    title: 'LGS Puan ve Net Hesaplama (Güncel) | RLGS Akademi',
    description:
      '3 yanlış 1 doğru kuralı ve güncel ders katsayılarıyla LGS netlerini, tahmini yerleştirme puanını ve hedefine kalan puanı hesapla.',
  },
  planner: {
    title: 'Haftalık LGS Çalışma Planı | RLGS Akademi',
    description:
      'Ders bazlı haftalık görevlerini düzenle, günlük çalışma süreni takip et ve LGS hazırlık temponu düzenli biçimde yönet.',
  },
  mistakes: {
    title: 'Yanlış Defteri ve Soru Tekrarı | RLGS Akademi',
    description:
      'Denemelerde yanlış yaptığın soruları tek yerde topla, çözümlerini incele ve eksiklerini tekrar ederek LGS netini artır.',
  },
  duel: {
    title: 'Arkadaş Düellosu — LGS Soru Yarışı | RLGS Akademi',
    description:
      'Arkadaşına özel bağlantı gönder, aynı LGS sorularını çözün ve skorlarınızı anında karşılaştırın.',
  },
  'new-year-gifts': {
    title: '2027 Yeni Yıl Hediyeleri ve İnteraktif Matematik Takvimi | RLGS Akademi',
    description:
      '2027 yılına özel 9 ücretsiz PDF hediye (Matematik, Fen, Türkçe, İngilizce ve Cumhuriyet takvimleri, Deneme Takip Defteri, Rehberlik, Veli Rehberi, Evde 10 Deney) ve interaktif LGS Matematik Takvimi.',
  },
  printables: {
    title: 'Yazdırılabilir LGS Afiş ve PDF Kaynaklar | RLGS Akademi',
    description:
      'Duvar afişleri, özet kartlar ve yazdırılabilir PDF çalışma kâğıtlarını ücretsiz indirerek LGS tekrarlarını kolaylaştır.',
  },
  booklets: {
    title: 'LGS PDF Kitapçıklar ve Fasiküller | RLGS Akademi',
    description:
      '8. sınıf tüm dersler için hazırlanan konu anlatımlı ve etkinlikli PDF kitapçıkları çevrim içi incele veya ücretsiz indir.',
  },
  'mental-math': {
    title: 'Kolay İşlemler: Zihinden Matematik | RLGS Akademi',
    description:
      'LGS matematikte hız kazandıran zihinden işlem tekniklerini öğren, hız testleri ve eğlenceli oyunlarla pratik yap.',
  },
  'step-up-8': {
    title: 'Step Up 8 — 8. Sınıf İngilizce Kitabı | RLGS Akademi',
    description:
      '8. sınıf İngilizce 10 ünite için kelime kartları, diyaloglar, okuma parçaları ve etkileşimli quizlerle LGS İngilizceye hazırlan.',
  },
  'science-life': {
    title: 'Bilim ve Yaşam — Evde Fen Deneyleri | RLGS Akademi',
    description:
      'Günlük malzemelerle evde yapılabilen güvenli fen deneylerini keşfet, gözlemlerini kaydet ve bilimsel rozetler kazan.',
  },
  'science-path': {
    title: 'Bilim Yolu — Fen Keşif Kitabı | RLGS Akademi',
    description:
      '8. sınıf Fen Bilimleri ünitelerini boyama, eşleştirme, doğru-yanlış ve flash kart etkinlikleriyle keşfederek öğren.',
  },
  'kesif-ing-8': {
    title: 'İngilizce Keşif Kitabı (8. Sınıf) | RLGS Akademi',
    description:
      '8. sınıf İngilizce üniteleri için renkli görevler, kelime kartları ve etkileşimli etkinliklerle kalıcı öğrenme sağla.',
  },
  'kesif-mat-8': {
    title: 'Matematik Keşif Kitabı (8. Sınıf) | RLGS Akademi',
    description:
      '8. sınıf Matematik konularını keşfet, renklendir, inşa et ve meydan oku görevleriyle etkileşimli biçimde pekiştir.',
  },
  'kesif-tr-8': {
    title: 'Türkçe Keşif Kitabı (8. Sınıf) | RLGS Akademi',
    description:
      'Sözcükten paragrafa ve dil bilgisine 8. sınıf Türkçe konularını etkileşimli keşif durakları ve kavram kartlarıyla çalış.',
  },
  ranking: {
    title: 'LGS Deneme Sıralaması | RLGS Akademi',
    description:
      'Katıldığın genel denemelerdeki Türkiye geneli tahmini yüzdelik dilimini ve site içi öğrenci sıralamasını incele.',
  },
  guidance: {
    title: 'LGS Rehberlik ve Çalışma Stratejileri | RLGS Akademi',
    description:
      'Etkili ders çalışma teknikleri, sınav kaygısıyla başa çıkma önerileri, öğrenci ve veli tatil rehberlerini ücretsiz oku.',
  },
  'holiday-student-guide': {
    title: 'Öğrenci Tatil Rehberi | RLGS Akademi',
    description:
      'Tatil dönemini verimli değerlendirmek için dengeli dinlenme, tekrar ve deneme çözme önerileriyle LGS planını hazırla.',
  },
  'holiday-parent-guide': {
    title: 'Veli Tatil Rehberi | RLGS Akademi',
    description:
      'LGS sürecinde çocuğunuzu doğru desteklemek, motivasyonunu korumak ve sağlıklı çalışma rutini kurmak için pratik öneriler.',
  },
  experiments: {
    title: 'İnteraktif Fen ve Matematik Deneyleri | RLGS Akademi',
    description:
      'Basınç, kaldıraç, DNA, birim çevirme, Pisagor ve daha fazlasını etkileşimli simülasyonlar ve animasyonlarla deneyimle.',
  },
  'unit-conversion-lab': {
    title: 'Birim Çevirme Laboratuvarı (kg–mg, Alan, Hacim)',
    description:
      'Kütle (kg–mg), alan (m²–mm²) ve hacim (m³–litre) birim çevirmelerini adım adım görsel ve etkileşimli alıştırmalarla öğren.',
  },
  'hydraulic-press-lab': {
    title: 'Su Cenderesi Simülasyonu (Pascal Prensibi)',
    description:
      'Sıvı basıncının iletimini ve Pascal prensibini su cenderesi simülasyonu üzerinde kuvvet ve alan değiştirerek keşfet.',
  },
  'gas-pressure-lab': {
    title: 'Gaz Basıncı Laboratuvarı | RLGS Akademi',
    description:
      'Kapalı kaplardaki gaz basıncının hacim, sıcaklık ve tanecik sayısıyla değişimini etkileşimli simülasyonla incele.',
  },
  'liquid-manometer-lab': {
    title: 'U Borulu Manometre Deneyi | RLGS Akademi',
    description:
      'Sıvı yoğunluğu ve derinliğe bağlı basınç farklarını U borulu manometre üzerinde ölçerek LGS Fen sorularına hazırlan.',
  },
  'levers-lab': {
    title: 'Kaldıraçlar Deneyi ve Kuvvet Kazancı',
    description:
      'Destek, yük ve kuvvet kolunu değiştirerek kaldıraçlarda dengeyi ve kuvvet kazancını etkileşimli simülasyonla test et.',
  },
  'grade7-hub': {
    title: '7. Sınıf Yazılı ve Deneme Merkezi | RLGS Akademi',
    description:
      '7. sınıf Türkçe, Matematik, Fen, Sosyal, Din Kültürü ve İngilizce 1. dönem 2. yazılı hazırlık soruları ve çözümleri.',
  },
  'fen-written-exam-1-2': {
    title: '8. Sınıf Fen Bilimleri 1. Dönem 2. Yazılı',
    description:
      '8. sınıf Fen Bilimleri 1. dönem 2. yazılı hazırlık soruları, açık uçlu örnekler ve çözüm rehberi ile sınava hazırlan.',
  },
  'turkce-written-exam-1-2': {
    title: '8. Sınıf Türkçe 1. Dönem 2. Yazılı | RLGS Akademi',
    description:
      '8. sınıf Türkçe 1. dönem 2. yazılı hazırlık soruları, paragraf ve dil bilgisi alıştırmalarını etkileşimli olarak çöz.',
  },
  'matematik-written-exam-1-2': {
    title: '8. Sınıf Matematik 1. Dönem 2. Yazılı',
    description:
      '8. sınıf Matematik 1. dönem 2. yazılı hazırlık soruları ve adım adım çözümleriyle sınav öncesi eksiklerini tamamla.',
  },
  'inkilap-written-exam-1-2': {
    title: '8. Sınıf İnkılap Tarihi 1. Dönem 2. Yazılı',
    description:
      'T.C. İnkılap Tarihi ve Atatürkçülük 1. dönem 2. yazılı hazırlık sorularını çöz, cevaplarını kontrol et ve puanını artır.',
  },
  'din-written-exam-1-2': {
    title: '8. Sınıf Din Kültürü 1. Dönem 2. Yazılı',
    description:
      '8. sınıf Din Kültürü ve Ahlak Bilgisi 1. dönem 2. yazılı hazırlık soruları ve açıklamalı çözümlerle sınava hazırlan.',
  },
  'ingilizce-written-exam-1-2': {
    title: '8. Sınıf İngilizce 1. Dönem 2. Yazılı',
    description:
      '8. sınıf İngilizce 1. dönem 2. yazılı hazırlık soruları, kelime ve diyalog alıştırmalarıyla sınavda yüksek not al.',
  },
  'ingilizce-listening-exam-1-2': {
    title: '8. Sınıf İngilizce 2. Dinleme Sınavı (Video + PDF + İnteraktif)',
    description:
      '2026–2027 8. sınıf İngilizce 1. dönem 2. dinleme sınavını videosuyla dinle, öğrenci kâğıdını PDF olarak indir ve 100 puanlık interaktif sınavı hemen çöz.',
  },
  'grade7-turkce-written-exam-1-2': {
    title: '7. Sınıf Türkçe 1. Dönem 2. Yazılı | RLGS Akademi',
    description: '7. sınıf Türkçe 1. dönem 2. yazılı çalışma soruları ve açıklamalı örnek cevaplar.',
  },
  'grade7-matematik-written-exam-1-2': {
    title: '7. Sınıf Matematik 1. Dönem 2. Yazılı',
    description: '7. sınıf Matematik 1. dönem 2. yazılı çalışma soruları ve adım adım çözümler.',
  },
  'grade7-fen-written-exam-1-2': {
    title: '7. Sınıf Fen Bilimleri 1. Dönem 2. Yazılı',
    description: '7. sınıf Fen Bilimleri 1. dönem 2. yazılı çalışma soruları ve çözüm rehberi.',
  },
  'grade7-sosyal-written-exam-1-2': {
    title: '7. Sınıf Sosyal Bilgiler 1. Dönem 2. Yazılı',
    description: '7. sınıf Sosyal Bilgiler 1. dönem 2. yazılı hazırlık soruları ve örnek cevaplar.',
  },
  'grade7-din-written-exam-1-2': {
    title: '7. Sınıf Din Kültürü 1. Dönem 2. Yazılı',
    description: '7. sınıf Din Kültürü 1. dönem 2. yazılı çalışma soruları ve açıklamalı çözümler.',
  },
  'grade7-ingilizce-written-exam-1-2': {
    title: '7. Sınıf İngilizce 1. Dönem 2. Yazılı',
    description: '7. sınıf İngilizce 1. dönem 2. yazılı çalışma soruları ve örnek yanıtlar.',
  },
};

function humanizeSlug(name: string): string {
  return name
    .split('-')
    .map((part) => part.charAt(0).toLocaleUpperCase('tr-TR') + part.slice(1))
    .join(' ');
}

export function getRouteSeoMeta(route: PageRoute): RouteSeoMeta {
  if (route.name === 'subject-detail') {
    const subject = SUBJECTS.find((s) => s.slug === route.slug);
    if (subject) {
      const unit = route.unitId
        ? subject.units.find((u) => u.id === route.unitId)
        : undefined;
      if (unit) {
        return {
          title: `${subject.shortName}: ${unit.title} | RLGS Akademi`,
          description: `${subject.name} ${unit.order}. ünite (${unit.title}) konu özeti, püf noktaları ve çözümlü örnek sorularla LGS'ye hazırlan.`,
        };
      }
      return {
        title: `LGS ${subject.name} Konuları | RLGS Akademi`,
        description: `${subject.name} (${subject.questionCount} soru, katsayı ${subject.coefficient}) tüm ünite özetleri, etkileşimli çalışmalar ve testlerle LGS'ye hazırlan.`,
      };
    }
  }

  if (route.name === 'exams' && route.mode) {
    if (route.mode === 'aralik-genel-1') {
      return {
        title: '8. Sınıf Genel Deneme – 1 | RLGS Akademi',
        description:
          '90 soruluk 8. Sınıf LGS Genel Deneme – 1 sınavını çevrim içi çöz, tahmini LGS puanını ve sıralamanı hemen öğren.',
      };
    }
    if (route.mode === 'yeni-nesil-1-2') {
      return {
        title: 'Yeni Nesil 1–2. Ünite Genel Deneme | RLGS Akademi',
        description:
          '1. ve 2. ünite kazanımlarını kapsayan yeni nesil LGS denemesini çöz, puanını hesapla ve arkadaşlarınla paylaş.',
      };
    }
    if (route.mode === 'yeni-nesil-7-sinif') {
      return {
        title: '7. Sınıf Yeni Nesil Genel Deneme | RLGS Akademi',
        description:
          '7. sınıf tüm derslerden yeni nesil genel denemeyi çöz, tahmini puanını gör ve sıralamadaki yerini keşfet.',
      };
    }
  }

  const staticMeta = STATIC_ROUTE_META[route.name];
  if (staticMeta) return staticMeta;

  const heading = humanizeSlug(route.name);
  return {
    title: `${heading} — LGS Hazırlık | RLGS Akademi`,
    description: DEFAULT_META.description,
  };
}

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function applyRouteSeo(route: PageRoute): void {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;
  const meta = getRouteSeoMeta(route);

  document.title = meta.title;
  setMetaTag('name', 'description', meta.description);
  setMetaTag('property', 'og:title', meta.title);
  setMetaTag('property', 'og:description', meta.description);
  setMetaTag('name', 'twitter:title', meta.title);
  setMetaTag('name', 'twitter:description', meta.description);

  const fullUrl = window.location.origin + window.location.pathname;
  setMetaTag('property', 'og:url', fullUrl);

  let canonical = document.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', fullUrl);
}
