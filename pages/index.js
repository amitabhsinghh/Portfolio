
import Navbar from '../components/Navbar';
import Hero from '../sections/Hero';
import Experience from '../sections/Experience';
import Projects from '../sections/Projects';
import Education from '../sections/Education';
import Footer from '../sections/Footer';

export default function Home() {
  return (
  <div className="min-h-screen bg-gradient-to-br from-neutral-950 to-neutral-900 text-gray-100 font-sans flex flex-col pt-24">
      <Navbar />
      <Hero />
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-8 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Right column: Experience, Projects, Education */}
        <div className="lg:col-span-3 flex flex-col gap-8">
          <Experience />
          <Projects />
          <Education />
        </div>
      </main>
      <Footer />
    </div>
  );
}