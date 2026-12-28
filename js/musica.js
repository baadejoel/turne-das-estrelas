/* Música original gerada pelo aparelho */
const MEL_A=[[69,0,72,0,74,0,72,0],[69,0,0,72,0,69,67,0],[67,0,72,0,76,0,74,0],[74,0,71,0,67,0,0,0],[69,0,72,0,74,0,76,0],[77,0,76,0,72,0,69,0],[72,0,74,0,76,0,79,0],[74,0,0,74,76,0,74,0]],
MEL_B=[[81,0,81,79,0,76,77,0],[77,0,76,0,72,0,74,0],[79,0,79,76,0,74,72,0],[74,0,76,0,74,0,71,0],[81,0,81,79,0,76,77,0],[77,0,79,0,81,0,84,0],[83,0,79,0,76,0,79,0],[81,0,0,0,0,0,0,0]];
const CA=[57,53,48,55],CB=[53,53,48,55,57,53,52,57],SONG=[...Array(2).fill(null),...MEL_A,...MEL_B,...MEL_A.slice(4),...MEL_B];
const chord=b=>{const i=b-2;if(i<0)return 57;if(i<8)return CA[i%4];if(i<16)return CB[i-8];if(i<20)return CA[i%4];return CB[i-20]};
const minor=[57,52];let ac,master,nz;
const hz=m=>440*2**((m-69)/12);
function audio(){try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}if(!ac){ac=new(window.AudioContext||webkitAudioContext)();master=ac.createGain();const cp=ac.createDynamicsCompressor();master.connect(cp);cp.connect(ac.destination);nz=ac.createBuffer(1,ac.sampleRate*.4,ac.sampleRate);const d=nz.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}master.gain.value=S.vol/100*.9;return ac.resume()}
function tone(t,m,d,type,g,cut,det=0){const o=ac.createOscillator(),v=ac.createGain(),f=ac.createBiquadFilter();o.type=type;o.frequency.value=hz(m);o.detune.value=det;f.type='lowpass';f.frequency.setValueAtTime(cut,t);f.frequency.exponentialRampToValueAtTime(cut*.45,t+d);v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(g,t+.012);v.gain.setValueAtTime(g*.8,t+d*.6);v.gain.linearRampToValueAtTime(0,t+d);o.connect(f);f.connect(v);v.connect(master);o.start(t);o.stop(t+d+.02)}
function noise(t,d,g,fr,q){const b=ac.createBufferSource(),f=ac.createBiquadFilter(),v=ac.createGain();b.buffer=nz;f.type=q;f.frequency.value=fr;v.gain.setValueAtTime(g,t);v.gain.exponentialRampToValueAtTime(.001,t+d);b.connect(f);f.connect(v);v.connect(master);b.start(t);b.stop(t+d)}
function kick(t){const o=ac.createOscillator(),v=ac.createGain();o.frequency.setValueAtTime(150,t);o.frequency.exponentialRampToValueAtTime(42,t+.12);v.gain.setValueAtTime(.8,t);v.gain.exponentialRampToValueAtTime(.001,t+.26);o.connect(v);v.connect(master);o.start(t);o.stop(t+.28)}
function step(n,t,e){const b=n>>3,s=n%8,ch=chord(b),bar=SONG[b],cho=b>=10&&b<18||b>=22;
if(b<2){if(s%2==0){noise(t,.05,.25,6000,'highpass');if(b==1)kick(t)}}else{if(s%4==0||(cho&&s==3))kick(t);if(s%4==2)noise(t,.16,.4,1700,'bandpass');noise(t,s%2?.03:.05,s%2?.14:.09,8000,'highpass');
tone(t,ch-12+(s==7?12:0),e*.85,'triangle',.34,900)}
const tr=minor.includes(ch)?[0,3,7]:[0,4,7];if(s==0||(cho&&s==3)||(cho&&s==6))tr.forEach(k=>tone(t,ch+12+k,e*(cho?2.2:7),'sawtooth',.035,cho?2600:1300,k));
if(b>=2&&!cho)tone(t,ch+24+tr[s%3],e*.5,'square',.018,3000);
const m=bar&&bar[s];if(m){let l=1;while(s+l<8&&!bar[s+l])l++;const d=e*Math.min(l,3)*.92;tone(t,m,d,'sawtooth',.085,3400,-7);tone(t,m,d,'square',.05,2600,7);if(cho)tone(t,m-12,d,'triangle',.08,2000)}}
