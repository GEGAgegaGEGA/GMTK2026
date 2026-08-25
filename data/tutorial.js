function TutorialHandler(){

        this.muted=false;
        this.player=new Player(20,0);
        this.interior;
        

        this.cutscene=true;
        this.curText="asdf";
        this.textIndex=0;
        this.textSpd=100;
        this.line=0;
        this.lines=[
            "Grand Magus Hartburn! We've recieved word that the cultists of Felid have initiated a ritual summoning in the town of Kuulnaym! We estimate that it'll only take them "+(5+Math.max(0,Game.easyCount-1))+" MINUTES to complete it.",
            "We've evacuated the town, but only your fire magic can stop these ragamuffins before they coax the descent of their god. Find where they've hidden their ALTARS and destroy them",
            "...but also please try your best to keep collateral damage to a minimu-",
            " ...*urk* ...*blurgh*",
            "Great Magus... are you feeling unwell?",
            "*BLAURGH!*"
        ];
        this.performer=[
            0,0,0,1,0,1
        ];
        this.performerTransition=1000;
        this.performerTransitionSpd=1000;
        this.spacebarCounter=0;
        this.unspaced=1;
        this.persistSpace=3;
        this.curText=this.lines[this.line];


        this.exitHitbox=new Polygon(0,0, new Vector(-47,-38),new Vector(-27,-38),new Vector(-27,-80),new Vector(-47,-80))
    //14 houses -> 4 evil, 10 normal
    //
        this.parallaxes=[
            //  new Parallax(tiling_paths,766,480,1,true,true),
        ];
        
        this.things=[

            new KnightGuy(-20,0),
        
        new InvisWallWithoutDoor(-80,-38),
        
        new InvisWallWithoutDoor(-470,32),
        
        new InvisWallWithoutDoor(-360,128),
        new InvisWallWithoutDoor(96,32),


        // bottom
        new TutorialFireballCollider(-210,-140,
            new Polygon(-210,-140,
                new Vector(-100,176),
                new Vector(430,176),
                
                new Vector(430,276),
                new Vector(-100,276),
            )
        ),
        // left
        new TutorialFireballCollider(-210,-140,
            new Polygon(-210,-140,
                new Vector(28,176),
                
                
                new Vector(120,103),
                
                new Vector(120,0),
                
                new Vector(-100,0),
                
                new Vector(-100,176),
            )
        ),
        //right
new TutorialFireballCollider(-210,-140,
            new Polygon(-210,-140,
                
                new Vector(330,176),
                new Vector(437,103),
                
                new Vector(437,0),
                
                new Vector(537,0),
                
                new Vector(537,176),
            )
        ),
        //top
        new TutorialFireballCollider(-210,-140,
            new Polygon(-210,-140,
                
                new Vector(537,86),
                
                new Vector(20,86),
                
                new Vector(20,0),
                
                new Vector(537,0),
                
            )
        ),
        
       // new Tree(20,20),
        
        
    
    ];
        this.bullets=[];
        this.deleteBullets=[];
        
        this.altars="?";


        this.billNotifs=[];
        this.interior=null;

        this.propertyDamage=0;

        this.ambientLight=1;
        // this.ambientLightColor="#cc7711";
        this.ambientLightColor="#ffffff";
        // this.ambientLightColor="#706d60";
        // this.ambientLightColor="#614f3e";
        this.lastTimeCheck=Date.now();
    



        
    this.shake=0;
  this.offsetMag=5;
  this.offsetV=new Vector(0,0);

  this.delaySound=0;

    this.next=function(){
        
        if(Math.floor(this.textIndex)>=this.curText.length){
            this.line++;
            this.curText=this.lines[this.line];
            this.textIndex=0;
            if(this.performer[this.line-1]!=this.performer[this.line])this.performerTransition=0;
        }else{
            this.textIndex=this.curText.length;
        }
    }
    this.tick=function(){
        
            
            let curTimeCheck=Date.now();
            let dt=((curTimeCheck-this.lastTimeCheck)/1000);
     //FPS VVV       
   //console.log("fps:"+(1/dt));
   
    this.spacebarCounter+=dt*2;
    if(this.spacebarCounter>3)this.spacebarCounter=0;
if(this.cutscene){
    this.player.flipVal=-1;
    // console.log(this.curText);
    this.textIndex+=this.textSpd*dt;
    this.delaySound-=dt;
    if(this.textIndex<this.curText.length&&this.delaySound<0){
        this.delaySound=0.1;
        playSound(GameAudio.buttonclick,Math.random()*0.2+1.2);
    }
    if(this.delaySound<0)this.delaySound=0;
    this.performerTransition+=this.performerTransitionSpd*dt;
            this.ambientLight=0.5;
            if(this.line<5){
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
            if(check)this.next();
            }else{
                if(keyClicked[" "]){
                    this.player.cooldownCounter=this.player.cooldown;
                    this.player.angle=0;
                    keyFreeze=true;
                    this.cutscene=false;
                     for (var key in keyClicked) {
                        if (keyClicked.hasOwnProperty(key)) {
                            if(keyClicked[key]){
                                keyClicked[key]=false;
                            }
                        }
                    }
                    for (var key in keyPressed) {
                        if (keyPressed.hasOwnProperty(key)) {
                            if(keyPressed[key]){
                                keyPressed[key]=false;
                            }
                        }
                    }
                }
            }
          
            
            this.lastTimeCheck=curTimeCheck;
            return;
        }
   if(this.shake>0){
      this.shake-=Math.min(this.shake,dt);
      let angle=Math.random()*Math.PI*2;
      this.offsetV=new Vector(Math.cos(angle),Math.sin(angle));
      this.offsetV=this.offsetV.normalize().scale(Math.random()*this.offsetMag);
    }else{
        this.offsetV=new Vector(0,0);
    }


            if(Game.camera.free){
                if(keyPressed["w"]){
                    Game.camera.y-=Math.round(Game.camera.spd*dt);
                }
                if(keyPressed["s"]){
                    Game.camera.y+=Math.round(Game.camera.spd*dt);
                }
                if(keyPressed["a"]){
                    Game.camera.x-=Math.round(Game.camera.spd*dt);
                }
                if(keyPressed["d"]){
                    Game.camera.x+=Math.round(Game.camera.spd*dt);
                }//
            }else if(Game.camera.tracking!=null){
                let v=new Vector(Game.camera.tracking.x*Game.scale-Game.camera.x,Game.camera.tracking.y*Game.scale-Game.camera.y);
                
                //    console.log(v.mag);
                if(v.mag<Game.camera.spd*Game.scale*dt*(Game.camera.interpolate?(dt):1)){
                   // console.log("jump");
                    Game.camera.x=Game.camera.tracking.x*Game.scale;
                    Game.camera.y=Game.camera.tracking.y*Game.scale;
                }else{
                    
                    if(Game.camera.interpolate){
                        v=v.scale(dt*Game.camera.interpolateSpd);
                        
                    }else{
                        v=v.normalize();
                        v=v.scale(Game.camera.spd*dt);
                    }
                    Game.camera.x+=v.x;
                    Game.camera.y+=v.y;
                }
            }else{}

            if(this.unspaced>0){
                this.unspaced-=dt;
                
                    keyPressed[" "]=false;
            }else if(this.persistSpace>0){
                    
                    this.persistSpace-=dt;
                    keyPressed[" "]=true;
                }else keyFreeze=false;
            
        
            // ctx.strokeRect(-320,-360,2200,960);
            
    if(keyPressed[" "]){
        this.ambientLight=0.5;
    }else this.ambientLight=1;
            
            
            if(this.interior==null){
                
                for(let i=0;i<this.things.length;i++){
                    this.things[i].tick(dt);
                }
                for(let i=0;i<this.bullets.length;i++){
                    this.bullets[i].tick(dt);
                    if(this.bullets[i].hitbox.pos.x<-320&&this.bullets[i].dir.x<0){
                        this.bullets[i].dir.x=-this.bullets[i].dir.x;
                    }
                    if(this.bullets[i].hitbox.pos.x>2200-320&&this.bullets[i].dir.x>0){
                        this.bullets[i].dir.x=-this.bullets[i].dir.x;
                    }
                    if(this.bullets[i].hitbox.pos.y<-360&&this.bullets[i].dir.y<0){
                        this.bullets[i].dir.y=-this.bullets[i].dir.y;
                    }
                    if(this.bullets[i].hitbox.pos.y>960-360&&this.bullets[i].dir.y>0){
                        this.bullets[i].dir.y=-this.bullets[i].dir.y;
                    }
                    if(this.bullets[i].garbageCollect)this.deleteBullets.push(this.bullets[i]);
                }
            }else{
                
                this.interior.tick(dt);
            }
            this.player.tick(dt);
            for(let i=0;i<this.billNotifs.length;i++){
                this.billNotifs[i].tick(dt);
                if(this.billNotifs[i].time>=this.billNotifs[i].maxTime){
                    this.billNotifs.splice(i,1);
                i--;}
            }
            

               for(let i=0;i<this.deleteBullets.length;i++){
                for(let j=0;j<this.bullets.length;j++){
                let bullet=this.bullets[j];
                    if(bullet==this.deleteBullets[i]){
                        this.bullets.splice(j,1);
                    }
                }
            }
            this.deleteBullets=[];

if(this.exitHitbox.collisionDetection(this.player.hitbox)){
                Game.handler=new handler();
                Game.camera.tracking=Game.handler.player;
                keyPressed[" "]=false;
                Game.handler.player.cooldownCounter=0;
            }

            
        
            if(fadeTime<=0){
                // this.loadLevel(this.queuedLevel);
                // this.queuedLevel=null;
            }
            



            this.lastTimeCheck=curTimeCheck;
            
        };
        this.render=function(ctx){
            
                    Game.camera.x=Math.round(Game.camera.x);
                    Game.camera.y=Math.round(Game.camera.y);


                
            ctx.save();
            for(let i=0;i<this.parallaxes.length;i++){
                let parallax=this.parallaxes[i];
                parallax.render(ctx);
            }
            ctx.restore();
//             ctx.save();
            
//             ctx.fillStyle=this.darknessColor;
            
// ctx.globalCompositeOperation="multiply";
//             ctx.globalAlpha =Math.min(1,this.ambientDarkness);
//             ctx.fillRect(0,0,Game.WIDTH,Game.HEIGHT);
//             ctx.restore();

            
            ctx.save();
            ctx.translate(-(Game.camera.x-Game.WIDTH/2),-(Game.camera.y-Game.HEIGHT/2));
            ctx.scale(Game.scale,Game.scale);
            ctx.fillStyle="#4a2622";
        ctx.fillRect((Game.camera.x-Game.WIDTH/2)/Game.scale,(Game.camera.y-Game.HEIGHT/2)/Game.scale,Game.WIDTH/Game.scale,Game.HEIGHT/Game.scale
        );
        if(this.shake>0){
            // console.log("?");
            ctx.save();
            ctx.translate(this.offsetV.x,this.offsetV.y);
        }
        ctx.drawImage(tut_interior,-210,-140);

            if(this.interior==null){
                
            let playerRendered=false;
            let renderingList=[...this.bullets,...this.things];

            
            
                renderingList.sort((a,b)=> (a.y-b.y));
            for(let i=0;i<renderingList.length;i++){
                    if(renderingList[i].aboveFrontEdge(this.player)&&!playerRendered){
                        playerRendered=true;
                        this.player.render(ctx);
                    }
                    renderingList[i].render(ctx);
                }
                
            if(!playerRendered)
                    this.player.render(ctx);
            }else{
                this.interior.render(ctx);
            }
            // drawHitbox(ctx,this.exitHitbox);
            


            for(let i=0;i<this.billNotifs.length;i++){
                this.billNotifs[i].render(ctx);
            }
           
            // ctx.strokeRect(-320,-360,2200,960);
            ctx.restore();

            if(this.cutscene){
                
                Game.ctx[ui].save();
                if(this.performer[this.line]==0){
                    Game.ctx[ui].save();
                    
                    Game.ctx[ui].scale(3,3);
                    Game.ctx[ui].fillStyle="#4952a6";
                    Game.ctx[ui].fillRect((Math.min(this.performerTransition,256+64)-256)/3+16,64/3,256/3,560/3);
                    Game.ctx[ui].drawImage(wtfknight,(Math.min(this.performerTransition,256+64)-256)/3-32,64/3);
                    
                    Game.ctx[ui].fillStyle="#d15278";
                    Game.ctx[ui].fillRect((Game.WIDTH-Math.min(256+64-this.performerTransition,256+64))/3-16,64/3,256/3,560/3);
                    Game.ctx[ui].drawImage(wtfmage,(Game.WIDTH-Math.min(256+64-this.performerTransition,256+64))/3-16,64/3);
                    Game.ctx[ui].restore();
                }
                else if(this.performer[this.line]==1){
                    Game.ctx[ui].save();
                    
                    Game.ctx[ui].scale(3,3);
                    Game.ctx[ui].fillStyle="#4952a6";
                    Game.ctx[ui].fillRect((Math.min(256+64-this.performerTransition,256+64)-256)/3+16,64/3,256/3,560/3);
                    Game.ctx[ui].drawImage(wtfknight,(Math.min(256+64-this.performerTransition,256+64)-256)/3-16,64/3);
                    
                    Game.ctx[ui].fillStyle="#d15278";
                    Game.ctx[ui].fillRect((Game.WIDTH-Math.min(this.performerTransition,256+64))/3-16,64/3,256/3,560/3);
                    Game.ctx[ui].drawImage(wtfmage,(Game.WIDTH-Math.min(this.performerTransition,256+64))/3-16,64/3);
                    Game.ctx[ui].restore();
                }
                Game.ctx[ui].fillStyle="#1f132b";
                Game.ctx[ui].globalAlpha=0.5;
                Game.ctx[ui].fillRect(16,Game.HEIGHT/2+120,Game.WIDTH-32,Game.HEIGHT/2-120-16);
                
                Game.ctx[ui].globalAlpha=1;
                Game.ctx[ui].font = "24px Monospace";
                Game.ctx[ui].fillStyle = "white";

                wrapText(
                    Game.ctx[ui],
                    32, Game.HEIGHT/2+120+32,
                    Game.WIDTH-64,
                    this.curText.substring(0,Math.min(this.curText.length,Math.floor(this.textIndex)))
                );
                if(this.line<5){
                    
                Game.ctx[ui].font = "16px Monospace";
                    wrapText(
                    Game.ctx[ui],
                    Game.WIDTH-256, Game.HEIGHT-32,
                    Game.WIDTH-64,
                    "Press any key to continue."
                );
                }else{
                    Game.ctx[ui].font = "32px Monospace";
                    wrapText(
                    Game.ctx[ui],
                    Game.WIDTH/2-320/2,Game.HEIGHT-64,
                    Game.WIDTH-64,
                    "HOLD DOWN the [Space Bar]"
                );
                Game.ctx[ui].scale(Game.scale,Game.scale);
                if(this.spacebarCounter<2)
                    Game.ctx[ui].drawImage(press_space_down,(Game.WIDTH/2-224/2)/Game.scale,(Game.HEIGHT-240)/Game.scale);
                else
                    Game.ctx[ui].drawImage(press_space_up,(Game.WIDTH/2-224/2)/Game.scale,(Game.HEIGHT-240)/Game.scale);
                
                }
                Game.ctx[ui].restore();
            }
            else{
                Game.ctx[ui].save();
                
                Game.ctx[ui].fillStyle = "white";
            Game.ctx[ui].font = "32px Monospace";
            if((!this.player.triggeredSpace&&!keyFreeze)){
                wrapText(
                    Game.ctx[ui],
                    Game.WIDTH/2-336,Game.HEIGHT-64,
                    336+336,
                    "HOLD DOWN the [Space Bar] to check your condition"
                );
                wrapText(
                    Game.ctx[ui],
                    Game.WIDTH/2-336,64,
                    336+336,
                    "[WASD] or [Arrow Keys] to move"
                );
                Game.ctx[ui].save();
                Game.ctx[ui].scale(Game.scale,Game.scale);
                if(this.spacebarCounter<2)
                    Game.ctx[ui].drawImage(press_space_down,(Game.WIDTH/2-336/2)/Game.scale,(Game.HEIGHT-240)/Game.scale);
                else
                    Game.ctx[ui].drawImage(press_space_up,(Game.WIDTH/2-336/2)/Game.scale,(Game.HEIGHT-240)/Game.scale);
                
                Game.ctx[ui].restore();
            }else {
                if(this.player.triggeredSpace){
                      Game.ctx[ui].fillStyle = "#00ffff";
            Game.ctx[ui].font = "24px Monospace";
                wrapText(
                    Game.ctx[ui],
                    32,256,
                    200,
                    "Hitting highlighted things will not cause property damage"
                );
                Game.ctx[ui].fillStyle = "#ffffff";
            Game.ctx[ui].font = "24px Monospace";
                wrapText(
                    Game.ctx[ui],
                    600,256,
                    180,
                    "Your stomach acid will continuously rise and ignite on fire"
                );
                }
              
                
                Game.ctx[ui].fillStyle = "white";
            Game.ctx[ui].font = "32px Monospace";
                if(this.player.cooldownCounter/this.player.cooldown>0.3&&!keyFreeze){
                wrapText(
                    Game.ctx[ui],
                    Game.WIDTH/2-336,Game.HEIGHT-64,
                    336+336,
                    "RELEASE the [Space Bar] to eject the fire in your stomach"
                );
                
                Game.ctx[ui].save();
                Game.ctx[ui].scale(Game.scale,Game.scale);
                if(this.spacebarCounter<2)
                    Game.ctx[ui].drawImage(press_space_down,(Game.WIDTH/2-336/2)/Game.scale,(Game.HEIGHT-240)/Game.scale);
                else
                    Game.ctx[ui].drawImage(press_space_up,(Game.WIDTH/2-336/2)/Game.scale,(Game.HEIGHT-240)/Game.scale);
                
                Game.ctx[ui].restore();
            }
        }
                    
                
                
                Game.ctx[ui].restore();
            }
            


            Game.ctx[lightingCtx].save();
            
            Game.ctx[lightingCtx].fillStyle=this.ambientLightColor;
            
//ctx.globalCompositeOperation="multiply";
            Game.ctx[lightingCtx].globalAlpha =this.ambientLight;
            Game.ctx[lightingCtx].globalCompositeOperation ="lighter";
            Game.ctx[lightingCtx].fillRect(0,0,Game.WIDTH,Game.HEIGHT);
            Game.ctx[lightingCtx].restore();

           // this.drawLight(ctx,Game.WIDTH/2,Game.HEIGHT/2,320);
            
            // ctx.fillStyle="red";
            // ctx.fillRect(Game.WIDTH/2-1,Game.HEIGHT/2-1,2,2);
        };
        
        this.enterDoor=function(){
            // console.log(this);
            Game.handler.player.entering.canEnter=true;
            if(Game.handler.player.entering.interior==null){
                Game.handler.player.entering.interior=new Interior();
                Game.handler.player.entering.interior.house=Game.handler.player.entering;
            }
            Game.handler.interior=Game.handler.player.entering.interior;
            Game.camera.x=0;
            Game.camera.y=0;
            Game.handler.player.hitbox.pos.x=0;
            Game.handler.player.hitbox.pos.y=0;
            
            Game.handler.player.entering=null;
        }

        this.exitDoor=function(){
            console.log("exiting...");
            
            Game.handler.player.entering.canEnter=true;
            Game.camera.x=Game.handler.interior.house.doorHitbox.pos.x;
            Game.camera.y=Game.handler.interior.house.doorHitbox.pos.y;
            Game.handler.player.hitbox.pos.x=Game.handler.interior.house.doorHitbox.pos.x;
            Game.handler.player.hitbox.pos.y=Game.handler.interior.house.doorHitbox.pos.y;
            
            Game.handler.interior=null;
            Game.handler.player.entering=null;
        }
        this.billDamage=function(amount){
            this.billNotifs.push(new bill(amount));
            this.propertyDamage+=amount;
        }

          this.mouseUp=function(event){
      
          };
          this.mouseDown=function(event){
            
          };
      }



      function InvisWallWithoutDoor(x,y){
    this.x=x;
  this.hitbox=new Polygon(x,y,new Vector(0,0), new Vector(300,0), new Vector(460,-100), new Vector(160,-100));

  this.imageHitbox=new Polygon(x,y,new Vector(0,-214),new Vector(260,-214),new Vector(240,-56),new Vector(0,-12));
//   this.doorHitbox=new Polygon(x+78,y,new Vector(12+60+180,-99), new Vector(16+60+180+32,-99), new Vector(16+60+180+32,-80),new Vector(12+60+180,-80), );
  this.vel=new Vector(0,0);
  this.y=y;
  this.spd=0;
  this.imageAlpha=1;
  this.imageAlphaFadeSpd=1;
  this.imageAlphaFade=false;

  this.interior=null;
this.canEnter=true;

  this.aboveFrontEdge=function(player){
    return false;

  }
  this.tick=function(dt){
    
  };
  this.render=function(ctx){
    // ctx.fillStyle="#ff0000";
    // ctx.beginPath();
    // ctx.moveTo(this.hitbox.pos.x+this.hitbox.pts[0].x,this.hitbox.pos.y+this.hitbox.pts[0].y);
    // for(let i=1;i<this.hitbox.pts.length;i++){
      
    //   let pt=this.hitbox.pts[i];
    //   ctx.lineTo(this.hitbox.pos.x+pt.x,this.hitbox.pos.y+pt.y);
      
    // }
    // ctx.lineTo(this.hitbox.pos.x+this.hitbox.pts[0].x,this.hitbox.pos.y+this.hitbox.pts[0].y);
    // ctx.closePath();
    // ctx.fill();
    // ctx.fillStyle="#ff00ff";
    // drawHitbox(ctx,this.doorHitbox)
    
  };
}

