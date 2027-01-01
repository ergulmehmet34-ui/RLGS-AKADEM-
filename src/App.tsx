/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { lazy, Suspense, useEffect, useState } from 'react';
const AcidsBasesPage = lazy(() => import('./components/AcidsBasesPage'));
const AlgebraicExpressionsPage = lazy(() => import('./components/AlgebraicExpressionsPage'));
const AtaturkculukPage = lazy(() => import('./components/AtaturkculukPage'));
const AtmosphericPressurePage = lazy(() => import('./components/AtmosphericPressurePage'));
const BesinZinciriPage = lazy(() => import('./components/BesinZinciriPage'));
const BirKahramanDoguyorPage = lazy(() => import('./components/BirKahramanDoguyorPage'));
const BookletsPage = lazy(() => import('./components/BookletsPage'));
const CalculatorPage = lazy(() => import('./components/CalculatorPage'));
const ChemicalReactionsPage = lazy(() => import('./components/ChemicalReactionsPage'));
const ClimateWeatherPage = lazy(() => import('./components/ClimateWeatherPage'));
const ClosedGasPressurePage = lazy(() => import('./components/ClosedGasPressurePage'));
const CompoundMachinesPage = lazy(() => import('./components/CompoundMachinesPage'));
const CoprimeNumbersPage = lazy(() => import('./components/CoprimeNumbersPage'));
const DataAnalysisPage = lazy(() => import('./components/DataAnalysisPage'));
const DecimalExpansionPage = lazy(() => import('./components/DecimalExpansionPage'));
const DinVeHayatPage = lazy(() => import('./components/DinVeHayatPage'));
const DnaGeneticsPage = lazy(() => import('./components/DnaGeneticsPage'));
const DnaStructureReplicationPage = lazy(() => import('./components/DnaStructureReplicationPage'));
const DuelPage = lazy(() => import('./components/DuelPage'));
const ElementPropertiesPage = lazy(() => import('./components/ElementPropertiesPage'));
const ElektrikEnerjisiDonusumuPage = lazy(() => import('./components/ElektrikEnerjisiDonusumuPage'));
const ElektrikYukleriPage = lazy(() => import('./components/ElektrikYukleriPage'));
const ElektrikYukluCisimlerPage = lazy(() => import('./components/ElektrikYukluCisimlerPage'));
const EnglishListeningExamPage = lazy(() => import('./components/EnglishListeningExamPage'));
import ErrorBoundary from './components/ErrorBoundary';
const ExamsPage = lazy(() => import('./components/ExamsPage'));
const ExperimentsHubPage = lazy(() => import('./components/ExperimentsHubPage'));
const ExponentsAddSubPage = lazy(() => import('./components/ExponentsAddSubPage'));
const ExponentsOrderingPage = lazy(() => import('./components/ExponentsOrderingPage'));
const ExponentsPage = lazy(() => import('./components/ExponentsPage'));
const FactorsMultiplesPage = lazy(() => import('./components/FactorsMultiplesPage'));
const FenYazili1Donem2Page = lazy(() => import('./components/FenYazili1Donem2Page'));
import Footer from './components/Footer';
const FriendshipPage = lazy(() => import('./components/FriendshipPage'));
const GasPressureLabPage = lazy(() => import('./components/GasPressureLabPage'));
const GearsPulleysPage = lazy(() => import('./components/GearsPulleysPage'));
const GuidancePage = lazy(() => import('./components/GuidancePage'));
const HolidayParentGuidePage = lazy(() => import('./components/HolidayParentGuidePage'));
const HolidayStudentGuidePage = lazy(() => import('./components/HolidayStudentGuidePage'));
import HomePage from './components/HomePage';
const HydraulicPressLabPage = lazy(() => import('./components/HydraulicPressLabPage'));
const HzMuhammedOrnekPage = lazy(() => import('./components/HzMuhammedOrnekPage'));
const IdentitiesPage = lazy(() => import('./components/IdentitiesPage'));
const InclinedPlaneScrewPage = lazy(() => import('./components/InclinedPlaneScrewPage'));
const InTheKitchenPage = lazy(() => import('./components/InTheKitchenPage'));
const KaderKazaPage = lazy(() => import('./components/KaderKazaPage'));
const LeversLabPage = lazy(() => import('./components/LeversLabPage'));
const LineBarGraphsPage = lazy(() => import('./components/LineBarGraphsPage'));
const LinearEquationsPage = lazy(() => import('./components/LinearEquationsPage'));
const LiquidManometerLabPage = lazy(() => import('./components/LiquidManometerLabPage'));
const LiquidPressurePage = lazy(() => import('./components/LiquidPressurePage'));
const MaddeDonguleriPage = lazy(() => import('./components/MaddeDonguleriPage'));
const MentalMathPage = lazy(() => import('./components/MentalMathPage'));
const StepUp8Page = lazy(() => import('./components/StepUp8Page'));
const ScienceLifePage = lazy(() => import('./components/ScienceLifePage'));
const SciencePathPage = lazy(() => import('./components/SciencePathPage'));
const KesifExplorerPage = lazy(() => import('./components/KesifExplorerPage'));
const MilliBirDestanPage = lazy(() => import('./components/MilliBirDestanPage'));
const MilliUyanisPage = lazy(() => import('./components/MilliUyanisPage'));
import Navbar from './components/Navbar';
const NewYearGiftsPage = lazy(() => import('./components/NewYearGiftsPage'));
const ParagraphPage = lazy(() => import('./components/ParagraphPage'));
const PeriodicHistoryPage = lazy(() => import('./components/PeriodicHistoryPage'));
const PeriodicPropertiesPage = lazy(() => import('./components/PeriodicPropertiesPage'));
const PhaseChangesPage = lazy(() => import('./components/PhaseChangesPage'));
const PhoneInternetPage = lazy(() => import('./components/PhoneInternetPage'));
const PhysicalChemicalChangesPage = lazy(() => import('./components/PhysicalChemicalChangesPage'));
const PlannerPage = lazy(() => import('./components/PlannerPage'));
const PositiveFactorsPage = lazy(() => import('./components/PositiveFactorsPage'));
const PowersOfTenPage = lazy(() => import('./components/PowersOfTenPage'));
const PrimeFactorAlgorithmPage = lazy(() => import('./components/PrimeFactorAlgorithmPage'));
const PrimeFactorAnimationLabPage = lazy(() => import('./components/PrimeFactorAnimationLabPage'));
const EbobEkokAnimationLabPage = lazy(() => import('./components/EbobEkokAnimationLabPage'));
const IdentitiesAreaLabPage = lazy(() => import('./components/IdentitiesAreaLabPage'));
const SquareRootNumberLineLabPage = lazy(() => import('./components/SquareRootNumberLineLabPage'));
const PythagorasWaterLabPage = lazy(() => import('./components/PythagorasWaterLabPage'));
const CylinderConeUnfoldLabPage = lazy(() => import('./components/CylinderConeUnfoldLabPage'));
const SlopeLinearLabPage = lazy(() => import('./components/SlopeLinearLabPage'));
const SeasonsLightAngleLabPage = lazy(() => import('./components/SeasonsLightAngleLabPage'));
const DnaReplicationLabPage = lazy(() => import('./components/DnaReplicationLabPage'));
const ChemicalReactionMassLabPage = lazy(() => import('./components/ChemicalReactionMassLabPage'));
const SpecificHeatRaceLabPage = lazy(() => import('./components/SpecificHeatRaceLabPage'));
const PulleyBlockLabPage = lazy(() => import('./components/PulleyBlockLabPage'));
const ElectroscopeElectronLabPage = lazy(() => import('./components/ElectroscopeElectronLabPage'));
const PhotosynthesisRateLabPage = lazy(() => import('./components/PhotosynthesisRateLabPage'));
const UnitConversionLabPage = lazy(() => import('./components/UnitConversionLabPage'));
const PulleysPage = lazy(() => import('./components/PulleysPage'));
const RankingPage = lazy(() => import('./components/RankingPage'));
const SeasonsFormationPage = lazy(() => import('./components/SeasonsFormationPage'));
const SentenceElementsPage = lazy(() => import('./components/SentenceElementsPage'));
const SentenceMeaningPage = lazy(() => import('./components/SentenceMeaningPage'));
const SimpleMachinesOverviewPage = lazy(() => import('./components/SimpleMachinesOverviewPage'));
const SimpleProbabilityPage = lazy(() => import('./components/SimpleProbabilityPage'));
const SolidPressurePage = lazy(() => import('./components/SolidPressurePage'));
const SpecificHeatPage = lazy(() => import('./components/SpecificHeatPage'));
const SquareAreaSideLabPage = lazy(() => import('./components/SquareAreaSideLabPage'));
const SquareRootRationalizingPage = lazy(() => import('./components/SquareRootRationalizingPage'));
const SquareRootsPage = lazy(() => import('./components/SquareRootsPage'));
const SubjectDetailPage = lazy(() => import('./components/SubjectDetailPage'));
const SubjectsPage = lazy(() => import('./components/SubjectsPage'));
const SurdurulebilirKalkinmaPage = lazy(() => import('./components/SurdurulebilirKalkinmaPage'));
const TeenLifePage = lazy(() => import('./components/TeenLifePage'));
const VerbalLogicPage = lazy(() => import('./components/VerbalLogicPage'));
const VerbalsPage = lazy(() => import('./components/VerbalsPage'));
const VerbVoicePage = lazy(() => import('./components/VerbVoicePage'));
const WheelAxlePage = lazy(() => import('./components/WheelAxlePage'));
const WordMeaningPage = lazy(() => import('./components/WordMeaningPage'));
const WordRelationsPage = lazy(() => import('./components/WordRelationsPage'));
const PolysemyPage = lazy(() => import('./components/PolysemyPage'));
const WordGroupsPage = lazy(() => import('./components/WordGroupsPage'));
const TurkishEquivalentsPage = lazy(() => import('./components/TurkishEquivalentsPage'));
const FiguresOfSpeechPage = lazy(() => import('./components/FiguresOfSpeechPage'));
const SentenceBuildingPage = lazy(() => import('./components/SentenceBuildingPage'));
const DirectIndirectSpeechPage = lazy(() => import('./components/DirectIndirectSpeechPage'));
const SentenceExpressionTraitsPage = lazy(() => import('./components/SentenceExpressionTraitsPage'));
const TopicTitleKeywordsPage = lazy(() => import('./components/TopicTitleKeywordsPage'));
const MainIdeaEmotionPage = lazy(() => import('./components/MainIdeaEmotionPage'));
const SupportingIdeasPage = lazy(() => import('./components/SupportingIdeasPage'));
const QuestionsInTextPage = lazy(() => import('./components/QuestionsInTextPage'));
const StoryElementsPage = lazy(() => import('./components/StoryElementsPage'));
const RealFictionalElementsPage = lazy(() => import('./components/RealFictionalElementsPage'));
const TransitionExpressionsPage = lazy(() => import('./components/TransitionExpressionsPage'));
const TextBuildingPage = lazy(() => import('./components/TextBuildingPage'));
const ParagraphStructurePage = lazy(() => import('./components/ParagraphStructurePage'));
const ExpressionMethodsPage = lazy(() => import('./components/ExpressionMethodsPage'));
const TextComparisonPage = lazy(() => import('./components/TextComparisonPage'));
const TextTypesPage = lazy(() => import('./components/TextTypesPage'));
const VisualReadingPage = lazy(() => import('./components/VisualReadingPage'));
const SentenceTypesPage = lazy(() => import('./components/SentenceTypesPage'));
const SpellingRulesPage = lazy(() => import('./components/SpellingRulesPage'));
const PunctuationPage = lazy(() => import('./components/PunctuationPage'));
const AnlatimBozukluklariPage = lazy(() => import('./components/AnlatimBozukluklariPage'));
const DemocratizationPage = lazy(() => import('./components/DemocratizationPage'));
const ForeignPolicyPage = lazy(() => import('./components/ForeignPolicyPage'));
const AtaturkDeathAftermathPage = lazy(() => import('./components/AtaturkDeathAftermathPage'));
const AdventuresPage = lazy(() => import('./components/AdventuresPage'));
const TourismPage = lazy(() => import('./components/TourismPage'));
const ChoresPage = lazy(() => import('./components/ChoresPage'));
const ScienceEnglishPage = lazy(() => import('./components/ScienceEnglishPage'));
const NaturalForcesPage = lazy(() => import('./components/NaturalForcesPage'));
const QuranCharacteristicsPage = lazy(() => import('./components/QuranCharacteristicsPage'));
const TrianglesSimilarityPage = lazy(() => import('./components/TrianglesSimilarityPage'));
const TransformationSolidGeometryPage = lazy(() => import('./components/TransformationSolidGeometryPage'));
const PieChartsPage = lazy(() => import('./components/PieChartsPage'));
const PrintableExamBookletPage = lazy(() => import('./components/PrintableExamBookletPage'));
const MistakesPage = lazy(() => import('./components/MistakesPage'));
const PrintablesPage = lazy(() => import('./components/PrintablesPage'));
const WrittenExamPage = lazy(() => import('./components/WrittenExamPage'));
const ZekatSadakaPage = lazy(() => import('./components/ZekatSadakaPage'));
const Grade7HubPage = lazy(() => import('./components/Grade7HubPage'));

