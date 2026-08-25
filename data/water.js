function WaterShort(x,y){
    this.x=x;
  this.hitbox=new Polygon(x,y,new Vector(0,0), new Vector(187,0), new Vector(474,-179), new Vector(283,-179));
  this.imageHitbox=new Polygon(x-68,y-184
    ,new Vector(5,32)
,new Vector(12,88)
,new Vector(75,109)
,new Vector(163,89)
,new Vector(129,23)
,new Vector(80,2));
  this.doorHitbox=null;
   this.vel=new Vector(0,0);
  this.y=y-200;
  this.spd=0;
  this.imageAlpha=1;
  this.imageAlphaFadeSpd=1;
  this.imageAlphaFade=false;
  this.flipped=1-2*Math.floor(Math.random()*2);
  this.aboveFrontEdge=function(player){
    return false;

  }
  this.tick=function(dt){
    // if(this.imageHitbox.collisionDetection(Game.handler.player.imageHitbox)){
    //   this.imageAlpha-=this.imageAlphaFadeSpd*dt;
    //   this.imageAlpha=Math.max(this.imageAlpha,0.2);
    //   console.log(true);
    // }else{
    //   this.imageAlpha+=this.imageAlphaFadeSpd*dt;
    //   this.imageAlpha=Math.min(this.imageAlpha,1);
    // }
    // this.vel=new Vector(0,0);

    // if(keyPressed["w"]){
    //     this.vel.y+=-5;
    // }
    // if(keyPressed["s"]){
        
    //     this.vel.y+=5;
    // }
    // if(keyPressed["a"]){
    //     this.vel.x+=-8;
    // }
    // if(keyPressed["d"]){
    //     this.vel.x+=8;
    // }

    // this.hitbox.pos=this.hitbox.pos.add(this.vel.normalize().scale(this.spd*dt));
    // this.x=this.hitbox.pos.x;
    // this.y=this.hitbox.pos.y;
  };
  this.render=function(ctx){
    ctx.fillStyle="#1f132b";
    ctx.beginPath();
    ctx.moveTo(this.hitbox.pos.x+this.hitbox.pts[0].x,this.hitbox.pos.y+this.hitbox.pts[0].y);
    for(let i=1;i<this.hitbox.pts.length;i++){
      
      let pt=this.hitbox.pts[i];
      ctx.lineTo(this.hitbox.pos.x+pt.x,this.hitbox.pos.y+pt.y);
      
    }
    ctx.lineTo(this.hitbox.pos.x+this.hitbox.pts[0].x,this.hitbox.pos.y+this.hitbox.pts[0].y);
    ctx.closePath();
     ctx.fill();
    ctx.fillStyle="#ff00ff";
    // drawHitbox(ctx,this.doorHitbox);
    ctx.save();
    ctx.globalAlpha=this.imageAlpha;
    ctx.drawImage(water_short_1,this.hitbox.pos.x,this.hitbox.pos.y-179);
    ctx.restore();
    
  };
}



function WaterLong(x,y){
    this.x=x;
  this.hitbox=new Polygon(x,y,new Vector(0,0), new Vector(187,0), new Vector(571,-239), new Vector(380,-239));
  this.imageHitbox=new Polygon(x-68,y-184
    ,new Vector(5,32)
,new Vector(12,88)
,new Vector(75,109)
,new Vector(163,89)
,new Vector(129,23)
,new Vector(80,2));
  this.doorHitbox=null;
   this.vel=new Vector(0,0);
  this.y=y-240;
  this.spd=0;
  this.imageAlpha=1;
  this.imageAlphaFadeSpd=1;
  this.imageAlphaFade=false;
  this.flipped=1-2*Math.floor(Math.random()*2);
  this.aboveFrontEdge=function(player){
    return false;

  }
  this.tick=function(dt){
    // if(this.imageHitbox.collisionDetection(Game.handler.player.imageHitbox)){
    //   this.imageAlpha-=this.imageAlphaFadeSpd*dt;
    //   this.imageAlpha=Math.max(this.imageAlpha,0.2);
    //   console.log(true);
    // }else{
    //   this.imageAlpha+=this.imageAlphaFadeSpd*dt;
    //   this.imageAlpha=Math.min(this.imageAlpha,1);
    // }
    // this.vel=new Vector(0,0);

    // if(keyPressed["w"]){
    //     this.vel.y+=-5;
    // }
    // if(keyPressed["s"]){
        
    //     this.vel.y+=5;
    // }
    // if(keyPressed["a"]){
    //     this.vel.x+=-8;
    // }
    // if(keyPressed["d"]){
    //     this.vel.x+=8;
    // }

    // this.hitbox.pos=this.hitbox.pos.add(this.vel.normalize().scale(this.spd*dt));
    // this.x=this.hitbox.pos.x;
    // this.y=this.hitbox.pos.y;
  };
  this.render=function(ctx){
    ctx.fillStyle="#1f132b";
    ctx.beginPath();
    ctx.moveTo(this.hitbox.pos.x+this.hitbox.pts[0].x,this.hitbox.pos.y+this.hitbox.pts[0].y);
    for(let i=1;i<this.hitbox.pts.length;i++){
      
      let pt=this.hitbox.pts[i];
      ctx.lineTo(this.hitbox.pos.x+pt.x,this.hitbox.pos.y+pt.y);
      
    }
    ctx.lineTo(this.hitbox.pos.x+this.hitbox.pts[0].x,this.hitbox.pos.y+this.hitbox.pts[0].y);
    ctx.closePath();
     ctx.fill();
    ctx.fillStyle="#ff00ff";
    // drawHitbox(ctx,this.doorHitbox);
    ctx.save();
    ctx.globalAlpha=this.imageAlpha;
    ctx.drawImage(water_long_1,this.hitbox.pos.x,this.hitbox.pos.y-239);
    ctx.restore();
    
  };
}