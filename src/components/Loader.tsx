import React from "react";

const Loader = () => {
  return (
    <div
      className="flex min-h-[240px] justify-center items-center"
      role="status"
      aria-label="Loading"
    >
      <div className="glass-pill px-5 py-3 rounded-full flex items-center gap-2">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="h-2.5 w-2.5 rounded-full animate-bounce"
            style={{
              background:
                "linear-gradient(135deg, var(--accent), var(--accent-2))",
              animationDelay: `${i * 0.12}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default Loader;
