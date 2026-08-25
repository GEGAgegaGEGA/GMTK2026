function MiniMap(x,y,width,height,scale){
    this.x=x;
    this.y=y;
    this.width=width;
    this.height=height;
    this.scale=scale;


    this.tick=function(dt){

    };


    this.render=function(ctx){
        ctx.save();
        ctx.globalAlpha=0.8;
        ctx.fillStyle="#4e4e4e";
        ctx.fillRect(this.x,this.y,this.width,this.height);
        


        
        ctx.fillStyle="#090011";
        if(Game.handler.interior==null){
            for(let i=0;i<Game.handler.things.length;i++){
                let thing=Game.handler.things[i];
                if(thing.hitbox!=null){
                    
                if(thing.interior!=null){
                this.drawOnMiniMap(thing.hitbox,"#ff0000",ctx);
                continue;
                }
                if(thing.destructableHitbox==null){
                    continue;
                }
                this.drawOnMiniMap(thing.hitbox,"#ffff00",ctx);
                }
            }
        }
        

        //ctx.fillStyle="#485745";
        // ctx.fillStyle="#00ff00";
        
        
this.drawOnMiniMap(Game.handler.player.hitbox,"#00ff00",ctx);
        ctx.restore();

    }

    this.drawOnMiniMap=function(hitbox,color,ctx){
        ctx.save();
        
        ctx.globalAlpha=1;
        ctx.globalCompositeOperation="source-atop";
        ctx.translate(this.x+this.width/2,this.y+this.height/2);
        ctx.scale(1/this.scale,1/this.scale);
        
        ctx.translate(-(Game.camera.x),-(Game.camera.y));
        ctx.scale(Game.scale,Game.scale);
        ctx.fillStyle=color;
        drawHitbox(ctx,hitbox);
        ctx.restore();
    }
}