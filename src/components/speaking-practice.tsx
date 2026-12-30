"use client";

import { useEffect, useRef, useState } from "react";
import { createRecognition, speakEnglish, stopSpeaking } from "@/lib/browser-speech";
import { splitParagraphs } from "@/lib/schema";
import { compareSpeech, splitSentences, type WordMatch } from "@/lib/speech";
import { Segmented } from "./segmented";

const RATES = [
  { value: "0.75", label: "느리게" },
  { value: "1", label: "보통" },
  { value: "1.2", label: "빠르게" },
] as const;

const RECOGNITION_ERRORS: Record<string, string> = {
  "not-allowed": "마이크를 쓸 수 없습니다. 브라우저 주소창에서 마이크 권한을 허용해 주세요.",
  "audio-capture": "마이크를 찾지 못했습니다. 연결 상태를 확인해 주세요.",
  "no-speech": "목소리가 들리지 않았습니다. 다시 말해 보세요.",
  network: "음성 인식 서버에 연결하지 못했습니다. 인터넷 연결을 확인해 주세요.",
};

export function SpeakingPractice({ body }: { body: string }) {
  const sentences = splitParagraphs(body).flatMap(splitSentences);
  const [index, setIndex] = useState(0);
  const [rate, setRate] = useState<(typeof RATES)[number]["value"]>("1");
  const [hidden, setHidden] = useState(false);
  const [mode, setMode] = useState<"idle" | "playing" | "recording">("idle");
  const [result, setResult] = useState<WordMatch[] | null>(null);
  const [notice, setNotice] = useState("");
  const recognition = useRef<ReturnType<typeof createRecognition>>(null);
  // 멈추거나 새로 시작하면 값이 바뀌어, 앞서 시작한 재생·녹음의 뒤늦은 알림을 무시한다.
  const session = useRef(0);

  useEffect(
    () => () => {
      session.current += 1;
      stopSpeaking();
      recognition.current?.abort();
      setMode("idle");
    },
    [],
  );

  function halt() {
    session.current += 1;
    stopSpeaking();
    recognition.current?.abort();
    setMode("idle");
    setNotice("");
    return session.current;
  }

  function moveTo(next: number) {
    halt();
    setIndex(next);
    setResult(null);
  }

  function play(from: number, continuous: boolean) {
    const id = halt();
    const say = (i: number) => {
      setIndex(i);
      const supported = speakEnglish(sentences[i], {
        rate: Number(rate),
        onEnd: () => {
          if (session.current !== id) return;
          if (continuous && i + 1 < sentences.length) {
            setResult(null);
            say(i + 1);
          } else setMode("idle");
        },
        onError: () => {
          if (session.current !== id) return;
          setMode("idle");
          setNotice("음성을 재생하지 못했습니다. 기기에 영어 음성이 설치되어 있는지 확인해 주세요.");
        },
      });
      setMode(supported ? "playing" : "idle");
      if (!supported) setNotice("이 브라우저는 음성 읽기를 지원하지 않습니다.");
    };
    say(from);
  }

  function record() {
    const id = halt();
    const instance = createRecognition();
    if (!instance) {
      setNotice("이 브라우저는 음성 인식을 지원하지 않습니다. Chrome, Edge 또는 Safari에서 열어 주세요.");
      return;
    }
    recognition.current = instance;
    setResult(null);
    let spoken = "";
    let failed = false;
    instance.onresult = (event) => {
      spoken = Array.from(event.results, (r) => r[0].transcript).join(" ");
    };
    instance.onerror = ({ error }) => {
      if (session.current !== id) return;
      failed = true;
      setNotice(RECOGNITION_ERRORS[error] ?? "음성을 인식하지 못했습니다. 다시 시도해 주세요.");
    };
    instance.onend = () => {
      if (session.current !== id) return;
      setMode("idle");
      if (spoken) setResult(compareSpeech(sentences[index], spoken));
      else if (!failed) setNotice(RECOGNITION_ERRORS["no-speech"]);
    };
    instance.start();
    setMode("recording");
  }

  const matched = result?.filter((w) => w.matched).length ?? 0;

  return (
    <section aria-labelledby="speaking" className="border-t border-ink pt-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="speaking" className="font-serif text-xl font-semibold">
          듣기·말하기 연습
        </h2>
        <Segmented label="읽는 속도" options={RATES} value={rate} onChange={setRate} />
      </div>

      <div className="mt-4 rounded-md border border-rule bg-panel p-5">
        <p className="text-sm tabular-nums text-muted">
          문장 {index + 1} / {sentences.length}
        </p>
        <div className="mt-2 min-h-24 max-w-[68ch] font-serif text-lg leading-relaxed">
          {result ? (
            <p lang="en">
              {result.map((w, i) => (
                <span key={i} className={w.matched ? "text-good" : "font-semibold text-bad underline underline-offset-4"}>
                  {w.word}{" "}
                </span>
              ))}
            </p>
          ) : hidden ? (
            <p className="text-muted">문장을 가렸습니다. 듣고 따라 말해 보세요.</p>
          ) : (
            <p lang="en">{sentences[index]}</p>
          )}
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <button type="button" className="btn" disabled={index === 0} onClick={() => moveTo(index - 1)}>
            이전 문장
          </button>
          {mode === "playing" ? (
            <button type="button" className="btn btn-primary" onClick={halt}>
              멈추기
            </button>
          ) : (
            <>
              <button type="button" className="btn btn-primary" onClick={() => play(index, false)}>
                문장 듣기
              </button>
              <button type="button" className="btn" onClick={() => play(index, true)}>
                이어서 듣기
              </button>
            </>
          )}
          {mode === "recording" ? (
            <button type="button" className="btn btn-primary" onClick={() => recognition.current?.stop()}>
              말하기 끝내기
            </button>
          ) : (
            <button type="button" className="btn" onClick={record}>
              따라 말하기
            </button>
          )}
          <button type="button" className="btn" disabled={index === sentences.length - 1} onClick={() => moveTo(index + 1)}>
            다음 문장
          </button>
          <button type="button" className="btn" aria-pressed={hidden} onClick={() => setHidden(!hidden)}>
            {hidden ? "문장 보기" : "문장 가리기"}
          </button>
        </div>

        <p role="status" className="mt-3 text-sm text-muted">
          {mode === "recording" && "듣고 있습니다. 문장을 다 말한 뒤 ‘말하기 끝내기’를 누르세요."}
          {mode !== "recording" && notice}
          {result && `${result.length}단어 중 ${matched}단어가 인식되었습니다. 밑줄 친 단어를 다시 연습해 보세요.`}
        </p>
      </div>
      <p className="mt-2 text-sm text-muted">
        따라 말하기는 브라우저의 음성 인식을 쓰며, Chrome 등에서는 목소리가 브라우저 회사의 서버로 전송될 수 있습니다.
      </p>
    </section>
  );
}
