
import { useState, useEffect } from "react";
import { ChevronDown, ArrowUpRight, Check } from "lucide-react";

const balloonColors = [
  "#FF8A45",
  "#F3F0E9",
  "#E879A5",
  "#F5C65D",
  "#8C9EFF",
  "#A8D5BA",
  "#FF8A45",
  "#E879A5",
  "#F5C65D",
  "#F3F0E9",
];

export default function ComponentPlayground() {
  const [buttonClicked, setButtonClicked] = useState(false);
  const [isEnabled, setIsEnabled] = useState(true);
  const [isExpanded, setIsExpanded] = useState(false);

  const [balloons, setBalloons] = useState([]);
  const [poppedCount, setPoppedCount] = useState(0);
  const [roundActive, setRoundActive] = useState(false);
  const [showHurray, setShowHurray] = useState(false);

  function handleCelebrate() {
    const newBalloons = Array.from({ length: 20 }, (_, index) => ({
      id: `${Date.now()}-${index}`,
      color: balloonColors[index % balloonColors.length],
      left: ((index * 37) % 92) + 2,
      delay: (index % 5) * 0.2,
      duration: 6 + (index % 6) * 0.65,
      size: 34 + (index % 4) * 7,
      drift: index % 2 === 0 ? "35px" : "-35px",
      popped: false,
    }));

    setBalloons(newBalloons);
    setPoppedCount(0);
    setShowHurray(false);
    setRoundActive(true);
    setButtonClicked(true);
  }

  function popBalloon(id) {
    const balloon = balloons.find((item) => item.id === id);

    if (!balloon || balloon.popped) return;

    setPoppedCount((prev) => prev + 1);

    setBalloons((prev) =>
      prev.map((item) => (item.id === id ? { ...item, popped: true } : item)),
    );
  }

  function removeBalloon(id) {
    setBalloons((prev) => prev.filter((balloon) => balloon.id !== id));
  }

  useEffect(() => {
    if (roundActive && balloons.length === 0) {
      setRoundActive(false);
      setShowHurray(true);
    }
  }, [roundActive, balloons.length]);

  useEffect(() => {
    if (!showHurray) return;

    const timer = setTimeout(() => {
      setShowHurray(false);
    }, 5000);

    return () => clearTimeout(timer);
  }, [showHurray]);

  return (
    <section className="mx-auto mt-16 max-w-7xl px-6 md:px-10 lg:px-16">
      {balloons.length > 0 && (
        <div
          className="pointer-events-none fixed inset-0 z-100 overflow-hidden"
          role="group"
          aria-label="Balloon celebration"
        >
          {/* Live score */}
          <div className="celebration-score" aria-live="polite">
            <span>🎈 POPPED</span>
            <strong>{poppedCount} / 20</strong>
          </div>

          {balloons.map((balloon) => (
            <button
              key={balloon.id}
              type="button"
              aria-label="Pop balloon"
              disabled={balloon.popped}
              onClick={() => popBalloon(balloon.id)}
              onAnimationEnd={(event) => {
                if (event.animationName === "balloon-fall") {
                  removeBalloon(balloon.id);
                }
              }}
              className="celebration-balloon pointer-events-auto"
              style={{
                left: `${balloon.left}%`,
                animationDuration: `${balloon.duration}s`,
                animationDelay: `${balloon.delay}s`,
                "--balloon-drift": balloon.drift,
              }}
            >
              <span
                className={`balloon-visual ${
                  balloon.popped ? "is-popped" : ""
                }`}
                onAnimationEnd={(event) => {
                  if (event.animationName === "balloon-pop") {
                    removeBalloon(balloon.id);
                  }
                }}
              >
                <span
                  className="balloon-body"
                  style={{
                    backgroundColor: balloon.color,
                    width: `${balloon.size}px`,
                    height: `${balloon.size * 1.2}px`,
                  }}
                />

                <span className="balloon-knot" />
                <span className="balloon-string" />

                {balloon.popped && (
                  <>
                    <span className="balloon-pop-label">POP!</span>
                    <span className="balloon-particle particle-1" />
                    <span className="balloon-particle particle-2" />
                    <span className="balloon-particle particle-3" />
                    <span className="balloon-particle particle-4" />
                    <span className="balloon-particle particle-5" />
                    <span className="balloon-particle particle-6" />
                    <span className="balloon-particle particle-7" />
                    <span className="balloon-particle particle-8" />
                  </>
                )}
              </span>
            </button>
          ))}
        </div>
      )}

      {showHurray && (
        <div className="hurray-overlay" role="status" aria-live="polite">
          <div className="hurray-content">
            <span className="hurray-emoji">🎉</span>

            <p className="hurray-title">HURRAY!</p>

            <p className="hurray-score">{poppedCount} / 20 BALLOONS POPPED</p>

            <p className="hurray-message">
              You made this little corner happier.
            </p>
          </div>
        </div>
      )}

      {/* Playground introduction */}
      <div className="mb-10">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-accent">
          Interactive playground
        </p>

        <h3 className="font-heading text-2xl font-bold sm:text-3xl">
          A LITTLE PLAYGROUND.
        </h3>

        <p className="mt-3 max-w-lg text-sm leading-7 text-(--text-muted)">
          A few small interactions that bring interfaces to life. Go ahead, try
          them out.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {/* Interactive button */}
        <div className="rounded-lg border border-current/10 p-6 sm:p-8">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-widest text-accent">
                Button
              </p>

              <h4 className="mt-2 font-heading text-lg font-semibold">
                Interactive button
              </h4>
            </div>

            <ArrowUpRight className="text-(--text-muted)" size={20} />
          </div>

          <div className="flex min-h-32 flex-col items-center justify-center gap-4 rounded-md bg-current/3 p-5">
            <button
              type="button"
              onClick={handleCelebrate}
              className="inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#101010] transition-all hover:scale-105 hover:bg-white active:scale-95"
            >
              {buttonClicked ? (
                <>
                  <Check size={16} />
                  Celebrate again
                </>
              ) : (
                "Click me"
              )}
            </button>

            <p className="text-center text-xs text-(--text-muted)">
              {buttonClicked
                ? "Pop the balloons before they disappear!"
                : "Click for a little surprise."}
            </p>
          </div>
        </div>

        {/* Toggle switch */}
        <div className="rounded-lg border border-current/10 p-6 sm:p-8">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-widest text-accent">
                Toggle
              </p>

              <h4 className="mt-2 font-heading text-lg font-semibold">
                Toggle switch
              </h4>
            </div>

            <ArrowUpRight className="text-(--text-muted)" size={20} />
          </div>

          <div className="flex min-h-32 items-center justify-between rounded-md bg-current/3 p-5">
            <div>
              <p className="font-semibold">Notifications</p>
              <p className="mt-1 text-xs text-(--text-muted)">
                {isEnabled
                  ? "Notifications are enabled"
                  : "Notifications are disabled"}
              </p>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={isEnabled}
              aria-label="Toggle notifications"
              onClick={() => setIsEnabled((prev) => !prev)}
              className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${
                isEnabled ? "bg-accent" : "bg-current/20"
              }`}
            >
              <span
                className={`absolute left-1 top-1 h-5 w-5 rounded-full shadow transition-transform ${
                  isEnabled
                    ? "translate-x-5 bg-dark-bg"
                    : "translate-x-0 bg-white"
                }`}
              />
            </button>
          </div>
        </div>

        {/* Accordion */}
        <div className="rounded-lg border border-current/10 p-6 sm:col-span-2 sm:p-8">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-widest text-accent">
                Accordion
              </p>

              <h4 className="mt-2 font-heading text-lg font-semibold">
                Expandable content
              </h4>
            </div>

            <ArrowUpRight className="text-(--text-muted)" size={20} />
          </div>

          <div className="rounded-md bg-current/3 p-5">
            <button
              type="button"
              aria-expanded={isExpanded}
              onClick={() => setIsExpanded((prev) => !prev)}
              className="flex w-full items-center justify-between gap-4 text-left"
            >
              <span className="font-semibold">
                How do interactive components work?
              </span>

              <ChevronDown
                size={20}
                className={`shrink-0 text-accent transition-transform ${
                  isExpanded ? "rotate-180" : ""
                }`}
              />
            </button>

            {isExpanded && (
              <p className="mt-4 max-w-2xl text-sm leading-7 text-(--text-muted)">
                Interactive components respond to user actions. React state
                helps manage those changes and keeps the interface in sync with
                what the user does.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
