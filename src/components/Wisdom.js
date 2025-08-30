import React, { useState, useEffect } from "react";
import "./Wisdom.css";

const wisdomQuotes = [
  {
    text: "Peace comes from within. Do not seek it without.",
    author: "Buddha",
    category: "Spirituality",
    image: "/images/buddha.jpg",
  },
  {
    text: "The mind is everything. What you think you become.",
    author: "Buddha",
    category: "Mindfulness",
    image: "/images/buddha.jpg",
  },
  {
    text: "Meditation is not evading your problems but using it to face them.",
    author: "Sadhguru",
    category: "Meditation",
  },
  {
    text: "Happiness is not something ready made. It comes from your own actions.",
    author: "Dalai Lama",
    category: "Spirituality",
    image: "/images/dalailama.jpg",
  },
  {
    text: "Your vision will become clear only when you can look into your own heart.",
    author: "Carl Jung",
    category: "Enlightenment",
  },
  {
    text: "The greatest wealth is to live content with little.",
    author: "Plato",
    category: "Mindfulness",
  },
  {
    text: "When you realize nothing is lacking, the whole world belongs to you.",
    author: "Lao Tzu",
    category: "Spirituality",
    image: "/images/laotzu.jpg",
  },
  {
    text: "Do not dwell in the past, do not dream of the future, concentrate the mind on the present moment.",
    author: "Buddha",
    category: "Mindfulness",
    image: "/images/buddha.jpg",
  },
];

export default function WisdomSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredQuotes =
    selectedCategory === "All"
      ? wisdomQuotes
      : wisdomQuotes.filter((q) => q.category === selectedCategory);

  const prevQuote = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? filteredQuotes.length - 1 : prevIndex - 1
    );
  };

  const nextQuote = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === filteredQuotes.length - 1 ? 0 : prevIndex + 1
    );
  };

  // Auto-rotate quotes every 8 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === filteredQuotes.length - 1 ? 0 : prevIndex + 1
      );
    }, 8000);
    return () => clearInterval(interval);
  }, [selectedCategory, filteredQuotes.length]);

  const categories = [
    "All",
    "Spirituality",
    "Mindfulness",
    "Meditation",
    "Enlightenment",
  ];

  return (
    <section className="wisdom">
      <h2>Wisdom Quotes</h2>

      {/* Category Filter */}
      <div className="categories">
        {categories.map((cat, i) => (
          <button
            key={i}
            className={selectedCategory === cat ? "active" : ""}
            onClick={() => {
              setSelectedCategory(cat);
              setCurrentIndex(0);
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Quote Card */}
      {filteredQuotes.length > 0 && (
        <div className="quote-card">
          <div className="quote-text">
            <p>"{filteredQuotes[currentIndex].text}"</p>
            <h4>- {filteredQuotes[currentIndex].author}</h4>
          </div>
          {filteredQuotes[currentIndex].image && (
            <div className="quote-image">
              <img
                src={filteredQuotes[currentIndex].image}
                alt={filteredQuotes[currentIndex].author}
              />
            </div>
          )}
        </div>
      )}

      {/* Navigation */}
      <div className="quote-nav">
        <button onClick={prevQuote}>&lt; Prev</button>
        <button onClick={nextQuote}>Next &gt;</button>
      </div>
    </section>
  );
}
