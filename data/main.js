
var Game = {
    GameCreator : "Darren Xu",
    WIDTH : 960,
    HEIGHT : 720,
    gameSpeed : 16,
    muted:false,
    mx : 0,
    my : 0,
    offsetX:0,
    offsetY:0,
    scale:3,
    easyCount:0,
    running:false,
    handler : null,
    minimap : null,
    minimapOn : false,
    GUIOn : false,
    loadedLevels:[],
    bgm:null,
    endings:[false,false,false,false],
    menu:false,
    stats:{
        stage1:{
            best:0,
            cur:0,
            max:34
        },
        stage2:{
            best:0,
            cur:0,
            max:29
        }
    },
    camera:{
        x:0,
        y:0,
        spd:640,
        interpolateSpd:8,
        free:false,
        interpolate:true,
        tracking:null
    },
    mouse:{
        x:0,y:0
    },
    gameInterval : setInterval(function(){
    
    },6942),
    canvas : [],
    ctx:[],

    start : function() {
        let layers=5;
        
        let container=document.getElementById("canvascontainer");
        for(let i=0;i<layers;i++){
            let canvas=document.createElement("canvas");
            canvas.width = this.WIDTH;
            canvas.height = this.HEIGHT;
            canvas.style.zIndex = i;
            if(i>0)canvas.style.pointerEvents="none";
            canvas.style.cursor="none";

            
            this.canvas.push(canvas);
            let ctx = canvas.getContext("2d");
            ctx.imageSmoothingEnabled = false;
            this.ctx.push(ctx);


            container.insertBefore(canvas,container.children[0]);
        
        }
        
        run();
    },
}
const mainCtx=0;
const lightingCtx=1;
const finalCtx=2;
const minimap=3;
const ui=4;


let orbTextFlash=0;

let screenShake=0;


function init(){
    Game.running=true;
    Game.canvas[0].focus();
    // Game.minimap=new MiniMap(Game.WIDTH-160-8,8,160,160,8);
    // Game.camera.x=Game.WIDTH/2;
    // Game.camera.y=Game.HEIGHT/2;

    Game.handler=new MainMenuHandler();
    
    Game.camera.tracking=Game.mouse;

loopSound(GameAudio.bad);

    
    // Game.handler=new GoodEndingHandler(0);
    // Game.handler.queuedLevel=Game.loadedLevels[0];
    //Game.textEffect=new textEffect("testing uno dos tres",Game.WIDTH/2,Game.HEIGHT/2,8,256,null);
}
function run(){
    init();
    Game.canvas[0].addEventListener("mousemove",function(event){
        Game.mx=event.pageX;
        Game.my=event.pageY;
    },false);
    Game.canvas[0].addEventListener("mousedown",clickDownListener,false);
    Game.canvas[0].addEventListener("mouseup",clickUpListener,false);
    Game.gameInterval=setInterval(function(){
        window.requestAnimationFrame(
            function(){
                localStorage.setItem("GameCreator","Darren Xu");
                tick();
                render();
            }
        );
    },Game.gameSpeed);
    
}

let fadeTime=0;
let fadeSpd=0.1;
let fadeCalled=false;
let fadeAlpha=0;
let fadeCall=function(){};

function tick(){
    
    Game.mouse.x=Game.mx-Game.WIDTH;
    Game.mouse.y=Game.my-Game.HEIGHT/2;
    
        if(fadeTime>0){
    if(fadeAlpha<1){
        
        fadeCalled=false;
        fadeAlpha+=fadeSpd;
    }
    else {
        if(!fadeCalled)fadeCall();
        fadeCalled=true;
        fadeTime--;
    }

}else if(fadeAlpha>0)fadeAlpha-=fadeSpd;
if(fadeAlpha<0)fadeAlpha=0;
if(fadeAlpha>1)fadeAlpha=1;
        //if(keyPressed["Space"])console.log("space?");
        if(!Game.menu){
            musicGainNode.gain.value=0.2;
        Game.handler.tick();
        }else{
            musicGainNode.gain.value=0;
            let check=false;
            for (var key in keyClicked) {
                if (keyClicked.hasOwnProperty(key)) {
                    if(keyClicked[key]){
                        keyClicked[key]=false;
                        check=true;
                    }
                }
            }
             for (var key of mouseButtonClicked) {
                if(key)check=true;
            }
            if(check){
                Game.handler.lastTimeCheck=Date.now();
                Game.menu=false;
                keyPressed={};
                keyClicked={};
            }
        }



    mouseButtonClicked=[false,false,false];
    //  console.log(mouseButtonPressed);
    // console.log("("+Game.mx+","+Game.my+")");
    // console.log("("+Game.camera.x+","+Game.camera.y+")");
}

