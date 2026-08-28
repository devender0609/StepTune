"use client";

import {Canvas,useFrame} from "@react-three/fiber";
import {Grid,ContactShadows,Environment} from "@react-three/drei";
import {useRef} from "react";
import * as THREE from "three";

type StageProps={time:number;playing:boolean;mirrored:boolean;part:string;routine:number};
type AvatarProps={index:number;time:number;playing:boolean;focus:boolean;color:string;routine:number};

const colors=["#8b5cf6","#ef4770","#14b8a6","#f59e0b","#06b6d4","#ec4899"];
const positions:[number,number,number][]=[[-2.5,0,.45],[2.5,0,.45],[-.9,0,0],[.9,0,0],[-2,0,-1.5],[2,0,-1.5]];
const second:[number,number,number][]=[[-2.8,0,-.8],[2.8,0,-.8],[-1.15,0,.45],[1.15,0,.45],[-1.8,0,-2],[1.8,0,-2]];

function limbGeometry(length:number,radius=.12){return <capsuleGeometry args={[radius,length,8,16]}/>}

function Avatar({index,time,playing,focus,color,routine}:AvatarProps){
 const root=useRef<THREE.Group>(null),hips=useRef<THREE.Group>(null),torso=useRef<THREE.Group>(null),leftArm=useRef<THREE.Group>(null),rightArm=useRef<THREE.Group>(null),leftFore=useRef<THREE.Group>(null),rightFore=useRef<THREE.Group>(null),leftThigh=useRef<THREE.Group>(null),rightThigh=useRef<THREE.Group>(null),leftCalf=useRef<THREE.Group>(null),rightCalf=useRef<THREE.Group>(null);
 useFrame((_,delta)=>{
  if(!root.current||!hips.current||!torso.current||!leftArm.current||!rightArm.current||!leftFore.current||!rightFore.current||!leftThigh.current||!rightThigh.current||!leftCalf.current||!rightCalf.current)return;
  const beat=time*128/60,phase=beat*Math.PI,bar=Math.floor(beat/8)%2,energy=playing?1:0;
  const side=Math.sin(phase),lift=Math.max(0,Math.sin(phase)),alt=index%2?1:-1;
  const target=bar?second[index]:positions[index];
  root.current.position.x=THREE.MathUtils.lerp(root.current.position.x,(focus?target[0]:target[0]*1.02)*(routine?1.05:1),.08);
  root.current.position.z=THREE.MathUtils.lerp(root.current.position.z,target[2],.08);
  root.current.position.y=.03+lift*.14*energy;
  hips.current.rotation.z=side*.12*energy*alt;
  hips.current.rotation.y=Math.sin(beat*Math.PI/4)*.12*energy;
  torso.current.rotation.z=-side*.08*energy*alt;
  const move=Math.floor(beat)%8;
  if(move<2){
   leftArm.current.rotation.z=THREE.MathUtils.lerp(leftArm.current.rotation.z,-.75-side*.3*energy,.18);
   rightArm.current.rotation.z=THREE.MathUtils.lerp(rightArm.current.rotation.z,.75-side*.3*energy,.18);
   leftArm.current.rotation.x=rightArm.current.rotation.x=-.15;
   leftFore.current.rotation.x=rightFore.current.rotation.x=-.65;
  }else if(move<4){
   leftArm.current.rotation.z=THREE.MathUtils.lerp(leftArm.current.rotation.z,-2.25+side*.15,.2);
   rightArm.current.rotation.z=THREE.MathUtils.lerp(rightArm.current.rotation.z,2.25+side*.15,.2);
   leftArm.current.rotation.x=rightArm.current.rotation.x=.15;
   leftFore.current.rotation.x=rightFore.current.rotation.x=-1.05;
  }else if(move<6){
   leftArm.current.rotation.z=THREE.MathUtils.lerp(leftArm.current.rotation.z,-1.2,.2);
   rightArm.current.rotation.z=THREE.MathUtils.lerp(rightArm.current.rotation.z,1.2,.2);
   leftArm.current.rotation.x=rightArm.current.rotation.x=-1.15;
   leftFore.current.rotation.x=rightFore.current.rotation.x=-1.25+Math.abs(side)*.55;
  }else{
   leftArm.current.rotation.z=THREE.MathUtils.lerp(leftArm.current.rotation.z,-.45+side*.6,.18);
   rightArm.current.rotation.z=THREE.MathUtils.lerp(rightArm.current.rotation.z,.45+side*.6,.18);
   leftArm.current.rotation.x=rightArm.current.rotation.x=-.25;
   leftFore.current.rotation.x=rightFore.current.rotation.x=-.45;
   root.current.rotation.y+=delta*1.3*energy*(routine?1.15:1);
  }
  leftThigh.current.rotation.x=side*.42*energy;
  rightThigh.current.rotation.x=-side*.42*energy;
  leftThigh.current.rotation.z=-Math.abs(side)*.08*energy;
  rightThigh.current.rotation.z=Math.abs(side)*.08*energy;
  leftCalf.current.rotation.x=Math.max(0,-side)*.55*energy;
  rightCalf.current.rotation.x=Math.max(0,side)*.55*energy;
 });
 const skin=index%3===0?"#7a4b32":index%3===1?"#b87550":"#8d5639",cloth=focus?color:"#4f485b";
 return <group ref={root} position={positions[index]} scale={focus?1:0.91}>
  <group ref={hips}>
   <mesh position={[0,1.52,0]} castShadow><capsuleGeometry args={[.32,.34,8,16]}/><meshStandardMaterial color={cloth}/></mesh>
   <group ref={torso} position={[0,1.82,0]}>
    <mesh castShadow><capsuleGeometry args={[.43,.62,8,16]}/><meshStandardMaterial color={cloth} roughness={.65}/></mesh>
    <mesh position={[0,.28,.09]}><boxGeometry args={[.48,.14,.05]}/><meshStandardMaterial color={focus?"#f6d365":"#766e80"}/></mesh>
    <group ref={leftArm} position={[-.48,.24,0]} rotation={[0,0,-.55]}><mesh position={[0,-.36,0]} castShadow>{limbGeometry(.55,.13)}<meshStandardMaterial color={cloth}/></mesh><group ref={leftFore} position={[0,-.72,0]}><mesh position={[0,-.3,0]} castShadow>{limbGeometry(.46,.105)}<meshStandardMaterial color={skin}/></mesh><mesh position={[0,-.59,0]}><sphereGeometry args={[.12,14,14]}/><meshStandardMaterial color={skin}/></mesh></group></group>
    <group ref={rightArm} position={[.48,.24,0]} rotation={[0,0,.55]}><mesh position={[0,-.36,0]} castShadow>{limbGeometry(.55,.13)}<meshStandardMaterial color={cloth}/></mesh><group ref={rightFore} position={[0,-.72,0]}><mesh position={[0,-.3,0]} castShadow>{limbGeometry(.46,.105)}<meshStandardMaterial color={skin}/></mesh><mesh position={[0,-.59,0]}><sphereGeometry args={[.12,14,14]}/><meshStandardMaterial color={skin}/></mesh></group></group>
    <mesh position={[0,.72,0]} castShadow><sphereGeometry args={[.3,24,24]}/><meshStandardMaterial color={skin}/></mesh>
    <mesh position={[0,.84,-.06]} scale={[1.04,.72,1.02]}><sphereGeometry args={[.3,20,20,0,Math.PI*2,0,Math.PI/1.7]}/><meshStandardMaterial color={index%2?"#251c1a":"#171316"}/></mesh>
   </group>
   <group ref={leftThigh} position={[-.22,1.35,0]}><mesh position={[0,-.42,0]} castShadow>{limbGeometry(.68,.17)}<meshStandardMaterial color={index%2?"#292532":"#743a61"}/></mesh><group ref={leftCalf} position={[0,-.86,0]}><mesh position={[0,-.36,0]} castShadow>{limbGeometry(.58,.13)}<meshStandardMaterial color={skin}/></mesh><mesh position={[0,-.7,.08]} scale={[1,.55,1.7]} castShadow><sphereGeometry args={[.16,14,14]}/><meshStandardMaterial color="#231f28"/></mesh></group></group>
   <group ref={rightThigh} position={[.22,1.35,0]}><mesh position={[0,-.42,0]} castShadow>{limbGeometry(.68,.17)}<meshStandardMaterial color={index%2?"#292532":"#743a61"}/></mesh><group ref={rightCalf} position={[0,-.86,0]}><mesh position={[0,-.36,0]} castShadow>{limbGeometry(.58,.13)}<meshStandardMaterial color={skin}/></mesh><mesh position={[0,-.7,.08]} scale={[1,.55,1.7]} castShadow><sphereGeometry args={[.16,14,14]}/><meshStandardMaterial color="#231f28"/></mesh></group></group>
  </group>
 </group>
}

