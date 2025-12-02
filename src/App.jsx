import { Route, Routes } from 'react-router-dom';
import './App.css'
import { NavBar } from './components/NavBar';
import { HomePage } from './pages/HomePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ContactPage } from './pages/ContactPage';
import { AboutUsPage } from './pages/AboutUsPage';
import { FooterPage } from './pages/FooterPage';
import { ExperiencePage } from './pages/ExperiencePage';
import { ProjectsInfoPage } from './pages/ProjectsInfoPage';



export const App = () => {

  return (
    <div className='min-h-screen flex flex-col'>
        <NavBar />

      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/aboutUs" element={<AboutUsPage />} />
          <Route path="/experience" element={<ExperiencePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/:id" element={<ProjectsInfoPage/>} />
          <Route path="/contact" element={<ContactPage />} />

          <Route path="*" element={<h2 className="text-center mt-10">Página no encontrada</h2>} />
        </Routes>
      </main>

      <footer className='w-full mt-auto'>
        <FooterPage />
      </footer>

    </div>
  )
};


