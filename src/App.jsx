import { Navbar } from './components/layout/Navbar.jsx';
import { Footer } from './components/layout/Footer.jsx';
import { Hero } from './components/sections/Hero.jsx';
import { About } from './components/sections/About.jsx';
import { Skills } from './components/sections/Skills.jsx';
import { Experience } from './components/sections/Experience.jsx';
import { Projects } from './components/sections/Projects.jsx';
import { Certifications } from './components/sections/Certifications.jsx';
import { Education } from './components/sections/Education.jsx';
import { Contact } from './components/sections/Contact.jsx';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-950 antialiased dark:bg-ink-950 dark:text-slate-100">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Certifications />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