export default function DanceStage({time,playing,mirrored,part,routine}:StageProps){
 return <Canvas shadows camera={{position:[0,3.8,8.5],fov:42}} dpr={[1,1.6]} gl={{antialias:true}}>
  <color attach="background" args={["#130f19"]}/><fog attach="fog" args={["#130f19",8,18]}/>
  <ambientLight intensity={1.6}/><directionalLight position={[4,8,5]} intensity={3} castShadow shadow-mapSize={[1024,1024]}/><pointLight position={[-5,4,2]} intensity={28} color="#7857ff"/><pointLight position={[5,3,-1]} intensity={22} color="#ff4d79"/>
  <group scale={[mirrored?-1:1,1,1]}>{colors.map((c,i)=><Avatar key={i} index={i} time={time} playing={playing} focus={part==="Everyone"||part===`Lead ${i+1}`||part===`Family ${String.fromCharCode(63+i)}`} color={c} routine={routine}/>)}</group>
  <Grid args={[14,12]} position={[0,0,0]} cellColor="#554d62" sectionColor="#8e72c7" cellSize={1} sectionSize={4} fadeDistance={15} infiniteGrid/>
  <ContactShadows position={[0,.01,0]} opacity={.55} scale={12} blur={2.5}/><Environment preset="city"/>
 </Canvas>
}
