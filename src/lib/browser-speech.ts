"use client";

// 브라우저에 내장된 음성 기능을 감싼다. 서버나 API 키가 필요 없다.

type RecognitionResultEvent = { results: ArrayLike<ArrayLike<{ transcript: string }>> };

type Recognition = {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult: ((event: RecognitionResultEvent) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start(): void;
  stop(): void;
  abort(): void;
};

export function createRecognition(): Recognition | null {
  const w = window as unknown as Record<string, (new () => Recognition) | undefined>;
  const Constructor = w.SpeechRecognition ?? w.webkitSpeechRecognition;
  if (!Constructor) return null;
  const recognition = new Constructor();
  recognition.lang = "en-US";
  recognition.interimResults = false;
  recognition.continuous = true;
  return recognition;
}

type SpeakOptions = { rate?: number; onEnd?: () => void; onError?: () => void };

/** 읽던 것을 멈추고 새 문장을 읽는다. 지원하지 않는 브라우저면 false */
export function speakEnglish(text: string, { rate = 1, onEnd, onError }: SpeakOptions = {}): boolean {
  if (!("speechSynthesis" in window)) return false;
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-US";
  utterance.rate = rate;
  const voices = speechSynthesis.getVoices();
  utterance.voice = voices.find((v) => v.lang === "en-US") ?? voices.find((v) => v.lang.startsWith("en")) ?? null;
  utterance.onend = () => onEnd?.();
  utterance.onerror = () => onError?.();
  speechSynthesis.cancel();
  speechSynthesis.speak(utterance);
  return true;
}

export function stopSpeaking() {
  if ("speechSynthesis" in window) speechSynthesis.cancel();
}
