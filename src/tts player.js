import React, { useState, useRef, useEffect } from "react";
import { Button, Select, MenuItem, Slider, TextField } from "@mui/material";

const TTSPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [rate, setRate] = useState(1);
  const [voices, setVoices] = useState([]);
  const [highlightIndex, setHighlightIndex] = useState(null);
  const [highlightMode, setHighlightMode] = useState("word");
  const [text, setText] = useState("");
  const [language, setLanguage] = useState("en-IN");

  const utteranceRef = useRef(null);
  const intervalRef = useRef(null);

  // For highlight
  const wordIndexRef = useRef(0);
  const isPausedRef = useRef(false);

  useEffect(() => {
    const loadVoices = () => {
      setVoices(window.speechSynthesis.getVoices());
    };
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }, []);

  const isEnglish = language.startsWith("en");
  const isSimulatedHighlightLang =
    language === "hi-IN" ||
    language === "te-IN" ||
    language === "ta-IN" ||
    language === "gu-IN" ||
    language === "mr-IN";

  const clearTimer = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const speakText = () => {
    if (!text.trim()) return;

    window.speechSynthesis.cancel();
    clearTimer();
    setHighlightIndex(null);

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language;
    utterance.rate = rate;

    let voice = voices.find((v) => v.lang === language);
    if (!voice) {
      voice = voices.find((v) => v.lang.startsWith("en"));
      utterance.lang = "en-IN";
    }
    if (voice) utterance.voice = voice;

    /* 🔹 ENGLISH: native word boundary */
    utterance.onboundary = (event) => {
      if (isEnglish && event.name === "word") {
        setHighlightMode("word");

        const words = text.split(" ");
        let count = 0;
        for (let i = 0; i < words.length; i++) {
          count += words[i].length + 1;
          if (event.charIndex < count) {
            setHighlightIndex(i);
            break;
          }
        }
      }
    };

    utterance.onend = () => {
      clearTimer();
      setHighlightIndex(null);
      setIsPlaying(false);
    };

    /* word highlight */
    if (isSimulatedHighlightLang) {
      const words = text.split(" ");
      setHighlightMode("word");

      wordIndexRef.current = 0;
      isPausedRef.current = false;

      // Rough timing estimate: ~60ms per character
      const totalDuration = (text.length * 60) / rate;
      const intervalTime = totalDuration / words.length;

      intervalRef.current = setInterval(() => {
        if (isPausedRef.current) return;

        setHighlightIndex(wordIndexRef.current);
        wordIndexRef.current++;

        if (wordIndexRef.current >= words.length) {
          clearTimer();
        }
      }, intervalTime);
    }

    /*  */
    if (!isEnglish && !isSimulatedHighlightLang) {
      setHighlightMode("sentence");
      setHighlightIndex(0);
    }

    utteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
    setIsPlaying(true);
  };

  const handlePause = () => {
    window.speechSynthesis.pause();
    isPausedRef.current = true;
    setIsPlaying(false);
  };

  const handleResume = () => {
    window.speechSynthesis.resume();
    isPausedRef.current = false;
    setIsPlaying(true);
  };

  const handleStop = () => {
    window.speechSynthesis.cancel();
    clearTimer();
    wordIndexRef.current = 0;
    isPausedRef.current = false;
    setHighlightIndex(null);
    setIsPlaying(false);
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Vikaspedia Reader</h2>

      <TextField
        label="Enter text"
        fullWidth
        multiline
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{ marginBottom: 20 }}
      />

      {/* Highlighted Text */}
      <div style={{ marginBottom: 20, lineHeight: "2em" }}>
        {highlightMode === "word"
          ? text.split(" ").map((word, idx) => (
              <span
                key={idx}
                style={{
                  backgroundColor:
                    highlightIndex === idx ? "yellow" : "transparent",
                  padding: "2px 4px",
                  borderRadius: "4px",
                  marginRight: "5px",
                }}
              >
                {word}
              </span>
            ))
          : (
            <span
              style={{
                backgroundColor:
                  highlightIndex !== null ? "yellow" : "transparent",
                padding: "4px",
              }}
            >
              {text}
            </span>
          )}
      </div>

      {/* Language */}
      <Select
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
        style={{ minWidth: 200 }}
      >
        <MenuItem value="en-IN">English</MenuItem>
        <MenuItem value="hi-IN">Hindi</MenuItem>
        <MenuItem value="te-IN">Telugu</MenuItem>
        <MenuItem value="ta-IN">Tamil</MenuItem>
        <MenuItem value="gu-IN">Gujarati</MenuItem>
        <MenuItem value="mr-IN">Marathi</MenuItem>
      </Select>

      {/* Controls */}
      <div style={{ marginTop: 20 }}>
        <Button onClick={speakText} disabled={isPlaying}>Play</Button>
        <Button onClick={handlePause}>Pause</Button>
        <Button onClick={handleResume}>Resume</Button>
        <Button onClick={handleStop}>Stop</Button>
      </div>

      {/* Rate */}
      <div style={{ marginTop: 20 }}>
        <p>Speech Rate</p>
        <Slider
          min={0.5}
          max={2}
          step={0.1}
          value={rate}
          onChange={(e, val) => setRate(val)}
        />
      </div>
    </div>
  );
};

export default TTSPlayer;            



