const ICONS = [
  { icon: "🩺", x: "8%",  y: "15%", delay: "0s",    dur: "7s",  size: "1.6rem" },
  { icon: "💊", x: "82%", y: "10%", delay: "1.2s",  dur: "9s",  size: "1.3rem" },
  { icon: "🫀", x: "70%", y: "60%", delay: "0.4s",  dur: "8s",  size: "1.5rem" },
  { icon: "🧬", x: "15%", y: "70%", delay: "2s",    dur: "10s", size: "1.2rem" },
  { icon: "⚕️", x: "50%", y: "20%", delay: "0.8s",  dur: "11s", size: "1.1rem" },
  { icon: "🩻", x: "90%", y: "40%", delay: "3s",    dur: "8.5s",size: "1.4rem" },
  { icon: "🏥", x: "35%", y: "80%", delay: "1.6s",  dur: "9.5s",size: "1.0rem" },
];

export function FloatingIcons() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
      {ICONS.map(({ icon, x, y, delay, dur, size }, i) => (
        <span
          key={i}
          style={{
            position: "absolute",
            left: x,
            top: y,
            fontSize: size,
            opacity: 0.12,
            animation: `iconDrift ${dur} ease-in-out ${delay} infinite alternate`,
            filter: "grayscale(30%)",
            userSelect: "none",
          }}
        >
          {icon}
        </span>
      ))}
    </div>
  );
}
