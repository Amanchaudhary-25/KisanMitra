import React, { useState, useEffect } from "react";
import { Language } from "../types";
import { translations } from "../translations";

interface Props {
  text: string;
  targetLanguage: Language;
  className?: string;
}

export function TranslatedText({ text, targetLanguage, className = "" }: Props) {
  const [translated, setTranslated] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    // If target language is English or text is empty, display original text
    if (targetLanguage === "en" || !text || !text.trim()) {
      setTranslated(text);
      return;
    }

    // Check static dictionary first
    const trimmed = text.trim();
    if (translations[trimmed]?.[targetLanguage]) {
      setTranslated(translations[trimmed][targetLanguage]);
      return;
    }

    // Try reading from cache
    const cacheKey = `kisan_trans_${targetLanguage}_${encodeURIComponent(trimmed)}`;
    const cached = localStorage.getItem(cacheKey);
    if (cached) {
      setTranslated(cached);
      return;
    }

    // If not cached or in dictionary, translate asynchronously via Gemini proxy
    let isMounted = true;
    setLoading(true);

    fetch("/api/translate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        text: trimmed,
        targetLanguage,
      }),
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error("Translation failed");
        }
        return res.json();
      })
      .then((data) => {
        if (isMounted) {
          if (data.translatedText) {
            const finalResult = data.translatedText;
            localStorage.setItem(cacheKey, finalResult);
            setTranslated(finalResult);
          } else {
            setTranslated(text);
          }
        }
      })
      .catch((err) => {
        console.error("Failed to translate via Gemini API:", err);
        if (isMounted) {
          setTranslated(text);
        }
      })
      .finally(() => {
        if (isMounted) {
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [text, targetLanguage]);

  if (loading) {
    return (
      <span className={`inline-block animate-pulse rounded px-1 text-stone-400 ${className}`}>
        {translated || text}
      </span>
    );
  }

  return <span className={className}>{translated || text}</span>;
}
