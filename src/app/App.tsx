import { Routes, Route, Navigate } from "react-router-dom";
import { ToastProvider } from "shared/context/ToastContext";
import Header from "shared/components/Header";
import SearchPage from "pages/SearchPage";
import LikesPage from "pages/LikesPage";

function App() {
  return (
    <ToastProvider>
      <div className="min-h-screen bg-white flex flex-col">
        <Header />
        <main className="w-full flex-1 flex justify-center">
          <div className="w-full max-w-[1000px] px-[20px]">
            <Routes>
              <Route path="/" element={<Navigate to="/search" replace />} />
              <Route path="/search" element={<SearchPage />} />
              <Route path="/likes" element={<LikesPage />} />
            </Routes>
          </div>
        </main>
      </div>
    </ToastProvider>
  );
}

export default App;
