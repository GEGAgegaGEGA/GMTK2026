function handler(){

        this.muted=false;
        this.player=new Player(0,0);
        this.countdown=300+60*Math.max(0,Game.easyCount-1);
        this.minimap=new MiniMap(16,Game.HEIGHT-256-16,320,256,8);
    //14 houses -> 4 evil, 10 normal
    //
        this.parallaxes=[
             new Parallax(grass,32,32,1,true,true),
             new Parallax(tiling_paths,766,480,1,true,true),
        ];
        
        this.things=[
             new Tree(-101.55354369296896, 107.19598600804203),
    new Tree(-200.75658528704423, 176.69788700433912),
    new Tree(-10.073560652918045, 231.4997774006681),
    new Tree(85.55988128035617, 305.4956362090911),
    new Tree(254.48277023488933, 208.29383061250826),
    new Tree(1024.2520306967058, 215.9840288319136),
    new Tree(924.3625836754476, 273.58993322020046),
    new Tree(798.5260153483536, 345.987788424634),
    new Tree(1443.8917254176256, 96.98421963134112),
    new Tree(1272.4456083095765, 205.3880428238717),
    new Tree(1692.488175025079, 426.48964702105735),
    new Tree(1603.1586940839213, 490.09557260928005),
    new Tree(1300.6848790317572, 507.6995442013654),
    new Tree(1008.7682428648615, 558.8974418056735),
    new Tree(552.2856422294657, 358.19581640855057),
            new House(40,150),
            new House(400,24), 
            new Tree(300,48),

            
            new Tree(32,16),
            
            new Tree(128,-44),
            
            new Tree(128+96,-104),
            
            
            new House(800,-240),
            new Tree(700,-200), 
            new Tree(600,-120), 
            new Tree(800,-140),
            
            
            new House(-240,420),

            
            new House(-94,-250),
            new House(-195,-75),

            
            new House(247,529),

            
            new House(739,231),

            
            new House(1200,-70),
            new House(1440,-256),

            
            new House(1520, 0),

            
            new House(1600, 240),
            new House(1220, 411),

            
            new House(785, 463),
            
            
            
            new WaterShort(698,35),
            
            new WaterShort(-64,514),
            
            new WaterLong(-498,35+239+32-1+512-32),
        
            new WaterLong(698-240-240+50+2,35+239+32-1),
        
            new WaterLong(698+240+240-200+58,35-239-32+50+10+1)
        ];
        this.bullets=[];
        this.deleteBullets=[];
        this.roomVals=[];
        this.altars=6;
        for(let i=0;i<14;i++){
            if(i<5)this.roomVals.push(1);
            else this.roomVals.push(0);
        }
        shuffle(this.roomVals);
        while(this.roomVals[0]+this.roomVals[1]<=0)shuffle(this.roomVals);
        
        console.log(this.roomVals);
        this.roomValsIndex=0;
        this.basement=0;


        this.billNotifs=[];
        this.interior=null;

        this.propertyDamage=0;

        this.ambientLight=1;
        // this.ambientLightColor="#cc7711";
        this.ambientLightColor="#ffffff";
        // this.ambientLightColor="#706d60";
        // this.ambientLightColor="#614f3e";
        this.lastTimeCheck=Date.now();
    



        this.tick=function(){
            
            let curTimeCheck=Date.now();
            let dt=((curTimeCheck-this.lastTimeCheck)/1000);
     //FPS VVV       
   //console.log("fps:"+(1/dt));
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
            if(this.interior==null){
                if((Game.camera.x-Game.WIDTH/2)/Game.scale<-320)Game.camera.x=Game.scale*-320+Game.WIDTH/2;
            if((Game.camera.y-Game.HEIGHT/2)/Game.scale<-360)Game.camera.y=Game.scale*-360+Game.HEIGHT/2;
            if((Game.camera.x+Game.WIDTH/2)/Game.scale>2200-320)Game.camera.x=Game.scale*(2200-320)-Game.WIDTH/2;
            if((Game.camera.y+Game.HEIGHT/2)/Game.scale>960-360)Game.camera.y=Game.scale*(960-360)-Game.HEIGHT/2;
            
            }
            
            this.countdown-=dt;
            // ctx.strokeRect(-320,-360,2200,960);
            
    if(keyPressed[" "]){
        this.ambientLight=0.5;
    }else this.ambientLight=0.8;
            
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

            if(fadeTime<=0){
                // this.loadLevel(this.queuedLevel);
                // this.queuedLevel=null;
            }
            
            if(this.altars<=0){
                Game.easyCount=0;
                    fade(20,function(){
                        Game.handler=new GoodEndingHandler(Game.handler.propertyDamage);
                        
                Game.easyCount=0;
                        Game.camera.x=0;
                        
                        Game.camera.y=0;
                    });
                
            }
            
            if(this.countdown<=0){
                fade(20,function(){
                        Game.handler=new BadEndingHandler(Game.handler.propertyDamage);
                        
                Game.easyCount++;
                        Game.camera.x=0;
                        
                        Game.camera.y=0;
                    });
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
            


            for(let i=0;i<this.billNotifs.length;i++){
                this.billNotifs[i].render(ctx);
            }

                 Game.ctx[minimap].clearRect(0,0,Game.WIDTH,Game.HEIGHT);
            if(this.player.triggeredSpace){
                Game.ctx[ui].save();
             Game.ctx[ui].globalAlpha=0.5;
             Game.ctx[ui].fillStyle="#1f132b";
             Game.ctx[ui].fillRect(Game.WIDTH/2-100,0,200,72);

             
             Game.ctx[ui].globalAlpha=1;
            Game.ctx[ui].fillStyle="#ffffff";
             Game.ctx[ui].font = "32px Monospace";
             
            Game.ctx[ui].fillText("COUNTDOWN", Game.WIDTH/2-80,32);
            
            Game.ctx[ui].fillStyle="#ffffff";
            Game.ctx[ui].fillText(formatTime(this.countdown), Game.WIDTH/2-60,64);
            
            
            Game.ctx[ui].restore();
            if(this.interior==null){
    
        
                this.minimap.render(Game.ctx[minimap]);
            }
            }
            
            // ctx.strokeRect(-320,-360,2200,960);
            ctx.restore();

            Game.ctx[lightingCtx].save()
            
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
            playSound(GameAudio.door,Math.random()*0.2+0.9);
            Game.handler.player.entering.canEnter=true;
            if(Game.handler.player.entering.interior==null){
                if(Game.handler.roomVals[Game.handler.roomValsIndex]==0){   
                    
                Game.handler.player.entering.interior=new Interior(0);
                }else{
                    Game.handler.basement++;
                    Game.handler.player.entering.interior=new Interior(Game.handler.basement);
                }
                Game.handler.roomValsIndex++;
                console.log(Game.handler.roomValsIndex);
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
            
            
            playSound(GameAudio.door,Math.random()*0.2+0.9);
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



      

    function bill(amount){
        this.time=0;
        this.maxTime=3;
        this.amount=amount;
        this.tick=function(dt){
            this.time+=dt;
        }
        this.render=function(ctx){
            Game.ctx[ui].save();
            Game.ctx[ui].translate(-(Game.camera.x-Game.WIDTH/2),-(Game.camera.y-Game.HEIGHT/2));
                Game.ctx[ui].scale(Game.scale,Game.scale);
            Game.ctx[ui].translate(Game.handler.player.x,Game.handler.player.y);
            
            // Game.ctx[ui].drawImage(fire_arrow,0-this.time,-4);
             Game.ctx[ui].font = "16px Monospace";
             
             
            Game.ctx[ui].globalAlpha=Math.max(0,(1-this.time/this.maxTime));
            Game.ctx[ui].fillStyle="#ff0000";
            Game.ctx[ui].fillText("-$"+this.amount, -4,0-this.time*12);
            
        Game.ctx[ui].restore();
        }
    }