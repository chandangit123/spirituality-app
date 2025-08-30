// src/components/Meditation.js
import React, { useState, useEffect } from "react";
import "./Meditation.css";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import { recordSession } from "../utils/tracker";

const meditationTechniques = [
  {
    name: "Mindfulness Meditation",
    master: "Siddhartha Gautama (Buddha)",
    description: "Focuses on observing thoughts and sensations without judgment.",
    instructions: [
      "Find a quiet place.",
      "Sit comfortably with spine straight.",
      "Close your eyes and focus on your breath.",
      "Observe thoughts without attachment.",
      "Practice for 10–20 minutes daily."
    ],
    tips: "Start with short sessions and gradually increase."
  },
  {
    name: "Transcendental Meditation",
    master: "Maharishi Mahesh Yogi",
    description: "Uses a mantra to focus the mind and transcend thought.",
    instructions: [
      "Sit comfortably with eyes closed.",
      "Silently repeat your personal mantra.",
      "If mind wanders, gently return to mantra.",
      "Practice twice daily for 20 minutes each session."
    ],
    tips: "Consistency is key to experience deeper states."
  },
  {
    name: "Vipassana Meditation",
    master: "Buddha",
    description: "Insight meditation focusing on impermanence and self-observation.",
    instructions: [
      "Sit quietly and focus on natural breathing.",
      "Observe bodily sensations and thoughts.",
      "Note them without judgment or reaction.",
      "Practice daily for 30–60 minutes."
    ],
    tips: "Do a full 10-day Vipassana retreat for deep experience."
  },
  {
    name: "Loving-Kindness Meditation (Metta)",
    master: "Buddha",
    description: "Cultivates unconditional love and compassion for self and others.",
    instructions: [
      "Sit comfortably and close your eyes.",
      "Visualize someone you love and repeat: 'May you be happy, may you be safe.'",
      "Extend this to neutral people, then difficult people, then all beings.",
      "Practice daily for 15–30 minutes."
    ],
    tips: "Start with yourself before extending to others."
  },
  {
    name: "Zazen (Zen Meditation)",
    master: "Dogen Zenji",
    description: "Seated meditation with focus on posture and breath.",
    instructions: [
      "Sit on a cushion in lotus or half-lotus posture.",
      "Keep your spine straight and hands in cosmic mudra.",
      "Focus on natural breathing or count breaths.",
      "Observe thoughts without attachment.",
      "Practice daily for 20–40 minutes."
    ],
    tips: "Posture is as important as focus."
  },
  {
    name: "Chakra Meditation",
    master: "Indian Yogic Tradition",
    description: "Focuses on energy centers in the body to balance mind and spirit.",
    instructions: [
      "Sit comfortably with spine straight.",
      "Visualize each of the 7 chakras from base to crown.",
      "Focus on the color and energy of each chakra.",
      "Breathe deeply and imagine energy flowing freely.",
      "Practice 20–30 minutes daily."
    ],
    tips: "Use guided chakra meditations for beginners."
  },
  {
    name: "Mantra Meditation",
    master: "Hindu & Buddhist Tradition",
    description: "Repetition of sacred sounds or words to focus the mind.",
    instructions: [
      "Choose a mantra (e.g., Om, So Hum).",
      "Sit comfortably with eyes closed.",
      "Repeat the mantra silently or aloud.",
      "Return to mantra whenever mind wanders.",
      "Practice daily for 10–30 minutes."
    ],
    tips: "Consistency of repetition strengthens concentration."
  },
  {
    name: "Kundalini Meditation",
    master: "Yogi Bhajan",
    description: "Activates dormant energy at the base of the spine for spiritual awakening.",
    instructions: [
      "Sit with spine straight.",
      "Focus on breathing and energy flow.",
      "Use specific mudras, chants, or visualizations.",
      "Practice under guidance initially.",
      "Do not overstrain; 20–30 min is enough."
    ],
    tips: "Beginner guidance is essential to avoid over-activation."
  },
  {
    name: "Guided Visualization",
    master: "Modern Meditation Coaches",
    description: "Guided journey using imagery to relax or achieve goals.",
    instructions: [
      "Sit or lie comfortably.",
      "Close eyes and listen to a guided meditation audio.",
      "Visualize scenes as instructed, engaging all senses.",
      "Stay relaxed and follow instructions.",
      "Practice 10–20 minutes daily."
    ],
    tips: "Use headphones for immersive experience."
  },
  {
    name: "Body Scan Meditation",
    master: "Jon Kabat-Zinn",
    description: "Awareness of bodily sensations from head to toe.",
    instructions: [
      "Lie down or sit comfortably.",
      "Focus attention on each part of the body sequentially.",
      "Notice tension or discomfort without judgment.",
      "Breathe into areas of tension.",
      "Practice 20–40 minutes daily."
    ],
    tips: "Great for stress relief and sleep."
  },
  {
    name: "Breath Awareness Meditation",
    master: "Buddhist & Yogic Tradition",
    description: "Focus entirely on the breath to calm the mind.",
    instructions: [
      "Sit comfortably with spine straight.",
      "Observe inhalation and exhalation naturally.",
      "Notice sensations at nostrils, chest, or abdomen.",
      "Return focus to breath whenever distracted.",
      "Practice daily for 10–20 minutes."
    ],
    tips: "Perfect starting meditation for beginners."
  },
  {
    name: "Walking Meditation",
    master: "Thich Nhat Hanh",
    description: "Mindful walking focusing on each step and breath.",
    instructions: [
      "Walk slowly in a quiet place.",
      "Focus on the sensation of each step.",
      "Synchronize breath with steps if comfortable.",
      "Observe surroundings and body sensations.",
      "Practice 10–30 minutes."
    ],
    tips: "Combine with nature for deeper mindfulness."
  },
  {
    name: "Sound Meditation",
    master: "Various Traditions",
    description: "Focus on sound vibrations for mental clarity.",
    instructions: [
      "Sit comfortably with eyes closed.",
      "Listen to bells, gongs, or chanting.",
      "Focus fully on sound vibrations and resonance.",
      "Let thoughts dissolve into sound.",
      "Practice daily 15–30 minutes."
    ],
    tips: "Ideal for group meditation or sound baths."
  },
  {
    name: "Zen Koan Meditation",
    master: "Rinzai Zen School",
    description: "Meditation using a paradoxical question to transcend logical thinking.",
    instructions: [
      "Sit in a quiet place.",
      "Focus on a koan (e.g., 'What is the sound of one hand clapping?').",
      "Let go of reasoning and contemplate deeply.",
      "Return to koan whenever distracted.",
      "Practice under guidance initially."
    ],
    tips: "Requires patience and reflection."
  },
  {
    name: "Qigong Meditation",
    master: "Chinese Taoist Tradition",
    description: "Combines movement, breath, and meditation for energy flow.",
    instructions: [
      "Stand or sit comfortably.",
      "Move slowly while coordinating breath and focus.",
      "Visualize energy circulating through the body.",
      "Practice daily 15–30 minutes.",
      "Focus on relaxation and natural rhythm."
    ],
    tips: "Perfect for beginners using guided sessions."
  },
  {
    name: "Trataka (Candle Gazing)",
    master: "Hatha Yoga Tradition",
    description: "Concentrate on a candle flame to improve focus.",
    instructions: [
      "Sit comfortably in front of a candle.",
      "Gaze at the flame without blinking as long as possible.",
      "Close eyes and visualize the flame internally.",
      "Practice daily 5–10 minutes.",
      "Increase duration gradually."
    ],
    tips: "Enhances concentration and eyesight."
  },
  {
    name: "Yoga Nidra",
    master: "Swami Satyananda Saraswati",
    description: "Deep relaxation practice known as yogic sleep.",
    instructions: [
      "Lie down in a comfortable position.",
      "Follow guided audio for body awareness and visualization.",
      "Do not move during session.",
      "Practice 20–45 minutes.",
      "Wake up slowly after session."
    ],
    tips: "Excellent for stress reduction and rejuvenation."
  },
  {
    name: "Heart Rhythm Meditation",
    master: "Modern HeartMath Techniques",
    description: "Focus on heart and breath to balance emotions.",
    instructions: [
      "Sit comfortably with eyes closed.",
      "Place hand on heart.",
      "Breathe rhythmically and focus on heart area.",
      "Visualize love or gratitude.",
      "Practice 10–15 minutes daily."
    ],
    tips: "Helps regulate emotions and reduce anxiety."
  },
  {
    name: "Tonglen Meditation",
    master: "Tibetan Buddhism",
    description: "Practices giving and receiving compassion.",
    instructions: [
      "Sit comfortably and close your eyes.",
      "Breathe in others’ suffering with compassion.",
      "Breathe out relief, love, and healing.",
      "Practice 10–20 minutes daily.",
      "Focus on empathy and universal care."
    ],
    tips: "Do not force emotions; stay natural."
  },
  {
    name: "Mantra Sound Bath",
    master: "Modern Meditation Practices",
    description: "Meditation using multiple mantras and harmonic sounds.",
    instructions: [
      "Sit or lie down in a quiet space.",
      "Play sound bath recording with mantras or singing bowls.",
      "Focus on vibrations and let mind relax.",
      "Practice 15–30 minutes.",
      "Feel energy moving through body and mind."
    ],
    tips: "Use high-quality headphones or speaker for immersive experience."
  }
];

