"use client";

import { useAppSelector } from "../store/hooks";

export default function HomePage() {
  const title = useAppSelector((state) => state.app.title);

  return (
    <main>
      <h1>{title}</h1>
      <p>Frontend is running.</p>
      <div>
        <div className="bg-gray-100 p-4 rounded shadow-md">
          <h1>Welcome to the Student Management System</h1>
          <p>This is a simple application to manage student records, including adding, updating, and deleting student information.</p>
        </div>
      </div>
    </main>
  );
}
