import React, { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import { Skeleton } from '@/components/ui/skeleton';

// Main Jim Valley Pages
const HomePage = lazy(() => import('@/pages/main/HomePage').then((m) => ({ default: m.HomePage })));
const BioPage = lazy(() => import('@/pages/main/BioPage').then((m) => ({ default: m.BioPage })));
const JourneyPage = lazy(() => import('@/pages/main/JourneyPage').then((m) => ({ default: m.JourneyPage })));
const JvpPage = lazy(() => import('@/pages/main/JvpPage').then((m) => ({ default: m.JvpPage })));
const MusicPage = lazy(() => import('@/pages/music/MusicPage').then((m) => ({ default: m.MusicPage })));
const AlbumDetailPage = lazy(() => import('@/pages/music/AlbumDetailPage').then((m) => ({ default: m.AlbumDetailPage })));
const ShopPage = lazy(() => import('@/pages/shop/ShopPage').then((m) => ({ default: m.ShopPage })));
const ContactPage = lazy(() => import('@/pages/main/ContactPage').then((m) => ({ default: m.ContactPage })));
const SchedulePage = lazy(() => import('@/pages/main/SchedulePage').then((m) => ({ default: m.SchedulePage })));

// Rainbow Planet Pages
const RainbowPlanetIntroPage = lazy(() => import('@/pages/rainbow-planet/RainbowPlanetIntroPage').then((m) => ({ default: m.RainbowPlanetIntroPage })));
const RainbowHomePage = lazy(() => import('@/pages/rainbow-planet/RainbowHomePage').then((m) => ({ default: m.RainbowHomePage })));
const AboutJimPage = lazy(() => import('@/pages/rainbow-planet/AboutJimPage').then((m) => ({ default: m.AboutJimPage })));
const PressPage = lazy(() => import('@/pages/rainbow-planet/PressPage').then((m) => ({ default: m.PressPage })));
const RainbowHistoryPage = lazy(() => import('@/pages/rainbow-planet/RainbowHistoryPage').then((m) => ({ default: m.RainbowHistoryPage })));
const JimsGardenPage = lazy(() => import('@/pages/rainbow-planet/JimsGardenPage').then((m) => ({ default: m.JimsGardenPage })));
const MissionPage = lazy(() => import('@/pages/rainbow-planet/MissionPage').then((m) => ({ default: m.MissionPage })));
const WhyRainbowPlanetPage = lazy(() => import('@/pages/rainbow-planet/WhyRainbowPlanetPage').then((m) => ({ default: m.WhyRainbowPlanetPage })));
const SchoolAssembliesPage = lazy(() => import('@/pages/rainbow-planet/SchoolAssembliesPage').then((m) => ({ default: m.SchoolAssembliesPage })));
const SchoolWorkshopsPage = lazy(() => import('@/pages/rainbow-planet/SchoolWorkshopsPage').then((m) => ({ default: m.SchoolWorkshopsPage })));
const SchoolAdventuresPage = lazy(() => import('@/pages/rainbow-planet/SchoolAdventuresPage').then((m) => ({ default: m.SchoolAdventuresPage })));
const FamilyConcertsPage = lazy(() => import('@/pages/rainbow-planet/FamilyConcertsPage').then((m) => ({ default: m.FamilyConcertsPage })));
const EducationalConferencesPage = lazy(() => import('@/pages/rainbow-planet/EducationalConferencesPage').then((m) => ({ default: m.EducationalConferencesPage })));
const TeachersHubPage = lazy(() => import('@/pages/rainbow-planet/TeachersHubPage').then((m) => ({ default: m.TeachersHubPage })));
const LyricsPage = lazy(() => import('@/pages/rainbow-planet/LyricsPage').then((m) => ({ default: m.LyricsPage })));
const MovementsPage = lazy(() => import('@/pages/rainbow-planet/MovementsPage').then((m) => ({ default: m.MovementsPage })));
const LessonPlansPage = lazy(() => import('@/pages/rainbow-planet/LessonPlansPage').then((m) => ({ default: m.LessonPlansPage })));
const PostersPage = lazy(() => import('@/pages/rainbow-planet/PostersPage').then((m) => ({ default: m.PostersPage })));
const TeacherTestimonialsPage = lazy(() => import('@/pages/rainbow-planet/TeacherTestimonialsPage').then((m) => ({ default: m.TeacherTestimonialsPage })));
const KidsHubPage = lazy(() => import('@/pages/rainbow-planet/KidsHubPage').then((m) => ({ default: m.KidsHubPage })));
const ColoringPagesPage = lazy(() => import('@/pages/rainbow-planet/ColoringPagesPage').then((m) => ({ default: m.ColoringPagesPage })));
const KidsArtPage = lazy(() => import('@/pages/rainbow-planet/KidsArtPage').then((m) => ({ default: m.KidsArtPage })));
const KidsPoetryPage = lazy(() => import('@/pages/rainbow-planet/KidsPoetryPage').then((m) => ({ default: m.KidsPoetryPage })));
const KidsTestimonialsPage = lazy(() => import('@/pages/rainbow-planet/KidsTestimonialsPage').then((m) => ({ default: m.KidsTestimonialsPage })));
const WhatsNewPage = lazy(() => import('@/pages/rainbow-planet/WhatsNewPage').then((m) => ({ default: m.WhatsNewPage })));
const MediaPage = lazy(() => import('@/pages/rainbow-planet/MediaPage').then((m) => ({ default: m.MediaPage })));
const TraveloguePage = lazy(() => import('@/pages/rainbow-planet/TraveloguePage').then((m) => ({ default: m.TraveloguePage })));
const ChildrensCdsPage = lazy(() => import('@/pages/rainbow-planet/ChildrensCdsPage').then((m) => ({ default: m.ChildrensCdsPage })));
const DvdsPage = lazy(() => import('@/pages/rainbow-planet/DvdsPage').then((m) => ({ default: m.DvdsPage })));
const BooksPage = lazy(() => import('@/pages/rainbow-planet/BooksPage').then((m) => ({ default: m.BooksPage })));
const RainbowStorePage = lazy(() => import('@/pages/rainbow-planet/RainbowStorePage').then((m) => ({ default: m.RainbowStorePage })));
const RainbowVideosPage = lazy(() => import('@/pages/rainbow-planet/RainbowVideosPage').then((m) => ({ default: m.RainbowVideosPage })));
const SampleMusicPage = lazy(() => import('@/pages/rainbow-planet/SampleMusicPage').then((m) => ({ default: m.SampleMusicPage })));
const RainbowContactPage = lazy(() => import('@/pages/rainbow-planet/RainbowContactPage').then((m) => ({ default: m.RainbowContactPage })));

const PageLoader: React.FC = () => (
  <div className="w-full px-4 py-16 space-y-6">
    <Skeleton className="h-10 w-64" />
    <Skeleton className="h-6 w-full max-w-2xl" />
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
      <Skeleton className="h-64 w-full" />
      <Skeleton className="h-64 w-full" />
      <Skeleton className="h-64 w-full" />
    </div>
  </div>
);

export const AppRoutes: React.FC = () => {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        {/* Main Website Routes (01-10) */}
        <Route path="/" element={<HomePage />} />
        <Route path="/bio" element={<BioPage />} />
        <Route path="/journey" element={<JourneyPage />} />
        <Route path="/jvp" element={<JvpPage />} />
        <Route path="/music" element={<MusicPage />} />
        <Route path="/music/:albumSlug" element={<AlbumDetailPage />} />
        <Route path="/rainbow-planet" element={<RainbowPlanetIntroPage />} />
        <Route path="/shop" element={<ShopPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/schedule" element={<SchedulePage />} />

        {/* Rainbow Planet Routes (11-43) */}
        <Route path="/rainbow-planet/home" element={<RainbowHomePage />} />
        <Route path="/rainbow-planet/about-jim" element={<AboutJimPage />} />
        <Route path="/rainbow-planet/press" element={<PressPage />} />
        <Route path="/rainbow-planet/history" element={<RainbowHistoryPage />} />
        <Route path="/rainbow-planet/jims-garden" element={<JimsGardenPage />} />
        <Route path="/rainbow-planet/mission" element={<MissionPage />} />
        <Route path="/rainbow-planet/why-rainbow-planet" element={<WhyRainbowPlanetPage />} />
        <Route path="/rainbow-planet/school-assemblies" element={<SchoolAssembliesPage />} />
        <Route path="/rainbow-planet/school-workshops" element={<SchoolWorkshopsPage />} />
        <Route path="/rainbow-planet/school-adventures" element={<SchoolAdventuresPage />} />
        <Route path="/rainbow-planet/family-concerts" element={<FamilyConcertsPage />} />
        <Route path="/rainbow-planet/educational-conferences" element={<EducationalConferencesPage />} />
        <Route path="/rainbow-planet/teachers" element={<TeachersHubPage />} />
        <Route path="/rainbow-planet/lyrics" element={<LyricsPage />} />
        <Route path="/rainbow-planet/movements" element={<MovementsPage />} />
        <Route path="/rainbow-planet/lesson-plans" element={<LessonPlansPage />} />
        <Route path="/rainbow-planet/posters" element={<PostersPage />} />
        <Route path="/rainbow-planet/teacher-testimonials" element={<TeacherTestimonialsPage />} />
        <Route path="/rainbow-planet/kids" element={<KidsHubPage />} />
        <Route path="/rainbow-planet/coloring-pages" element={<ColoringPagesPage />} />
        <Route path="/rainbow-planet/kids-art" element={<KidsArtPage />} />
        <Route path="/rainbow-planet/kids-poetry" element={<KidsPoetryPage />} />
        <Route path="/rainbow-planet/kids-testimonials" element={<KidsTestimonialsPage />} />
        <Route path="/rainbow-planet/whats-new" element={<WhatsNewPage />} />
        <Route path="/rainbow-planet/media" element={<MediaPage />} />
        <Route path="/rainbow-planet/travelogue" element={<TraveloguePage />} />
        <Route path="/rainbow-planet/cds" element={<ChildrensCdsPage />} />
        <Route path="/rainbow-planet/dvds" element={<DvdsPage />} />
        <Route path="/rainbow-planet/books" element={<BooksPage />} />
        <Route path="/rainbow-planet/store" element={<RainbowStorePage />} />
        <Route path="/rainbow-planet/videos" element={<RainbowVideosPage />} />
        <Route path="/rainbow-planet/sample-music" element={<SampleMusicPage />} />
        <Route path="/rainbow-planet/contact" element={<RainbowContactPage />} />

        {/* Fallback */}
        <Route path="*" element={<HomePage />} />
      </Routes>
    </Suspense>
  );
};