function TutorialFireballCollider(x,y,hitbox){
    this.x=x;
    this.y=y;
    this.hitbox=new Polygon(-10000,-10000,new Vector(0,0),new Vector(0,0));
    this.destructableHitbox=hitbox;
    this.hit=function(ball){
        
    ball.exploding=ball.explodeLength;
        Game.handler.shake=0.3;
        Game.handler.billDamage(20);
    }

  this.aboveFrontEdge=function(player){
    return false;

  }
  this.tick=function(dt){

  }
  this.render=function(ctx){
// console.log(this.destructableHitbox);
    // ctx.fillStyle="#ff00ff";
    // drawHitbox(ctx,this.destructableHitbox);
  }
}

function KnightGuy(x,y){
    this.x=x;
  this.hitbox=new Polygon(x,y,new Vector(-8,12),new Vector(8,12),new Vector(8,20),new Vector(-8,20));
  this.destructableHitbox=new Polygon(x,y,new Vector(-8,-12),new Vector(8,-12),new Vector(8,20),new Vector(-8,20));
  
  this.vel=new Vector(0,0);
  this.y=y;
  this.spd=0;
  this.imageAlpha=1;
  this.imageAlphaFadeSpd=1;
  this.imageAlphaFade=false;
  this.lit=false;

  this.interior=null;
this.canEnter=true;

  this.shake=0;
  this.offsetMag=5;
  this.offsetV=new Vector(0,0);


this.hit=function(ball){
    
            ball.exploding=ball.explodeLength;

       
    this.shake=0.3;
}
  this.aboveFrontEdge=function(player){
  
    return player.y<this.y;
  }
  this.tick=function(dt){
    if(this.shake>0){
      this.shake-=Math.min(this.shake,dt);
      let angle=Math.random()*Math.PI*2;
      this.offsetV=new Vector(Math.cos(angle),Math.sin(angle));
      this.offsetV=this.offsetV.normalize().scale(Math.random()*this.offsetMag);
    }else{
        this.offsetV=new Vector(0,0);
    }
  };
  this.render=function(ctx){
    
    // ctx.fillStyle="#ff0000";
    // ctx.beginPath();
    // ctx.moveTo(this.hitbox.pos.x+this.hitbox.pts[0].x,this.hitbox.pos.y+this.hitbox.pts[0].y);
    // for(let i=1;i<this.hitbox.pts.length;i++){
      
    //   let pt=this.hitbox.pts[i];
    //   ctx.lineTo(this.hitbox.pos.x+pt.x,this.hitbox.pos.y+pt.y);
      
    // }
    // ctx.lineTo(this.hitbox.pos.x+this.hitbox.pts[0].x,this.hitbox.pos.y+this.hitbox.pts[0].y);
    // ctx.closePath();
    // ctx.fill();
    
    // ctx.fillStyle="#ff00ff";
    // drawHitbox(ctx,this.destructableHitbox);
        ctx.save();
    ctx.translate(this.offsetV.x,this.offsetV.y);
    ctx.drawImage(knightguypng,this.x-12,this.y-19);
    ctx.restore();
    if(Game.handler.player.triggeredSpace){
        Game.ctx[ui].save();
         Game.ctx[ui].translate(-(Game.camera.x-Game.WIDTH/2),-(Game.camera.y-Game.HEIGHT/2));
            Game.ctx[ui].scale(Game.scale,Game.scale);
        Game.ctx[ui].drawImage(knightguy_outline,this.x-12,this.y-19);
        
        Game.ctx[ui].restore();
    }
    
    
  };
}