function render(){
    Game.ctx[finalCtx].save();
    Game.ctx[minimap].clearRect(0,0,Game.WIDTH,Game.HEIGHT);
    if(screenShake>0){
        screenShake--;
        Game.ctx[finalCtx].translate(rand(-8,8),rand(-8,8));
    }
    Game.ctx[lightingCtx].clearRect(0,0,Game.WIDTH,Game.HEIGHT);
    
    Game.ctx[lightingCtx].fillStyle="#090011";
    Game.ctx[lightingCtx].fillRect(0,0,Game.WIDTH,Game.HEIGHT);

    //Game.ui_context.fillStyle="#000000";
    Game.ctx[ui].clearRect(0,0,Game.WIDTH,Game.HEIGHT);
    let ctx=Game.ctx[mainCtx];
    ctx.save();
    
	ctx.fillStyle="#778DA9";
    ctx.fillRect(0,0,Game.WIDTH,Game.HEIGHT);
    ctx.drawImage(backdrop,0,0);


    
	ctx.fillStyle="#a35449";
    ctx.fillRect(0,0,Game.WIDTH,Game.HEIGHT);
    Game.handler.render(ctx);
    
    //ctx.fillRect(0,0,Game.WIDTH,Game.HEIGHT);
    /*
    ctx.beginPath();
    ctx.strokeStyle="rgb(127,127,127)";
    ctx.lineWidth=4;
    ctx.rect(160,20,780,520);
    ctx.stroke();*/
    

    ctx.restore();
    

    if(Game.GUIOn){

        
        Game.ctx[ui].save();
        Game.ctx[ui].scale(Game.scale,Game.scale);
        // Game.ctx[ui].drawImage(heartImg,8-1,8);
        
        Game.ctx[ui].font = "16px monospace";
        // Game.ctx[ui].fillStyle="#c24e4e";
        // let metrics = Game.ctx[ui].measureText("x"+Game.handler.player.heart);
        // let actualHeight = metrics.actualBoundingBoxAscent + metrics.actualBoundingBoxDescent;
        
        // Game.ctx[ui].strokeStyle="#ffffff";
        // Game.ctx[ui].lineWidth=3;
        //  Game.ctx[ui].strokeText("x"+Game.handler.player.heart, 8+16+8, 8+16-(16-actualHeight)/2);

        //  Game.ctx[ui].strokeStyle="#090011";
        // Game.ctx[ui].lineWidth=2;
        //   Game.ctx[ui].strokeText("x"+Game.handler.player.heart, 8+16+8, 8+16-(16-actualHeight)/2);
        // Game.ctx[ui].fillText("x"+Game.handler.player.heart, 8+16+8, 8+16-(16-actualHeight)/2);
        
        Game.ctx[ui].drawImage(orbImg,8,8);


        if(orbTextFlash>0)orbTextFlash-=0.1;
        else orbTextFlash=0;
    if(Math.floor(orbTextFlash)%2==0)Game.ctx[ui].fillStyle="#e0cd7e";
    else Game.ctx[ui].fillStyle="#c24e4e";
        metrics = Game.ctx[ui].measureText("x"+Game.handler.player.orb);
        actualHeight = metrics.actualBoundingBoxAscent + metrics.actualBoundingBoxDescent;
        
        Game.ctx[ui].strokeStyle="#ffffff";
        Game.ctx[ui].lineWidth=3;
        Game.ctx[ui].strokeText("x"+Game.handler.player.orb, 8+16+8, 8+16-(16-actualHeight)/2);

        Game.ctx[ui].strokeStyle="#090011";
        Game.ctx[ui].lineWidth=2;
        Game.ctx[ui].strokeText("x"+Game.handler.player.orb, 8+16+8, 8+16-(16-actualHeight)/2);
        Game.ctx[ui].fillText("x"+Game.handler.player.orb, 8+16+8, 8+16-(16-actualHeight)/2);


        
        Game.ctx[ui].drawImage(menu,Game.WIDTH/Game.scale-16-8,Game.HEIGHT/Game.scale-16-8);

        Game.ctx[ui].save();
            Game.ctx[ui].fillStyle="#e0cd7e";
             Game.ctx[ui].font = "16px Monospace";
             
             
            if(Game.handler.stage==1)
            Game.ctx[ui].fillText(String(Game.handler.player.fireflies).padStart(2,'0')+"/"+Game.stats.stage1.max, Game.WIDTH/Game.scale-16-8-72,Game.HEIGHT/Game.scale-8);
            if(Game.handler.stage==2)
            Game.ctx[ui].fillText(String(Game.handler.player.fireflies).padStart(2,'0')+"/"+Game.stats.stage2.max, Game.WIDTH/Game.scale-16-8-72,Game.HEIGHT/Game.scale-8);
            
            Game.ctx[ui].drawImage(firefly1,Game.WIDTH/Game.scale-16-8-16-8,Game.HEIGHT/Game.scale-16-6);

            
            Game.ctx[ui].restore();
    }






//CURSOR RENDERING
        Game.ctx[ui].save();
        Game.ctx[ui].scale(Game.scale,Game.scale);
        Game.ctx[ui].drawImage(crosshair_cursor,Game.mx/Game.scale-3,Game.my/Game.scale-3);
        Game.ctx[ui].restore();
    
//FADE RENDERING
Game.ctx[ui].save();
Game.ctx[ui].fillStyle="#090011";

// console.log(fadeCalled);
Game.ctx[ui].globalAlpha=Math.max(Math.min(1,fadeAlpha),0);
Game.ctx[ui].fillRect(0,0,Game.WIDTH,Game.HEIGHT);
Game.ctx[ui].restore();

if(Game.menu){
    Game.ctx[ui].save();
    Game.ctx[ui].globalAlpha=0.5;
    Game.ctx[ui].fillStyle="#000000";
    Game.ctx[ui].fillRect(0,0,Game.WIDTH,Game.HEIGHT);
    
    Game.ctx[ui].fillStyle="#ffffff";
    
    Game.ctx[ui].globalAlpha=1;
    Game.ctx[ui].font = "32px Monospace";
                    wrapText(
                    Game.ctx[ui],
                    Game.WIDTH-480, Game.HEIGHT-32,
                    Game.WIDTH-64,
                    "Press any key to unpause."
                );
    Game.ctx[ui].restore();
}
       
    // ctx.save();
    // ctx.fillStyle="#000000";
    // ctx.globalAlpha=fadeTransCounter/fadeTrans;
    // ctx.fillRect(0,0,Game.WIDTH,Game.HEIGHT);
    // ctx.restore();

    //FINAL RENDER~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    Game.ctx[finalCtx].clearRect(0, 0, Game.WIDTH, Game.HEIGHT);

    Game.ctx[finalCtx].drawImage(Game.canvas[mainCtx], 0, 0);

    // Multiply lighting on top
    Game.ctx[finalCtx].globalCompositeOperation = 'multiply';
    Game.ctx[finalCtx].drawImage(Game.canvas[lightingCtx], 0, 0);

    // Reset composite
    Game.ctx[finalCtx].globalCompositeOperation = 'source-over';



    Game.ctx[finalCtx].restore();



   
}


