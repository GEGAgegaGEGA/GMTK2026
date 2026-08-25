function MainMenuHandler(){


    this.parallaxes=[
             new MM_Parallax(mm_bg,960*1.1,720*1.1,0.01,false,false),
             new MM_Parallax(mm_pink,960,720,0.05/4,false,false),
             new MM_Parallax(mm_mage,960,720,0.1/4,false,false),
             
             new MM_Parallax(mm_tt,960,720,0.12/4,false,false),
             new MM_Parallax(mm_play,960,720,0.075/4,false,false,108)
        ];

        if(Game.endings[0]){
            this.parallaxes.push(new MM_Parallax(star1,960,720,0.075/4,false,false));
        }
if(Game.endings[1]){
            this.parallaxes.push(new MM_Parallax(star2,960,720,0.075/4,false,false));
        }
if(Game.endings[2]){
            this.parallaxes.push(new MM_Parallax(star3,960,720,0.075/4,false,false));
        }
if(Game.endings[3]){
            this.parallaxes.push(new MM_Parallax(star4,960,720,0.075/4,false,false));
        }


        this.parallaxes.push(new MM_Parallax(mm_play2,960,720,0.075/4,false,false,108));
        
        
        
        this.ambientLight=1;
        // this.ambientLightColor="#cc7711";
        this.ambientLightColor="#ffffff";
        // this.ambientLightColor="#706d60";
        // this.ambientLightColor="#614f3e";
        this.lastTimeCheck=Date.now();

        this.playButton=new Polygon(108/2,0,
            new Vector(121,155),
            new Vector(121,256),
            
            new Vector(205,205)
        );
    



        
    this.tick=function(){
        
            
    Game.camera.tracking=Game.mouse;
            let curTimeCheck=Date.now();
            let dt=((curTimeCheck-this.lastTimeCheck)/1000);
  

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
                
            if(mouseButtonClicked[0]){
                 if(this.playButton.containsPoint(new Vector(Game.mx,Game.my).scale(0.5))){
                    fade(20,function(){
                        Game.handler=new TutorialHandler();
                        Game.camera.tracking=Game.handler.player;
                        Game.camera.x=0;
                        Game.camera.y=0;
                    })
                 }
            }

            this.lastTimeCheck=curTimeCheck;
            
        };
        this.render=function(ctx){
            
                    Game.camera.x=Math.round(Game.camera.x);
                    Game.camera.y=Math.round(Game.camera.y);


                
            ctx.save();
            for(let i=0;i<this.parallaxes.length;i++){
                if(this.parallaxes.length-1==i){
                    // console.log(Game.mx+","+Game.my);
                    if(!this.playButton.containsPoint(new Vector(Game.mx,Game.my).scale(0.5)))continue;
                }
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


            


            Game.ctx[lightingCtx].save();
            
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
          this.mouseUp=function(event){
      
          };
          this.mouseDown=function(event){
            
          };
      }


      function MM_Parallax(img,width,height,spd,verticalRepeat=false,horizontalRepeat=false,x=0,y=0){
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
        // ctx.scale(Game.scale,Game.scale);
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