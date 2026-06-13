export function HeroCanvas() {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Base radial vignette */}
      <div className="absolute inset-0 bg-[#0D0C0A]" />

      {/* Aurora blob 1 — teal/cyan */}
      <div
        className="hero-blob"
        style={{
          width: "70vw",
          height: "70vw",
          top: "-20%",
          right: "-10%",
          background:
            "radial-gradient(ellipse at center, rgba(44,160,140,0.18) 0%, rgba(44,160,140,0.06) 40%, transparent 70%)",
          animationName: "blob1",
          animationDuration: "18s",
        }}
      />

      {/* Aurora blob 2 — slate blue */}
      <div
        className="hero-blob"
        style={{
          width: "65vw",
          height: "65vw",
          bottom: "-15%",
          left: "-5%",
          background:
            "radial-gradient(ellipse at center, rgba(74,112,160,0.22) 0%, rgba(74,112,160,0.07) 40%, transparent 70%)",
          animationName: "blob2",
          animationDuration: "22s",
        }}
      />

      {/* Aurora blob 3 — purple accent */}
      <div
        className="hero-blob"
        style={{
          width: "50vw",
          height: "50vw",
          top: "30%",
          left: "35%",
          background:
            "radial-gradient(ellipse at center, rgba(126,95,170,0.13) 0%, rgba(126,95,170,0.04) 40%, transparent 70%)",
          animationName: "blob3",
          animationDuration: "26s",
        }}
      />

      {/* Aurora blob 4 — warm amber */}
      <div
        className="hero-blob"
        style={{
          width: "40vw",
          height: "40vw",
          top: "55%",
          right: "15%",
          background:
            "radial-gradient(ellipse at center, rgba(200,140,60,0.10) 0%, rgba(200,140,60,0.03) 40%, transparent 70%)",
          animationName: "blob4",
          animationDuration: "20s",
        }}
      />

      {/* Fine grid overlay */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.032) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.032) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      {/* Bottom fade-out */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0D0C0A] to-transparent" />
    </div>
  );
}
