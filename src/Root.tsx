import React from "react";
import { Composition } from "remotion";
import { EpisodeOne } from "./Video";

export const RemotionRoot: React.FC = () => (
  <Composition
    id="DeusAindaNaoDesistiuDeVoce"
    component={EpisodeOne}
    durationInFrames={900}
    fps={30}
    width={1080}
    height={1920}
  />
);