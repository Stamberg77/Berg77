import React from "react";
import { Audio, staticFile } from "remotion";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

const captions = [
  { from: 0, to: 105, text: "TALVEZ VOCÊ ESTEJA CANSADO." },
  { from: 105, to: 210, text: "Talvez pense que foi longe demais." },
  { from: 210, to: 315, text: "Que suas falhas definiram o seu futuro." },
  { from: 315, to: 420, text: "Mas escute: Deus ainda não desistiu de você." },
  { from: 420, to: 525, text: "A graça de Cristo continua chamando." },
  { from: 525, to: 630, text: "Levante-se. Volte para os braços do Pai." },
  { from: 630, to: 750, text: "A sua história não terminou." },
];

const Caption: React.FC<{ text: string; start: number }> = ({ text, start }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [start, start + 8, start + 92, start + 105], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const y = interpolate(frame, [start, start + 12], [28, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", bottom: 360, width: "84%", left: "8%", textAlign: "center", opacity, transform: `translateY(${y}px)`, color: "#fff", fontFamily: "Arial, sans-serif", fontSize: 48, fontWeight: 800, lineHeight: 1.2, letterSpacing: 1, textShadow: "0 5px 24px rgba(0,0,0,.85)" }}>
      {text.split(" ").map((word, i) => {
        const emphasis = ["DEUS", "GRAÇA", "LEVANTE-SE", "TERMINOU"].includes(word.replace(/[.,:]/g, "").toUpperCase());
        return <span key={i} style={{ color: emphasis ? "#D7D7D7" : "#FFFFFF", marginRight: 12 }}>{word}</span>;
      })}
    </div>
  );
};

export const EpisodeOne: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pulse = 1 + Math.sin(frame / 24) * 0.012;
  const titleOpacity = interpolate(frame, [730, 770, 890], [0, 1, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const titleY = interpolate(frame, [730, 780], [60, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const vignette = "radial-gradient(ellipse at 50% 42%, rgba(80,80,80,.18) 0%, rgba(0,0,0,.15) 38%, rgba(0,0,0,.94) 100%)";

  return (
    <AbsoluteFill style={{ backgroundColor: "#08090B", overflow: "hidden" }}>
      <Audio src={staticFile("narration.mp3")} volume={1} />
      <Audio src={staticFile("ambience.wav")} volume={0.12} />
      <AbsoluteFill style={{ background: "linear-gradient(155deg, #202226 0%, #101114 42%, #030405 100%)", transform: `scale(${pulse})` }} />
      <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 22%, rgba(210,210,210,.16), transparent 34%)" }} />
      <AbsoluteFill style={{ background: vignette }} />
      <div style={{ position: "absolute", top: 170, left: 0, width: "100%", textAlign: "center", color: "#AEB0B4", fontSize: 24, fontWeight: 700, letterSpacing: 12, fontFamily: "Arial, sans-serif" }}>SÉRIE DE MENSAGENS</div>
      <div style={{ position: "absolute", top: 260, left: "10%", width: "80%", height: 2, background: "linear-gradient(90deg, transparent, #AEB0B4, transparent)", opacity: .6 }} />
      {captions.map((caption) => frame >= caption.from && frame < caption.to ? <Caption key={caption.from} text={caption.text} start={caption.from} /> : null)}
      <div style={{ position: "absolute", top: 790, left: "8%", width: "84%", textAlign: "center", opacity: titleOpacity, transform: `translateY(${titleY}px)` }}>
        <div style={{ color: "#F4F4F4", fontFamily: "Arial, sans-serif", fontSize: 76, lineHeight: 1.05, fontWeight: 900, letterSpacing: -2 }}>DEUS AINDA<br />NÃO DESISTIU<br />DE VOCÊ</div>
        <div style={{ width: 120, height: 3, background: "#BFC1C5", margin: "42px auto 30px" }} />
        <div style={{ color: "#BFC1C5", fontSize: 30, letterSpacing: 8, fontWeight: 700, fontFamily: "Arial, sans-serif" }}>UILLIAN SILVA</div>
      </div>
      <div style={{ position: "absolute", bottom: 145, width: "100%", textAlign: "center", color: "#A8A9AC", fontFamily: "Arial, sans-serif", fontSize: 25, letterSpacing: 10, fontWeight: 800, opacity: interpolate(frame, [790, 830], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>US</div>
      <div style={{ position: "absolute", bottom: 90, left: "12%", width: "76%", height: 1, background: "linear-gradient(90deg, transparent, #777, transparent)" }} />
    </AbsoluteFill>
  );
};