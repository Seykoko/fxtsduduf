import React from "react";
import {Composition} from "remotion";
import {KobiMafiaFilm} from "./KobiMafiaFilm";
export const RemotionRoot: React.FC = () => <Composition id="KobiMafiaFilm" component={KobiMafiaFilm} durationInFrames={1800} fps={30} width={1920} height={1080}/>;
