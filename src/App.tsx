import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Calendar, Star, Music, Camera, Gift, ChevronRight, ChevronLeft, Lightbulb } from 'lucide-react';
import confetti from 'canvas-confetti';

const App = () => {
  const [accepted, setAccepted] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const [noCount, setNoCount] = useState(0);
  const [currentSection, setCurrentSection] = useState(0);
  const [noText, setNoText] = useState("No");

  const noPhrases = [
    "No", "Are you sure?", "Really sure?", "Think again!", 
    "Last chance!", "Surely not?", "You're breaking my heart ;(",
    "Give it another thought!", "Is that your final answer?",
    "You're being mean!", "I'm gonna cry...", "Change your mind?",
    "Wait, let's talk!", "Don't do this to me", "I'll be very sad",
    "Is that a mistake?", "Pretty please?"
  ];

  const handleNoAction = () => {
    if (noCount >= 10) {
      handleYes();
      return;
    }
    
    // Jump to random position
    const x = (Math.random() - 0.5) * 400;
    const y = (Math.random() - 0.5) * 400;
    setNoButtonPos({ x, y });
    setNoCount(prev => prev + 1);
    setNoText(noPhrases[Math.min(noCount, noPhrases.length - 1)]);
  };

  const handleYes = () => {
    setIsTransitioning(true);
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#ff0000', '#ff69b4', '#ffffff']
    });
    
    // Allow animation to play before switching state
    setTimeout(() => {
      setAccepted(true);
      setIsTransitioning(false);
    }, 1500);
  };

  const sections = [
    {
      title: "Our Story",
      icon: <Calendar className="w-6 h-6" />,
      content: (
        <div className="space-y-8">
          {[
            { date: "Day We Met", desc: "The world became a little brighter." },
            { date: "First Date", desc: "Butterflies that never really went away." },
            { date: "First 'I Love You'", desc: "When everything just clicked." },
          ].map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="flex items-center gap-4 bg-white p-4 rounded-2xl shadow-sm border border-romantic-100"
            >
              <div className="bg-romantic-100 p-3 rounded-full text-romantic-600">
                <Heart className="w-5 h-5 fill-current" />
              </div>
              <div>
                <p className="font-bold text-romantic-800">{item.date}</p>
                <p className="text-romantic-600 text-sm">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      )
    },
    {
      title: "10 Reasons Why",
      icon: <Star className="w-6 h-6" />,
      content: (
        <div className="grid grid-cols-2 gap-4">
          {[
            "Your contagious laugh",
            "How you care for others",
            "The way you look at me",
            "Your brilliant mind",
            "Your endless support",
            "How you make me better",
            "Our inside jokes",
            "Your beautiful soul",
            "The way you dream big",
            "Simply being YOU"
          ].map((reason, i) => (
            <motion.div 
              key={i}
              whileHover={{ scale: 1.05 }}
              className="bg-romantic-100 p-4 rounded-xl text-center text-romantic-800 font-medium text-sm border border-romantic-200"
            >
              {reason}
            </motion.div>
          ))}
        </div>
      )
    },
    {
      title: "Did You Know?",
      icon: <Lightbulb className="w-6 h-6" />,
      content: (
        <div className="grid grid-cols-1 gap-4">
          {[
            { title: "Heartbeat Sync", text: "When two lovers gaze at each other's eyes, their heart rates actually synchronize." },
            { title: "Natural Healer", text: "Cuddling releases oxytocin, which acts as a painkiller and reduces stress." },
            { title: "Hand in Hand", text: "Holding hands with someone you love alleviates fear and lowers cortisol levels immediately." },
            { title: "Chemical Reaction", text: "Being in love triggers the same euphoria in the brain as a massive rush of dopamine!" }
          ].map((fact, i) => (
            <motion.div 
              key={i}
              whileHover={{ scale: 1.02 }}
              className="bg-white border-l-4 border-romantic-500 p-4 rounded-r-xl shadow-sm flex flex-col justify-center"
            >
              <h3 className="font-bold text-romantic-700 text-lg mb-1">{fact.title}</h3>
              <p className="text-romantic-600 text-sm leading-relaxed">{fact.text}</p>
            </motion.div>
          ))}
        </div>
      )
    },
    {
      title: "Love Coupons",
      icon: <Gift className="w-6 h-6" />,
      content: (
        <div className="space-y-4">
          {[
            { title: "Movie Night Choice", code: "MOVIE24" },
            { title: "Home Cooked Dinner", code: "CHEFME" },
            { title: "One Big Hug", code: "HUGSS" },
          ].map((coupon, i) => (
            <div key={i} className="bg-white border-2 border-dashed border-romantic-300 p-4 rounded-xl flex justify-between items-center">
              <div>
                <p className="font-bold text-romantic-800">{coupon.title}</p>
                <p className="text-xs text-romantic-400">Valid Forever</p>
              </div>
              <button className="bg-romantic-500 text-white px-3 py-1 rounded-full text-xs font-bold hover:bg-romantic-600 transition-colors">
                Redeem
              </button>
            </div>
          ))}
        </div>
      )
    }
  ];

  if (!accepted) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-romantic-50">
        <motion.div 
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="mb-8"
        >
          <Heart className="w-24 h-24 text-romantic-500 fill-current" />
        </motion.div>
        
        <h1 className="text-4xl md:text-6xl font-bold text-romantic-800 text-center mb-12">
          Janhavi, will you be my Valentine?
        </h1>

        <div className="flex flex-col items-center justify-center gap-12 relative w-full min-h-[400px]">
          <motion.button
            animate={{ scale: isTransitioning ? 50 : 1 }}
            transition={{ duration: 1.5, type: "tween", ease: "easeInOut" }}
            onClick={handleYes}
            className="bg-romantic-600 text-white px-12 py-4 rounded-full text-2xl font-bold shadow-xl hover:bg-romantic-700 transition-colors z-20 relative"
          >
            {isTransitioning ? "" : "YES!"}
          </motion.button>

          {!isTransitioning && (
            <div className="relative">
              {noCount > 3 && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute -top-12 left-1/2 -translate-x-1/2 bg-black text-white text-xs py-1 px-3 rounded-md whitespace-nowrap"
                >
                  Error: "No" is not an option!
                </motion.div>
              )}
              <motion.button
                animate={{ 
                  x: noButtonPos.x, 
                  y: noButtonPos.y,
                  scale: noCount > 8 ? 1.2 : 1
                }}
                onMouseEnter={handleNoAction}
                onClick={handleNoAction}
                className={`px-8 py-3 rounded-full text-xl font-medium shadow-md transition-all duration-200 whitespace-nowrap ${
                  noCount > 8 
                    ? "bg-romantic-500 text-white animate-pulse" 
                    : "bg-gray-200 text-gray-400 opacity-50 cursor-not-allowed"
                }`}
              >
                {noCount > 8 ? "OK, YES!" : noText}
              </motion.button>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-romantic-50 p-4 md:p-8">
      <div className="max-w-2xl mx-auto">
        <header className="text-center mb-12">
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
          >
            <h1 className="text-3xl font-bold text-romantic-800">Yay! Happy Valentine's Day, Janhavi! ❤️</h1>
            <p className="text-romantic-500 font-medium mt-2">Ansumant ❤️ Janhavi</p>
            <p className="text-romantic-400 text-sm">I'm so lucky to have you.</p>
          </motion.div>
        </header>

        <main className="bg-white/50 backdrop-blur-sm rounded-3xl p-6 shadow-xl border border-white min-h-[500px] flex flex-col">
          <div className="flex justify-between items-center mb-8 bg-white p-2 rounded-2xl shadow-inner">
            {sections.map((sec, i) => (
              <button
                key={i}
                onClick={() => setCurrentSection(i)}
                className={`p-3 rounded-xl transition-all ${currentSection === i ? 'bg-romantic-500 text-white shadow-lg' : 'text-romantic-300 hover:text-romantic-500'}`}
              >
                {sec.icon}
              </button>
            ))}
          </div>

          <h2 className="text-2xl font-bold text-romantic-800 mb-6 flex items-center gap-2">
            {sections[currentSection].title}
          </h2>

          <div className="flex-grow">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSection}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                {sections[currentSection].content}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-8 pt-6 border-t border-romantic-100 flex justify-between">
            <button 
              disabled={currentSection === 0}
              onClick={() => setCurrentSection(prev => prev - 1)}
              className="flex items-center text-romantic-400 disabled:opacity-30"
            >
              <ChevronLeft /> Back
            </button>
            <button 
              disabled={currentSection === sections.length - 1}
              onClick={() => setCurrentSection(prev => prev + 1)}
              className="flex items-center text-romantic-400 disabled:opacity-30"
            >
              Next <ChevronRight />
            </button>
          </div>
        </main>

        <footer className="mt-12 text-center text-romantic-300 text-sm">
          <p>Made with ❤️ by Ansumant for Janhavi</p>
        </footer>
      </div>
    </div>
  );
};

export default App;