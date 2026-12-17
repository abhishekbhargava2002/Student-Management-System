"use client";

import { useAppSelector } from "../store/hooks";
import URL from "../components/URL";

export default function HomePage() {
  const title = useAppSelector((state) => state.app.title);

  return (
    <main>
      <h1>{title}</h1>
      <p>Frontend is running.</p>
      <URL />
    </main>
  );
}