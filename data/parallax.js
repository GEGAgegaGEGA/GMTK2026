function Parallax(img,width,height,spd,verticalRepeat=false,horizontalRepeat=false,x=0,y=0){
    this.x=x;
    this.y=y;
    this.width=width;
    this.height=height;
    this.spd=spd;
    this.verticalRepeat=verticalRepeat;
    this.horizontalRepeat=horizontalRepeat;
    this.img=img;
    

    this.tick=function(dt){
           
        
    };
    this.render=function(ctx){
        
        // ctx.fillStyle="#1B263B";
        // ctx.beginPath();
        // ctx.moveTo(this.x+this.tlp.x, this.y+this.tlp.y);
        // ctx.lineTo(this.x+this.trp.x, this.y+this.trp.y);
        // ctx.lineTo(this.x+this.brp.x, this.y+this.brp.y);
        // ctx.lineTo(this.x+this.blp.x, this.y+this.blp.y);
        // ctx.closePath();
        // ctx.fill();

        ctx.save();
        ctx.translate(-((Game.camera.x)*(this.spd)-Game.WIDTH/2),-((Game.camera.y)*(this.spd)-Game.HEIGHT/2));
        ctx.scale(Game.scale,Game.scale);
        //ctx.globalCompositeOperation="lighter";
        //ctx.globalAlpha=0.5;
        
        if(this.verticalRepeat&&this.horizontalRepeat){
            for(let i=this.width;i<Game.WIDTH/2/Game.scale+this.width;i+=this.width){
                for(let j=this.height;j<Game.HEIGHT/2/Game.scale+this.height;j+=this.height){
                    ctx.drawImage(img,i+((this.x+this.width*Math.floor((Game.camera.x+this.width/2*Game.scale/this.spd)/(this.width*Game.scale/this.spd))))-this.width/2,j+((this.y+this.height*Math.floor((Game.camera.y+this.height/2*Game.scale/this.spd)/(this.height*Game.scale/this.spd))))-this.height/2,this.width,this.height);
                }
                for(let j=0;j>=-Game.HEIGHT/2/Game.scale-this.height;j-=this.height){
                    ctx.drawImage(img,i+((this.x+this.width*Math.floor((Game.camera.x+this.width/2*Game.scale/this.spd)/(this.width*Game.scale/this.spd))))-this.width/2,j+((this.y+this.height*Math.floor((Game.camera.y+this.height/2*Game.scale/this.spd)/(this.height*Game.scale/this.spd))))-this.height/2,this.width,this.height);
                }
            }
            for(let i=0;i>=-Game.WIDTH/2/Game.scale-this.width;i-=this.width){
                for(let j=this.height;j<Game.HEIGHT/2/Game.scale+this.height;j+=this.height){
                    ctx.drawImage(img,i+((this.x+this.width*Math.floor((Game.camera.x+this.width/2*Game.scale/this.spd)/(this.width*Game.scale/this.spd))))-this.width/2,j+((this.y+this.height*Math.floor((Game.camera.y+this.height/2*Game.scale/this.spd)/(this.height*Game.scale/this.spd))))-this.height/2,this.width,this.height);
                }
                for(let j=0;j>=-Game.HEIGHT/2/Game.scale-this.height;j-=this.height){
                    ctx.drawImage(img,i+((this.x+this.width*Math.floor((Game.camera.x+this.width/2*Game.scale/this.spd)/(this.width*Game.scale/this.spd))))-this.width/2,j+((this.y+this.height*Math.floor((Game.camera.y+this.height/2*Game.scale/this.spd)/(this.height*Game.scale/this.spd))))-this.height/2,this.width,this.height);
                }
            }
        }else if(this.verticalRepeat){
            //HEIGHT
            for(let i=this.height;i<Game.HEIGHT/2/Game.scale+this.height;i+=this.height){
                ctx.drawImage(img,this.x-this.width/2,i+((this.y+this.height*Math.floor((Game.camera.y+this.height/2*Game.scale/this.spd)/(this.height*Game.scale/this.spd))))-this.height/2,this.width,this.height);
            }
            for(let i=0;i>=-Game.HEIGHT/2/Game.scale-this.height;i-=this.height){
                ctx.drawImage(img,this.x-this.width/2,i+((this.y+this.height*Math.floor((Game.camera.y+this.height/2*Game.scale/this.spd)/(this.height*Game.scale/this.spd))))-this.height/2,this.width,this.height);
            }
        }else if(this.horizontalRepeat){
            for(let i=this.width;i<Game.WIDTH/2/Game.scale+this.width;i+=this.width){
                ctx.drawImage(img,i+((this.x+this.width*Math.floor((Game.camera.x+this.width/2*Game.scale/this.spd)/(this.width*Game.scale/this.spd))))-this.width/2,this.y-this.height/2,this.width,this.height);
            }
            for(let i=0;i>=-Game.WIDTH/2/Game.scale-this.width;i-=this.width){
                ctx.drawImage(img,i+((this.x+this.width*Math.floor((Game.camera.x+this.width/2*Game.scale/this.spd)/(this.width*Game.scale/this.spd))))-this.width/2,this.y-this.height/2,this.width,this.height);
            }
        }else{
            //for(let)
            ctx.drawImage(img,this.x-this.width/2,this.y-this.height/2,this.width,this.height);
        }
       


        ctx.restore();

        // ctx.fillStyle="rgb(0,0,0)";
        // ctx.beginPath();
        // ctx.arc(this.x, this.y, 4, 0, 2 * Math.PI);
        // ctx.closePath();
        // ctx.fill();
        // ctx.strokeStyle="rgb(255,0,0)";
        // ctx.lineWidth=4;
        // ctx.beginPath();
        // ctx.moveTo(this.x,this.y);
        
        // ctx.lineTo(this.x+this.lastMoveV.x,this.y+this.lastMoveV.y);
        // ctx.closePath();
        // ctx.stroke();
    };
  }