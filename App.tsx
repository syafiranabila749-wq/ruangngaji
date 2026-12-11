import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Navbar } from './components/Navbar';
import { NgajiProvider } from './contexts/NgajiContext';
import { CurhatPage } from './pages/CurhatPage';
import { DoaPage } from './pages/DoaPage';
import { HomePage } from './pages/HomePage';
import { JuzReaderPage } from './pages/JuzReaderPage';
import { QuranDirectoryPage } from './pages/QuranDirectoryPage';
import { SurahReaderPage } from './pages/SurahReaderPage';
import { TrackerPage } from './pages/TrackerPage';

export default function App() {
  return (
    <ErrorBoundary>
      <NgajiProvider>
        <BrowserRouter>
          <div className="min-h-screen bg-[#FDF9F4] dark:bg-[#171014] text-[#2D1C22] dark:text-[#FAF3F0] transition-colors">
            <Navbar />
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/quran" element={<QuranDirectoryPage />} />
              <Route path="/quran/juz/:juzNumber" element={<JuzReaderPage />} />
              <Route path="/quran/surah/:surahNumber" element={<SurahReaderPage />} />
              <Route path="/doa" element={<DoaPage />} />
              <Route path="/tracker" element={<TrackerPage />} />
              <Route path="/curhat" element={<CurhatPage />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </div>
        </BrowserRouter>
      </NgajiProvider>
    </ErrorBoundary>
  );
}
