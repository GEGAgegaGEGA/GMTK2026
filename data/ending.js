function GoodEndingHandler(damage){

        this.muted=false;
        this.player=new Player(20,0);
        this.interior;
        
        this.damage=damage;
        this.cutscene=true;
        this.curText="asdf";
        this.textIndex=0;
        this.textSpd=100;
        this.line=0;
        this.lines=[
            "Congratulations Grand Magus Hartburn! You've successfully prevented the Felid apocalypse!",
            "I'm sure the town of Kuulnaym would love to thank you for your valiant efforts",
            "...were it not for the $"+this.damage+" in damages you've caused the town.",
            "Have fun working in the mines to pay off that debt! Til we meet again, Great Magus Hartburn",
            " ...*urk* ...*blurgh*",
            "...and maybe get whatever that is checked out too..."
        ];
        this.performer=[
            0,0,0,0,1,0
        ];


        if(damage<=0){
            this.lines=[
            "Congratulations Grand Magus Hartburn! You've successfully prevented the Felid apocalypse!",
            "I'm sure the town of Kuulnaym would love to thank you for your valiant efforts",
            "...and I'm especially stunned by your flawless performance. Not a single dollar owed for collateral damage!",
            " ...*urk* ...*blurgh*"
        ];
        
        this.performer=[
            0,0,0,1
        ];
        }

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
        
        this.altars=4;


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

  this.charge=0;
  this.chargeSpd=0.3;


  this.delaySound=0;
    this.next=function(){
        keyPressed[" "]=false;
        if(Math.floor(this.textIndex)>=this.curText.length){
            this.line++;
            if(this.line>=this.lines.length){
                this.ambientLight=1;
                this.cutscene=false;
                return;
            }
            this.curText=this.lines[this.line];
            this.textIndex=0;
            if(this.performer[this.line-1]!=this.performer[this.line])this.performerTransition=0;
        }else{
            this.textIndex=this.curText.length;
        }
    }
    this.tick=function(){
        
            
    Game.camera.tracking=Game.handler.player;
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
            
          
            
            this.lastTimeCheck=curTimeCheck;
            return;
        }else{
if(keyPressed[" "]){
    this.charge+=this.chargeSpd*dt;
}else 
    this.charge-=this.chargeSpd*dt;
    this.charge=Math.max(this.charge,0);
    this.charge=Math.min(this.charge,1);
    if(this.charge>=1){
        fade(10,function(){
            Game.handler=new MainMenuHandler();
            
    Game.camera.tracking=Game.mouse;
        })
    }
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

            
        
            // ctx.strokeRect(-320,-360,2200,960);
            

            this.lastTimeCheck=curTimeCheck;
            
        };
        this.render=function(ctx){
            if(!this.cutscene){
                ctx.save();
                ctx.fillStyle="#1f132b";
                ctx.fillRect(0,0,Game.WIDTH,Game.HEIGHT);
                
                ctx.globalAlpha=1;
                ctx.font = "24px Monospace";
                ctx.fillStyle = "white";
                if(this.damage>0){
                    wrapText(
                    ctx,
                    32,32,
                    320,
                    "Congratulations! You prevented the onset of the apocalypse while only causing..."
                );
                ctx.fillStyle = "red";
                wrapText(
                    ctx,
                    32,128+8,
                    320,
                    "$"+this.damage
                );
                
                ctx.fillStyle = "white";
                wrapText(
                    ctx,
                    32,128+8+32,
                    320,
                    "of property damage!"
                );
                wrapText(
                    ctx,
                    32, Game.HEIGHT-32,
                    Game.WIDTH-64,
                    "Ending 1"
                );
                
                Game.endings[0]=true;
                }else{
                    wrapText(
                    ctx,
                    32,32,
                    320,
                    "Congratulations! You prevented the onset of the apocalypse without causing any property damage!"
                );
                wrapText(
                    ctx,
                    32, Game.HEIGHT-32,
                    Game.WIDTH-64,
                    "Ending 3"
                );
                
                Game.endings[2]=true;
                }
                
                ctx.font = "16px Monospace";
                    wrapText(
                    ctx,
                    Game.WIDTH-256, Game.HEIGHT-32,
                    Game.WIDTH-64,
                    "Hold space to continue."
                );
                ctx.strokeStyle="white";
                ctx.lineWidth=3;
                ctx.beginPath();
                ctx.arc(Game.WIDTH/2,Game.HEIGHT/2,16,0,Math.PI*2*this.charge);
                ctx.stroke();
                ctx.restore();
            }else{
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
                    
                Game.ctx[ui].font = "16px Monospace";
                    wrapText(
                    Game.ctx[ui],
                    Game.WIDTH-256, Game.HEIGHT-32,
                    Game.WIDTH-64,
                    "Press any key to continue."
                );
                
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
        

          this.mouseUp=function(event){
      
          };
          this.mouseDown=function(event){
            
          };
      }


      function RunEndingHandler(damage){

        this.muted=false;
        this.player=new Player(20,0);
        this.interior;
        
        this.damage=damage;
        this.cutscene=true;
        this.curText="asdf";
        this.textIndex=0;
        this.textSpd=100;
        this.line=0;
        this.lines=[
            "So... you ran away.",
            "*nods*",
            "...knowing full well that doing so has doomed us all?",
            "*nods*",
            "...",
            " ...*urk* ...*blurgh*"
        ];
        this.performer=[
            0,1,0,1,0,1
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
        
        this.altars=4;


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

  this.charge=0;
  this.chargeSpd=0.3;

  this.delaySound=0;

    this.next=function(){
        keyPressed[" "]=false;
        if(Math.floor(this.textIndex)>=this.curText.length){
            this.line++;
            if(this.line>=this.lines.length){
                this.ambientLight=1;
                this.cutscene=false;
                return;
            }
            this.curText=this.lines[this.line];
            this.textIndex=0;
            if(this.performer[this.line-1]!=this.performer[this.line])this.performerTransition=0;
        }else{
            this.textIndex=this.curText.length;
        }
    }
    this.tick=function(){
        
    Game.camera.tracking=Game.handler.player;
            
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
            
          
            
            this.lastTimeCheck=curTimeCheck;
            return;
        }else{
if(keyPressed[" "]){
    this.charge+=this.chargeSpd*dt;
}else 
    this.charge-=this.chargeSpd*dt;
    this.charge=Math.max(this.charge,0);
    this.charge=Math.min(this.charge,1);
    if(this.charge>=1){
        fade(10,function(){
            Game.handler=new MainMenuHandler();
            
    Game.camera.tracking=Game.mouse;
        })
    }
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

            
        
            // ctx.strokeRect(-320,-360,2200,960);
            

            this.lastTimeCheck=curTimeCheck;
            
        };
        this.render=function(ctx){
            if(!this.cutscene){
                ctx.save();
                ctx.fillStyle="#1f132b";
                ctx.fillRect(0,0,Game.WIDTH,Game.HEIGHT);
                
                ctx.globalAlpha=1;
                ctx.font = "24px Monospace";
                ctx.fillStyle = "white";
                if(this.damage>0){
                    wrapText(
                        ctx,
                        32,32,
                        320,
                        "Congratulations! You ran away like a pussycat and still somehow caused"
                    );
                    ctx.fillStyle = "red";
                    wrapText(
                        ctx,
                        32,128+8,
                        320,
                        "$"+this.damage
                    );
                    
                    ctx.fillStyle = "white";
                    wrapText(
                        ctx,
                        32,128+8+32,
                        320,
                        "of property damage!"
                    );
                }else{
                    wrapText(
                        ctx,
                        32,32,
                        320,
                        "Congratulations! You ran away like a pussycat"
                    );
                }
                
                wrapText(
                    ctx,
                    32, Game.HEIGHT-32,
                    Game.WIDTH-64,
                    "Ending 4"
                );
                Game.endings[3]=true;
                ctx.font = "16px Monospace";
                    wrapText(
                    ctx,
                    Game.WIDTH-256, Game.HEIGHT-32,
                    Game.WIDTH-64,
                    "Hold space to continue."
                );
                ctx.strokeStyle="white";
                ctx.lineWidth=3;
                ctx.beginPath();
                ctx.arc(Game.WIDTH/2,Game.HEIGHT/2,16,0,Math.PI*2*this.charge);
                ctx.stroke();
                ctx.restore();
            }else{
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
                    
                Game.ctx[ui].font = "16px Monospace";
                    wrapText(
                    Game.ctx[ui],
                    Game.WIDTH-256, Game.HEIGHT-32,
                    Game.WIDTH-64,
                    "Press any key to continue."
                );
                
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
        

          this.mouseUp=function(event){
      
          };
          this.mouseDown=function(event){
            
          };
      }

      function BadEndingHandler(){

    Game.camera.tracking=Game.mouse;

    this.parallaxes=[
             new MM_Parallax(apocalypse_bg,960*1.1,720*1.1,0.01,false,false),
             new MM_Parallax(cat,960,720,0.05,false,false,-400-300,-200-300),
        ];
        this.ambientLight=1;
        // this.ambientLightColor="#cc7711";
        this.ambientLightColor="#ffffff";
        // this.ambientLightColor="#706d60";
        // this.ambientLightColor="#614f3e";
        this.lastTimeCheck=Date.now();

        this.playButton=new Polygon(108/2,0,
            new Vector(121,155),
            new Vector(121,256),
            
            new Vector(205,205)
        );
    
  this.charge=0;
  this.chargeSpd=0.3;

  this.descentSpd=100;



        
    this.tick=function(){
        
            
            let curTimeCheck=Date.now();
            let dt=((curTimeCheck-this.lastTimeCheck)/1000);
  if(this.parallaxes[1].x<-400)this.parallaxes[1].x+=this.descentSpd*dt;
  if(this.parallaxes[1].y<-200)this.parallaxes[1].y+=this.descentSpd*dt;
if(keyPressed[" "]){
    this.charge+=this.chargeSpd*dt;
}else 
    this.charge-=this.chargeSpd*dt;
    this.charge=Math.max(this.charge,0);
    this.charge=Math.min(this.charge,1);
    if(this.charge>=1){
        fade(10,function(){
            Game.handler=new MainMenuHandler();
            
    Game.camera.tracking=Game.mouse;
        });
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

                ctx.save();
                // ctx.fillStyle="#1f132b";
                // ctx.fillRect(0,0,Game.WIDTH,Game.HEIGHT);
                
                ctx.globalAlpha=1;
                ctx.font = "24px Monospace";
                ctx.fillStyle = "white";
                    wrapText(
                        ctx,
                        192,32,
                        320,
                        "Congratulations! The evil Felid God is descending upon the land"
                    );
                    
                
                wrapText(
                    ctx,
                    32, Game.HEIGHT-32,
                    Game.WIDTH-64,
                    "Ending 2"
                );
                
                Game.endings[1]=true;
                ctx.font = "16px Monospace";
                    wrapText(
                    ctx,
                    Game.WIDTH-256, Game.HEIGHT-32,
                    Game.WIDTH-64,
                    "Hold space to continue."
                );
                ctx.strokeStyle="white";
                ctx.lineWidth=3;
                ctx.beginPath();
                ctx.arc(Game.WIDTH/2,Game.HEIGHT/2,16,0,Math.PI*2*this.charge);
                ctx.stroke();
                ctx.restore();
            
//             ctx.save();
            
//             ctx.fillStyle=this.darknessColor;
            
// ctx.globalCompositeOperation="multiply";
//             ctx.globalAlpha =Math.min(1,this.ambientDarkness);
//             ctx.fillRect(0,0,Game.WIDTH,Game.HEIGHT);
//             ctx.restore();


            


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
          this.mouseUp=function(event){
      
          };
          this.mouseDown=function(event){
            
          };
      }

