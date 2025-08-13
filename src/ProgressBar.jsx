import React from "react";

export default function ProgressBar({ val }) {
  return (
    <div className="h-[40px] mb-10 w-[60vw] rounded-full border-4 border-black overflow-hidden">
      <div
        className={`bg-linear-to-r from-green-700 to-green-500 h-[32px] p-1 rounded-full transition-all duration-2000`}
        style={{ width: `${val || 0}% ` }}
      >
        {val}%
      </div>
    </div>
  );
}
