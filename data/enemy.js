function Enemy(x,y,spd=60,canshoot=false){
    this.x=x;
    this.y=y;
  this.hitbox=new Polygon(x,y,new Vector(-8,-16),new Vector(8,-16),new Vector(8,20),new Vector(-8,20));
  this.imageHitbox=new Polygon(x,y,new Vector(-12,0),new Vector(12,0),new Vector(12,16),new Vector(-12,16));
  this.destructableHitbox=new Polygon(x,y,new Vector(-8,-16),new Vector(8,-16),new Vector(8,20),new Vector(-8,20));
  
  this.canshoot=canshoot;
  this.vel=new Vector(0,0);
  this.spd=spd;
  this.angle=0;
  this.angleSpd=1;
  this.angleSpdMin=1;
  this.angleSpdMax=20;
  this.cooldown=2;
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

  this.changeDir=Math.random()*4+1;
  
  this.tpCooldownCounter=0;

  this.hit=function(ball){
    
    ball.exploding=ball.explodeLength;
    this.destructableHitbox=null;
    this.notSolid=true;
    Game.handler.interior.enemies--;
    playSound(GameAudio.hit,Math.random()*0.2+0.9);
  };
this.tpCooldown=function(){
    this.tpCooldownCounter=1;
  };
  
 this.aboveFrontEdge=function(player){
    return player.y<this.y;

  }


  this.tick=function(dt){
    
    if(this.destructableHitbox==null)return;
    this.offsetV=this.offsetV.scale(0.9);
    if(this.offsetV.mag<0.1)this.offsetV=new Vector(0,0);
    if(this.tpCooldownCounter>0)this.tpCooldownCounter-=Math.min(dt,this.tpCooldownCounter);
    this.changeDir-=dt;
    if(this.changeDir<0){
        this.changeDir=Math.random()*4+1;
        let theta=Math.random()*Math.PI*2;
    this.vel=new Vector(Math.cos(theta),Math.sin(theta));
    }

    

    this.hitbox.pos=this.hitbox.pos.add(this.vel.normalize().scale(this.spd*dt));
    this.destructableHitbox.pos=this.hitbox.pos;
    if(Game.handler.interior==null){
        for(let i=0;i< Game.handler.things.length;i++){
            let thing=Game.handler.things[i];
           if(thing==this)continue;
           
            if(!thing.notSolid){    
                let tempV=this.hitbox.collisionResolution(thing.hitbox);
                
            this.hitbox.pos=this.hitbox.pos.add(tempV);
            this.vel=this.vel.add(tempV);
            }
            // console.log(this.hitbox.collisionResolution(thing.hitbox))
        }
    }else{
        for(let i=0;i< Game.handler.interior.things.length;i++){
            let thing=Game.handler.interior.things[i];
           if(thing==this)continue;
            if(!thing.notSolid){    
                let tempV=this.hitbox.collisionResolution(thing.hitbox);
                
            this.hitbox.pos=this.hitbox.pos.add(tempV);
            this.vel=this.vel.add(tempV);
            }// console.log(this.hitbox.collisionResolution(thing.hitbox))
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

    this.angle=Math.atan2(Game.handler.player.hitbox.pos.y-this.hitbox.pos.y,Game.handler.player.hitbox.pos.x-this.hitbox.pos.x);
    this.cooldownCounter+=dt;
    if(this.cooldown-this.cooldownCounter<0){
        this.cooldownCounter=0;
        if(this.canshoot){
            this.offsetV=new Vector(Math.cos(this.angle),Math.sin(this.angle)).scale(-this.recoilMag);
            if(Game.handler.interior==null){
                            // Game.handler.bullets.push(new Fireball(this.x,this.y,new Vector(Math.cos(this.angle),Math.sin(this.angle))));
        Game.handler.bullets.push(new Knife(this.hitbox.pos.x,this.hitbox.pos.y,new Vector(Game.handler.player.hitbox.pos.x-this.hitbox.pos.x,Game.handler.player.hitbox.pos.y-this.hitbox.pos.y)))

            }else{
                            // Game.handler.interior.bullets.push(new Fireball(this.x,this.y,new Vector(Math.cos(this.angle),Math.sin(this.angle))));
        Game.handler.interior.bullets.push(new Knife(this.hitbox.pos.x,this.hitbox.pos.y,new Vector(Game.handler.player.hitbox.pos.x-this.hitbox.pos.x,Game.handler.player.hitbox.pos.y-this.hitbox.pos.y)))

            }
        }
            
        
    }
    if(!this.canshoot)this.cooldownCounter=0;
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
    // if(this.destructableHitbox!=null)drawHitbox(ctx,this.destructableHitbox);
    ctx.save();
    ctx.translate(this.x,this.y+16);
    ctx.translate(this.offsetV.x,this.offsetV.y);
    ctx.rotate(this.rockingAngle);
    ctx.scale(this.flipVal,1);
    if(this.destructableHitbox!=null){
        
    if(this.cooldownCounter/this.cooldown>0.3)ctx.drawImage(enemy_armed,-16,-32);
    else ctx.drawImage(enemyImg,-16,-32);

    
Game.ctx[lightingCtx].save();

        Game.ctx[lightingCtx].translate(-(Game.camera.x-Game.WIDTH/2),-(Game.camera.y-Game.HEIGHT/2));
            Game.ctx[lightingCtx].scale(Game.scale,Game.scale);
drawGlow(Game.ctx[lightingCtx],this.hitbox.pos.x,this.hitbox.pos.y,64,255,0,0);
Game.ctx[lightingCtx].restore();
    }
    ctx.restore();
   if(Game.handler.player.triggeredSpace&&this.destructableHitbox!=null){
        Game.ctx[ui].save();
         Game.ctx[ui].translate(-(Game.camera.x-Game.WIDTH/2),-(Game.camera.y-Game.HEIGHT/2));
            Game.ctx[ui].scale(Game.scale,Game.scale);
             Game.ctx[ui].translate(this.x,this.y+16);
    Game.ctx[ui].translate(this.offsetV.x,this.offsetV.y);
    Game.ctx[ui].rotate(this.rockingAngle);
    Game.ctx[ui].scale(this.flipVal,1);
        Game.ctx[ui].drawImage(enemy_outline,-16,-32);
        
        Game.ctx[ui].restore();
    }
    ctx.restore();
    
  };
}


function Knife(x,y,d){
    this.x=x;
    this.y=y;
    this.notSolid=true;
  this.hitbox=new Polygon(x,y,new Vector(-3,-3),new Vector(-3,3),new Vector(3,3),new Vector(3,-3));

  this.spd=140;
  this.dir=d;

  this.garbageCollect=false;


  
    this.exploding=-1;
    this.explodeLength=0.5;

this.aboveFrontEdge=function(player){return false};
  this.tick=function(dt){
    // console.log(this.exploding);
    // console.log("fireball tick");
    
    if(this.exploding==0)this.garbageCollect=true;
    if(this.exploding<0)
    this.hitbox.pos=this.hitbox.pos.add(this.dir.normalize().scale(this.spd*dt));
    
   if(this.hitbox.collisionDetection(Game.handler.player.knifeHitbox)){
    Game.handler.player.cooldownCounter=Game.handler.player.cooldown;
    playSound(GameAudio.hit,Math.random()*0.2+0.9);
    this.garbageCollect=true;
   }
   if(Math.hypot(this.hitbox.pos.x-Game.handler.player.hitbox.pos.x,this.hitbox.pos.y-Game.handler.player.hitbox.pos.y)>900){
    this.garbageCollect=true;
   }
    

    this.x=this.hitbox.pos.x;
    
    this.y=this.hitbox.pos.y+40;
    
  };
  this.render=function(ctx){
    
    // console.log("fireball render");
    ctx.save();
    ctx.fillStyle="#ff0000";
    // ctx.beginPath();
    // ctx.moveTo(this.hitbox.pos.x+this.hitbox.pts[0].x,this.hitbox.pos.y+this.hitbox.pts[0].y);
    // for(let i=1;i<this.hitbox.pts.length;i++){
      
    //   let pt=this.hitbox.pts[i];
    //   ctx.lineTo(this.hitbox.pos.x+pt.x,this.hitbox.pos.y+pt.y);
      
    // }
    // ctx.lineTo(this.hitbox.pos.x+this.hitbox.pts[0].x,this.hitbox.pos.y+this.hitbox.pts[0].y);
    // ctx.closePath();
    // ctx.fill();
    ctx.restore();
    
        ctx.save();
        ctx.translate(this.hitbox.pos.x,this.hitbox.pos.y);
        ctx.rotate(Math.PI/2+Math.atan2(this.dir.y,this.dir.x));
        ctx.drawImage(knifeimg,-3,-7);
        ctx.restore();
    
    // ctx.save();
    // ctx.translate(this.x,this.y+16);
    // ctx.rotate(this.rockingAngle);
    // ctx.scale(this.flipVal,1);
    
    // if(this.cooldownCounter/this.cooldown>0.3)ctx.drawImage(mage_alert,-16,-32);
    // else ctx.drawImage(mage,-16,-32);
    // ctx.restore();
    
    // if(this.cooldownCounter/this.cooldown<0.3);
    // else if(this.cooldownCounter/this.cooldown<0.6){
    //     ctx.drawImage(onmage_exclamationmark,this.x-8,this.y+16-64);
    // }
    // else if(this.cooldownCounter/this.cooldown<0.9){
    //     ctx.drawImage(onmage_exclamationmark,this.x-16,this.y+16-64);
    //     ctx.drawImage(onmage_exclamationmark,this.x-4,this.y+16-64);
    // }else{
    //     ctx.drawImage(onmage_exclamationmark,this.x-20,this.y+16-64);
    //     ctx.drawImage(onmage_exclamationmark,this.x-8,this.y+16-64);
    //     ctx.drawImage(onmage_exclamationmark,this.x+4,this.y+16-64);
    // }
    // ctx.restore();
    
    // if(this.triggeredSpace){
        
    // if(this.cooldownCounter/this.cooldown>0.3){
    // Game.ctx[ui].save();
    //     Game.ctx[ui].translate(-(Game.camera.x-Game.WIDTH/2),-(Game.camera.y-Game.HEIGHT/2));
    //         Game.ctx[ui].scale(Game.scale,Game.scale);
    //     Game.ctx[ui].translate(this.x,this.y);
    //     Game.ctx[ui].rotate(this.angle);
        
    //     Game.ctx[ui].drawImage(fire_arrow,10,-8);
    
    // Game.ctx[ui].restore();
    // }
    
    // Game.ctx[ui].save();
    // Game.ctx[ui].scale(Game.scale,Game.scale);
    // if(this.cooldownCounter/this.cooldown>0.3){
    //         Game.ctx[ui].drawImage(heartburn_meter_fill,Game.WIDTH/Game.scale-56,Game.HEIGHT/2/Game.scale-72);

    // }else{
        
    // Game.ctx[ui].fillStyle="#4952a6";
    //     Game.ctx[ui].fillRect(Game.WIDTH/Game.scale-50,Game.HEIGHT/2/Game.scale-64,40,107);//12 min & 107 max
    
    // }
    
    // Game.ctx[ui].fillStyle="#4a2622";
    // Game.ctx[ui].fillRect(Game.WIDTH/Game.scale-50,Game.HEIGHT/2/Game.scale-64,40,(1-this.cooldownCounter/this.cooldown)*(107-12)+12);//12 min & 107 max
    // Game.ctx[ui].drawImage(heartburn_meter,Game.WIDTH/Game.scale-56,Game.HEIGHT/2/Game.scale-72);
    
    // Game.ctx[ui].restore();
    // }
  };
}