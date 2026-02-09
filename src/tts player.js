import React, { useEffect, useRef, useState } from "react";
import { Button, Select, MenuItem, Slider, TextField } from "@mui/material";

const TTSPlayer = () => {
  const [text, setText] = useState("");
  const [language, setLanguage] = useState("en-IN");
  const [rate, setRate] = useState(1);
  const [voices, setVoices] = useState([]);
  const [highlightIndex, setHighlightIndex] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const utteranceRef = useRef(null);
  const wordsRef = useRef([]);

  const boundarySupportedLangs = ["en-IN", "hi-IN", "te-IN", "ma-IN", "gu-IN", "ta-IN"];

  /* Load voices */
  useEffect(() => {
    const loadVoices = () => {
      const v = window.speechSynthesis.getVoices();
      if (v.length) setVoices(v);
    };
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }, []);

  const speakText = () => {
    if (!text.trim()) return;

    window.speechSynthesis.cancel();
    setHighlightIndex(null);

    wordsRef.current = text.trim().split(/\s+/);

    const utterance = new SpeechSynthesisUtterance(text);
 

    utterance.lang = language;
    utterance.rate = rate * 0.85;

    const selectedVoice =
      voices.find(v => v.lang === language) ||
      voices.find(v => v.lang.startsWith("en"));

    if (selectedVoice) utterance.voice = selectedVoice;

    /* WORD HIGHLIGHT  */
    if (boundarySupportedLangs.includes(language)) {
      utterance.onboundary = (e) => {
        if (e.name !== "word") return;

        let charCount = 0;
        for (let i = 0; i < wordsRef.current.length; i++) {
          charCount += wordsRef.current[i].length + 1;
          if (e.charIndex < charCount) {
            setHighlightIndex(i);
            break;
          }
        }
      };
    }

    /* SENTENCE HIGHLIGHT */
    utterance.onstart = () => {
      setIsPlaying(true);
      if (!boundarySupportedLangs.includes(language)) {
        setHighlightIndex(0);
      }
    };

    utterance.onend = () => {
      setHighlightIndex(null);
      setIsPlaying(false);
    };

    utteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  };

  const pause = () => window.speechSynthesis.pause();
  const resume = () => window.speechSynthesis.resume();
  const stop = () => {
    window.speechSynthesis.cancel();
    setHighlightIndex(null);
    setIsPlaying(false);
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Vikaspedia TTS Reader</h2>

      <TextField
        fullWidth
        multiline
        rows={4}
        label="Enter text"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      {/* Highlight Area */}
      <div style={{ margin: "20px 0", lineHeight: "2em" }}>
        {boundarySupportedLangs.includes(language)
          ? wordsRef.current.map((w, i) => (
              <span
                key={i}
                style={{
                  background: highlightIndex === i ? "yellow" : "transparent",
                  marginRight: 6
                }}
              >
                {w}
              </span>
            ))
          : (
            <span style={{ background: highlightIndex !== null ? "yellow" : "transparent" }}>
              {text}
            </span>
          )}
      </div>

      {/* Language Dropdown */}
      <Select value={language} onChange={e => setLanguage(e.target.value)}>
        <MenuItem value="en-IN">English</MenuItem>
        <MenuItem value="hi-IN">Hindi</MenuItem>
        <MenuItem value="ta-IN">Tamil</MenuItem>
        <MenuItem value="te-IN">Telugu</MenuItem>
        <MenuItem value="mr-IN">Marathi</MenuItem>
        <MenuItem value="gu-IN">Gujarati</MenuItem>
      </Select>

      <div style={{ marginTop: 20 }}>
        <Button onClick={speakText}>Play</Button>
        <Button onClick={pause}>Pause</Button>
        <Button onClick={resume}>Resume</Button>
        <Button onClick={stop}>Stop</Button>
      </div>

      <Slider
        min={0.6}
        max={1.4}
        step={0.1}
        value={rate}
        onChange={(e, v) => setRate(v)}
      />
    </div>
  );
};

export default TTSPlayer;
