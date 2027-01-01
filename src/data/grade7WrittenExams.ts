import { Grade7WrittenExamRouteName, WrittenExamConfig } from './writtenExams';
import { GRADE7_WRITTEN_SAYISAL } from './grade7WrittenSayisal';
import { GRADE7_WRITTEN_SOZEL } from './grade7WrittenSozel';

/**
 * 7. Sınıf 1. Dönem 2. Yazılı Örnekleri — Tüm 6 Ders (18 Açık Uçlu Örnek Sınav)
 * Sıralama: Türkçe, Matematik, Fen Bilimleri, Sosyal Bilgiler, Din Kültürü, İngilizce
 */
const ORDER_MAP: Record<Grade7WrittenExamRouteName, number> = {
  'grade7-turkce-written-exam-1-2': 0,
  'grade7-matematik-written-exam-1-2': 1,
  'grade7-fen-written-exam-1-2': 2,
  'grade7-sosyal-written-exam-1-2': 3,
  'grade7-din-written-exam-1-2': 4,
  'grade7-ingilizce-written-exam-1-2': 5,
};

export const GRADE7_WRITTEN_EXAMS_1_2: WrittenExamConfig[] = [
  ...GRADE7_WRITTEN_SOZEL,
  ...GRADE7_WRITTEN_SAYISAL,
].sort(
  (a, b) =>
    ORDER_MAP[a.routeName as Grade7WrittenExamRouteName] -
    ORDER_MAP[b.routeName as Grade7WrittenExamRouteName]
);

export function getGrade7WrittenExamByRoute(
  routeName: Grade7WrittenExamRouteName
): WrittenExamConfig {
  return (
    GRADE7_WRITTEN_EXAMS_1_2.find((item) => item.routeName === routeName) ??
    GRADE7_WRITTEN_EXAMS_1_2[0]
  );
}
