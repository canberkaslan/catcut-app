import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';

const App = () => {
  const [cats, setCats] = useState([]);
  const [darkMode, setDarkMode] = useState(false);

  const fetchCats = async () => {
    const response = await fetch('https://api.thecatapi.com/v1/images/search?limit=6');
    const data = await response.json();
    setCats(data);
  };

  useEffect(() => {
    fetchCats();
  }, []);

  const handleAdopt = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
    });
    alert('🎉 Congratulations! You adopted a cat! 🎉');
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div className={`app ${darkMode ? 'dark' : ''}`}>
      <header className="header">
        <h1 className="title">🐱 CatCut - Find Your Purr-fect Cat</h1>
        <button className="dark-mode-toggle" onClick={toggleDarkMode}>
          {darkMode ? 'Light Mode' : 'Dark Mode'}
        </button>
      </header>
      <main className="main">
        <div className="cat-grid">
          {cats.map((cat, index) => (
            <div key={index} className="cat-card">
              <img src={cat.url} alt="A cute cat" className="cat-image" />
              <h2 className="cat-name">{`Cat ${index + 1}`}</h2>
              <p className="cat-age">Age: {Math.floor(Math.random() * 10) + 1} years</p>
              <button className="adopt-button" onClick={handleAdopt}>Adopt Me!</button>
            </div>
          ))}
        </div>
        <button className="load-more" onClick={fetchCats}>Load More Cats</button>
      </main>
    </div>
  );
};

export default App;