export default function MeditationSection() {
  // one timer per technique (for simplicity)
  const [activeTimers, setActiveTimers] = useState(
    meditationTechniques.map(() => ({ running: false, seconds: 0, duration: 600, recorded: false })) // default 600s (10min)
  );

  // interval tick
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTimers(prev =>
        prev.map(timer => {
          // If running and not yet completed
          if (timer.running && timer.seconds < timer.duration) {
            const nextSeconds = timer.seconds + 1;
            // If this tick completes the session, mark as stopped and record
            if (nextSeconds >= timer.duration) {
              // record session in minutes (round)
              const minutes = Math.round(timer.duration / 60);
              try {
                recordSession({ minutes, technique: null });
                // trigger storage event for other tabs/components
                localStorage.setItem("spiritual_meditation_last_recorded", Date.now());
              } catch (e) {
                console.error(e);
              }
              return { ...timer, seconds: timer.duration, running: false, recorded: true };
            }
            return { ...timer, seconds: nextSeconds };
          }
          return timer;
        })
      );
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const toggleTimer = (index) => {
    setActiveTimers(prev =>
      prev.map((t, i) => (i === index ? { ...t, running: !t.running } : t))
    );
  };

  const resetTimer = (index) => {
    setActiveTimers(prev =>
      prev.map((t, i) => (i === index ? { ...t, seconds: 0, running: false, recorded: false } : t))
    );
  };

  const setCustomDuration = (index, minutes) => {
    setActiveTimers(prev => prev.map((t, i) => (i === index ? { ...t, duration: Math.max(10, minutes * 60) } : t)));
  };

  return (
    <section className="meditation">
      <h2>Meditation Techniques</h2>

      <div className="techniques">
        {meditationTechniques.map((tech, index) => {
          const timer = activeTimers[index];
          const percent = Math.min(100, (timer.seconds / timer.duration) * 100);
          const mins = Math.floor(timer.seconds / 60);
          const secs = String(timer.seconds % 60).padStart(2, "0");
          return (
            <div className="technique-card" key={index}>
              <h3>{tech.name}</h3>
              <p><strong>Origin / Master:</strong> {tech.master}</p>
              <button
                onClick={() => {
                  document.getElementById(`details-${index}`).classList.toggle("show");
                }}
              >
                Show Instructions
              </button>
              <div className="details" id={`details-${index}`}>
                <p>{tech.description}</p>
                <ol>
                  {tech.instructions && tech.instructions.map((s, i) => <li key={i}>{s}</li>)}
                </ol>
                <p><strong>Tips:</strong> {tech.tips}</p>

                {/* Timer UI */}
                <div className="timer-container">
                  <div className="progress-circle">
                    <CircularProgressbar
                      value={percent}
                      text={`${mins}:${secs}`}
                      styles={buildStyles({
                        textColor: "gold",
                        pathColor: "gold",
                        trailColor: "rgba(255,255,255,0.2)"
                      })}
                    />
                  </div>

                  <div className="timer-controls">
                    <button onClick={() => toggleTimer(index)}>{timer.running ? "Pause" : "Start"}</button>
                    <button onClick={() => resetTimer(index)}>Reset</button>
                    <div style={{ marginTop: 8 }}>
                      <label style={{ fontSize: 12, color: "#ddd" }}>Minutes:</label>
                      <input
                        type="number"
                        min="1"
                        defaultValue={Math.round(timer.duration / 60)}
                        onBlur={(e) => setCustomDuration(index, Number(e.target.value))}
                        style={{ width: 60, marginLeft: 8, padding: 6, borderRadius: 6, border: "none" }}
                      />
                    </div>
                  </div>
                </div>

                {timer.recorded && <div style={{ marginTop: 10, color: "#b4f9b4" }}>Session recorded ✅</div>}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}