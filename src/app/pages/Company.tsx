import { useEffect } from 'react';

const facts: [string, string][] = [
  ['상호 · Name', '아홀로틀 (Axolotl)'],
  ['대표 · Founder', '유성윤 (Seongyun Lyu)'],
  ['사업자등록번호', '381-44-01426'],
  ['설립 · Founded', '2026년 11월 18일 · 서울 (Seoul, Korea)'],
  ['프로그램 · Programs', 'NVIDIA Inception'],
];

export function Company() {
  useEffect(() => {
    document.title = '아홀로틀 (Axolotl) — Ondra';
  }, []);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-4xl font-bold tracking-tight mb-2">
        아홀로틀 <span className="text-muted-foreground">Axolotl</span>
      </h1>
      <p className="text-lg mb-1">AI 에이전트에게 일을 맡기는 데스크톱 앱 Ondra를 만들어요.</p>
      <p className="text-lg text-muted-foreground mb-12">
        We build Ondra, a desktop app that lets AI agents do the work for you.
      </p>

      <section className="border-t border-border py-8">
        <h2 className="text-2xl font-semibold mb-3">Ondra</h2>
        <p className="mb-3">
          할 일을 나누고, 맞는 도구를 쓰고, 확인한 결과를 가져오는 AI 작업 공간이에요. 여러 에이전트를 한 대화에서 함께 돌리고, 중요한 결정은 사람이
          내려요. macOS용으로 공개 베타를 내고 있어요.
        </p>
        <p className="text-muted-foreground mb-3">
          An AI workspace that breaks tasks down, uses the right tools and brings back checked results. Many agents work side by
          side from one chat, and the important decisions stay with you. Public beta for macOS.
        </p>
        <p>
          <a className="underline underline-offset-4" href="https://github.com/3x-haust/ondra">GitHub: 3x-haust/ondra</a>
          {' · '}
          <a className="underline underline-offset-4" href="https://github.com/3x-haust/ondra/releases">Releases</a>
        </p>
      </section>

      <section className="border-t border-border py-8">
        <h2 className="text-2xl font-semibold mb-3">
          메타몽 <span className="text-muted-foreground">Metamon</span>
        </h2>
        <p className="mb-3">Ondra 안에서 실시간으로 한국어로 말하는 음성 에이전트예요. 음성 모델을 직접 학습하고 있어요. (개발 중)</p>
        <p className="text-muted-foreground">
          A voice agent inside Ondra that speaks Korean in real time, built on a speech model we train ourselves. In development.
        </p>
      </section>

      <section className="border-t border-border py-8">
        <h2 className="text-2xl font-semibold mb-4">
          회사 정보 <span className="text-muted-foreground">Company</span>
        </h2>
        <dl className="grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-x-4 gap-y-2">
          {facts.map(([k, v]) => (
            <div key={k} className="contents">
              <dt className="text-muted-foreground">{k}</dt>
              <dd className="mb-2 sm:mb-0">{v}</dd>
            </div>
          ))}
          <dt className="text-muted-foreground">연락처 · Contact</dt>
          <dd>
            <a className="underline underline-offset-4" href="mailto:me@3xhaust.dev">me@3xhaust.dev</a>
          </dd>
        </dl>
      </section>
    </div>
  );
}
