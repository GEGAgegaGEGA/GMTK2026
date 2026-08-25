function gameObject(){
  this.x=0;
  this.y=0;
  this.height=0;
  this.width=0;
  this.velX=0;
  this.velY=0;
  this.tick=function(){};
  this.render=function(){};
}

class Vector{

    constructor(x=0,y=0){
        this.x=x;
        this.y=y;
    }

    add(v){
        return new Vector(this.x+v.x,this.y+v.y);
    }

    sub(v){
        return new Vector(this.x-v.x,this.y-v.y);
    }

    scale(s){
        return new Vector(this.x*s,this.y*s);
    }

    dot(v){
        return this.x*v.x+this.y*v.y;
    }

    get mag(){
        return Math.hypot(this.x,this.y);
    }

    normalize(){
        let m=this.mag;
        return (m==0)?new Vector():this.scale(1/m);
    }

    perp(){
        return new Vector(-this.y,this.x);
    }
}

class Polygon{

    constructor(x,y,...pts){
        this.pos=new Vector(x,y);
        this.pts=pts;
    }


    worldPoint(i){
        return this.pos.add(this.pts[i]);
    }

    getAxes(){

        let axes=[];

        for(let i=0;i<this.pts.length;i++){

            let p1=this.worldPoint(i);
            let p2=this.worldPoint((i+1)%this.pts.length);

            let edge=p2.sub(p1);

            axes.push(edge.perp().normalize());
        }

        return axes;
    }

    project(axis){

        let min=Infinity;
        let max=-Infinity;

        for(let i=0;i<this.pts.length;i++){

            let proj=this.worldPoint(i).dot(axis);

            if(proj<min) min=proj;
            if(proj>max) max=proj;
        }

        return {min,max};
    }

    collisionDetection(other){

        let axes=[
            ...this.getAxes(),
            ...other.getAxes()
        ];

        for(let axis of axes){

            let p1=this.project(axis);
            let p2=other.project(axis);

            if(p1.max<p2.min || p2.max<p1.min)
                return false;
        }

        return true;
    }

    collisionResolution(other){

        let axes=[
            ...this.getAxes(),
            ...other.getAxes()
        ];

        let best=null;

        for(let axis of axes){

            let p1=this.project(axis);
            let p2=other.project(axis);

            if(p1.max<p2.min || p2.max<p1.min)
                return new Vector(0,0);

            let move1=p2.max-p1.min;
            let move2=p2.min-p1.max;

            let mtv;

            if(Math.abs(move1)<Math.abs(move2))
                mtv=axis.scale(move1);
            else
                mtv=axis.scale(move2);

            if(best==null || mtv.mag<best.mag)
                best=mtv;
        }

        return (best==null?(new Vector(0,0)):best);
    }

    containsPoint(point){

    // convert point into world coordinates if needed?
    // Here we assume "point" is already a world-space Vector

    let sign = null;

    for(let i=0;i<this.pts.length;i++){

        let a = this.worldPoint(i);
        let b = this.worldPoint((i+1)%this.pts.length);

        let edge = b.sub(a);
        let toPoint = point.sub(a);

        // 2D cross product (z component)
        let cross = edge.x * toPoint.y - edge.y * toPoint.x;

        if(cross === 0)
            continue; // point is exactly on edge

        let currentSign = Math.sign(cross);

        if(sign === null)
            sign = currentSign;
        else if(currentSign !== sign)
            return false;
    }

    return true;
}
}