"use client";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return <section className="top top-plain"><div className="wrap top-in"><h1>Something went wrong</h1><div className="top-lead"><p>This page did not load properly. Please try again.</p><button type="button" className="btn" onClick={reset}>Try again</button></div></div></section>;
}
