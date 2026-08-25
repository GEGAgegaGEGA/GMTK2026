function Tree(x,y){
    this.x=x;
  this.hitbox=new Polygon(x,y,new Vector(0,0), new Vector(32,0), new Vector(32,-16), new Vector(0,-16));
  this.destructableHitbox=new Polygon(x,y,new Vector(0,0), new Vector(32,0), new Vector(32,-48), new Vector(0,-48));
  
  this.imageHitbox=new Polygon(x-68,y-184
    ,new Vector(5,32)
,new Vector(12,88)
,new Vector(75,109)
,new Vector(163,89)
,new Vector(129,23)
,new Vector(80,2));
  this.doorHitbox=null;
   this.vel=new Vector(0,0);
  this.y=y;
  this.spd=0;
  this.imageAlpha=1;
  this.imageAlphaFadeSpd=1;
  this.imageAlphaFade=false;
  this.flipped=1-2*Math.floor(Math.random()*2);

  this.shake=0;
  this.offsetMag=5;
  this.offsetV=new Vector(0,0);
  this.hit=function(ball){
    ball.exploding=ball.explodeLength;
    this.destructableHitbox=null;
    this.shake=0.3;
  };

  this.aboveFrontEdge=function(player){
    if(player.x>=this.x-48&&player.x<=this.x+180){
      return player.y<this.y-16;
    }else if(player.x>=this.x+180&&player.x<=this.x+280){
      return player.y<Math.min((((-45)/(72))*(player.x-(this.x+180))),(((-45)/(72))*(240-180)))+this.y-16;
    }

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
    if(this.imageHitbox.collisionDetection(Game.handler.player.imageHitbox)){
      this.imageAlpha-=this.imageAlphaFadeSpd*dt;
      this.imageAlpha=Math.max(this.imageAlpha,0.2);
      // console.log(true);
    }else{
      this.imageAlpha+=this.imageAlphaFadeSpd*dt;
      this.imageAlpha=Math.min(this.imageAlpha,1);
    }
    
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
    // ctx.fill();
    ctx.fillStyle="#ff00ff";
    // drawHitbox(ctx,this.doorHitbox);
    ctx.save();
    ctx.globalAlpha=this.imageAlpha;
    ctx.translate(this.imageHitbox.pos.x+87,this.imageHitbox.pos.y+100);
    ctx.scale(this.flipped,1);
    ctx.save();
    ctx.translate(this.offsetV.x,this.offsetV.y);
    
    
    if(this.destructableHitbox==null){
        ctx.drawImage(deadtree,-87,-100);
    }else{
        ctx.drawImage(tree,-87,-100);
        if(Game.handler.player.triggeredSpace){
        Game.ctx[ui].save();
         Game.ctx[ui].translate(-(Game.camera.x-Game.WIDTH/2),-(Game.camera.y-Game.HEIGHT/2));
            Game.ctx[ui].scale(Game.scale,Game.scale);
    Game.ctx[ui].translate(this.imageHitbox.pos.x+87,this.imageHitbox.pos.y+100);
    Game.ctx[ui].scale(this.flipped,1);
        Game.ctx[ui].drawImage(tree_outline,-87,-100);
        
        Game.ctx[ui].restore();
    }
    }
    ctx.restore();
    ctx.restore();
    
  };
}

function Grass(x,y){
    this.x=x;
  this.hitbox=new Polygon(-10000,-10000,new Vector(0,0), new Vector(32,0), new Vector(32,-16), new Vector(0,-16));
  this.doorHitbox=null;
   this.vel=new Vector(0,0);
  this.y=y;
  this.spd=0;
  this.imageAlpha=1;
  this.imageAlphaFadeSpd=1;
  this.imageAlphaFade=false;
  this.flipped=1-2*Math.floor(Math.random()*2);

  this.shake=0;
  this.offsetMag=5;
  this.offsetV=new Vector(0,0);
  this.hit=function(ball){
    ball.exploding=ball.explodeLength;
    this.destructableHitbox=null;
    this.shake=0.3;
  };

  this.aboveFrontEdge=function(player){
    return player.y<this.y;

  }
  this.tick=function(dt){
    
    
  };
  this.render=function(ctx){
    ctx.fillStyle="#1f132b";
    ctx.fillStyle="#ff00ff";
    // drawHitbox(ctx,this.doorHitbox);
    ctx.save();
    ctx.globalAlpha=this.imageAlpha;
    ctx.translate(this.x,this.y);
    ctx.scale(this.flipped,1);
    ctx.drawImage(grass,-13,-13);

    ctx.restore();
    
  };
}