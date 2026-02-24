// State.tsx
"use client"; // required if using hooks in Next.js app directory
import { useState } from "react";

export default function State() {
  const [count, setCount] = useState(0);

  return (
    <div className="mt-4 text-black">
      <p>Count: {count}</p>
      <button
        onClick={() => setCount(count + 1)}
        className="bg-[#00D4AA] px-4 py-2 rounded text-black mt-2"
      >
        Increment
      </button>
    </div>
  );
}
