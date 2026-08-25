function House(x,y){
    this.x=x;
    this.imgNum=Math.floor(Math.random()*13);
  this.hitbox=new Polygon(x,y,new Vector(0,0), new Vector(180,0), new Vector(252,-45), new Vector(72,-45));
  
  this.imageHitbox=new Polygon(x,y,new Vector(0,-214),new Vector(260,-214),new Vector(240,-56),new Vector(0,-12));
  this.doorHitbox=new Polygon(x+78+8,y+9,new Vector(-8,-2-8), new Vector(32-8,-2-8), new Vector(32-8,-16-8),new Vector(0-8,-16-8), );
  this.vel=new Vector(0,0);
  this.y=y;
  this.spd=0;
  this.imageAlpha=1;
  this.imageAlphaFadeSpd=1;
  this.imageAlphaFade=false;

  this.shake=0;
  this.offsetMag=5;
  this.offsetV=new Vector(0,0);

  this.interior=null;
this.canEnter=true;
this.exploded=false;


this.destructableHitbox=new Polygon(x,y,new Vector(0,0), new Vector(180,0), new Vector(252,-45), new Vector(72,-45));
  this.hit=function(ball){
    ball.exploding=ball.explodeLength;
    this.shake=0.3;
    if(!this.exploded)Game.handler.billDamage(1000);
    else Game.handler.billDamage(100);
  this.exploded=true;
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
    // ctx.fill();
    ctx.fillStyle="#ff00ff";
    // drawHitbox(ctx,this.doorHitbox);
    ctx.save();
    ctx.translate(this.offsetV.x,this.offsetV.y);
    ctx.globalAlpha=this.imageAlpha;
    ctx.drawImage(houseImgs[this.imgNum],this.hitbox.pos.x-36,this.hitbox.pos.y-214);
    ctx.restore();
    
  };
}