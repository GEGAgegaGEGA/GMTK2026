function Frog(x,y){
    this.x=x;
    this.y=y;
    this.width=16;
    this.height=16;
    this.angle=0;
    this.spd=160;
    this.airborne=true;
    this.attached=0;
    this.faceUp=false;
    this.faceRight=true;



    this.clickedOn=false;
    this.rightClickedOn=false;

    this.gunDirVector=null;
    this.rightClickOnGrad=null;

    this.frozen=false;
    this.fireflies=0;



    this.jumpMax=320;
    this.jumpScale=4;
    this.velocity=new Vector(0,0);
    this.gravity=480;
    this.horizontalDrag=16;
    this.glowGrad=null;
    this.clickOnGrad=null;
    this.attachedWall=null;


    this.heart=3;
    this.orb=0;
    
    this.mapColor="#00ff00";

    this.tongueMaxLength=80;
    this.tongueLength=0;
    this.tongueTarget=null;
    this.tonguePos=null;
    

    

    this.tlp=new Vector(-this.width/2,-this.height/2);
    this.trp=new Vector(this.width/2,-this.height/2);
    this.blp=new Vector(-this.width/2,this.height/2);
    this.brp=new Vector(this.width/2,this.height/2);
    this.pts=[this.tlp,this.trp,this.brp,this.blp];
  
    this.intersects=function(rect){
      if((this.brp.x+this.x>rect.x+rect.tlp.x&&rect.brp.x+rect.x>this.x)){
        if((this.brp.y+this.y>rect.y+rect.tlp.y&&rect.brp.y+rect.y>this.y)){
          return true;
        }
      }return false;
    };

    this.containsPoint=function(point){
        if(point.x>=this.x+this.tlp.x&&point.x<=this.x+this.trp.x){
            if(point.y>=this.x+this.tlp.y&&point.y<=this.x+this.blp.y){
              return true;
            }
          }return false;
    };
    
    this.rotate=function(radians){
        
        this.angle+=radians;
        for(let pt of this.pts){
            pt.rotate(radians);
        }
        
    };
    this.translate=function(v){
        //console.log("claled");
        this.x+=v.x;
        this.y+=v.y; 
    };
    //fixes it
    this.collisionResolution=function(plat){
            //console.log("iterating...");
            
            let minDiffV=null;
            let axes=[
                new Vector(plat.pts[1].x-plat.pts[0].x,plat.pts[1].y-plat.pts[0].y),
                new Vector(plat.pts[2].x-plat.pts[1].x,plat.pts[2].y-plat.pts[1].y),
                new Vector(this.pts[1].x-this.pts[0].x,this.pts[1].y-this.pts[0].y),
                new Vector(this.pts[2].x-this.pts[1].x,this.pts[2].y-this.pts[1].y),
            ];
            for(let a of axes){
                    let min1=Infinity,max1=-Infinity;
                for(let pt of this.pts){
                    let hehe=new Vector(pt.x+this.x,pt.y+this.y);
                    let proj=hehe.project(a);
                    //console.log("proj1..."+proj.x+","+proj.y);
                    min1=Math.min(min1,proj);
                    max1=Math.max(max1,proj);
                }
                let min2=Infinity,max2=-Infinity;
                for(let pt of plat.pts){
                    let hehe=new Vector(pt.x+plat.x,pt.y+plat.y);
                    let proj=hehe.project(a);
                    //console.log("proj2..."+proj.mag);
                    min2=Math.min(min2,proj);
                    max2=Math.max(max2,proj);
                }

                // console.log("axis:("+a.x+","+a.y+")");
                // console.log("bounds1:("+min1+","+max1+")");
                // console.log("bounds2:("+min2+","+max2+")");
                // console.log("----------------------------");

                let potV;
                if((min1<=max2&&max1>=min2)){
                    if(Math.abs(max2-min1)<=Math.abs(max1-min2))
                        potV=a.normalize().scale(max2-min1);
                    else
                        potV=a.normalize().scale(min2-max1);
                }
                else {
                    minDiffV=null;
                    //console.log("broken");
                    break;};
                    
                if(minDiffV==null||potV.mag<=minDiffV.mag){
                   
                    minDiffV=potV;
                }
                
            }
            if(minDiffV!=null){
                
            
            // console.log("collide!!!");
            //console.log("minDiffV...("+minDiffV.x+","+minDiffV.y+")");
            
                this.translate(minDiffV);
                if(minDiffV.mag>this.rotSpd*Math.sqrt((this.width/2)*(this.width/2)+(this.height/2)*(this.height/2)))this.rotationDisabled=this.curRot;
            }
            return minDiffV;
            // else console.log("minDiffV... [NULL]");
            
            
    }
    //is it colliding yes no?
    this.collisionDetection=function(plat){
        //console.log("iterating...");
        
        let minDiffV=null;
        let axes=[
            new Vector(plat.pts[1].x-plat.pts[0].x,plat.pts[1].y-plat.pts[0].y),
            new Vector(plat.pts[2].x-plat.pts[1].x,plat.pts[2].y-plat.pts[1].y),
            new Vector(this.pts[1].x-this.pts[0].x,this.pts[1].y-this.pts[0].y),
            new Vector(this.pts[2].x-this.pts[1].x,this.pts[2].y-this.pts[1].y),
        ];
        for(let a of axes){
                let min1=Infinity,max1=-Infinity;
            for(let pt of this.pts){
                let hehe=new Vector(pt.x+this.x,pt.y+this.y);
                let proj=hehe.project(a);
                //console.log("proj1..."+proj.x+","+proj.y);
                min1=Math.min(min1,proj);
                max1=Math.max(max1,proj);
            }
            let min2=Infinity,max2=-Infinity;
            for(let pt of plat.pts){
                let hehe=new Vector(pt.x+plat.x,pt.y+plat.y);
                let proj=hehe.project(a);
                //console.log("proj2..."+proj.mag);
                min2=Math.min(min2,proj);
                max2=Math.max(max2,proj);
            }

            // console.log("axis:("+a.x+","+a.y+")");
            // console.log("bounds1:("+min1+","+max1+")");
            // console.log("bounds2:("+min2+","+max2+")");
            // console.log("----------------------------");

            let potV;
            if((min1<=max2&&max1>=min2)){
                if(Math.abs(max2-min1)<=Math.abs(max1-min2))
                    potV=a.normalize().scale(max2-min1);
                else
                    potV=a.normalize().scale(min2-max1);
            }
            else {
                minDiffV=null;
                //console.log("broken");
                break;};
                
            if(minDiffV==null||potV.mag<=minDiffV.mag){
               
                minDiffV=potV;
            }
            
        }
        if(minDiffV!=null){
            
        return true;
        // console.log("collide!!!");
        // console.log("minDiffV...("+minDiffV.x+","+minDiffV.y+")");
           // this.translate(minDiffV);
        }
        return false;
        // else console.log("minDiffV... [NULL]");
        
        
    }

    this.tick=function(dt){
        if(this.frozen)return;








        for(let i=0;i<Game.handler.bullets.length;i++){
            let bullet=Game.handler.bullets[i];
            if(bullet.playerBullet)continue;
             if(this.collisionDetection(bullet)){
                if(this.orb>0)this.orb--;
                Game.handler.deleteBullets.push(bullet);
                playSound(GameAudio.blitz,rand(0.8,1.2));
                
                if(this.attached==0){
                    this.velocity.y-=Math.abs(bullet.dir.y*this.jumpMax);
                    
                    this.velocity.x+=bullet.dir.x*this.jumpMax;
                }
                if(this.attached==1){
                    this.velocity.x-=Math.abs(bullet.dir.x*this.jumpMax);
                    this.velocity.y+=bullet.dir.y*this.jumpMax;
                }
                if(this.attached==2){
                    this.velocity.y+=Math.abs(bullet.dir.y*this.jumpMax);
                    
                    this.velocity.x+=bullet.dir.x*this.jumpMax;
                }
                
                if(this.attached==3){
                    this.velocity.x+=Math.abs(bullet.dir.x*this.jumpMax);
                    this.velocity.y+=bullet.dir.y*this.jumpMax;
                }
                if(this.airborne){
                    
                    this.velocity.x+=bullet.dir.x*this.jumpMax;
                    this.velocity.y+=bullet.dir.y*this.jumpMax;
                }
                
                this.airborne=true;
                this.attachedWall=null;
             }
        }
        // if(keyPressed["ArrowUp"]){
        //         this.y-=Math.round(this.spd*dt);
        //     }
        //     if(keyPressed["ArrowDown"]){
        //         this.y+=Math.round(this.spd*dt);
        //     }
        //     if(keyPressed["ArrowLeft"]){
        //         this.x-=Math.round(this.spd*dt);
        //     }
        //     if(keyPressed["ArrowRight"]){
        //         this.x+=Math.round(this.spd*dt);
        //     }
        if(this.tongueTarget!=null){
            if(this.tongueLength<this.tongueMaxLength){
                this.tongueLength+=Math.ceil((this.tongueMaxLength-this.tongueLength)/2);
            }else if(this.tongueLength<this.tongueMaxLength*2){
                this.tongueLength+=Math.ceil((this.tongueMaxLength-(this.tongueLength-this.tongueMaxLength))/2);
            }else{
                this.tongueLength=0;
                this.tongueTarget=null;
                this.tonguePos=null;
            }
        }
        if(this.airborne){
            this.velocity.y+=this.gravity*dt;
            if(this.velocity.x>0){
                this.velocity.x-=this.horizontalDrag*dt;
            }else{
                this.velocity.x+=this.horizontalDrag*dt;
            }
            if(Math.abs(this.velocity.x)<=this.horizontalDrag*dt){
                this.velocity.x=0;
            }
            
        }else{
            if(!this.attachedWall.attachable&&this.attached!=0){
                this.airborne=true;
                this.attachedWall=null;
            }
        }
        this.x+=this.velocity.x*dt;
        this.y+=this.velocity.y*dt;
        if(this.velocity.x>0){
                    this.faceRight=true;
                }else if(this.velocity.x<0){
                    this.faceRight=false;
                }

                if(this.velocity.y>0){
                    this.faceUp=false;
                }else if(this.velocity.y<0){
                    this.faceUp=true;
                }


         for(let i=0;i<Game.handler.walls.length;i++){
            let wall=Game.handler.walls[i];

            if(wall.solidWall){
                let v=this.collisionResolution(wall);
                if(v!=null&&(wall.attachable||v.y<0)){
                    
                    if(v.y<0){
                        this.attached=0;
                    }
                    else if(v.x<0){
                        this.attached=1;
                    }
                    else if(v.y>0){
                        this.attached=2;
                    }
                    else if(v.x>0){
                        this.attached=3;
                    }
                    this.attachedWall=wall;

                    this.airborne=false;
                    if(this.velocity.x>0){
                        this.faceRight=true;
                    }else if(this.velocity.x<0){
                        this.faceRight=false;
                    }

                    if(this.velocity.y>0){
                        this.faceUp=false;
                    }else if(this.velocity.y<0){
                        this.faceUp=true;
                    }
                    this.velocity=new Vector(0,0);
                }
            }
        }


        if(
            this.collisionDetection(
                new Rectangle((Game.mx+Game.camera.x-Game.WIDTH/2)/Game.scale,(Game.my+Game.camera.y-Game.HEIGHT/2)/Game.scale,8,8)
            )
        ){
            
            if(!this.clickedOn){
                if(mouseButtonClicked[0])
                    this.clickedOn=true;
            }else{
                if(!mouseButtonPressed[0])this.clickedOn=false;
            }

            if(!this.rightClickedOn){
                if(mouseButtonClicked[2])
                    this.rightClickedOn=true;
            }else{
                if(!mouseButtonPressed[2])this.rightClickedOn=false;
            }
            
            
        }else{
            if(this.clickedOn){
                
                if(!mouseButtonPressed[0]){
                    
                    //release
                    this.clickedOn=false;
                    if(!this.airborne){
                        this.airborne=true;
                        this.attachedWall=null;

                        let v= new Vector(this.x-((Game.mx+Game.camera.x-Game.WIDTH/2)/Game.scale),this.y-((Game.my+Game.camera.y-Game.HEIGHT/2)/Game.scale));
                        v=v.scale(this.jumpScale);
                        if(v.mag>this.jumpMax){
                            v=v.normalize();
                            v=v.scale(this.jumpMax);
                        }
                        this.velocity.add(v);
                        playSound(GameAudio.boing,rand(0.7,1.3));
                        //console.log(v);
                    }
                    
                }
                else{
                    //console.log("ahhhhh");
                    
                }
            }

            if(this.rightClickedOn){
                
                if(!mouseButtonPressed[2]){
                    
                    //release
                    this.rightClickedOn=false;
                    

                    if(this.orb>0){
                        this.orb--;
                        let v= new Vector(this.x-((Game.mx+Game.camera.x-Game.WIDTH/2)/Game.scale),this.y-((Game.my+Game.camera.y-Game.HEIGHT/2)/Game.scale));
                            v=v.normalize();
                        this.gunDirVector=v;
                        Game.handler.bullets.push(new Bullet(this.x,this.y,this.gunDirVector));
                        
                        playSound(GameAudio.pew,rand(0.9,1.1));
                    }else{
                        orbTextFlash=8;
                        playSound(GameAudio.click,rand(0.9,1.1));
                    }
                        
                        //console.log(v);
                    
                    
                }
                else{
                    //console.log("ahhhhh");
                    
                }
            }



            if(this.tongueTarget==null){
                if(mouseButtonClicked[2]){
                    playSound(GameAudio.swish,rand(0.8,1.2));
                    this.tongueTarget=new Vector(
                        (Game.mx+Game.camera.x-Game.WIDTH/2)/Game.scale,
                        (Game.my+Game.camera.y-Game.HEIGHT/2)/Game.scale
                    );
                }
            }
        }
        

       
        //console.log("("+this.x+","+this.y+")");
        
    };
    this.render=function(ctx){
        if(this.frozen)return;
        
        ctx.save();
        
        
            
        ctx.restore();

        ctx.save();
        
        
        
        
        ctx.scale(Game.scale,Game.scale);



if(this.clickedOn){
    ctx.save();

    let size=40;
    if(this.clickOnGrad==null){
        
                    this.clickOnGrad=ctx.createRadialGradient(0, 0,0,0, 0,size);
    let r=255,g=255,b=255;

    // let r=255,g=255,b=255;


    let step = 1 / size;
    let i = 0;

        var h = size / 2, hSqr = h * h;
        let br = r * hSqr,  bg = g * hSqr,  bb = b * hSqr, aa = 256 * hSqr;
        h = h, hSqr = h * h;
        while(i < 1) {
            //console.log(i);
            const distSqr = (i * size) ** 2 + hSqr;
            const ref = (h / distSqr ** 0.5) / distSqr;
            this.clickOnGrad.addColorStop(i, hexCol(br * ref, bg * ref, bb * ref, aa * ref * (1-i)));
            i += step; 
        
        }
        
    this.clickOnGrad.addColorStop(1,"#000000");
    }
                
                
                
                ctx.globalCompositeOperation="lighter";


    // Draw transparent circles
    ctx.translate(this.x,this.y);
    ctx.fillStyle=this.clickOnGrad;
    ctx.beginPath();
    ctx.arc(0, 0, size, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();



    if(!this.collisionDetection(
                new Rectangle((Game.mx+Game.camera.x-Game.WIDTH/2)/Game.scale,(Game.my+Game.camera.y-Game.HEIGHT/2)/Game.scale,8,8)
            )){
    Game.ctx[ui].save();

                Game.ctx[ui].translate(-(Game.camera.x-Game.WIDTH/2),-(Game.camera.y-Game.HEIGHT/2));
                Game.ctx[ui].scale(Game.scale,Game.scale);
    Game.ctx[ui].beginPath();
    Game.ctx[ui].strokeStyle="#ffffff";
    Game.ctx[ui].moveTo(this.x,this.y);
    Game.ctx[ui].lineTo((Game.mx+Game.camera.x-Game.WIDTH/2)/Game.scale,(Game.my+Game.camera.y-Game.HEIGHT/2)/Game.scale);
    Game.ctx[ui].stroke();
    Game.ctx[ui].restore();


    
    Game.ctx[ui].save();
    Game.ctx[ui].translate(-(Game.camera.x-Game.WIDTH/2),-(Game.camera.y-Game.HEIGHT/2));
                Game.ctx[ui].scale(Game.scale,Game.scale);
    let x=this.x,y=this.y;
    let v= new Vector(this.x-((Game.mx+Game.camera.x-Game.WIDTH/2)/Game.scale),this.y-((Game.my+Game.camera.y-Game.HEIGHT/2)/Game.scale));
                            v=v.scale(this.jumpScale);
                            if(v.mag>this.jumpMax){
                                v=v.normalize();
                                v=v.scale(this.jumpMax);
                            }
    let tempVel=new Vector(0,0);
    tempVel.add(v);

    let dt=0.04;
    for(let i=0;i<10;i++){
        tempVel.y+=this.gravity*dt;
                if(tempVel.x>0){
                    tempVel.x-=this.horizontalDrag*dt;
                }else{
                    tempVel.x+=this.horizontalDrag*dt;
                }
        x+=tempVel.x*dt;
        y+=tempVel.y*dt;
        Game.ctx[ui].save();
        Game.ctx[ui].fillStyle="#ffffff";
    Game.ctx[ui].beginPath();
    Game.ctx[ui].arc(x, y, 1, 0, Math.PI * 2);
    Game.ctx[ui].fill();
    Game.ctx[ui].restore();
    let collide=false;
    for(let i=0;i<Game.handler.walls.length;i++){
                let wall=Game.handler.walls[i];
                if(wall.solidWall)
            if(wall.collisionDetection(new Rectangle(x,y,this.width,this.height))){
                collide=true;
                break;
            }
            }
            if(collide)break;
        //LESS LAG OPTION VVV
    //if(this.attachedWall.collisionDetection(new Rectangle(x,y,this.width,this.height)))break;
    }

    Game.ctx[ui].restore();
    }

}


if(this.rightClickedOn){
    ctx.save();

    let size=40;
    if(this.rightClickOnGrad==null){
        
                    this.rightClickOnGrad=ctx.createRadialGradient(0, 0,0,0, 0,size);
    // let r=194,g=78,b=78;
    let r=224,g=205,b=126;

    // let r=255,g=255,b=255;


    let step = 1 / size;
    let i = 0;

        var h = size / 2, hSqr = h * h;
        let br = r * hSqr,  bg = g * hSqr,  bb = b * hSqr, aa = 256 * hSqr;
        h = h, hSqr = h * h;
        while(i < 1) {
            //console.log(i);
            const distSqr = (i * size) ** 2 + hSqr;
            const ref = (h / distSqr ** 0.5) / distSqr;
            this.rightClickOnGrad.addColorStop(i, hexCol(br * ref, bg * ref, bb * ref, aa * ref * (1-i)));
            i += step; 
        
        }
        
    this.rightClickOnGrad.addColorStop(1,"#000000");
    }
                
                
                
                ctx.globalCompositeOperation="lighter";


    // Draw transparent circles
    ctx.translate(this.x,this.y);
    ctx.fillStyle=this.rightClickOnGrad;
    ctx.beginPath();
    ctx.arc(0, 0, size, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();



    if(!this.collisionDetection(
                new Rectangle((Game.mx+Game.camera.x-Game.WIDTH/2)/Game.scale,(Game.my+Game.camera.y-Game.HEIGHT/2)/Game.scale,8,8)
            )){
    Game.ctx[ui].save();

                Game.ctx[ui].translate(-(Game.camera.x-Game.WIDTH/2),-(Game.camera.y-Game.HEIGHT/2));
                Game.ctx[ui].scale(Game.scale,Game.scale);
    Game.ctx[ui].beginPath();
    Game.ctx[ui].strokeStyle="#e0cd7e";
    Game.ctx[ui].moveTo(this.x,this.y);
    Game.ctx[ui].lineTo((Game.mx+Game.camera.x-Game.WIDTH/2)/Game.scale,(Game.my+Game.camera.y-Game.HEIGHT/2)/Game.scale);
    Game.ctx[ui].stroke();
    Game.ctx[ui].restore();


    Game.ctx[ui].save();
    
    Game.ctx[ui].translate(-(Game.camera.x-Game.WIDTH/2),-(Game.camera.y-Game.HEIGHT/2));
                Game.ctx[ui].scale(Game.scale,Game.scale);
    let u= new Vector(this.x-((Game.mx+Game.camera.x-Game.WIDTH/2)/Game.scale),this.y-((Game.my+Game.camera.y-Game.HEIGHT/2)/Game.scale));
                            u=u.normalize();
    let x=this.x;
    let y=this.y;
    let b=new Bullet(x,y,u);
    let dt=0.02;
    for(let i=0;i<12;i++){
        u=u.normalize();
        u=u.scale(b.spd);
        x+=u.x*dt;
        y+=u.y*dt;
        b.x=x;
        b.y=y;

         for(let i=0;i<Game.handler.walls.length;i++){
            let wall=Game.handler.walls[i];
            if(wall.solidWall&&wall.shootImmune){
                let v=b.collisionResolution(wall);
                x=b.x;
                y=b.y;
                if(v!=null){
                    if(v.y!=0)u.y=-u.y;
                    
                    if(v.x!=0)u.x=-u.x;
                }
            }
        }
       // b.render(ctx);
        //console.log(b);
        //if(i%2==0){
            Game.ctx[ui].save();
        Game.ctx[ui].fillStyle="#e0cd7e";
    Game.ctx[ui].beginPath();
    Game.ctx[ui].arc(x, y, 1, 0, Math.PI * 2);
    Game.ctx[ui].fill();
    Game.ctx[ui].restore();
        //}
        
    
        //LESS LAG OPTION VVV
    //if(this.attachedWall.collisionDetection(new Rectangle(x,y,this.width,this.height)))break;
    }

    Game.ctx[ui].restore();
}

}

      //  ctx.transform(Math.cos(this.angle), Math.sin(this.angle), -Math.sin(this.angle), Math.cos(this.angle), this.x, this.y);
        //ctx.globalCompositeOperation="lighter";
        //ctx.globalAlpha=0.5;
        // ctx.fillStyle="red";
        // ctx.fillRect(0,0,16,16);

// ctx.fillStyle="#ffffff";
//             ctx.beginPath();
//             ctx.moveTo(this.x+this.tlp.x, this.y+this.tlp.y);
//             ctx.lineTo(this.x+this.trp.x, this.y+this.trp.y);
//             ctx.lineTo(this.x+this.brp.x, this.y+this.brp.y);
//             ctx.lineTo(this.x+this.blp.x, this.y+this.blp.y);
//             ctx.closePath();
//             ctx.fill();

        if(this.airborne){
            if(this.faceRight) ctx.drawImage(frog_jump,this.x-this.width/2-1-10,this.y-this.height/2-1-3);
            else ctx.drawImage(frog_jump_flipped,this.x-this.width/2-1-5,this.y-this.height/2-1-3);
        }else{
            if(this.attached==0){
                if(!this.faceRight)ctx.drawImage(frog_idle0left,this.x-this.width/2-this.width,this.y-this.height/2-this.height);
                else ctx.drawImage(frog_idle0right,this.x-this.width/2-this.width,this.y-this.height/2-this.height);
            }else if(this.attached==1){
                if(!this.faceUp)ctx.drawImage(frog_idle1down,this.x-this.width/2-this.width,this.y-this.height/2-this.height);
                else ctx.drawImage(frog_idle1up,this.x-this.width/2-this.width,this.y-this.height/2-this.height);
            }else if(this.attached==2){
                if(!this.faceRight)ctx.drawImage(frog_idle2left,this.x-this.width/2-this.width,this.y-this.height/2-this.height);
                else ctx.drawImage(frog_idle2right,this.x-this.width/2-this.width,this.y-this.height/2-this.height);
            }else if(this.attached==3){
                if(!this.faceUp)ctx.drawImage(frog_idle3down,this.x-this.width/2-this.width,this.y-this.height/2-this.height);
                else ctx.drawImage(frog_idle3up,this.x-this.width/2-this.width,this.y-this.height/2-this.height);
            }
        }
        if(this.tongueTarget!=null){

        
            ctx.save();

            ctx.strokeStyle="#c99c81";
            ctx.beginPath();
            let tongStartPos=new Vector(this.x,this.y);
            if(this.airborne){
                if(this.faceRight) tongStartPos=new Vector(this.x-this.width/2-1-10+27,this.y-this.height/2-1-3+7);
                else tongStartPos=new Vector(this.x-this.width/2-1-5+7,this.y-this.height/2-1-3+7)
            }else{
                if(this.attached==0){
                    if(!this.faceRight) tongStartPos=new Vector(this.x-this.width/2-this.width+8*2,this.y-this.height/2-this.height+8*3+1);
                    else tongStartPos=new Vector(this.x-this.width/2-this.width+8*4,this.y-this.height/2-this.height+8*3+1);
                }else if(this.attached==1){
                    if(!this.faceUp)tongStartPos=new Vector(this.x-this.width/2-this.width+8*3+1,this.y-this.height/2-this.height+8*4);
                    else tongStartPos=new Vector(this.x-this.width/2-this.width+8*3+1,this.y-this.height/2-this.height+8*2);
                }else if(this.attached==2){
                    if(!this.faceRight) tongStartPos=new Vector(this.x-this.width/2-this.width+8*2,this.y-this.height/2-this.height+8*3-1);
                    else tongStartPos=new Vector(this.x-this.width/2-this.width+8*4,this.y-this.height/2-this.height+8*3-1);
                }else if(this.attached==3){
                    if(!this.faceUp)tongStartPos=new Vector(this.x-this.width/2-this.width+8*3-1,this.y-this.height/2-this.height+8*4);
                    else tongStartPos=new Vector(this.x-this.width/2-this.width+8*3-1,this.y-this.height/2-this.height+8*2);
                }
            }
            ctx.moveTo(tongStartPos.x,tongStartPos.y);
            let v=new Vector(this.tongueTarget.x-tongStartPos.x,this.tongueTarget.y-tongStartPos.y);
            v=v.normalize();
            if(this.tongueLength>this.tongueMaxLength) v=v.scale(2*this.tongueMaxLength-this.tongueLength);
            else v=v.scale(this.tongueLength);
            v.add(tongStartPos);
            this.tonguePos=v;
            ctx.lineTo(v.x,v.y);
            // console.log(v);
            ctx.stroke();

            ctx.restore();
        }
        
Game.ctx[lightingCtx].save();

            Game.ctx[lightingCtx].translate(-(Game.camera.x-Game.WIDTH/2),-(Game.camera.y-Game.HEIGHT/2));
            Game.ctx[lightingCtx].scale(Game.scale,Game.scale);
let size=80;
if(this.glowGrad==null){
    
                this.glowGrad=Game.ctx[lightingCtx].createRadialGradient(0, 0,0,0, 0,size);
let r=(16*4+8),g=(16*5+7),b=(16*4+5);

// let r=255,g=255,b=255;


let step = 1 / size;
let i = 0;

    var h = size / 2, hSqr = h * h;
    let br = r * hSqr,  bg = g * hSqr,  bb = b * hSqr, aa = 256 * hSqr;
    h = h, hSqr = h * h;
    while(i < 1) {
        //console.log(i);
        const distSqr = (i * size) ** 2 + hSqr;
        const ref = (h / distSqr ** 0.5) / distSqr;
        this.glowGrad.addColorStop(i, hexCol(br * ref, bg * ref, bb * ref, aa * ref * (1-i)));
        i += step; 
    
    }
    
this.glowGrad.addColorStop(1,"#000000");
}
            
            
            
            Game.ctx[lightingCtx].globalCompositeOperation="lighter";


// Draw transparent circles
Game.ctx[lightingCtx].translate(this.x,this.y);
Game.ctx[lightingCtx].fillStyle=this.glowGrad;
  Game.ctx[lightingCtx].beginPath();
  Game.ctx[lightingCtx].arc(0, 0, size, 0, Math.PI * 2);
  Game.ctx[lightingCtx].fill();

Game.ctx[lightingCtx].restore();

            
        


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