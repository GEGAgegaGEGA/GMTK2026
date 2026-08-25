function Player(x,y){
    this.x=x;
    this.y=y;
  this.hitbox=new Polygon(x,y,new Vector(-8,12),new Vector(8,12),new Vector(8,20),new Vector(-8,20));
  this.imageHitbox=new Polygon(x,y,new Vector(-12,0),new Vector(12,0),new Vector(12,16),new Vector(-12,16));
  this.knifeHitbox=new Polygon(x,y,new Vector(-4,4),new Vector(4,4),new Vector(4,-4),new Vector(-4,-4));
 
  this.vel=new Vector(0,0);
  this.spd=200;
  this.angle=0;
  this.angleSpd=1;
  this.angleSpdMin=1;
  this.angleSpdMax=20;
  this.cooldown=15;
  this.cooldownCounter=0;
  this.triggeredSpace=false;
  this.facingLeft=false;
  this.rockingAngle=0;
  this.rockingSpd=1;
  this.rockingAngleOffset=0.2;
  this.flipVal=1;
  this.flipSpd=8;
  this.entering=null;
  this.offsetV=new Vector(0,0);
  this.recoilMag=10;

  
  this.tpCooldownCounter=0;
this.tpCooldown=function(){
    this.tpCooldownCounter=1;
  };
  this.tick=function(dt){
    this.vel=new Vector(0,0);
    this.offsetV=this.offsetV.scale(0.9);
    if(this.offsetV.mag<0.1)this.offsetV=new Vector(0,0);
    if(this.tpCooldownCounter>0)this.tpCooldownCounter-=Math.min(dt,this.tpCooldownCounter);

    // if(mouseButtonClicked[0]){
    //     Game.handler.things.push(new Grass(this.x,this.y));
    //     console.log("new Grass("+this.x+","+this.y+")");
    // }
    if(this.entering==null&&fadeTime==0){
    if(keyPressed[" "])this.triggeredSpace=true;
        if(keyPressed["W"]||keyPressed["w"]||keyPressed["ArrowUp"]){
        this.vel.y+=-5;
        }
        if(keyPressed["S"]||keyPressed["s"]||keyPressed["ArrowDown"]){
            
            this.vel.y+=5;
        }
        if(keyPressed["A"]||keyPressed["a"]||keyPressed["ArrowLeft"]){
            this.vel.x+=-8;
        }
        if(keyPressed["D"]||keyPressed["d"]||keyPressed["ArrowRight"]){
            this.vel.x+=8;
        }
    }
    

    this.hitbox.pos=this.hitbox.pos.add(this.vel.normalize().scale((1-this.triggeredSpace*0.5)*this.spd*dt));
    this.knifeHitbox.pos=this.hitbox.pos;
    if(Game.handler.interior==null){
        for(let i=0;i< Game.handler.things.length;i++){
            let thing=Game.handler.things[i];
            if(thing.doorHitbox!=null&&this.hitbox.collisionDetection(thing.doorHitbox)&&thing.canEnter){
                thing.canEnter=false;
                this.entering=thing;
                console.log(this.entering);
                fade(10,Game.handler.enterDoor);
            }
            if(!thing.notSolid)
            this.hitbox.pos=this.hitbox.pos.add(this.hitbox.collisionResolution(thing.hitbox));
            // console.log(this.hitbox.collisionResolution(thing.hitbox))
        }
    }else{
        for(let i=0;i< Game.handler.interior.things.length;i++){
            let thing=Game.handler.interior.things[i];
            if(thing.doorHitbox!=null&&this.hitbox.collisionDetection(thing.doorHitbox)&&thing.canEnter){
                thing.canEnter=false;
                this.entering=thing;
                // console.log("door");
                fade(10,Game.handler.exitDoor);
            }
            if(!thing.notSolid)
            this.hitbox.pos=this.hitbox.pos.add(this.hitbox.collisionResolution(thing.hitbox));
            // console.log(this.hitbox.collisionResolution(thing.hitbox))
        }
    }
    
    this.imageHitbox.pos=this.hitbox.pos;
    if(this.vel.mag<=0){
        this.rockingAngle=0;
    }else{
        this.rockingAngle+=this.rockingSpd*dt;
        if(this.rockingAngle<(-this.rockingAngleOffset)){
            this.rockingSpd=-this.rockingSpd;
            this.rockingAngle=-this.rockingAngleOffset;
        }
        if(this.rockingAngle>this.rockingAngleOffset){
            this.rockingSpd=-this.rockingSpd;
            this.rockingAngle=this.rockingAngleOffset;
        }
    }

    
    if(this.vel.x<0)this.facingLeft=true;
    else if(this.vel.x>0)this.facingLeft=false;
    if(this.facingLeft){
        this.flipVal-=this.flipSpd*dt;
        
        if(this.flipVal<-1)this.flipVal=-1;
    }else{
        this.flipVal+=this.flipSpd*dt;
        if(this.flipVal>1)this.flipVal=1;
    }
    this.x=this.hitbox.pos.x;
    this.y=this.hitbox.pos.y;

    
    this.angle+=(this.angleSpdMin+((this.cooldownCounter/this.cooldown-0.3)/0.7)*(this.angleSpdMax-this.angleSpdMin))*dt;
    this.angle%=2*Math.PI;
    // this.angle=0;
    this.cooldownCounter+=dt;
    if(this.cooldown-this.cooldownCounter<0 || (this.triggeredSpace&&!keyPressed[" "])){
        this.triggeredSpace=false;
        if(this.cooldownCounter/this.cooldown>0.3){
            playSound(GameAudio.blitz,Math.random()*0.2+0.9);
            this.cooldownCounter=0;
            this.offsetV=new Vector(Math.cos(this.angle),Math.sin(this.angle)).scale(-this.recoilMag);
            if(Game.handler.interior==null){
                            Game.handler.bullets.push(new Fireball(this.x,this.y,new Vector(Math.cos(this.angle),Math.sin(this.angle))));

            }else{
                            Game.handler.interior.bullets.push(new Fireball(this.x,this.y,new Vector(Math.cos(this.angle),Math.sin(this.angle))));

            }
        }
    }
  };
  this.render=function(ctx){
    ctx.save();
    ctx.fillStyle="#ff0000";
    ctx.beginPath();
    ctx.moveTo(this.hitbox.pos.x+this.hitbox.pts[0].x,this.hitbox.pos.y+this.hitbox.pts[0].y);
    for(let i=1;i<this.hitbox.pts.length;i++){
      
      let pt=this.hitbox.pts[i];
      ctx.lineTo(this.hitbox.pos.x+pt.x,this.hitbox.pos.y+pt.y);
      
    }
    ctx.lineTo(this.hitbox.pos.x+this.hitbox.pts[0].x,this.hitbox.pos.y+this.hitbox.pts[0].y);
    ctx.closePath();
    // ctx.fill();
    ctx.save();
    ctx.translate(this.x,this.y+16);
    ctx.translate(this.offsetV.x,this.offsetV.y);
    ctx.rotate(this.rockingAngle);
    ctx.scale(this.flipVal,1);
    
    if(this.cooldownCounter/this.cooldown>0.3)ctx.drawImage(mage_alert,-16,-32);
    else ctx.drawImage(mage,-16,-32);
    ctx.restore();
    
    if(this.cooldownCounter/this.cooldown<0.3);
    else if(this.cooldownCounter/this.cooldown<0.6){
        ctx.drawImage(onmage_exclamationmark,this.x-8,this.y+16-64);
    }
    else if(this.cooldownCounter/this.cooldown<0.9){
        ctx.drawImage(onmage_exclamationmark,this.x-16,this.y+16-64);
        ctx.drawImage(onmage_exclamationmark,this.x-4,this.y+16-64);
    }else{
        ctx.drawImage(onmage_exclamationmark,this.x-20,this.y+16-64);
        ctx.drawImage(onmage_exclamationmark,this.x-8,this.y+16-64);
        ctx.drawImage(onmage_exclamationmark,this.x+4,this.y+16-64);
    }
    ctx.restore();
    
    if(this.triggeredSpace){
        
    if(this.cooldownCounter/this.cooldown>0.3){
    Game.ctx[ui].save();
        Game.ctx[ui].translate(-(Game.camera.x-Game.WIDTH/2),-(Game.camera.y-Game.HEIGHT/2));
            Game.ctx[ui].scale(Game.scale,Game.scale);
        Game.ctx[ui].translate(this.x,this.y);
        Game.ctx[ui].rotate(this.angle);
        
        Game.ctx[ui].drawImage(fire_arrow,10,-8);
    
    Game.ctx[ui].restore();
    }
    
    Game.ctx[ui].save();
    Game.ctx[ui].scale(Game.scale,Game.scale);
    if(this.cooldownCounter/this.cooldown>0.3){
            Game.ctx[ui].drawImage(heartburn_meter_fill,Game.WIDTH/Game.scale-56,Game.HEIGHT/2/Game.scale-72);

    }else{
        
    Game.ctx[ui].fillStyle="#4952a6";
        Game.ctx[ui].fillRect(Game.WIDTH/Game.scale-50,Game.HEIGHT/2/Game.scale-64,40,107);//12 min & 107 max
    
    }
    
    Game.ctx[ui].fillStyle="#4a2622";
    Game.ctx[ui].fillRect(Game.WIDTH/Game.scale-50,Game.HEIGHT/2/Game.scale-64,40,(1-this.cooldownCounter/this.cooldown)*(107-12)+12);//12 min & 107 max
    Game.ctx[ui].drawImage(heartburn_meter,Game.WIDTH/Game.scale-56,Game.HEIGHT/2/Game.scale-72);
    
    // Game.ctx[ui].drawImage(heartImg,Game.WIDTH/Game.scale-56+2,Game.HEIGHT/2/Game.scale+40);
    
    // Game.ctx[ui].drawImage(heartImg,Game.WIDTH/Game.scale-56+16+2,Game.HEIGHT/2/Game.scale+40);
    
    // Game.ctx[ui].drawImage(heartImg,Game.WIDTH/Game.scale-56+16+16+2,Game.HEIGHT/2/Game.scale+40);
    
    Game.ctx[ui].restore();

    Game.ctx[ui].save();
            Game.ctx[ui].fillStyle="#ffffff";
             Game.ctx[ui].font = "32px Monospace";
             
             
            Game.ctx[ui].fillText("Property Damage:", Game.WIDTH-300,32);
            
            Game.ctx[ui].fillStyle="#ff0000";
            Game.ctx[ui].fillText("-$"+Game.handler.propertyDamage, Game.WIDTH-300,64);
            
            Game.ctx[ui].fillStyle="#ffffff";
             Game.ctx[ui].font = "32px Monospace";
             
             
            Game.ctx[ui].fillText("Altars Remaining:", 32,32);
            
            Game.ctx[ui].fillStyle="#ff0000";
            Game.ctx[ui].fillText(""+Game.handler.altars, 32,64);
            
            
            Game.ctx[ui].restore();
    }
    
    let gradient = Game.ctx[ui].createRadialGradient(
    Game.WIDTH/2, Game.HEIGHT/2, Game.WIDTH*Math.max(0.1,(1-(Math.max(this.cooldownCounter/this.cooldown,0.3)-0.3)/0.7)),          // center, radius 0
    Game.WIDTH/2, Game.HEIGHT/2, Game.WIDTH      // same center, full radius
);

gradient.addColorStop(0, "rgba(255,0,0,0)");

// gradient.addColorStop(0.01, "rgba(255,255,0,.1)");

// gradient.addColorStop(0.02, "rgba(255,0,0,0.1)");
gradient.addColorStop(1, "rgba(255,0,0,1)");

Game.ctx[ui].fillStyle = gradient;
Game.ctx[ui].beginPath();
Game.ctx[ui].arc(Game.WIDTH/2, Game.HEIGHT/2, Game.WIDTH, 0, Math.PI * 2);
Game.ctx[ui].fill();

if(Game.handler.interior==null){
let mag=0;
if(this.hitbox.pos.x<-320){
    mag=Math.max(mag,Math.abs(-320-this.hitbox.pos.x));
}

if(this.hitbox.pos.x>2200-320){
    mag=Math.max(mag,Math.abs(2200-320-this.hitbox.pos.x));
}

if(this.hitbox.pos.y<-360){
    mag=Math.max(mag,Math.abs(-360-this.hitbox.pos.y));
}
if(this.hitbox.pos.y>960-360){
    mag=Math.max(mag,Math.abs(960-360-this.hitbox.pos.y));
}
if(mag>0){
    let gradient = Game.ctx[ui].createRadialGradient(
    Game.WIDTH/2, Game.HEIGHT/2, Game.WIDTH*Math.max(0,(200-mag)/200),          // center, radius 0
    Game.WIDTH/2, Game.HEIGHT/2, Game.WIDTH      // same center, full radius
);

gradient.addColorStop(0, "rgba(0,0,0,0)");

gradient.addColorStop(0.01, "rgba(0,0,0,.1)");

gradient.addColorStop(0.02, "rgba(0,0,0,0.1)");
gradient.addColorStop(1, "rgba(0,0,0,1)");

Game.ctx[ui].fillStyle = gradient;
Game.ctx[ui].beginPath();
Game.ctx[ui].arc(Game.WIDTH/2, Game.HEIGHT/2, Game.WIDTH, 0, Math.PI * 2);
Game.ctx[ui].fill();
}
if(mag>200){
    fade(20,function(){
                        Game.handler=new RunEndingHandler(Game.handler.propertyDamage);
                        Game.camera.x=0;
                        
                        Game.camera.y=0;
                    });
}
}

if(Game.handler.countdown<=60){
    let gradient = Game.ctx[ui].createRadialGradient(
    Game.WIDTH/2, Game.HEIGHT/2, Game.WIDTH*Math.max(0,1-(60-Game.handler.countdown)/60),          // center, radius 0
    Game.WIDTH/2, Game.HEIGHT/2, Game.WIDTH      // same center, full radius
);

gradient.addColorStop(0, "rgba(0,0,0,0)");

gradient.addColorStop(0.01, "rgba(0,0,0,.1)");

gradient.addColorStop(0.02, "rgba(0,0,0,0.1)");
gradient.addColorStop(1, "rgba(0,0,0,1)");

Game.ctx[ui].fillStyle = gradient;
Game.ctx[ui].beginPath();
Game.ctx[ui].arc(Game.WIDTH/2, Game.HEIGHT/2, Game.WIDTH, 0, Math.PI * 2);
Game.ctx[ui].fill();
}
Game.ctx[lightingCtx].save();

        Game.ctx[lightingCtx].translate(-(Game.camera.x-Game.WIDTH/2),-(Game.camera.y-Game.HEIGHT/2));
            Game.ctx[lightingCtx].scale(Game.scale,Game.scale);
drawGlow(Game.ctx[lightingCtx],this.hitbox.pos.x,this.hitbox.pos.y,64,255,255,127);
Game.ctx[lightingCtx].restore();
                // ctx.strokeRect(-320,-360,2200,960);

  };
}