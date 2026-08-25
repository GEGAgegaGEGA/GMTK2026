var keyPressed={};
keyPressed["ArrowLeft"]=false;
keyPressed["ArrowUp"]=false;
keyPressed["ArrowRight"]=false;
keyPressed["ArrowDown"]=false;

keyPressed[" "]=false;
keyPressed["z"]=false;


keyPressed["w"]=false;
keyPressed["a"]=false;
keyPressed["s"]=false;
keyPressed["d"]=false;

keyPressed["e"]=false;

keyPressed["q"]=false;

var keyClicked={}

keyClicked["ArrowLeft"]=false;
keyClicked["ArrowUp"]=false;
keyClicked["ArrowRight"]=false;
keyClicked["ArrowDown"]=false;


keyClicked["Escape"]=false;
keyClicked["Enter"]=false;

keyClicked["1"]=false;
keyClicked["2"]=false;
keyClicked["3"]=false;

keyClicked["w"]=false;
keyClicked["a"]=false;
keyClicked["s"]=false;
keyClicked["d"]=false;

keyClicked["f"]=false;

keyClicked["e"]=false;
keyClicked["q"]=false;
keyClicked["r"]=false;

keyFreeze=false;

document.addEventListener('keydown', function(event) {
    var key = event.key;
    //console.log(key);
    if(document.getElementById("devConsole")===document.activeElement){
        return;
    }else{
        event.preventDefault();
    }
    
    if(keyFreeze)return;
    if(!keyPressed[key]){
        keyClicked[key]=true;
        
    }else keyClicked[key]=false;
    keyPressed[key]=true;
    
});
document.addEventListener('keyup', function(event) {
    var key = event.key;

    if(document.getElementById("devConsole")===document.activeElement){
        return;
    }else{
        event.preventDefault();
    }
    
    if(keyFreeze)return;
    keyPressed[key]=false;
    keyClicked[key]=false;
});
