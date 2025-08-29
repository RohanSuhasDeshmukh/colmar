
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Information from './components/Information';
import Courses from './components/Courses';
import ThesisExhibit from './components/ThesisExhibit';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="font-sans text-gray-800">
      <Header />
      <main>
        <Hero />
        <Information />
        <Courses />
        <ThesisExhibit />
      </main>
      <Footer />
    </div>
  );
};

export default App;