function fade(time,call=function(){}){
    fadeTime=time;
    fadeCall=call;
    fadeCalled=false;
}


var mouseButtonPressed=[false,false,false];
var mouseButtonClicked=[false,false,false];
function clickDownListener(event){
    if(!mouseButtonPressed[event.button]){
        mouseButtonClicked[event.button]=true;
    }else mouseButtonClicked[event.button]=false;
    mouseButtonPressed[event.button]=true;
    
}
function clickUpListener(event){
    mouseButtonPressed[event.button]=false;
    
}

function runDevConsole(){
    var text=document.getElementById("devConsole");
    var oldScript = document.getElementById('scriptContainer');
    var newScript;

    if (oldScript) {
      oldScript.parentNode.removeChild(oldScript);
    }
    newScript = document.createElement('script');
    newScript.id = 'scriptContainer';
    newScript.text = text.value;
    document.body.appendChild(newScript);
    
}

function drawGlow(ctx,x,y,size,r,g,b){
    ctx.save();
    
let clickOnGrad=ctx.createRadialGradient(0, 0,0,0, 0,size);

    // let r=255,g=255,b=255;

    let step = 1 / size;
    let i = 0;

        var h = size / 2, hSqr = h * h;
        let br = r * hSqr,  bg = g * hSqr,  bb = b * hSqr, aa = 256 * hSqr;
        h = h, hSqr = h * h;
        while(i < 1) {
            //console.log(i);
            const distSqr = (i * size) ** 2 + hSqr;
            const ref = (h / distSqr ** 0.5) / distSqr;
            clickOnGrad.addColorStop(i, hexCol(br * ref, bg * ref, bb * ref, aa * ref * (1-i)));
            i += step; 
        
        }
        
    clickOnGrad.addColorStop(1,"#000000");
    
                
                
                
                ctx.globalCompositeOperation="lighter";


    // Draw transparent circles
    ctx.translate(x,y);
    ctx.fillStyle=clickOnGrad;
    ctx.beginPath();
    ctx.arc(0, 0, size, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
}

function drawHitbox(ctx,hitbox){
    if(hitbox.pts.length<=0)return;
    ctx.beginPath();
    ctx.moveTo(hitbox.pos.x+hitbox.pts[0].x,hitbox.pos.y+hitbox.pts[0].y);
    for(let i=1;i<hitbox.pts.length;i++){
      
      let pt=hitbox.pts[i];
      ctx.lineTo(hitbox.pos.x+pt.x,hitbox.pos.y+pt.y);
      
    }
    ctx.lineTo(hitbox.pos.x+hitbox.pts[0].x,hitbox.pos.y+hitbox.pts[0].y);
    ctx.closePath();
    ctx.fill();
}