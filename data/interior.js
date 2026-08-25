function Interior(basement=0){
    this.house=null;
    this.basement=basement;

    this.enemies=0;
    if(basement==2){
        this.enemies=1;
    }
    if(basement==4){
        this.enemies=2;
    }
    
    if(basement==5){
        this.enemies=3;
    }
    this.things=[
        
        new InvisWallWithDoor(-80,-38),
        
        new InvisWallWithDoor(-470,32),
        
        new InvisWallWithDoor(-360,128),
        new InvisWallWithDoor(96,32),


        // bottom
        new InteriorFireballCollider(-210,-140,
            new Polygon(-210,-140,
                new Vector(-100,176),
                new Vector(430,176),
                
                new Vector(430,276),
                new Vector(-100,276),
            )
        ),
        // left
        new InteriorFireballCollider(-210,-140,
            new Polygon(-210,-140,
                new Vector(28,176),
                
                
                new Vector(120,103),
                
                new Vector(120,0),
                
                new Vector(-100,0),
                
                new Vector(-100,176),
            )
        ),
        //right
new InteriorFireballCollider(-210,-140,
            new Polygon(-210,-140,
                
                new Vector(330,176),
                new Vector(437,103),
                
                new Vector(437,0),
                
                new Vector(537,0),
                
                new Vector(537,176),
            )
        ),
        //top
        new InteriorFireballCollider(-210,-140,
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

    
        this.bullets=[];
        this.deleteBullets=[];
    if(Math.floor(Math.random()*1)==0){
        this.things.push(new Table(-210+80,-140+150));
    }
    
    if(Math.floor(Math.random()*2)==0){
        this.things.push(new Oven(-210,-140));
    }
    if(Math.floor(Math.random()*4)==0){
        this.things.push(new Painting(-210,-140));
    }


    if(this.basement>0){
        this.things.push(new BasementEntrance());
        if(this.basement==1){
            this.things.push(
        new InvisWallWithLadder(-80+210+1000,-38+140+1000),
        
        new InvisWallWithLadder(-470+210+1000-300-300,32+140+1000),
        
        new InvisWallWithLadder(-360+210+1000-200*8/5,128+140+1000+200),
        new InvisWallWithLadder(96+210+1000,32+140+1000),
    // bottom
        new InteriorFireballCollider(1000,1000,
            new Polygon(1000,1000,
                new Vector(-100,176),
                new Vector(430,176),
                
                new Vector(430,276),
                new Vector(-100,276),
            )
        ),
        // left
        new InteriorFireballCollider(1000,1000,
            new Polygon(1000,1000,
                new Vector(28,176),
                
                
                new Vector(120,103),
                
                new Vector(120,0),
                
                new Vector(-100,0),
                
                new Vector(-100,176),
            )
        ),
        //right
new InteriorFireballCollider(1000,1000,
            new Polygon(1000,1000,
                
                new Vector(330,176),
                new Vector(437,103),
                
                new Vector(437,0),
                
                new Vector(537,0),
                
                new Vector(537,176),
            )
        ),
        //top
        new InteriorFireballCollider(1000,1000,
            new Polygon(1000,1000,
                
                new Vector(537,86),
                
                new Vector(20,86),
                
                new Vector(20,0),
                
                new Vector(537,0),
                
            )
        ),
    
        new Altar(1000+133,1000+145)
    );
    }
    if(this.basement==2){
            this.things.push(
        new InvisWallWithLadder(-80+210+1000,-30+140+1000),
        
        new InvisWallWithLadder(-470+210+1000-600-160*8/5+100,32+140+1000+160),
        
        new InvisWallWithLadder(96+210+1000+270-160,32+140+1000+160),
        
        new InvisWallWithLadder(-360+210+1000-200*8/5,128+140+1000+200+70),
    
new InteriorFireballCollider(1000,1000,
            new Polygon(1000,1000,
        new Vector(217, 89),
        new Vector(799, 89),
        new Vector(799, 69),
        new Vector(217, 69)
    )
),

// Bottom wall
new InteriorFireballCollider(1000,1000,
            new Polygon(1000,1000,
        new Vector(8, 246),
        new Vector(592, 250),
        new Vector(592, 270),
        new Vector(8, 266)
    )
),

// Left wall
new InteriorFireballCollider(1000,1000,
            new Polygon(1000,1000,
        new Vector(217, 89),
        new Vector(8, 246),
        new Vector(-4, 230),
        new Vector(205, 73)
    )
),

// Right wall
new InteriorFireballCollider(1000,1000,
            new Polygon(1000,1000,
        new Vector(592, 250),
        new Vector(799, 89),
        new Vector(811, 105),
        new Vector(604, 266)
    )
),
        new Table(1000-210+80+500+200,1000-140+250+60),
        
        new Enemy(1000-210+80+500-200,1000-140+250+60),
        new Altar(1000+400,1000+200)
    );

        }
    if(this.basement==3){
            this.things.push(
        new InvisWallWithLadder(-80+210+1000,-30+140+1000),
        
        new InvisWallWithLadder(-470+210+1000-600-160*8/5+100,32+140+1000+160),
        
        new InvisWallWithLadder(96+210+1000+270-160,32+140+1000+160),
        
        new InvisWallWithLadder(-360+210+1000-200*8/5,128+140+1000+200+70),
    
    
        
new InteriorFireballCollider(1000,1000,
            new Polygon(1000,1000,
        new Vector(217, 89),
        new Vector(799, 89),
        new Vector(799, 69),
        new Vector(217, 69)
    )
),

// Bottom wall
new InteriorFireballCollider(1000,1000,
            new Polygon(1000,1000,
        new Vector(8, 246),
        new Vector(592, 250),
        new Vector(592, 270),
        new Vector(8, 266)
    )
),

// Left wall
new InteriorFireballCollider(1000,1000,
            new Polygon(1000,1000,
        new Vector(217, 89),
        new Vector(8, 246),
        new Vector(-4, 230),
        new Vector(205, 73)
    )
),

// Right wall
new InteriorFireballCollider(1000,1000,
            new Polygon(1000,1000,
        new Vector(592, 250),
        new Vector(799, 89),
        new Vector(811, 105),
        new Vector(604, 266)
    )
),

        new Vase(1000-210+80+500+200,1000-140+250+60),
        
        new Vase(1000-210+80+500+240,1000-140+250+80),

        
        new Vase(1000-210+80+500+100,1000-140+250+120),
        
        new Vase(1000-210+80+500+50,1000-140+30+250+60),
        
        new Vase(1000-210+80+500-100+50,1000-140+50+250+60),
        
        new Vase(1000-210+80+500+80,1000-140+250+60),
        
        new Vase(1000-210+80+500-100+80-100,1000-140-20+250+100),
        
        new Vase(1000-210+80+500-100-100,1000-140-20+250+100),
        
        
        new Vase(1000+700,1000+130),
        new Vase(1000-210+80+500+100,1000-140-80+250+100),
        new Altar(1000+620,1000+120)
    );

        }
    if(this.basement==4){
        
        let OFFSET_X = 1000 - 348 + 246; // 898
let OFFSET_Y = 1000 - 167 + 111; // 944

this.things.push(
    // Exact wall-boundary anchors
    // new InvisWallWithLadder(
    //     347 + OFFSET_X,
    //     165 + OFFSET_Y
    // ),

    // new InvisWallWithLadder(
    //     94 + OFFSET_X,
    //     326 + OFFSET_Y
    // ),

    // new InvisWallWithLadder(
    //     732 + OFFSET_X,
    //     326 + OFFSET_Y
    // ),

    // new InvisWallWithLadder(
    //     987 + OFFSET_X,
    //     165 + OFFSET_Y
    // ),

 new InvisWallWithLadder(-80+210+1000,-30+140+1000),
        
        new InvisWallWithLadder(-470+210+1000-600-160*8/5+100,32+140+1000+160),
        
        new InvisWallWithLadder(96+210+1000+270-40,32+140+1000+160),
        
        new InvisWallWithLadder(-360+210+1000-200*8/5-60,128+140+1000+200+104),
    
    
        
    // Top collider
    new InteriorFireballCollider(
        OFFSET_X,
        OFFSET_Y,
        new Polygon(
            OFFSET_X,
            OFFSET_Y,

            // Inner boundary: 20.1px outside
            new Vector(1056.485144, 144.9),
            new Vector(341.146866, 144.9),

            // Outer boundary: 40.1px outside
            new Vector(335.322852, 124.9),
            new Vector(1125.624590, 124.9)
        )
    ),

    // Bottom collider
    new InteriorFireballCollider(
        OFFSET_X,
        OFFSET_Y,
        new Polygon(
            OFFSET_X,
            OFFSET_Y,

            // Inner boundary: 20.1px outside
            new Vector(24.975438, 346.1),
            new Vector(737.814336, 346.1),

            // Outer boundary: 40.1px outside
            new Vector(743.599746, 366.1),
            new Vector(-43.705719, 366.1)
        )
    ),

    // Left diagonal collider
    new InteriorFireballCollider(
        OFFSET_X,
        OFFSET_Y,
        new Polygon(
            OFFSET_X,
            OFFSET_Y,

            // Inner boundary: 20.1px outside
            new Vector(341.146866, 144.9),
            new Vector(24.975438, 346.1),

            // Outer boundary: 40.1px outside
            new Vector(-43.705719, 366.1),
            new Vector(335.322852, 124.9)
        )
    ),

    // Right diagonal collider
    new InteriorFireballCollider(
        OFFSET_X,
        OFFSET_Y,
        new Polygon(
            OFFSET_X,
            OFFSET_Y,

            // Inner boundary: 20.1px outside
            new Vector(737.814336, 346.1),
            new Vector(1056.485144, 144.9),

            // Outer boundary: 40.1px outside
            new Vector(1125.624590, 124.9),
            new Vector(743.599746, 366.1)
        )
    ),
new Vase(1000+250,1000+130+100),
        new Vase(1000-210+80+500+360,1000-140-80+250+100+50),
        new Vase(1000-210+80+500+200,1000-140-80+250+100+20),
        
        new Vase(1000-210+80+500+20,1000-140-80+250+100+50+50),
     new Enemy(1000-210+80+500+200,1000-140+250+100,60,true),
     new Enemy(1000-210+80+500,1000-140+250+100),
        new Altar(1000+550,1000+200)
);
    }
    if(this.basement==5){
        
        let OFFSET_X = 1000 - 348 + 246; // 898
let OFFSET_Y = 1000 - 167 + 111; // 944

this.things.push(
    // Exact wall-boundary anchors
    // new InvisWallWithLadder(
    //     347 + OFFSET_X,
    //     165 + OFFSET_Y
    // ),

    // new InvisWallWithLadder(
    //     94 + OFFSET_X,
    //     326 + OFFSET_Y
    // ),

    // new InvisWallWithLadder(
    //     732 + OFFSET_X,
    //     326 + OFFSET_Y
    // ),

    // new InvisWallWithLadder(
    //     987 + OFFSET_X,
    //     165 + OFFSET_Y
    // ),

 new InvisWallWithLadder(-80+210+1000,-30+140+1000),
        
        new InvisWallWithLadder(-470+210+1000-600-160*8/5+100,32+140+1000+160),
        
        new InvisWallWithLadder(96+210+1000+270-40,32+140+1000+160),
        
        new InvisWallWithLadder(-360+210+1000-200*8/5-60,128+140+1000+200+104),
    
    
        
    // Top collider
    new InteriorFireballCollider(
        OFFSET_X,
        OFFSET_Y,
        new Polygon(
            OFFSET_X,
            OFFSET_Y,

            // Inner boundary: 20.1px outside
            new Vector(1056.485144, 144.9),
            new Vector(341.146866, 144.9),

            // Outer boundary: 40.1px outside
            new Vector(335.322852, 124.9),
            new Vector(1125.624590, 124.9)
        )
    ),

    // Bottom collider
    new InteriorFireballCollider(
        OFFSET_X,
        OFFSET_Y,
        new Polygon(
            OFFSET_X,
            OFFSET_Y,

            // Inner boundary: 20.1px outside
            new Vector(24.975438, 346.1),
            new Vector(737.814336, 346.1),

            // Outer boundary: 40.1px outside
            new Vector(743.599746, 366.1),
            new Vector(-43.705719, 366.1)
        )
    ),

    // Left diagonal collider
    new InteriorFireballCollider(
        OFFSET_X,
        OFFSET_Y,
        new Polygon(
            OFFSET_X,
            OFFSET_Y,

            // Inner boundary: 20.1px outside
            new Vector(341.146866, 144.9),
            new Vector(24.975438, 346.1),

            // Outer boundary: 40.1px outside
            new Vector(-43.705719, 366.1),
            new Vector(335.322852, 124.9)
        )
    ),

    // Right diagonal collider
    new InteriorFireballCollider(
        OFFSET_X,
        OFFSET_Y,
        new Polygon(
            OFFSET_X,
            OFFSET_Y,

            // Inner boundary: 20.1px outside
            new Vector(737.814336, 346.1),
            new Vector(1056.485144, 144.9),

            // Outer boundary: 40.1px outside
            new Vector(1125.624590, 124.9),
            new Vector(743.599746, 366.1)
        )
    ),
new Vase(1000+250,1000+130+100),
        new Vase(1000-210+80+500+100,1000-140-80+250+100+50),
        new Vase(1000-210+80+500+360,1000-140-80+250+100+50),
        new Altar(1000-210+80+500+200,1000-140-80+250+100+20),
        
        new Altar(1000-210+80+500+20,1000-140-80+250+100+50+50),
     new Enemy(1000-210+80+500+200,1000-140+250+100,60,true),
     new Enemy(1000-210+80+500,1000-140+250+100,60,true),
     new Enemy(1000-210+80+500+100,1000-140+250,100,false)
);
    }
    }



    this.shake=0;
  this.offsetMag=5;
  this.offsetV=new Vector(0,0);


    this.tick=function(dt){
        if(this.shake>0){
      this.shake-=Math.min(this.shake,dt);
      let angle=Math.random()*Math.PI*2;
      this.offsetV=new Vector(Math.cos(angle),Math.sin(angle));
      this.offsetV=this.offsetV.normalize().scale(Math.random()*this.offsetMag);
    }else{
        this.offsetV=new Vector(0,0);
    }
        for(let i=0;i<this.things.length;i++){
                    this.things[i].tick(dt);
                }
                for(let i=0;i<this.bullets.length;i++){
                    this.bullets[i].tick(dt);
                    if(this.bullets[i].garbageCollect)this.deleteBullets.push(this.bullets[i]);
                }
            
            

               for(let i=0;i<this.deleteBullets.length;i++){
                for(let j=0;j<this.bullets.length;j++){
                let bullet=this.bullets[j];
                    if(bullet==this.deleteBullets[i]){
                        this.bullets.splice(j,1);
                    }
                }
                this.deleteBullets=[];
            }
    };
    this.render=function(ctx){
        
        ctx.fillStyle="#4a2622";
        ctx.fillRect((Game.camera.x-Game.WIDTH/2)/Game.scale,(Game.camera.y-Game.HEIGHT/2)/Game.scale,Game.WIDTH/Game.scale,Game.HEIGHT/Game.scale
        );
        if(this.shake>0){
            // console.log("?");
            ctx.save();
            ctx.translate(this.offsetV.x,this.offsetV.y);
        }
        ctx.drawImage(interior,-210,-140);
        if(this.basement==1){
            
            ctx.drawImage(basement1,1000,1000);
        }else if(this.basement==2||this.basement==3){
            ctx.drawImage(bigbasement,1000,1000);
        }else if(this.basement==4||this.basement==5){
            ctx.drawImage(finalbasement,1000-348+246,1000-167+111);
        }
        
        if(this.shake>0){
            ctx.restore();
        }
        let playerRendered=false;
                let renderingList=[...this.bullets,...this.things];

            
            
                renderingList.sort((a,b)=> (a.y-b.y));
            for(let i=0;i<renderingList.length;i++){
                    if(renderingList[i].aboveFrontEdge(Game.handler.player)&&!playerRendered){
                        playerRendered=true;
                        Game.handler.player.render(ctx);
                    }
                    renderingList[i].render(ctx);
                }
                
            if(!playerRendered)
                    Game.handler.player.render(ctx);

        
        ctx.drawImage(doorshadow,-210,-140);
    };
}

function InteriorFireballCollider(x,y,hitbox){
    this.x=x;
    this.y=y;
    this.hitbox=new Polygon(-10000,-10000,new Vector(0,0),new Vector(0,0));
    this.destructableHitbox=hitbox;
    this.hit=function(ball){
        
    ball.exploding=ball.explodeLength;
        Game.handler.interior.shake=0.3;
        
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


function InvisWallWithDoor(x,y){
    this.x=x;
  this.hitbox=new Polygon(x,y,new Vector(0,0), new Vector(300,0), new Vector(460,-100), new Vector(160,-100));

  this.imageHitbox=new Polygon(x,y,new Vector(0,-214),new Vector(260,-214),new Vector(240,-56),new Vector(0,-12));
  this.doorHitbox=new Polygon(x+78,y,new Vector(12+60+180,-99), new Vector(16+60+180+32,-99), new Vector(16+60+180+32,-80),new Vector(12+60+180,-80), );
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

function InvisWallWithLadder(x,y){
    this.x=x;
  this.hitbox=new Polygon(x,y,new Vector(0,0), new Vector(900,0), new Vector(460+600+200*8/5,-100-200), new Vector(160+200*8/5,-100-200));
  
  this.imageHitbox=new Polygon(x,y,new Vector(0,-214),new Vector(260,-214),new Vector(240,-56),new Vector(0,-12));
  this.tpHitbox=new Polygon(x-50,y+80,new Vector(12+60+180,-99), new Vector(16+60+180+32,-99), new Vector(16+60+180+32,-80),new Vector(12+60+180,-80) );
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
    if(this.tpHitbox.collisionDetection(Game.handler.player.hitbox)&&Game.handler.player.tpCooldownCounter<=0){
        Game.handler.player.hitbox.pos.x=-210+280;
        Game.handler.player.hitbox.pos.y=-140+128;
        Game.handler.player.tpCooldown();
    }
  };
  this.render=function(ctx){
    // ctx.save();
    // ctx.globalAlpha=0.5;
    // ctx.fillStyle="#0000ff";
    // drawHitbox(ctx,this.hitbox);
    // ctx.restore();
    
  };
}

function Table(x,y){
    this.x=x;
  this.hitbox=new Polygon(x,y,
    new Vector(85-85,148-148), 
    new Vector(127-85,148-148), 
    new Vector(173-85,120-148),
    new Vector(173-85,110-148), 
    new Vector(85-85+24,110-148));
    this.destructableHitbox=new Polygon(x,y,
    new Vector(85-85,148-148), 
    new Vector(127-85,148-148), 
    new Vector(173-85,120-148),
    new Vector(173-85,110-148-40), 
    new Vector(85-85+24,110-148-40));
  this.vel=new Vector(0,0);
  this.y=y;
  this.spd=0;
  this.imageAlpha=1;
  this.imageAlphaFadeSpd=1;
  this.imageAlphaFade=false;

  this.interior=null;
this.canEnter=true;


this.shards=[
    new Shard(this.x+20,this.y-12,tableshard,16,16),
    new Shard(this.x+20,this.y-12,tableshard,16,16),
    new Shard(this.x+20,this.y-12,tableshard,16,16),
    new Shard(this.x+20,this.y-12,tableshard,16,16),
    new Shard(this.x+20,this.y-12,tableshard,16,16),
    new Shard(this.x+20,this.y-12,tableshard,16,16),
    new Shard(this.x+20,this.y-12,tableshard,16,16),
    new Shard(this.x+20,this.y-12,tableshard,16,16),
    
];
this.hit=function(ball){
    
    ball.exploding=ball.explodeLength;
    this.destructableHitbox=null;
    
    Game.handler.billDamage(400);
}
  this.aboveFrontEdge=function(player){
    if(player.y<this.y-40)
    return true;
    return false;
  }
  this.tick=function(dt){
    if(this.destructableHitbox==null){
        let allDead=true;
        for(let i=0;i<this.shards.length;i++){
            if(this.shards[i].alpha>0)allDead=false;
            this.shards[i].tick(dt);
        }
        if(allDead)this.shards=[];
    }
  };
  this.render=function(ctx){
    if(this.destructableHitbox==null){
        for(let i=0;i<this.shards.length;i++){
            this.shards[i].render(ctx);
        }
    }else{
        
    ctx.drawImage(table,this.x-2,this.y-70);
    }
    // ctx.save();
    // ctx.fillStyle="#ff0000";
    // ctx.globalAlpha=0.5;
    // ctx.beginPath();
    // ctx.moveTo(this.hitbox.pos.x+this.hitbox.pts[0].x,this.hitbox.pos.y+this.hitbox.pts[0].y);
    // for(let i=1;i<this.hitbox.pts.length;i++){
      
    //   let pt=this.hitbox.pts[i];
    //   ctx.lineTo(this.hitbox.pos.x+pt.x,this.hitbox.pos.y+pt.y);
      
    // }
    // ctx.lineTo(this.hitbox.pos.x+this.hitbox.pts[0].x,this.hitbox.pos.y+this.hitbox.pts[0].y);
    // ctx.closePath();
    // ctx.fill();
    // ctx.restore();
    // ctx.fillStyle="#ff00ff";
    // drawHitbox(ctx,this.doorHitbox)
    
  };
}

function Painting(x,y){
    this.x=x;
  this.hitbox=new Polygon(x,y,new Vector(184,42), new Vector(220,42), new Vector(220,103),new Vector(184,103));
  this.destructableHitbox=new Polygon(x,y,new Vector(184,42), new Vector(220,42), new Vector(220,103),new Vector(184,103));
  
  this.vel=new Vector(0,0);
  this.y=y;
  this.spd=0;
  this.imageAlpha=1;
  this.imageAlphaFadeSpd=1;
  this.imageAlphaFade=false;

  this.interior=null;
this.canEnter=true;


this.shards=[
    new Shard(this.x+200,this.y+64,paintingshard,16,16),
    new Shard(this.x+200,this.y+64,paintingshard,16,16),
    new Shard(this.x+200,this.y+64,paintingshard,16,16),
    new Shard(this.x+200,this.y+64,paintingshard,16,16),
    
];
this.hit=function(ball){
    
    ball.exploding=ball.explodeLength;
    this.destructableHitbox=null;

    Game.handler.billDamage(1200);
}
  this.aboveFrontEdge=function(player){
  
    return false;
  }
  this.tick=function(dt){
    if(this.destructableHitbox==null){
        let allDead=true;
        for(let i=0;i<this.shards.length;i++){
            if(this.shards[i].alpha>0)allDead=false;
            this.shards[i].tick(dt);
        }
        if(allDead)this.shards=[];
    }
  };
  this.render=function(ctx){
    if(this.destructableHitbox==null){
        for(let i=0;i<this.shards.length;i++){
            this.shards[i].render(ctx);
        }
    }else{
        
    ctx.drawImage(painting,this.x,this.y);
    }
    
  };
}

function Oven(x,y){
    this.x=x;
  this.hitbox=new Polygon(x,y,new Vector(232,118), new Vector(278,118), new Vector(294,103),new Vector(232,103));
  this.destructableHitbox=new Polygon(x,y,new Vector(232,118), new Vector(278,118), new Vector(294,103),new Vector(232,103));
  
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
this.shards=[
    new Shard(this.x+232,this.y+118,ovenshard,16,16),
    new Shard(this.x+232,this.y+118,ovenshard,16,16),
    new Shard(this.x+232,this.y+118,ovenshard,16,16),
    new Shard(this.x+232,this.y+118,ovenshard,16,16),
    new Shard(this.x+232,this.y+118,ovenshard,16,16),
    new Shard(this.x+232,this.y+118,ovenshard,16,16),
    new Shard(this.x+232,this.y+118-5,ovenshard,16,16),
    new Shard(this.x+232,this.y+118-10,ovenshard,16,16),
    new Shard(this.x+232,this.y+118-15,ovenshard,16,16),
    new Shard(this.x+232,this.y+118-20,ovenshard,16,16),
    
];

this.hit=function(ball){
    
    ball.exploding=ball.explodeLength;
    if(!this.lit){
            ball.exploding=ball.explodeLength;

        this.lit=true;
    }else{
        this.destructableHitbox=null;
        
    Game.handler.billDamage(800);
    }
    this.shake=0.3;
}
  this.aboveFrontEdge=function(player){
  
    return false;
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
    if(this.destructableHitbox==null){
        let allDead=true;
        for(let i=0;i<this.shards.length;i++){
            if(this.shards[i].alpha>0)allDead=false;
            this.shards[i].tick(dt);
        }
        if(allDead)this.shards=[];
    }
  };
  this.render=function(ctx){
    if(this.destructableHitbox!=null){
        ctx.save();
    ctx.translate(this.offsetV.x,this.offsetV.y);
    if(!this.lit)ctx.drawImage(oven,this.x,this.y);
    else ctx.drawImage(lit_oven,this.x,this.y);
    ctx.restore();
    if(Game.handler.player.triggeredSpace&&!this.lit){
        Game.ctx[ui].save();
         Game.ctx[ui].translate(-(Game.camera.x-Game.WIDTH/2),-(Game.camera.y-Game.HEIGHT/2));
            Game.ctx[ui].scale(Game.scale,Game.scale);
        Game.ctx[ui].drawImage(oven_outline,this.x,this.y);
        
        Game.ctx[ui].restore();
    }
    if(this.lit){
        
Game.ctx[lightingCtx].save();

        Game.ctx[lightingCtx].translate(-(Game.camera.x-Game.WIDTH/2),-(Game.camera.y-Game.HEIGHT/2));
            Game.ctx[lightingCtx].scale(Game.scale,Game.scale);
drawGlow(Game.ctx[lightingCtx],this.hitbox.pos.x+250,this.hitbox.pos.y+108,96,255,217,127);
Game.ctx[lightingCtx].restore();
    }
    }else{
        for(let i=0;i<this.shards.length;i++){
            this.shards[i].render(ctx);
        }
    
    }
    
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
function BasementEntrance(){
    this.x=-1000;
  this.hitbox=new Polygon(this.x,this.y,new Vector(232,118), new Vector(278,118), new Vector(294,103),new Vector(232,103));
  this.tpHitbox=new Polygon(-210+300,-140+125,new Vector(0,0),new Vector(42,0),new Vector(24+42,-15),new Vector(24,-15));
  this.vel=new Vector(0,0);
  this.y=-1000;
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
    if(this.tpHitbox.collisionDetection(Game.handler.player.hitbox)&&Game.handler.player.tpCooldownCounter<=0){
        Game.handler.player.hitbox.pos.x+=1000+210;
        Game.handler.player.hitbox.pos.y+=1000+140;
        Game.handler.player.tpCooldown();
    }
   
  };
  this.render=function(ctx){
    ctx.drawImage(basement_entrance,-210,-140);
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
    // drawHitbox(ctx,this.tpHitbox);
    
  };
}


function Altar(x,y){
    this.x=x;
  this.hitbox=new Polygon(x,y,new Vector(133-133,145-145), new Vector(173-133,145-145), new Vector(173-133,126-145),new Vector(133-133,126-145));
  this.destructableHitbox=new Polygon(x,y,new Vector(133-133,145-145), new Vector(173-133,145-145), new Vector(173-133,100-145),new Vector(133-133,100-145));
  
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
this.shielded=false;
this.shieldDestroyed=false;

this.shieldShards=[
    
    new Shard(this.x+24,this.y-24,shieldShard,45,45),
    new Shard(this.x+24,this.y-24,shieldShard,45,45),
    new Shard(this.x+24,this.y-24,shieldShard,45,45),
    new Shard(this.x+24,this.y-24,shieldShard,45,45),
    new Shard(this.x+24,this.y-24,shieldShard,45,45),
    new Shard(this.x+24,this.y-24,shieldShard,45,45),
];
this.shards=[
    new Shard(this.x+24,this.y-24,altarshard,16,16),
    new Shard(this.x+24,this.y-24,altarshard,16,16),
    new Shard(this.x+24,this.y-24,altarshard,16,16),
    new Shard(this.x+24,this.y-24,altarshard,16,16),
    new Shard(this.x+24,this.y-24,altarshard,16,16),
    new Shard(this.x+24,this.y-24,altarshard,16,16),
    new Shard(this.x+24,this.y-24,altarshard,16,16),
    
];
this.hit=function(ball){
    if(!this.shielded){
        
        ball.exploding=ball.explodeLength;
    this.destructableHitbox=null;
    this.shake=0.3;
    
    Game.handler.altars--;
    }else{
        playSound(GameAudio.bounce,Math.random()*0.2+0.9);
        ball.spd+=50;
        ball.dir=new Vector(ball.dir.x<0?Math.random():-(Math.random()),ball.dir.y<0?Math.random():-(Math.random()));
    }
}
  this.aboveFrontEdge=function(player){
    if(player.y<this.y-20)
    return true;
    return false;
  }
  this.tick=function(dt){
    if(Game.handler.interior.enemies>0)this.shielded=true;
    else if(this.shielded){
        this.shielded=false;
        this.shieldDestroyed=true;
        playSound(GameAudio.glassbreak,Math.random()*0.2+0.9);
    }
    if(this.shake>0){
      this.shake-=Math.min(this.shake,dt);
      let angle=Math.random()*Math.PI*2;
      this.offsetV=new Vector(Math.cos(angle),Math.sin(angle));
      this.offsetV=this.offsetV.normalize().scale(Math.random()*this.offsetMag);
    }else{
        this.offsetV=new Vector(0,0);
    }
    if(this.destructableHitbox==null){
        let allDead=true;
        for(let i=0;i<this.shards.length;i++){
            if(this.shards[i].alpha>0)allDead=false;
            this.shards[i].tick(dt);
        }
        if(allDead)this.shards=[];
    }
    if(this.shieldDestroyed){
        let allDead=true;
        for(let i=0;i<this.shieldShards.length;i++){
            if(this.shieldShards[i].alpha>0)allDead=false;
            this.shieldShards[i].tick(dt);
        }
        if(allDead)this.shieldShards=[];
    }
  };
  this.render=function(ctx){
    ctx.save();
    ctx.translate(this.offsetV.x,this.offsetV.y);
    
    if(this.destructableHitbox==null){
        
            ctx.drawImage(deadaltar,this.x-16,this.y-55);
        for(let i=0;i<this.shards.length;i++){
            this.shards[i].render(ctx);
        }
    }else{
        
    ctx.drawImage(altarpng,this.x-16,this.y-55);
    
Game.ctx[lightingCtx].save();

        Game.ctx[lightingCtx].translate(-(Game.camera.x-Game.WIDTH/2),-(Game.camera.y-Game.HEIGHT/2));
            Game.ctx[lightingCtx].scale(Game.scale,Game.scale);
drawGlow(Game.ctx[lightingCtx],this.hitbox.pos.x+8,this.hitbox.pos.y-16,128,255,0,0);
Game.ctx[lightingCtx].restore();
    }
    if(this.shielded){
        // console.log("heya");
        ctx.save();
        ctx.globalAlpha=0.5;
        ctx.drawImage(shieldImg,this.x-16+34-25,this.y-55-14);
        ctx.restore();
    }
    ctx.restore();
    if(this.shieldDestroyed){
        for(let i=0;i<this.shieldShards.length;i++){
            this.shieldShards[i].render(ctx);
        }
    }
    if(Game.handler.player.triggeredSpace&&this.destructableHitbox!=null){
        Game.ctx[ui].save();
         Game.ctx[ui].translate(-(Game.camera.x-Game.WIDTH/2),-(Game.camera.y-Game.HEIGHT/2));
            Game.ctx[ui].scale(Game.scale,Game.scale);
    Game.ctx[ui].translate(this.offsetV.x,this.offsetV.y);
        Game.ctx[ui].drawImage(altar_outline,this.x-16,this.y-55);
        
        Game.ctx[ui].restore();
    }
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
    // // ctx.fillStyle="#ff00ff";
    // if(this.destructableHitbox!=null)
    // drawHitbox(ctx,this.destructableHitbox);
    
  };
}

function Vase(x,y){
    this.x=x;
  this.hitbox=new Polygon(x,y,
    new Vector(0,-9), 
    new Vector(23,-9), 
    new Vector(15,0),
    new Vector(6,0));
    this.destructableHitbox=new Polygon(x,y,
    new Vector(-5,-24), 
    new Vector(27,-24), 
    new Vector(15,0),
    new Vector(6,0));
    this.knockbox=new Polygon(x,y,
    new Vector(-1,-10), 
    new Vector(24,-10), 
    new Vector(16,1),
    new Vector(5,1));
  this.vel=new Vector(0,0);
  this.y=y;
  this.spd=0;
  this.imageAlpha=1;
  this.imageAlphaFadeSpd=1;
  this.imageAlphaFade=false;

  this.interior=null;
this.canEnter=true;
this.knocked=false;
this.angle=0;
this.angleSpd=0;
this.angleAccel=1.5;
this.dir=-1;
this.glassBreak=false;

this.shards=[
    new Shard(this.x,this.y,vaseshard1,40,57),
    
    new Shard(this.x,this.y,vaseshard2,40,57),
    
    new Shard(this.x,this.y,vaseshard3,40,57),
    
    new Shard(this.x,this.y,vaseshard4,40,57),
    
    new Shard(this.x,this.y,vaseshard5,40,57),
    
    new Shard(this.x,this.y,vaseshard6,40,57),

    new Shard(this.x,this.y,vaseshard1,40,57),
    
    new Shard(this.x,this.y,vaseshard2,40,57),
    
    new Shard(this.x,this.y,vaseshard3,40,57),
    
    new Shard(this.x,this.y,vaseshard4,40,57),
    
    new Shard(this.x,this.y,vaseshard5,40,57),
    
    new Shard(this.x,this.y,vaseshard6,40,57),
];
this.hit=function(ball){
        ball.exploding=ball.explodeLength;

        this.angle=Math.PI/2;
        
}
  this.aboveFrontEdge=function(player){
    if(player.y<this.y-20)
    return true;
    return false;
  }
  this.tick=function(dt){
    if(this.knockbox.collisionDetection(Game.handler.player.hitbox)&&!this.knocked){
        if(Game.handler.player.x<=this.x+10)this.dir=1;
        this.knocked=true;
    }
    if(this.knocked)this.angleSpd+=this.angleAccel*dt;
    this.angle+=this.angleSpd*dt;
    if(this.angle>=Math.PI/2){
        if(!this.glassBreak){
            this.glassBreak=true;
            playSound(GameAudio.glassbreak,Math.random()*0.2+0.9);
            
    Game.handler.billDamage(1000);
        }
        this.destructableHitbox=null;
        this.notSolid=true;
        this.angle=Math.PI/2;
        let allDead=true;
        for(let i=0;i<this.shards.length;i++){
            if(this.shards[i].alpha>0)allDead=false;
            this.shards[i].tick(dt);
        }
        if(allDead)this.shards=[];
    }
  };
  this.render=function(ctx){
    if(this.angle>=Math.PI/2){
        for(let i=0;i<this.shards.length;i++){
            this.shards[i].render(ctx);
        }
    }else{
        
    ctx.save();
         ctx.translate(this.x+10,this.y);
    ctx.rotate(this.dir*this.angle);
    ctx.drawImage(vasepng,-9-10,-57);
    ctx.restore();
    }   
   
    // ctx.save();
    // ctx.fillStyle="#ff0000";
    // ctx.globalAlpha=0.5;
    // ctx.beginPath();
    // ctx.moveTo(this.hitbox.pos.x+this.hitbox.pts[0].x,this.hitbox.pos.y+this.hitbox.pts[0].y);
    // for(let i=1;i<this.hitbox.pts.length;i++){
      
    //   let pt=this.hitbox.pts[i];
    //   ctx.lineTo(this.hitbox.pos.x+pt.x,this.hitbox.pos.y+pt.y);
      
    // }
    // ctx.lineTo(this.hitbox.pos.x+this.hitbox.pts[0].x,this.hitbox.pos.y+this.hitbox.pts[0].y);
    // ctx.closePath();
    // ctx.fill();
    // ctx.restore();
    // ctx.fillStyle="#ff00ff";
    // drawHitbox(ctx,this.destructableHitbox)
    
  };
}
function Shard(x,y,image,w,h){
    this.pos=new Vector(x,y);
    this.w=w;
    this.h=h;
    let tempangle=Math.random()*Math.PI*2;
    this.d=new Vector(Math.cos(tempangle),-1*Math.abs(Math.sin(tempangle)));
    this.spd=Math.random()*200+300;
    this.accel=-1;
    this.grav=new Vector(0,0.5);
    this.gravV=new Vector(0,0);
    this.alpha=1;
    this.fadeSpd=Math.random()*1+1-.5;
    this.angle=0;
    this.angleSpd=Math.floor(Math.random()*2)?(Math.random()*2+10):-(Math.random()*2+10);
    this.angleAccel=this.angleSpd<0?(Math.random()*2+1):-(Math.random()*2+1);
    this.tick=function(dt){
        //console.log("check");
        this.spd+=this.accel*dt;

        this.angleSpd+=this.angleAccel*dt;
        if(this.angleAccel<0&&this.angleSpd<0)this.angleSpd=0;
        
        if(this.angleAccel>0&&this.angleSpd>0)this.angleSpd=0;

        
        if(this.accel<0&&this.spd<0)this.spd=0;

        
        if(this.accel>0&&this.spd>0)this.spd=0;
        
        this.angle+=this.angleSpd*dt;
        this.alpha-=this.fadeSpd*dt;
        this.alpha=Math.max(0,this.alpha);
        this.gravV=this.gravV.add(this.grav);
        this.pos=this.pos.add(this.d.normalize().scale(this.spd*dt)).add(this.gravV);
    }
    this.render=function(ctx){
        ctx.save();
        ctx.translate(this.pos.x,this.pos.y);
        ctx.rotate(this.angle);
        ctx.globalAlpha=this.alpha;
        ctx.drawImage(image,-w/2,-h/2);
        ctx.restore();
    }
};