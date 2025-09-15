let gameSeq=[];
let userSeq=[];
let h3=document.querySelector("h3");
let Started=false;
let level=0;
let highScore=level;
let h2=document.querySelector("h2");

let btnsArr=["red","yellow","green","orange"];

document.addEventListener("keypress touchstart",function(){
if(Started==false)
{
    console.log("game is started");
    Started=true;
    levelUp();
}
});

function flashFun(btn)
{
    btn.classList.add("flash")
    setTimeout(function(){
        btn.classList.remove("flash")
    },300)
} 

function levelUp()
{
    userSeq=[];
    level++;
h3.innerText=`Level ${level}`
let randInd=Math.floor(Math.random()*4);
let randColor=btnsArr[randInd];
let btnControl=document.querySelector(`.${randColor}`)
gameSeq.push(randColor);
flashFun(btnControl);
}

function mainclick(){
let btn=this;
flashFun(btn);
let userColor=btn.getAttribute("id");
userSeq.push(userColor);
checkAnswer();
}

Allbtns=document.querySelectorAll(".boxin");
for(ele of Allbtns){
    ele.onclick=mainclick;
}

function checkAnswer() {
    let index = userSeq.length - 1; 
    if (userSeq[index] === gameSeq[index]) {
        if(userSeq.length==gameSeq.length){
            setTimeout(levelUp,1000);
        }
    } else {
        h3.innerHTML = `Game Over!!! <br> Your Score was <b>${level}</b><br>Enter any key to Start again`;
        if(highScore<level){
            highScore=level;
            h2.append(`  Highest Score: ${highScore}`);
        }
          
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor="white";
        },300)
        agianStart();
    }
}

function agianStart(){
gameSeq=[];
userSeq=[];
Started=false;
level=0;
}