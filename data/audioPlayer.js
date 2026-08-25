const GameAudio={
    title:new Audio("res/except it continues.wav"),
    
    bad:new Audio("res/bad.wav"),
    alarm:new Audio("res/alarm.wav"),
    bang:new Audio("res/bang.wav"),
    swish:new Audio("res/swish.wav"),
    slurp:new Audio("res/slurp.wav"),
    glassbreak:new Audio("res/glassbreak.wav"),
    bounce:new Audio("res/bounce.wav"),
    boing:new Audio("res/boing.mp3"),
    
    click:new Audio("res/click.wav"),
    crumble:new Audio("res/crumble.wav"),
    pew:new Audio("res/pew.wav"),
    blitz:new Audio("res/blitz.wav"),
    buttonclick:new Audio("res/buttonclick.wav"),
    hit:new Audio("res/hit.wav"),
    explode:new Audio("res/explode.wav"),
    door:new Audio("res/door.wav"),
    static:new Audio("res/static.wav")
};
let CurrentlyLoopingAudio=[];

// function audioPlayer(audio,volume){
//     this.audio=audio;
//     this.volume=volume;
//     this.audio.volume=this.volume;
//     let _this=this;
//     this.play=function(){
//         if(!Game.muted)
//         this.audio.play();
//     };
//     this.loop=function(){
        
//         this.audio.loop=true;
//         if(!Game.muted)
//         this.audio.play();
//     };
//     this.stop=function(){
//         this.audio.pause();
//         this.audio.loop=false;
//         this.audio.currentTime=0;
//     };
//     this.setVolume=function(volume){
//         _this.volume=volume;
//         _this.audio.volume=_this.volume;
//     }
// }

const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
const musicGainNode = audioCtx.createGain();
const sfxGainNode = audioCtx.createGain();
musicGainNode.gain.value=0.2;
sfxGainNode.gain.value=0.5;
let audioLoads=[];
for(let key in GameAudio){
    
audioLoads.push(fetch(GameAudio[key].src)
  .then(response => response.arrayBuffer())
  .then(data => audioCtx.decodeAudioData(data))
  .then(decoded => {
    GameAudio[key] = decoded;
    }));

}
let gameReadyToRunCheck=false;
let audioLoadedCheck=false;
Promise.all(audioLoads).then(()=>{
    console.log("all audio loaded");
    audioLoadedCheck=true;Game.start();
    // if(gameReadyToRunCheck){Game.start();}
});

// Play sound with pitch shift
function playSound(buffer, pitchFactor = 1.0) {
  
    const source = audioCtx.createBufferSource();
    source.buffer = buffer;
  source.playbackRate.value = pitchFactor; // >1 = higher pitch, <1 = lower pitch
  source.connect(sfxGainNode);
  sfxGainNode.connect(audioCtx.destination);
  source.start();
}

function loopSound(buffer) {
    const source = audioCtx.createBufferSource();
    source.buffer = buffer;
    source.loop=true;
//   source.playbackRate.value = pitchFactor; // >1 = higher pitch, <1 = lower pitch
  source.connect(musicGainNode);
  musicGainNode.connect(audioCtx.destination);
  source.start();
  CurrentlyLoopingAudio.push(source);
}

function stopSound(source){
    source.stop();
}