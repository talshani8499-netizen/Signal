import React from "react";
import { Composition, Folder } from "remotion";
import Video from "./Video";
import Scene1_GreatNoise from "./scenes/Scene1_GreatNoise";
import Scene2_ShotInDark from "./scenes/Scene2_ShotInDark";
import Scene3_BirthOfSignal from "./scenes/Scene3_BirthOfSignal";
import Scene4_Blueprint from "./scenes/Scene4_Blueprint";
import Scene5_CreatorsEdge from "./scenes/Scene5_CreatorsEdge";
import Scene6_LogoReveal from "./scenes/Scene6_LogoReveal";
import { SCENES, TOTAL_DURATION, FPS, WIDTH, HEIGHT } from "./utils/timing";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Full 60-second video */}
      <Composition
        id="SignalDocumentary"
        component={Video}
        durationInFrames={TOTAL_DURATION}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />

      {/* Individual scenes for preview/testing */}
      <Folder name="Scenes">
        <Composition
          id="Scene1_GreatNoise"
          component={Scene1_GreatNoise}
          durationInFrames={SCENES.scene1.duration}
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
        />
        <Composition
          id="Scene2_ShotInDark"
          component={Scene2_ShotInDark}
          durationInFrames={SCENES.scene2.duration}
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
        />
        <Composition
          id="Scene3_BirthOfSignal"
          component={Scene3_BirthOfSignal}
          durationInFrames={SCENES.scene3.duration}
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
        />
        <Composition
          id="Scene4_Blueprint"
          component={Scene4_Blueprint}
          durationInFrames={SCENES.scene4.duration}
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
        />
        <Composition
          id="Scene5_CreatorsEdge"
          component={Scene5_CreatorsEdge}
          durationInFrames={SCENES.scene5.duration}
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
        />
        <Composition
          id="Scene6_LogoReveal"
          component={Scene6_LogoReveal}
          durationInFrames={SCENES.scene6.duration}
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
        />
      </Folder>
    </>
  );
};
