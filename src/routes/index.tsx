import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Link2, Play, ShieldCheck } from "lucide-react";
import { useState, type FormEvent } from "react";

import { parseYouTubeId, youTubeEmbedUrl } from "@/lib/youtube";

const TITLE = "YouTube プレーヤー | URLを貼るだけで再生";
const DESCRIPTION =
  "YouTubeの動画URLを貼るだけで、その場で再生できるシンプルな埋め込みプレーヤー。youtu.be・Shorts・動画IDにも対応。";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function LogoMark() {
  return (
    <span className="flex h-6 w-8 shrink-0 items-center justify-center rounded-lg bg-primary shadow-glow">
      <Play className="h-3 w-3 fill-primary-foreground text-primary-foreground" />
    </span>
  );
}

function Index() {
  const [value, setValue] = useState("");
  const [videoId, setVideoId] = useState<string | null>(null);
  const [error, setError] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const id = parseYouTubeId(value);
    setError(id === null);
    if (id !== null) setVideoId(id);
  }

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <header className="border-b border-border bg-card">
        <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-5 sm:px-8">
          <div className="flex min-w-0 items-center gap-2.5">
            <LogoMark />
            <span className="truncate text-base font-bold tracking-tight">YouTube</span>
            <span className="truncate text-[11px] font-medium text-muted-foreground">
              プレーヤー
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-2 text-xs text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            URLを貼るだけ
          </div>
        </div>
      </header>

      <main className="flex-1 px-5 pb-12 pt-10 sm:px-8 sm:pt-14">
        <section className="mx-auto max-w-xl text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-[10px] font-semibold tracking-[0.18em] text-muted-foreground">
            <Play className="h-2.5 w-2.5 fill-primary text-primary" />
            YOUTUBE VIDEO PLAYER
          </p>
          <h1 className="mt-7 text-5xl font-bold leading-[1.1] tracking-tight sm:text-6xl">
            YouTube
            <span className="mt-1 block font-black text-primary">プレーヤー</span>
          </h1>
          <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
            動画URLを貼って、ここで再生。シンプルな埋め込みプレーヤーです。
          </p>

          <form onSubmit={handleSubmit} className="mt-9 text-left" noValidate>
            <label htmlFor="video-url" className="mb-2 block text-xs font-bold">
              YouTubeの動画URL
            </label>
            <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 rounded-2xl border border-border bg-card py-1.5 pl-4 pr-1.5 transition-shadow focus-within:ring-3 focus-within:ring-ring/25">
              <Link2 className="h-4 w-4 shrink-0 text-muted-foreground" />
              <input
                id="video-url"
                type="text"
                inputMode="url"
                autoComplete="off"
                value={value}
                onChange={(event) => {
                  setValue(event.target.value);
                  setError(false);
                }}
                placeholder="https://www.youtube.com/watch?v=..."
                aria-invalid={error}
                aria-describedby="video-url-hint"
                className="min-w-0 bg-transparent py-2 text-sm outline-hidden placeholder:text-muted-foreground/70"
              />
              <button
                type="submit"
                className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-primary-soft px-3.5 py-2.5 text-xs font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                表示する
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
            <p
              id="video-url-hint"
              role={error ? "alert" : undefined}
              className={`mt-2.5 px-1 text-[11px] ${error ? "font-medium text-destructive" : "text-muted-foreground"}`}
            >
              {error
                ? "YouTubeの動画URLまたは動画IDを入力してください。"
                : "youtu.be • Shorts • YouTube動画IDにも対応"}
            </p>
          </form>
        </section>

        <section className="mx-auto mt-7 max-w-3xl">
          <div className="relative aspect-video overflow-hidden rounded-2xl bg-stage text-stage-foreground shadow-stage">
            {videoId ? (
              <iframe
                key={videoId}
                src={youTubeEmbedUrl(videoId)}
                title="YouTube動画プレーヤー"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
                className="absolute inset-0 h-full w-full border-0"
              />
            ) : (
              <>
                <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary shadow-glow sm:h-14 sm:w-14">
                    <Play className="h-4 w-4 fill-primary-foreground text-primary-foreground sm:h-5 sm:w-5" />
                  </span>
                  <p className="mt-4 text-sm font-bold sm:mt-5">動画リンクを貼り付けてください</p>
                  <p className="mt-2 text-[11px] text-stage-foreground/60">
                    ここにYouTubeプレーヤーが表示されます
                  </p>
                </div>
                <div className="absolute inset-x-4 bottom-3 flex justify-between text-[8px] font-medium tracking-[0.18em] text-stage-foreground/40">
                  <span>YOUR VIDEO, YOUR MOMENT.</span>
                  <span>16:9 PLAYER</span>
                </div>
              </>
            )}
          </div>

          <div className="mt-4 grid grid-cols-[auto_minmax(0,1fr)] gap-4 rounded-2xl border border-border bg-card p-5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-muted">
              <ShieldCheck className="h-4 w-4 text-muted-foreground" />
            </span>
            <div className="min-w-0">
              <h2 className="text-xs font-bold">動画の保存について</h2>
              <p className="mt-1.5 text-[11px] leading-relaxed text-muted-foreground">
                このページは公式プレーヤーを使って再生します。動画ファイルを抜き出す機能はありません。オフライン保存や投稿動画のダウンロードには、YouTubeが提供する公式機能をご利用ください。
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="px-5 pb-8 sm:px-8">
        <div className="mx-auto flex max-w-3xl flex-col gap-2 border-t border-border pt-6 text-[10px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span>YouTubeプレーヤー · 埋め込み動画プレーヤー</span>
          <span>Not affiliated with YouTube or Google.</span>
        </div>
      </footer>
    </div>
  );
}