function PageLoadingFallback() {
  return (
    <div
      className="flex min-h-[45vh] flex-col items-center justify-center gap-3 px-4 py-16 text-center"
      role="status"
      aria-live="polite"
    >
      <div
        className="h-9 w-9 animate-spin rounded-full border-[3px] border-slate-200 border-t-amber-500 dark:border-slate-700 dark:border-t-amber-400"
        aria-hidden="true"
      />
      <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
        Sayfa yükleniyor...
      </p>
    </div>
  );
}
import { AuthProvider } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { SUBJECTS } from './data/subjects';
import { getGrade7WrittenExamByRoute } from './data/grade7WrittenExams';
import { getWrittenExamByRoute } from './data/writtenExams';
import {
  PageRoute,
  QuizResultRecord,
  StudentProgressState,
  StudyTask,
  SubjectSlug,
  WrongQuestionRecord,
} from './types/lgs';
import { INITIAL_PROGRESS_STATE, loadProgress, saveProgress } from './utils/storage';
import { applyRouteSeo } from './utils/seo';
import { recordStudyActivity } from './utils/dailyStreak';
import OfflineIndicator from './components/OfflineIndicator';

function routeToPath(route: PageRoute): string {
  if (route.name === 'duel') return '/duello';
  if (route.name === 'new-year-gifts') return '/yeni-yil-hediyeleri';
  if (route.name === 'ingilizce-listening-exam-1-2') return '/ingilizce-dinleme-sinavi';
  return legacyRouteToHash(route).replace(/^#\//, '/');
}

function legacyRouteToHash(
  route: Exclude<
    PageRoute,
    { name: 'duel' | 'new-year-gifts' | 'ingilizce-listening-exam-1-2' }
  >
): string {
  switch (route.name) {
    case 'home':
      return '#/';
    case 'subjects':
      return '#/dersler';
    case 'subject-detail':
      return route.unitId
        ? `#/ders/${route.slug}/${route.unitId}`
        : `#/ders/${route.slug}`;
    case 'exams':
      return route.mode ? `#/denemeler/${route.mode}` : '#/denemeler';
    case 'exam-print':
      return `#/deneme-pdf/${route.mode}`;
    case 'calculator':
      return '#/puan-hesapla';
    case 'planner':
      return '#/calisma-plani';
    case 'mistakes':
      return '#/yanlis-defteri';
    case 'printables':
      return route.itemId ? `#/afisler/${route.itemId}` : '#/afisler';
    case 'booklets':
      return route.bookletId ? `#/kitapciklar/${route.bookletId}` : '#/kitapciklar';
    case 'mental-math':
      return route.chapterId ? `#/kolay-islemler/${route.chapterId}` : '#/kolay-islemler';
    case 'step-up-8':
      return route.unitId ? `#/step-up-8/${route.unitId}` : '#/step-up-8';
    case 'science-life':
      return route.experimentId
        ? `#/bilim-ve-yasam/${route.experimentId}`
        : '#/bilim-ve-yasam';
    case 'science-path':
      return route.stopId ? `#/bilim-yolu/${route.stopId}` : '#/bilim-yolu';
    case 'kesif-ing-8':
      return route.stopId ? `#/ingilizce-kesif/${route.stopId}` : '#/ingilizce-kesif';
    case 'kesif-mat-8':
      return route.stopId ? `#/matematik-kesif/${route.stopId}` : '#/matematik-kesif';
    case 'kesif-tr-8':
      return route.stopId ? `#/turkce-kesif/${route.stopId}` : '#/turkce-kesif';
    case 'seasons':
      return '#/mevsimlerin-olusumu';
    case 'climate':
      return '#/iklim-ve-hava-olaylari';
    case 'dna':
      return '#/dna-ve-genetik-kod';
    case 'factors':
      return '#/carpanlar-ve-katlar';
    case 'positive-factors':
      return '#/pozitif-carpanlar';
    case 'prime-factor-algorithm':
      return '#/asal-carpan-algoritmasi';
    case 'coprime-numbers':
      return '#/aralarinda-asal';
    case 'exponents':
      return '#/uslu-ifadeler';
    case 'exponents-ordering':
      return '#/uslu-ifadelerde-siralama';
    case 'decimal-expansion':
      return '#/ondalik-ifadelerin-cozumlenmesi';
    case 'powers-of-ten':
      return '#/onun-farkli-kuvvetleri';
    case 'exponents-add-sub':
      return '#/uslu-sayilarda-toplama-ve-cikarma';
    case 'word-meaning':
      return '#/sozcukte-anlam';
    case 'word-relations':
      return '#/sozcukler-arasi-anlam-iliskileri';
    case 'polysemy':
      return '#/cok-anlamlilik';
    case 'word-groups':
      return '#/soz-gruplarinda-anlam';
    case 'turkish-equivalents':
      return '#/yabanci-sozcuklerin-turkce-karsiliklari';
    case 'figures-of-speech':
      return '#/soz-sanatlari';
    case 'paragraph':
      return '#/paragraf-yorumlama';
    case 'square-roots':
      return '#/karekoklu-ifadeler';
    case 'square-root-factors':
      return '#/karekoklu-dogal-sayi-carpanlari';
    case 'verbal-logic':
      return '#/sozel-mantik';
    case 'sentence-meaning':
      return '#/cumlede-anlam';
    case 'sentence-building':
      return '#/cumle-olusturma-ve-tamamlama';
    case 'direct-indirect-speech':
      return '#/dogrudan-ve-dolayli-anlatim';
    case 'sentence-expression-traits':
      return '#/cumlenin-anlatim-ozellikleri';
    case 'verbals':
      return '#/fiilimsiler';
    case 'topic-title-keywords':
      return '#/konu-baslik-anahtar-kelime';
    case 'main-idea-emotion':
      return '#/ana-dusunce-ana-duygu';
    case 'supporting-ideas':
      return '#/yardimci-dusunceler';
    case 'questions-in-text':
      return '#/metinde-soru';
    case 'story-elements':
      return '#/hikaye-unsurlari-ve-anlatici-turleri';
    case 'real-fictional-elements':
      return '#/gercek-ve-kurgusal-unsurlar';
    case 'transition-expressions':
      return '#/gecis-ve-baglanti-ifadeleri';
    case 'text-building':
      return '#/metin-olusturma-ve-tamamlama';
    case 'paragraph-structure':
      return '#/metni-ikiye-bolme-ve-akisi-bozan-cumle';
    case 'expression-methods':
      return '#/anlatim-bicimleri-ve-dusunceyi-gelistirme-yollari';
    case 'text-comparison':
      return '#/metin-karsilastirma-ve-dil-anlatim-ozellikleri';
    case 'text-types':
      return '#/metin-turleri';
    case 'visual-reading':
      return '#/gorsel-okuma-ve-grafik-yorumlama';
    case 'sentence-types':
      return '#/cumle-turleri';
    case 'spelling-rules':
      return '#/yazim-kurallari';
    case 'punctuation':
      return '#/noktalama-isaretleri';
    case 'expression-errors':
      return '#/anlatim-bozukluklari';
    case 'sentence-elements':
      return '#/cumlenin-ogeleri';
    case 'verb-voice':
      return '#/fiilde-cati';
    case 'data-analysis':
      return '#/veri-analizi';
    case 'line-bar-graphs':
      return '#/cizgi-ve-sutun-grafikleri';
    case 'pie-charts':
      return '#/daire-grafikleri';
    case 'simple-probability':
      return '#/basit-olaylarin-olma-olasiligi';
    case 'algebraic-expressions':
      return '#/cebirsel-ifadeler';
    case 'identities':
      return '#/ozdeslikler';
    case 'linear-equations':
      return '#/dogrusal-denklemler';
    case 'triangles-similarity':
      return '#/ucgenler-eslik-ve-benzerlik';
    case 'transformation-solid-geometry':
      return '#/donusum-geometrisi-ve-geometrik-cisimler';
    case 'solid-pressure':
      return '#/kati-basinci';
    case 'liquid-pressure':
      return '#/sivi-basinci';
    case 'atmospheric-pressure':
      return '#/acik-hava-basinci';
    case 'gas-pressure':
      return '#/kapali-kap-gaz-basinci';
    case 'periodic-history':
      return '#/periyodik-sistemin-tarihcesi';
    case 'periodic-properties':
      return '#/periyodik-sistemin-ozellikleri';
    case 'element-properties':
      return '#/elementlerin-ozellikleri';
    case 'physical-chemical-changes':
      return '#/fiziksel-ve-kimyasal-degisimler';
    case 'dna-structure-replication':
      return '#/dna-yapisi-ve-eslenmesi';
    case 'chemical-reactions':
      return '#/kimyasal-tepkimeler';
    case 'acids-bases':
      return '#/asitler-ve-bazlar';
    case 'specific-heat':
      return '#/oz-isi';
    case 'phase-changes':
      return '#/hal-degisimleri';
    case 'simple-machines-overview':
      return '#/basit-makinelerin-genel-avantajlari';
    case 'pulleys':
      return '#/makaralar-ve-palangalar';
    case 'inclined-plane-screw':
      return '#/egik-duzlem-ve-vida';
    case 'gears-belts':
      return '#/disliler-ve-kasnaklar';
    case 'wheel-axle':
      return '#/cikrik';
    case 'compound-machines':
      return '#/bilesik-makineler';
    case 'a-hero-is-born':
      return '#/bir-kahraman-doguyor';
    case 'destiny-and-decree':
      return '#/kaza-ve-kader-inanci';
    case 'friendship':
      return '#/friendship';
    case 'teen-life':
      return '#/teen-life';
    case 'in-the-kitchen':
      return '#/in-the-kitchen';
    case 'phone-internet':
      return '#/on-the-phone-the-internet';
    case 'adventures':
      return '#/adventures';
    case 'tourism':
      return '#/tourism';
    case 'chores':
      return '#/chores';
    case 'science-unit':
      return '#/science';
    case 'natural-forces':
      return '#/natural-forces';
    case 'national-awakening':
      return '#/milli-uyanis';
    case 'national-epic':
      return '#/milli-bir-destan';
    case 'ataturkism':
      return '#/ataturkculuk-ve-cagdaslasan-turkiye';
    case 'democratization':
      return '#/demokratiklesme-cabalari';
    case 'foreign-policy':
      return '#/ataturk-donemi-turk-dis-politikasi';
    case 'ataturk-death-aftermath':
      return '#/ataturkun-olumu-ve-sonrasi';
    case 'zakat-and-charity':
      return '#/zekat-ve-sadaka';
    case 'religion-and-life':
      return '#/din-ve-hayat';
    case 'prophet-example':
      return '#/hz-muhammedin-ornekligi';
    case 'quran-characteristics':
      return '#/kuran-i-kerim-ve-ozellikleri';
    case 'food-chain':
      return '#/besin-zinciri-ve-enerji-akisi';
    case 'matter-cycles':
      return '#/madde-donguleri-ve-cevre-sorunlari';
    case 'sustainable-development':
      return '#/surdurulebilir-kalkinma';
    case 'electric-charges':
      return '#/elektrik-yukleri-ve-elektriklenme';
    case 'charged-bodies-electroscope':
      return '#/elektrik-yuklu-cisimler-ve-elektroskop';
    case 'electric-energy-conversion':
      return '#/elektrik-enerjisinin-donusumu';
    case 'ranking':
      return route.mode ? `#/siralama/${route.mode}` : '#/siralama';
    case 'fen-written-exam-1-2':
      return '#/fen-bilimleri-1-donem-2-yazili';
    case 'turkce-written-exam-1-2':
      return '#/turkce-1-donem-2-yazili';
    case 'matematik-written-exam-1-2':
      return '#/matematik-1-donem-2-yazili';
    case 'inkilap-written-exam-1-2':
      return '#/inkilap-tarihi-1-donem-2-yazili';
    case 'din-written-exam-1-2':
      return '#/din-kulturu-1-donem-2-yazili';
    case 'ingilizce-written-exam-1-2':
      return '#/ingilizce-1-donem-2-yazili';
    case 'grade7-hub':
      return '#/7-sinif';
    case 'grade7-turkce-written-exam-1-2':
      return '#/7-sinif-turkce-1-donem-2-yazili';
    case 'grade7-matematik-written-exam-1-2':
      return '#/7-sinif-matematik-1-donem-2-yazili';
    case 'grade7-fen-written-exam-1-2':
      return '#/7-sinif-fen-1-donem-2-yazili';
    case 'grade7-sosyal-written-exam-1-2':
      return '#/7-sinif-sosyal-1-donem-2-yazili';
    case 'grade7-din-written-exam-1-2':
      return '#/7-sinif-din-1-donem-2-yazili';
    case 'grade7-ingilizce-written-exam-1-2':
      return '#/7-sinif-ingilizce-1-donem-2-yazili';
    case 'guidance':
      return '#/rehberlik';
    case 'holiday-student-guide':
      return '#/15-tatil-ogrenci-programi';
    case 'holiday-parent-guide':
      return '#/15-tatil-veli-rehberi';
    case 'experiments':
      return '#/deneyler';
    case 'hydraulic-press-lab':
      return '#/deneyler/su-cenderesi';
    case 'gas-pressure-lab':
      return '#/deneyler/kapali-kap-gaz-basinci';
    case 'liquid-manometer-lab':
      return '#/deneyler/u-borulu-manometre';
    case 'levers-lab':
      return '#/deneyler/kaldiraclar';
    case 'square-area-side-lab':
      return '#/matematik/karenin-alanindan-kenar-uzunlugu';
    case 'prime-factor-animation-lab':
      return '#/matematik/asal-carpan-animasyonu';
    case 'ebob-ekok-lab':
      return '#/matematik/ebob-ekok-animasyonu';
    case 'identities-area-lab':
      return '#/matematik/ozdeslikler-alan-ispati';
    case 'sqrt-number-line-lab':
      return '#/matematik/sayi-dogrusunda-karekok';
    case 'pythagoras-water-lab':
      return '#/matematik/pisagor-teoremi-ispati';
    case 'cylinder-cone-unfold-lab':
      return '#/matematik/silindir-koni-acinimi';
    case 'slope-linear-lab':
      return '#/matematik/egim-ve-dogru-grafigi';
    case 'seasons-light-angle-lab':
      return '#/deneyler/mevsimler-isik-acisi';
    case 'dna-replication-lab':
      return '#/deneyler/dna-eslenmesi-animasyonu';
    case 'chemical-reaction-mass-lab':
      return '#/deneyler/kimyasal-tepkime-kutle-korunumu';
    case 'specific-heat-race-lab':
      return '#/deneyler/oz-isi-isinma-yarisi';
    case 'pulley-block-lab':
      return '#/deneyler/makara-ve-palanga';
    case 'electroscope-electron-lab':
      return '#/deneyler/elektroskop-elektron-akisi';
    case 'photosynthesis-rate-lab':
      return '#/deneyler/fotosentez-hizi-simulatoru';
    case 'unit-conversion-lab':
      return '#/deneyler/birim-cevirme';
  }
}

function locationToRoute(loc: { pathname: string; hash: string }): PageRoute {
  if (loc.hash && loc.hash.startsWith('#/')) {
    return pathToRoute(loc.hash.replace(/^#\/?/, ''));
  }
  const normalizedPath = loc.pathname
    .replace(/^\/+/, '')
    .replace(/\/+$/, '')
    .replace(/^index\.html$/i, '');
  return pathToRoute(normalizedPath);
}

function pathToRoute(rawPath: string): PageRoute {
  const cleaned = rawPath.replace(/^#?\/?/, '').trim();
  if (!cleaned) return { name: 'home' };

  const parts = cleaned.split('/').filter(Boolean);
  if (parts[0] === 'duello') return { name: 'duel' };
  if (parts[0] === 'yeni-yil-hediyeleri') return { name: 'new-year-gifts' };
  if (parts[0] === 'ingilizce-dinleme-sinavi') {
    return { name: 'ingilizce-listening-exam-1-2' };
  }
  if (parts[0] === 'dersler') return { name: 'subjects' };
  if (parts[0] === 'ders' && parts[1]) {
    const valid = SUBJECTS.some((s) => s.slug === parts[1]);
    if (valid) {
      return {
        name: 'subject-detail',
        slug: parts[1] as SubjectSlug,
        unitId: parts[2],
      };
    }
    return { name: 'subjects' };
  }
  if (parts[0] === 'denemeler') {
    return { name: 'exams', mode: parts[1] };
  }
  if (parts[0] === 'deneme-pdf') {
    return {
      name: 'exam-print',
      mode:
        parts[1] === 'yeni-nesil-7-sinif'
          ? 'yeni-nesil-7-sinif'
          : 'yeni-nesil-1-2',
    };
  }
  if (parts[0] === 'puan-hesapla') return { name: 'calculator' };
  if (parts[0] === 'calisma-plani') return { name: 'planner' };
  if (parts[0] === 'yanlis-defteri') return { name: 'mistakes' };
  if (parts[0] === 'afisler') return { name: 'printables', itemId: parts[1] };
  if (parts[0] === 'kitapciklar') return { name: 'booklets', bookletId: parts[1] };
  if (parts[0] === 'kolay-islemler') {
    const id = parts[1] ? parseInt(parts[1], 10) : undefined;
    return { name: 'mental-math', chapterId: id && id >= 1 && id <= 10 ? id : undefined };
  }
  if (parts[0] === 'step-up-8') {
    const id = parts[1] ? parseInt(parts[1], 10) : undefined;
    return { name: 'step-up-8', unitId: id && id >= 1 && id <= 10 ? id : undefined };
  }
  if (parts[0] === 'bilim-ve-yasam') {
    const id = parts[1] ? parseInt(parts[1], 10) : undefined;
    return {
      name: 'science-life',
      experimentId: id && id >= 1 && id <= 30 ? id : undefined,
    };
  }
  if (parts[0] === 'bilim-yolu') {
    const id = parts[1] ? parseInt(parts[1], 10) : undefined;
    return {
      name: 'science-path',
      stopId: id && id >= 1 && id <= 10 ? id : undefined,
    };
  }
  if (parts[0] === 'ingilizce-kesif') {
    const id = parts[1] ? parseInt(parts[1], 10) : undefined;
    return {
      name: 'kesif-ing-8',
      stopId: id && id >= 1 && id <= 10 ? id : undefined,
    };
  }
  if (parts[0] === 'matematik-kesif') {
    const id = parts[1] ? parseInt(parts[1], 10) : undefined;
    return {
      name: 'kesif-mat-8',
      stopId: id && id >= 1 && id <= 12 ? id : undefined,
    };
  }
  if (parts[0] === 'turkce-kesif') {
    const id = parts[1] ? parseInt(parts[1], 10) : undefined;
    return {
      name: 'kesif-tr-8',
      stopId: id && id >= 1 && id <= 14 ? id : undefined,
    };
  }
  if (parts[0] === 'mevsimlerin-olusumu') return { name: 'seasons' };
  if (parts[0] === 'iklim-ve-hava-olaylari') return { name: 'climate' };
  if (parts[0] === 'dna-ve-genetik-kod') return { name: 'dna' };
  if (parts[0] === 'carpanlar-ve-katlar') return { name: 'factors' };
  if (parts[0] === 'pozitif-carpanlar') return { name: 'positive-factors' };
  if (parts[0] === 'asal-carpan-algoritmasi') return { name: 'prime-factor-algorithm' };
  if (parts[0] === 'aralarinda-asal') return { name: 'coprime-numbers' };
  if (parts[0] === 'uslu-ifadeler') return { name: 'exponents' };
  if (parts[0] === 'uslu-ifadelerde-siralama') return { name: 'exponents-ordering' };
  if (parts[0] === 'ondalik-ifadelerin-cozumlenmesi')
    return { name: 'decimal-expansion' };
  if (parts[0] === 'onun-farkli-kuvvetleri') return { name: 'powers-of-ten' };
  if (parts[0] === 'uslu-sayilarda-toplama-ve-cikarma')
    return { name: 'exponents-add-sub' };
  if (parts[0] === 'sozcukte-anlam') return { name: 'word-meaning' };
  if (parts[0] === 'sozcukler-arasi-anlam-iliskileri')
    return { name: 'word-relations' };
  if (parts[0] === 'cok-anlamlilik') return { name: 'polysemy' };
  if (parts[0] === 'soz-gruplarinda-anlam') return { name: 'word-groups' };
  if (parts[0] === 'yabanci-sozcuklerin-turkce-karsiliklari')
    return { name: 'turkish-equivalents' };
  if (parts[0] === 'soz-sanatlari') return { name: 'figures-of-speech' };
  if (parts[0] === 'paragraf-yorumlama') return { name: 'paragraph' };
  if (parts[0] === 'karekoklu-ifadeler') return { name: 'square-roots' };
  if (parts[0] === 'karekoklu-dogal-sayi-carpanlari')
    return { name: 'square-root-factors' };
  if (parts[0] === 'sozel-mantik') return { name: 'verbal-logic' };
  if (parts[0] === 'cumlede-anlam') return { name: 'sentence-meaning' };
  if (parts[0] === 'cumle-olusturma-ve-tamamlama')
    return { name: 'sentence-building' };
  if (parts[0] === 'dogrudan-ve-dolayli-anlatim')
    return { name: 'direct-indirect-speech' };
  if (parts[0] === 'cumlenin-anlatim-ozellikleri')
    return { name: 'sentence-expression-traits' };
  if (parts[0] === 'fiilimsiler') return { name: 'verbals' };
  if (parts[0] === 'konu-baslik-anahtar-kelime')
    return { name: 'topic-title-keywords' };
  if (parts[0] === 'ana-dusunce-ana-duygu') return { name: 'main-idea-emotion' };
  if (parts[0] === 'yardimci-dusunceler') return { name: 'supporting-ideas' };
  if (parts[0] === 'metinde-soru') return { name: 'questions-in-text' };
  if (parts[0] === 'hikaye-unsurlari-ve-anlatici-turleri')
    return { name: 'story-elements' };
  if (parts[0] === 'gercek-ve-kurgusal-unsurlar')
    return { name: 'real-fictional-elements' };
  if (parts[0] === 'gecis-ve-baglanti-ifadeleri')
    return { name: 'transition-expressions' };
  if (parts[0] === 'metin-olusturma-ve-tamamlama')
    return { name: 'text-building' };
  if (parts[0] === 'metni-ikiye-bolme-ve-akisi-bozan-cumle')
    return { name: 'paragraph-structure' };
  if (parts[0] === 'anlatim-bicimleri-ve-dusunceyi-gelistirme-yollari')
    return { name: 'expression-methods' };
  if (parts[0] === 'metin-karsilastirma-ve-dil-anlatim-ozellikleri')
    return { name: 'text-comparison' };
  if (parts[0] === 'metin-turleri') return { name: 'text-types' };
  if (parts[0] === 'gorsel-okuma-ve-grafik-yorumlama')
    return { name: 'visual-reading' };
  if (parts[0] === 'cumle-turleri') return { name: 'sentence-types' };
  if (parts[0] === 'yazim-kurallari') return { name: 'spelling-rules' };
  if (parts[0] === 'noktalama-isaretleri') return { name: 'punctuation' };
  if (parts[0] === 'anlatim-bozukluklari') return { name: 'expression-errors' };
  if (parts[0] === 'cumlenin-ogeleri') return { name: 'sentence-elements' };
  if (parts[0] === 'fiilde-cati') return { name: 'verb-voice' };
  if (parts[0] === 'veri-analizi') return { name: 'data-analysis' };
  if (parts[0] === 'cizgi-ve-sutun-grafikleri') return { name: 'line-bar-graphs' };
  if (parts[0] === 'daire-grafikleri') return { name: 'pie-charts' };
  if (parts[0] === 'basit-olaylarin-olma-olasiligi') return { name: 'simple-probability' };
  if (parts[0] === 'cebirsel-ifadeler') return { name: 'algebraic-expressions' };
  if (parts[0] === 'ozdeslikler') return { name: 'identities' };
  if (parts[0] === 'dogrusal-denklemler') return { name: 'linear-equations' };
  if (parts[0] === 'ucgenler-eslik-ve-benzerlik')
    return { name: 'triangles-similarity' };
  if (parts[0] === 'donusum-geometrisi-ve-geometrik-cisimler')
    return { name: 'transformation-solid-geometry' };
  if (parts[0] === 'kati-basinci') return { name: 'solid-pressure' };
  if (parts[0] === 'sivi-basinci') return { name: 'liquid-pressure' };
  if (parts[0] === 'acik-hava-basinci') return { name: 'atmospheric-pressure' };
  if (parts[0] === 'kapali-kap-gaz-basinci') return { name: 'gas-pressure' };
  if (parts[0] === 'periyodik-sistemin-tarihcesi') return { name: 'periodic-history' };
  if (parts[0] === 'periyodik-sistemin-ozellikleri') return { name: 'periodic-properties' };
  if (parts[0] === 'elementlerin-ozellikleri') return { name: 'element-properties' };
  if (parts[0] === 'fiziksel-ve-kimyasal-degisimler')
    return { name: 'physical-chemical-changes' };
  if (parts[0] === 'dna-yapisi-ve-eslenmesi')
    return { name: 'dna-structure-replication' };
  if (parts[0] === 'kimyasal-tepkimeler') return { name: 'chemical-reactions' };
  if (parts[0] === 'asitler-ve-bazlar') return { name: 'acids-bases' };
  if (parts[0] === 'oz-isi') return { name: 'specific-heat' };
  if (parts[0] === 'hal-degisimleri') return { name: 'phase-changes' };
  if (parts[0] === 'basit-makinelerin-genel-avantajlari')
    return { name: 'simple-machines-overview' };
  if (parts[0] === 'makaralar-ve-palangalar') return { name: 'pulleys' };
  if (parts[0] === 'egik-duzlem-ve-vida')
    return { name: 'inclined-plane-screw' };
  if (parts[0] === 'disliler-ve-kasnaklar') return { name: 'gears-belts' };
  if (parts[0] === 'cikrik') return { name: 'wheel-axle' };
  if (parts[0] === 'bilesik-makineler') return { name: 'compound-machines' };
  if (parts[0] === 'bir-kahraman-doguyor') return { name: 'a-hero-is-born' };
  if (parts[0] === 'kaza-ve-kader-inanci') return { name: 'destiny-and-decree' };
  if (parts[0] === 'friendship') return { name: 'friendship' };
  if (parts[0] === 'teen-life') return { name: 'teen-life' };
  if (parts[0] === 'in-the-kitchen') return { name: 'in-the-kitchen' };
  if (parts[0] === 'on-the-phone-the-internet') return { name: 'phone-internet' };
  if (parts[0] === 'adventures') return { name: 'adventures' };
  if (parts[0] === 'tourism') return { name: 'tourism' };
  if (parts[0] === 'chores') return { name: 'chores' };
  if (parts[0] === 'science') return { name: 'science-unit' };
  if (parts[0] === 'natural-forces') return { name: 'natural-forces' };
  if (parts[0] === 'milli-uyanis') return { name: 'national-awakening' };
  if (parts[0] === 'milli-bir-destan') return { name: 'national-epic' };
  if (parts[0] === 'ataturkculuk-ve-cagdaslasan-turkiye') return { name: 'ataturkism' };
  if (parts[0] === 'demokratiklesme-cabalari') return { name: 'democratization' };
  if (parts[0] === 'ataturk-donemi-turk-dis-politikasi')
    return { name: 'foreign-policy' };
  if (parts[0] === 'ataturkun-olumu-ve-sonrasi')
    return { name: 'ataturk-death-aftermath' };
  if (parts[0] === 'zekat-ve-sadaka') return { name: 'zakat-and-charity' };
  if (parts[0] === 'din-ve-hayat') return { name: 'religion-and-life' };
  if (parts[0] === 'hz-muhammedin-ornekligi') return { name: 'prophet-example' };
  if (parts[0] === 'kuran-i-kerim-ve-ozellikleri')
    return { name: 'quran-characteristics' };
  if (parts[0] === 'besin-zinciri-ve-enerji-akisi') return { name: 'food-chain' };
  if (parts[0] === 'madde-donguleri-ve-cevre-sorunlari') return { name: 'matter-cycles' };
  if (parts[0] === 'surdurulebilir-kalkinma') return { name: 'sustainable-development' };
  if (parts[0] === 'elektrik-yukleri-ve-elektriklenme') return { name: 'electric-charges' };
  if (parts[0] === 'elektrik-yuklu-cisimler-ve-elektroskop')
    return { name: 'charged-bodies-electroscope' };
  if (parts[0] === 'elektrik-enerjisinin-donusumu')
    return { name: 'electric-energy-conversion' };
  if (parts[0] === 'siralama') return { name: 'ranking', mode: parts[1] };
  if (parts[0] === 'fen-bilimleri-1-donem-2-yazili')
    return { name: 'fen-written-exam-1-2' };
  if (parts[0] === 'turkce-1-donem-2-yazili')
    return { name: 'turkce-written-exam-1-2' };
  if (parts[0] === 'matematik-1-donem-2-yazili')
    return { name: 'matematik-written-exam-1-2' };
  if (parts[0] === 'inkilap-tarihi-1-donem-2-yazili')
    return { name: 'inkilap-written-exam-1-2' };
  if (parts[0] === 'din-kulturu-1-donem-2-yazili')
    return { name: 'din-written-exam-1-2' };
  if (parts[0] === 'ingilizce-1-donem-2-yazili')
    return { name: 'ingilizce-written-exam-1-2' };
  if (parts[0] === '7-sinif') return { name: 'grade7-hub' };
  if (parts[0] === '7-sinif-turkce-1-donem-2-yazili')
    return { name: 'grade7-turkce-written-exam-1-2' };
  if (parts[0] === '7-sinif-matematik-1-donem-2-yazili')
    return { name: 'grade7-matematik-written-exam-1-2' };
  if (parts[0] === '7-sinif-fen-1-donem-2-yazili')
    return { name: 'grade7-fen-written-exam-1-2' };
  if (parts[0] === '7-sinif-sosyal-1-donem-2-yazili')
    return { name: 'grade7-sosyal-written-exam-1-2' };
  if (parts[0] === '7-sinif-din-1-donem-2-yazili')
    return { name: 'grade7-din-written-exam-1-2' };
  if (parts[0] === '7-sinif-ingilizce-1-donem-2-yazili')
    return { name: 'grade7-ingilizce-written-exam-1-2' };
  if (parts[0] === 'rehberlik') return { name: 'guidance' };
  if (parts[0] === '15-tatil-ogrenci-programi')
    return { name: 'holiday-student-guide' };
  if (parts[0] === '15-tatil-veli-rehberi')
    return { name: 'holiday-parent-guide' };
  if (parts[0] === 'deneyler') {
    if (parts[1] === 'su-cenderesi') return { name: 'hydraulic-press-lab' };
    if (parts[1] === 'kapali-kap-gaz-basinci')
      return { name: 'gas-pressure-lab' };
    if (parts[1] === 'u-borulu-manometre')
      return { name: 'liquid-manometer-lab' };
    if (parts[1] === 'kaldiraclar') return { name: 'levers-lab' };
    if (parts[1] === 'mevsimler-isik-acisi') return { name: 'seasons-light-angle-lab' };
    if (parts[1] === 'dna-eslenmesi-animasyonu') return { name: 'dna-replication-lab' };
    if (parts[1] === 'kimyasal-tepkime-kutle-korunumu')
      return { name: 'chemical-reaction-mass-lab' };
    if (parts[1] === 'oz-isi-isinma-yarisi') return { name: 'specific-heat-race-lab' };
    if (parts[1] === 'makara-ve-palanga') return { name: 'pulley-block-lab' };
    if (parts[1] === 'elektroskop-elektron-akisi')
      return { name: 'electroscope-electron-lab' };
    if (parts[1] === 'fotosentez-hizi-simulatoru')
      return { name: 'photosynthesis-rate-lab' };
    return { name: 'experiments' };
  }
  if (parts[0] === 'matematik' && parts[1] === 'karenin-alanindan-kenar-uzunlugu') {
    return { name: 'square-area-side-lab' };
  }
  if (parts[0] === 'matematik' && parts[1] === 'asal-carpan-animasyonu') {
    return { name: 'prime-factor-animation-lab' };
  }
  if (parts[0] === 'matematik' && parts[1] === 'ebob-ekok-animasyonu') {
    return { name: 'ebob-ekok-lab' };
  }
  if (parts[0] === 'matematik' && parts[1] === 'ozdeslikler-alan-ispati') {
    return { name: 'identities-area-lab' };
  }
  if (parts[0] === 'matematik' && parts[1] === 'sayi-dogrusunda-karekok') {
    return { name: 'sqrt-number-line-lab' };
  }
  if (parts[0] === 'matematik' && parts[1] === 'pisagor-teoremi-ispati') {
    return { name: 'pythagoras-water-lab' };
  }
  if (parts[0] === 'matematik' && parts[1] === 'silindir-koni-acinimi') {
    return { name: 'cylinder-cone-unfold-lab' };
  }
  if (parts[0] === 'matematik' && parts[1] === 'egim-ve-dogru-grafigi') {
    return { name: 'slope-linear-lab' };
  }
  if (
    (parts[0] === 'deneyler' || parts[0] === 'matematik') &&
    parts[1] === 'birim-cevirme'
  ) {
    return { name: 'unit-conversion-lab' };
  }

  return { name: 'home' };
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() =>
    locationToRoute({
      pathname: window.location.pathname,
      hash: window.location.hash,
    })
  );
  const [progress, setProgress] = useState<StudentProgressState>(() =>
    loadProgress()
  );

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  useEffect(() => {
    applyRouteSeo(route);
  }, [route]);

  useEffect(() => {
    const syncFromLocation = () => {
      setRoute(
        locationToRoute({
          pathname: window.location.pathname,
          hash: window.location.hash,
        })
      );
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', syncFromLocation);
    window.addEventListener('hashchange', syncFromLocation);
    return () => {
      window.removeEventListener('popstate', syncFromLocation);
      window.removeEventListener('hashchange', syncFromLocation);
    };
  }, []);

  const navigate = (nextRoute: PageRoute) => {
    const targetPath = routeToPath(nextRoute);
    const currentFull = window.location.pathname + window.location.search + window.location.hash;
    if (currentFull !== targetPath) {
      window.history.pushState(null, '', targetPath);
    }
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleToggleUnitComplete = (unitId: string) => {
    setProgress((prev) => {
      const exists = prev.completedUnitIds.includes(unitId);
      return {
        ...prev,
        completedUnitIds: exists
          ? prev.completedUnitIds.filter((id) => id !== unitId)
          : [...prev.completedUnitIds, unitId],
      };
    });
  };

  const handleSaveNote = (slug: SubjectSlug, content: string) => {
    setProgress((prev) => ({
      ...prev,
      notesBySubject: {
        ...prev.notesBySubject,
        [slug]: content,
      },
    }));
  };

  const handleSaveQuizResult = (result: QuizResultRecord) => {
    recordStudyActivity();
    setProgress((prev) => ({
      ...prev,
      quizHistory: [result, ...prev.quizHistory].slice(0, 30),
    }));
  };

  const handleUpdateTargetScore = (score: number) => {
    setProgress((prev) => ({ ...prev, targetScore: score }));
  };

  const handleAddTask = (task: Omit<StudyTask, 'id' | 'completed'>) => {
    setProgress((prev) => ({
      ...prev,
      studyTasks: [
        ...prev.studyTasks,
        {
          ...task,
          id: `task-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          completed: false,
        },
      ],
    }));
  };

  const handleToggleTask = (taskId: string) => {
    setProgress((prev) => ({
      ...prev,
      studyTasks: prev.studyTasks.map((t) =>
        t.id === taskId ? { ...t, completed: !t.completed } : t
      ),
    }));
  };

  const handleDeleteTask = (taskId: string) => {
    setProgress((prev) => ({
      ...prev,
      studyTasks: prev.studyTasks.filter((t) => t.id !== taskId),
    }));
  };

  const handleResetAllProgress = () => {
    setProgress(INITIAL_PROGRESS_STATE);
  };

  const handleRecordWrongQuestions = (
    items: Omit<
      WrongQuestionRecord,
      'addedAt' | 'lastWrongAt' | 'wrongCount' | 'mastered'
    >[]
  ) => {
    if (items.length === 0) return;
    const today = new Date().toLocaleDateString('tr-TR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });
    setProgress((prev) => {
      const prevById = new Map(prev.wrongQuestions.map((q) => [q.id, q]));
      const touchedIds = new Set<string>();
      const ordered: WrongQuestionRecord[] = [];
      items.forEach((item) => {
        if (touchedIds.has(item.id)) {
          const idx = ordered.findIndex((q) => q.id === item.id);
          if (idx >= 0) {
            ordered[idx] = {
              ...ordered[idx],
              wrongChoiceIndex: item.wrongChoiceIndex,
              sourceTitle: item.sourceTitle,
              lastWrongAt: today,
              wrongCount: ordered[idx].wrongCount + 1,
              mastered: false,
            };
          }
          return;
        }
        touchedIds.add(item.id);
        const existing = prevById.get(item.id);
        ordered.push(
          existing
            ? {
                ...existing,
                wrongChoiceIndex: item.wrongChoiceIndex,
                sourceTitle: item.sourceTitle,
                lastWrongAt: today,
                wrongCount: existing.wrongCount + 1,
                mastered: false,
              }
            : {
                ...item,
                addedAt: today,
                lastWrongAt: today,
                wrongCount: 1,
                mastered: false,
              }
        );
      });
      const untouched = prev.wrongQuestions.filter((q) => !touchedIds.has(q.id));
      return {
        ...prev,
        wrongQuestions: [...ordered, ...untouched].slice(0, 200),
      };
    });
  };

  const handleToggleMistakeMastered = (id: string) => {
    setProgress((prev) => ({
      ...prev,
      wrongQuestions: prev.wrongQuestions.map((q) =>
        q.id === id ? { ...q, mastered: !q.mastered } : q
      ),
    }));
  };

  const handleDeleteMistake = (id: string) => {
    setProgress((prev) => ({
      ...prev,
      wrongQuestions: prev.wrongQuestions.filter((q) => q.id !== id),
    }));
  };

  const handleClearMistakes = (mode: 'mastered' | 'all') => {
    setProgress((prev) => ({
      ...prev,
      wrongQuestions:
        mode === 'all' ? [] : prev.wrongQuestions.filter((q) => !q.mastered),
    }));
  };

  return (
    <ErrorBoundary>
      <ThemeProvider>
        <AuthProvider>
          <div className="flex min-h-screen flex-col bg-[#F9F8F6] text-[#0F172A] transition-colors duration-150 dark:bg-slate-950 dark:text-slate-100">
          <Navbar currentRoute={route} onNavigate={navigate} />

          <main className="flex-1">
            {route.name === 'home' && (
              <HomePage
                progress={progress}
                onUpdateTargetScore={handleUpdateTargetScore}
                onNavigate={navigate}
              />
            )}

            {route.name !== 'home' && (
              <Suspense fallback={<PageLoadingFallback />}>
            {route.name === 'subjects' && (
              <SubjectsPage progress={progress} onNavigate={navigate} />
            )}

            {route.name === 'subject-detail' && (
              <SubjectDetailPage
                slug={route.slug}
                initialUnitId={route.unitId}
                progress={progress}
                onToggleUnitComplete={handleToggleUnitComplete}
                onSaveNote={handleSaveNote}
                onRecordWrongQuestion={(item) => handleRecordWrongQuestions([item])}
                onNavigate={navigate}
              />
            )}

            {route.name === 'exams' && (
              <ExamsPage
                initialMode={route.mode}
                progress={progress}
                onSaveResult={handleSaveQuizResult}
                onRecordWrongQuestions={handleRecordWrongQuestions}
                onNavigate={navigate}
              />
            )}

            {route.name === 'exam-print' && (
              <PrintableExamBookletPage mode={route.mode} onNavigate={navigate} />
            )}

            {route.name === 'ranking' && (
              <RankingPage
                initialMode={route.mode}
                targetScore={progress.targetScore}
                onNavigate={navigate}
              />
            )}

            {route.name === 'fen-written-exam-1-2' && (
              <FenYazili1Donem2Page onNavigate={navigate} />
            )}

            {(route.name === 'turkce-written-exam-1-2' ||
              route.name === 'matematik-written-exam-1-2' ||
              route.name === 'inkilap-written-exam-1-2' ||
              route.name === 'din-written-exam-1-2' ||
              route.name === 'ingilizce-written-exam-1-2') && (
              <WrittenExamPage
                key={route.name}
                exam={getWrittenExamByRoute(route.name)}
                onNavigate={navigate}
              />
            )}

            {route.name === 'grade7-hub' && (
              <Grade7HubPage onNavigate={navigate} />
            )}

            {(route.name === 'grade7-turkce-written-exam-1-2' ||
              route.name === 'grade7-matematik-written-exam-1-2' ||
              route.name === 'grade7-fen-written-exam-1-2' ||
              route.name === 'grade7-sosyal-written-exam-1-2' ||
              route.name === 'grade7-din-written-exam-1-2' ||
              route.name === 'grade7-ingilizce-written-exam-1-2') && (
              <WrittenExamPage
                key={route.name}
                exam={getGrade7WrittenExamByRoute(route.name)}
                onNavigate={navigate}
              />
            )}

        {route.name === 'calculator' && (
          <CalculatorPage
            targetScore={progress.targetScore}
            onUpdateTargetScore={handleUpdateTargetScore}
          />
        )}

        {route.name === 'planner' && (
          <PlannerPage
            progress={progress}
            onAddTask={handleAddTask}
            onToggleTask={handleToggleTask}
            onDeleteTask={handleDeleteTask}
            onResetAllProgress={handleResetAllProgress}
            onNavigate={navigate}
          />
        )}

        {route.name === 'mistakes' && (
          <MistakesPage
            wrongQuestions={progress.wrongQuestions}
            quizHistory={progress.quizHistory}
            onToggleMastered={handleToggleMistakeMastered}
            onDeleteMistake={handleDeleteMistake}
            onClearMistakes={handleClearMistakes}
            onNavigate={navigate}
          />
        )}

        {route.name === 'duel' && (
          <DuelPage
            onRecordWrongQuestions={handleRecordWrongQuestions}
            onNavigate={navigate}
          />
        )}

        {route.name === 'new-year-gifts' && (
          <NewYearGiftsPage onNavigate={navigate} />
        )}

        {route.name === 'ingilizce-listening-exam-1-2' && (
          <EnglishListeningExamPage onNavigate={navigate} />
        )}

        {route.name === 'printables' && (
          <PrintablesPage
            initialItemId={route.itemId}
            onNavigate={navigate}
          />
        )}

        {route.name === 'booklets' && (
          <BookletsPage
            initialBookletId={route.bookletId}
            onNavigate={navigate}
          />
        )}

        {route.name === 'mental-math' && (
          <MentalMathPage
            initialChapterId={route.chapterId}
            onNavigate={navigate}
          />
        )}

        {route.name === 'step-up-8' && (
          <StepUp8Page
            initialUnitId={route.unitId}
            onNavigate={navigate}
          />
        )}

        {route.name === 'science-life' && (
          <ScienceLifePage
            initialExperimentId={route.experimentId}
            onNavigate={navigate}
          />
        )}

        {route.name === 'science-path' && (
          <SciencePathPage
            initialStopId={route.stopId}
            onNavigate={navigate}
          />
        )}
        {route.name === 'kesif-ing-8' && (
          <KesifExplorerPage
            bookId="ing-8"
            initialStopId={route.stopId}
            onNavigate={navigate}
          />
        )}
        {route.name === 'kesif-mat-8' && (
          <KesifExplorerPage
            bookId="mat-8"
            initialStopId={route.stopId}
            onNavigate={navigate}
          />
        )}
        {route.name === 'kesif-tr-8' && (
          <KesifExplorerPage
            bookId="tr-8"
            initialStopId={route.stopId}
            onNavigate={navigate}
          />
        )}

        {route.name === 'guidance' && <GuidancePage onNavigate={navigate} />}

        {route.name === 'holiday-student-guide' && (
          <HolidayStudentGuidePage onNavigate={navigate} />
        )}

        {route.name === 'holiday-parent-guide' && (
          <HolidayParentGuidePage onNavigate={navigate} />
        )}

        {route.name === 'experiments' && (
          <ExperimentsHubPage onNavigate={navigate} />
        )}

        {route.name === 'hydraulic-press-lab' && (
          <HydraulicPressLabPage onNavigate={navigate} />
        )}

        {route.name === 'gas-pressure-lab' && (
          <GasPressureLabPage onNavigate={navigate} />
        )}

        {route.name === 'liquid-manometer-lab' && (
          <LiquidManometerLabPage onNavigate={navigate} />
        )}

        {route.name === 'levers-lab' && (
          <LeversLabPage onNavigate={navigate} />
        )}

        {route.name === 'square-area-side-lab' && (
          <SquareAreaSideLabPage onNavigate={navigate} />
        )}

        {route.name === 'prime-factor-animation-lab' && (
          <PrimeFactorAnimationLabPage onNavigate={navigate} />
        )}

        {route.name === 'ebob-ekok-lab' && (
          <EbobEkokAnimationLabPage onNavigate={navigate} />
        )}

        {route.name === 'identities-area-lab' && (
          <IdentitiesAreaLabPage onNavigate={navigate} />
        )}

        {route.name === 'sqrt-number-line-lab' && (
          <SquareRootNumberLineLabPage onNavigate={navigate} />
        )}

        {route.name === 'pythagoras-water-lab' && (
          <PythagorasWaterLabPage onNavigate={navigate} />
        )}

        {route.name === 'cylinder-cone-unfold-lab' && (
          <CylinderConeUnfoldLabPage onNavigate={navigate} />
        )}

        {route.name === 'slope-linear-lab' && (
          <SlopeLinearLabPage onNavigate={navigate} />
        )}

        {route.name === 'seasons-light-angle-lab' && (
          <SeasonsLightAngleLabPage onNavigate={navigate} />
        )}

        {route.name === 'dna-replication-lab' && (
          <DnaReplicationLabPage onNavigate={navigate} />
        )}

        {route.name === 'chemical-reaction-mass-lab' && (
          <ChemicalReactionMassLabPage onNavigate={navigate} />
        )}

        {route.name === 'specific-heat-race-lab' && (
          <SpecificHeatRaceLabPage onNavigate={navigate} />
        )}

        {route.name === 'pulley-block-lab' && (
          <PulleyBlockLabPage onNavigate={navigate} />
        )}

        {route.name === 'electroscope-electron-lab' && (
          <ElectroscopeElectronLabPage onNavigate={navigate} />
        )}

        {route.name === 'photosynthesis-rate-lab' && (
          <PhotosynthesisRateLabPage onNavigate={navigate} />
        )}

        {route.name === 'unit-conversion-lab' && (
          <UnitConversionLabPage onNavigate={navigate} />
        )}

        {route.name === 'seasons' && (
          <SeasonsFormationPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'climate' && (
          <ClimateWeatherPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'dna' && (
          <DnaGeneticsPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'factors' && (
          <FactorsMultiplesPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'positive-factors' && (
          <PositiveFactorsPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'prime-factor-algorithm' && (
          <PrimeFactorAlgorithmPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'coprime-numbers' && (
          <CoprimeNumbersPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'exponents' && (
          <ExponentsPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'exponents-ordering' && (
          <ExponentsOrderingPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'decimal-expansion' && (
          <DecimalExpansionPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'powers-of-ten' && (
          <PowersOfTenPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'exponents-add-sub' && (
          <ExponentsAddSubPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'word-meaning' && (
          <WordMeaningPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'word-relations' && (
          <WordRelationsPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'polysemy' && (
          <PolysemyPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'word-groups' && (
          <WordGroupsPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'turkish-equivalents' && (
          <TurkishEquivalentsPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'figures-of-speech' && (
          <FiguresOfSpeechPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'sentence-building' && (
          <SentenceBuildingPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'direct-indirect-speech' && (
          <DirectIndirectSpeechPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'sentence-expression-traits' && (
          <SentenceExpressionTraitsPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'topic-title-keywords' && (
          <TopicTitleKeywordsPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'main-idea-emotion' && (
          <MainIdeaEmotionPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'supporting-ideas' && (
          <SupportingIdeasPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'questions-in-text' && (
          <QuestionsInTextPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'story-elements' && (
          <StoryElementsPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'real-fictional-elements' && (
          <RealFictionalElementsPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'transition-expressions' && (
          <TransitionExpressionsPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'text-building' && (
          <TextBuildingPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'paragraph-structure' && (
          <ParagraphStructurePage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'expression-methods' && (
          <ExpressionMethodsPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'text-comparison' && (
          <TextComparisonPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'text-types' && (
          <TextTypesPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'visual-reading' && (
          <VisualReadingPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'sentence-types' && (
          <SentenceTypesPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'spelling-rules' && (
          <SpellingRulesPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'punctuation' && (
          <PunctuationPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'expression-errors' && (
          <AnlatimBozukluklariPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'paragraph' && (
          <ParagraphPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'square-roots' && (
          <SquareRootsPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'square-root-factors' && (
          <SquareRootRationalizingPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'verbal-logic' && (
          <VerbalLogicPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'sentence-meaning' && (
          <SentenceMeaningPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'verbals' && (
          <VerbalsPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'sentence-elements' && (
          <SentenceElementsPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'verb-voice' && (
          <VerbVoicePage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'data-analysis' && (
          <DataAnalysisPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'line-bar-graphs' && (
          <LineBarGraphsPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'pie-charts' && (
          <PieChartsPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'simple-probability' && (
          <SimpleProbabilityPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'algebraic-expressions' && (
          <AlgebraicExpressionsPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'identities' && (
          <IdentitiesPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'linear-equations' && (
          <LinearEquationsPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'triangles-similarity' && (
          <TrianglesSimilarityPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'transformation-solid-geometry' && (
          <TransformationSolidGeometryPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'solid-pressure' && (
          <SolidPressurePage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'liquid-pressure' && (
          <LiquidPressurePage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'atmospheric-pressure' && (
          <AtmosphericPressurePage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'gas-pressure' && (
          <ClosedGasPressurePage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'periodic-history' && (
          <PeriodicHistoryPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'periodic-properties' && (
          <PeriodicPropertiesPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'element-properties' && (
          <ElementPropertiesPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'physical-chemical-changes' && (
          <PhysicalChemicalChangesPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'dna-structure-replication' && (
          <DnaStructureReplicationPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'chemical-reactions' && (
          <ChemicalReactionsPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'acids-bases' && (
          <AcidsBasesPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'specific-heat' && (
          <SpecificHeatPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'phase-changes' && (
          <PhaseChangesPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'simple-machines-overview' && (
          <SimpleMachinesOverviewPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'pulleys' && (
          <PulleysPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'inclined-plane-screw' && (
          <InclinedPlaneScrewPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'gears-belts' && (
          <GearsPulleysPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'wheel-axle' && (
          <WheelAxlePage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'compound-machines' && (
          <CompoundMachinesPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'a-hero-is-born' && (
          <BirKahramanDoguyorPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'destiny-and-decree' && (
          <KaderKazaPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'friendship' && (
          <FriendshipPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'teen-life' && (
          <TeenLifePage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'in-the-kitchen' && (
          <InTheKitchenPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'phone-internet' && (
          <PhoneInternetPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'adventures' && (
          <AdventuresPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'tourism' && (
          <TourismPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'chores' && (
          <ChoresPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'science-unit' && (
          <ScienceEnglishPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'natural-forces' && (
          <NaturalForcesPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'national-awakening' && (
          <MilliUyanisPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'national-epic' && (
          <MilliBirDestanPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'ataturkism' && (
          <AtaturkculukPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'democratization' && (
          <DemocratizationPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'foreign-policy' && (
          <ForeignPolicyPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'ataturk-death-aftermath' && (
          <AtaturkDeathAftermathPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'zakat-and-charity' && (
          <ZekatSadakaPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'religion-and-life' && (
          <DinVeHayatPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'prophet-example' && (
          <HzMuhammedOrnekPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'quran-characteristics' && (
          <QuranCharacteristicsPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'food-chain' && (
          <BesinZinciriPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'matter-cycles' && (
          <MaddeDonguleriPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'sustainable-development' && (
          <SurdurulebilirKalkinmaPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'electric-charges' && (
          <ElektrikYukleriPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'charged-bodies-electroscope' && (
          <ElektrikYukluCisimlerPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}

        {route.name === 'electric-energy-conversion' && (
          <ElektrikEnerjisiDonusumuPage
            progress={progress}
            onToggleUnitComplete={handleToggleUnitComplete}
            onNavigate={navigate}
          />
        )}
              </Suspense>
            )}
      </main>

      <Footer onNavigate={navigate} />
      <OfflineIndicator />
          </div>
        </AuthProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
