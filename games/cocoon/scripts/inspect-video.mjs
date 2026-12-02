// 僅研究用：隔離Edge擷取公開影片畫面至ignored outputs，不發布來源影像。
import fs from 'node:fs/promises';
import path from 'node:path';
import {createRequire} from 'node:module';
const require=createRequire(process.env.PLAYWRIGHT_REQUIRE_FROM),{chromium}=require('playwright'),sharp=require('sharp');
const output=path.resolve('outputs/cocoon/research-video');await fs.mkdir(output,{recursive:true});
const browser=await chromium.launch({headless:true,channel:'msedge'}),context=await browser.newContext({viewport:{width:1280,height:720}}),p=await context.newPage();
const starts=[0,70,212,286,380,523,614,691,809,882,985],ends=[70,212,286,380,523,614,691,809,882,985,1137];
const selected=process.argv.slice(2).map(Number),indices=selected.length?selected:starts.map((_,i)=>i);
try{
 await p.goto('https://www.youtube.com/watch?v=vQGY-BdulXY',{timeout:40000,waitUntil:'domcontentloaded'});
 await p.waitForFunction(()=>document.querySelector('video')?.duration>1100,{timeout:40000});
 await p.waitForFunction(()=>typeof document.getElementById('movie_player')?.seekTo==='function');
 await p.evaluate(()=>{const player=document.getElementById('movie_player');player.mute();player.playVideo();});
 const report=[];
 for(const i of indices){const frames=[],times=[];for(let j=0;j<9;j++){
  const time=Math.round(starts[i]+4+(ends[i]-starts[i]-8)*j/8);await p.evaluate(t=>{const player=document.getElementById('movie_player');player.seekTo(t,true);player.playVideo();},time);
  try{await p.waitForFunction(t=>{const v=document.querySelector('video');return v.currentTime>=t&&!v.seeking&&v.readyState>=2;},time,{timeout:20000});}catch(e){console.log(JSON.stringify(await p.locator('video').evaluate(v=>({currentTime:v.currentTime,duration:v.duration,readyState:v.readyState,networkState:v.networkState,error:v.error?.message,paused:v.paused}))));await p.screenshot({path:path.join(output,'playback-failure.png')});throw e;}
  await p.locator('video').evaluate(v=>v.pause());
  const buffer=await p.locator('video').screenshot();frames.push(await sharp(buffer).resize(400,225).toBuffer());times.push(time);
 }
 const name=`a${String(i+1).padStart(2,'0')}-keyframes.png`;await sharp({create:{width:1200,height:675,channels:3,background:'#101010'}}).composite(frames.map((input,j)=>({input,left:(j%3)*400,top:Math.floor(j/3)*225}))).png().toFile(path.join(output,name));
 report.push({ancestor:`a${String(i+1).padStart(2,'0')}`,file:name,times,scope:'9 selected keyframes, row-major; not continuous frame-by-frame verification'});console.log(JSON.stringify(report.at(-1)));
 }
 await fs.writeFile(path.join(output,'manifest-'+indices.join('-')+'.json'),JSON.stringify({url:p.url(),date:'2026-12-02',report},null,2));
}finally{await browser.close();}
