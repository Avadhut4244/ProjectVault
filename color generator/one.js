
let btn =document.querySelector("button");

btn.addEventListener("click",function(){
    let h3 = document.querySelector("h3");
    let gcolor=getRandomColor();
    h3.innerText=gcolor;
    let div = document.querySelector("div");
    div.style.backgroundColor =gcolor;
    console.log("color updated"); 
});

function getRandomColor(){
    let red = Math.floor(Math.random()*255);
    let green = Math.floor(Math.random()*255);
    let blue =Math.floor(Math.random()*255);

    let color=`rgb(${green},${red},${blue})`;
    return color;
      
}


function setData(data){
    return new Promise((resoleve,reject)=>{
        let num= Math.floor(Math.random()*10)+1;
        if (num > 4){
            success("Success:Done");
        }
        else{
            failure("Faile");
        }
    });

}
setData("Hello");