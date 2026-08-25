function Fireball(x,y,d){
    this.x=x;
    this.y=y;
    this.notSolid=true;
  this.hitbox=new Polygon(x,y,new Vector(-8,-8),new Vector(8,-8),new Vector(8,8),new Vector(-8,8));

  this.spd=200;
  this.dir=d;
  this.immunity=0.1;

  this.garbageCollect=false;


  
    this.exploding=-1;
    this.explodeLength=0.5;

this.aboveFrontEdge=function(player){return false};
  this.tick=function(dt){
    // console.log(this.exploding);
    // console.log("fireball tick");
    if(this.exploding==this.explodeLength){
        playSound(GameAudio.explode,Math.random()*0.2+1.1);
    }
    if(this.exploding>0){
        this.exploding-=Math.min(dt,this.exploding);
        
    }
    if(this.exploding==0)this.garbageCollect=true;
    if(this.exploding<0)
    this.hitbox.pos=this.hitbox.pos.add(this.dir.normalize().scale(this.spd*dt));
    
    if(this.immunity<=0){
            if(Game.handler.interior==null){
            for(let i=0;i< Game.handler.things.length;i++){
                let thing=Game.handler.things[i];
                
                if(this.exploding<0&&thing.destructableHitbox!=null){
                    if(this.hitbox.collisionDetection(thing.destructableHitbox)){
                        thing.hit(this);
                        
                        // this.exploding=this.explodeLength;
                    }
                }
                //this.hitbox.pos=this.hitbox.pos.add(this.hitbox.collisionResolution(thing.hitbox));
                // console.log(this.hitbox.collisionResolution(thing.hitbox))
            }
        }else{
            for(let i=0;i< Game.handler.interior.things.length;i++){
                let thing=Game.handler.interior.things[i];
                if(this.exploding<0&&thing.destructableHitbox!=null){
                    if(this.hitbox.collisionDetection(thing.destructableHitbox)){
                        thing.hit(this);
                        // this.exploding=this.explodeLength;
                    }
                }
                
            }
        }
        this.immunity=0;
    }else this.immunity-=dt;
    

    this.x=this.hitbox.pos.x;
    
    this.y=this.hitbox.pos.y+40;
    
  };
  this.render=function(ctx){
    
    // console.log("fireball render");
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
    ctx.restore();
    let checkpoints=[
        0.1,
        0.2,
        0.3,
        0.4,
        0.5,
        0.6,
        0.7,
        0.8,
        0.9
    ];
    if(this.exploding>=0){
        for(let i=0;i<checkpoints.length;i++){
            if(i>8)break;
            if(checkpoints[i]>1-this.exploding/this.explodeLength){
                ctx.save();
                ctx.translate(this.hitbox.pos.x,this.hitbox.pos.y);
                ctx.drawImage(explosionsheet,i*64,0,64,64,-32,-32,64,64);
                ctx.restore();
                break;
            }
        }
    }else{
        ctx.save();
        ctx.translate(this.hitbox.pos.x,this.hitbox.pos.y);
        ctx.rotate(5*Math.PI/4+Math.atan2(this.dir.y,this.dir.x));
        ctx.drawImage(fillerball,-9,-16);
        ctx.restore();
    }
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


