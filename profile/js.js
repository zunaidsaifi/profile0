
var h31 = document.querySelector("h3")
var btn2 = document.querySelector("#button2")

var fe = 0

btn2.addEventListener("click",function(){
    if(fe==0){
        h31.innerHTML = "FRIEND"
        h31.style.color="green"
        btn2.innerHTML = "remove friend"
        btn2.style.backgroundColor="red"
        fe=1
    }else{
        h31.innerHTML = "STRANGER"
        h31.style.color="red"
         btn2.innerHTML = "add friend"
        btn2.style.backgroundColor="green"
        fe=0
    }
})

var curser = document.querySelector(".curser")
var main1 = document.querySelector(".main")
var bodyp = document.querySelector(".body1")

bodyp.addEventListener("mousemove",function(dets){
 gsap.to(curser,{
    x:dets.x,
    y:dets.y,
    duration:1,
    ease:"back.out",
    
})
})

main1.addEventListener("mouseenter",function(){
    curser.innerHTML="View <br> more"
    curser.style.fontSize="10px"
    curser.style.padding="10px"
    gsap.to(curser,{
        scale:1.5,
    })
})
main1.addEventListener("mouseleave",function(){
    curser.innerHTML=""
    // curser.style.fontSize="10px"
    gsap.to(curser,{
        scale:0.7, 
    })
})


