import Header from './components/Header';
import Footer from './components/Footer';
import HeroSection from './sections/HeroSection';
import OverviewSection from './sections/OverviewSection';
import AgentsSection from './sections/AgentsSection';
import ProcessSection from './sections/ProcessSection';

function App() {
  return (
    <div className="bg-bg-0 min-h-screen text-text-primary font-sans selection:bg-accent-copper/30">
      <Header />
      
      <main>
        <HeroSection />
        <OverviewSection />
        <AgentsSection />
        <ProcessSection />
      </main>

      <Footer />
    </div>
  );
}

export default App;
