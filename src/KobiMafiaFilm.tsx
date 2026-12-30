import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {ThreeCanvas} from "@remotion/three";
import * as THREE from "three";

const scenes = [
  {title:"JUST A NORMAL STUDENT",sub:"Everyone thinks I'm just a normal student.",bg:"#17243b",kind:"classroom"},
  {title:"ONE SECRET MESSAGE",sub:"But nobody knows what I really do after school.",bg:"#111a2d",kind:"phone"},
  {title:"THE CITY LISTENS",sub:"One message... and the entire city listens.",bg:"#20243c",kind:"hallway"},
  {title:"THE BOSS",sub:"They call me the Boss. I never asked them to.",bg:"#090d18",kind:"meeting"},
  {title:"BACK TO HOMEWORK",sub:"Now, back to homework. Nobody can suspect a thing.",bg:"#1b2b43",kind:"desk"},
  {title:"SOMETHING IS WRONG",sub:"Wait... why is my teacher looking at me?",bg:"#28344a",kind:"teacher"},
  {title:"STILL IN CHARGE",sub:"I may be a student here... but I'm still in charge.",bg:"#101521",kind:"reveal"},
  {title:"CLASS DISMISSED",sub:"Class dismissed. The Boss has business to handle.",bg:"#080b12",kind:"final"}
];
const sceneAt=(f:number)=>Math.min(7,Math.floor(f/225));
const Kobi:React.FC<{frame:number;boss:boolean}> = ({frame,boss}) => {
 const bob=Math.sin(frame/12)*10;
 return <group position={[0,bob,0]}>
  <mesh position={[0,-1.35,0]}><boxGeometry args={[1.65,1.7,.65]}/><meshStandardMaterial color={boss?"#171d32":"#2457a6"}/></mesh>
  <mesh position={[0,.05,.02]}><sphereGeometry args={[.82,32,32]}/><meshStandardMaterial color="#f5f5f2"/></mesh>
  <mesh position={[-.28,.12,.74]}><sphereGeometry args={[.055,12,12]}/><meshBasicMaterial color="#17243b"/></mesh>
  <mesh position={[.28,.12,.74]}><sphereGeometry args={[.055,12,12]}/><meshBasicMaterial color="#17243b"/></mesh>
  {boss && <mesh position={[0,.83,.02]}><boxGeometry args={[1.25,.12,.8]}/><meshStandardMaterial color="#111827"/></mesh>}
 </group>;
};
export const KobiMafiaFilm:React.FC=()=>{
 const frame=useCurrentFrame(); const index=sceneAt(frame); const scene=scenes[index]; const local=frame-index*225;
 const fade=interpolate(local,[0,18,207,225],[0,1,1,0],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});
 return <AbsoluteFill style={{background:scene.bg,color:"white",fontFamily:"Arial, sans-serif",overflow:"hidden"}}>
  <ThreeCanvas width={1920} height={1080} camera={{position:[0,0,7],fov:45}}>
   <ambientLight intensity={1.4}/><directionalLight position={[4,5,6]} intensity={2}/>
   <Kobi frame={frame} boss={index===3||index===6||index===7}/>
   <mesh position={[-3,-1.7,-2]}><boxGeometry args={[2,.25,.4]}/><meshStandardMaterial color="#53657d"/></mesh>
   <mesh position={[3,-1.7,-2]}><boxGeometry args={[2,.25,.4]}/><meshStandardMaterial color="#53657d"/></mesh>
  </ThreeCanvas>
  <AbsoluteFill style={{justifyContent:"flex-end",alignItems:"center",paddingBottom:105,opacity:fade,background:"linear-gradient(transparent 45%,rgba(0,0,0,.72))"}}>
   <div style={{fontSize:64,fontWeight:900,letterSpacing:4,textAlign:"center",textShadow:"0 5px 18px #000"}}>{scene.title}</div>
   <div style={{fontSize:32,marginTop:24,color:"#d9e3f2",textAlign:"center"}}>{scene.sub}</div>
  </AbsoluteFill>
  <div style={{position:"absolute",top:45,left:55,fontSize:22,letterSpacing:3,color:"#a9b9d2"}}>KOBI • DOUBLE LIFE</div>
 </AbsoluteFill>;
};
