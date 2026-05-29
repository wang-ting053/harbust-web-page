
//主内容的大轮播图
const img = document.getElementsByTagName("img")
const imgArr = Array.from(document.querySelectorAll(".img-list li"))

const toggleChange =(function(){
    let timer=null;
    return ()=>{
        if(timer===null){
            timer = setTimeout(function auto(){
                //获取下一张图片
                const current = document.querySelector(".img-list .current")
                const next = current.nextElementSibling ||  imgArr[0]

                //切换状态
                current.classList.remove("current")
                next.classList.add("current")

                timer = setTimeout(auto,3000)
            },3000)
        }else{
            clearTimeout(timer);
            timer =null;
        }
    }
})()
toggleChange()

//获取outer
const outer = document.getElementsByClassName("outer")[0]

//鼠标进入outer是停止轮播
outer.onmouseenter = ()=>{
    toggleChange()
}

//鼠标出去outer是继续轮播
outer.onmouseleave = ()=>{
    toggleChange()
}
// 获取两个按钮
const prev = document.getElementById("prev")
const next = document.getElementById("next")
prev.onclick = ()=>{
    //获取当前的图片
    const current = document.querySelector(".img-list .current")
    //获取上一张图片
    const next = current.previousElementSibling || imgArr[3]

    //切换状态
    current.classList.remove("current")
    next.classList.add("current")

}
next.onclick=()=>{
    
    const current = document.querySelector(".img-list .current")
    //获取下一张图片
    const next = current.nextElementSibling ||  imgArr[0]
    
    //切换状态
    current.classList.remove("current")
    next.classList.add("current")

}

//学校要闻的小轮播图
const imgArr1 = Array.from(document.querySelectorAll(".img-list1 li"))

const toggleChange1 = (function(){
    let timer =null;
    return ()=>{
        if(timer===null){
        timer= setTimeout(function auto(){
            changeImg("next")
            timer = setTimeout(auto,3000)
        },3000)
    }else{
        clearTimeout(timer);
        timer = null;
    }
    }

})()
toggleChange1();

//点击左右箭头
const prev1 =document.querySelector(".mml .prev-next #prev")
const next1 =document.querySelector(".mml .prev-next #next")
prev1.onclick=()=>{
    changeImg("prev")
}
next1.onclick = function(){
    changeImg("next")
}

//点击小点切换图片
const active = document.querySelector(".mml .dot .active")
const dots = Array.from(document.querySelectorAll(".mml .dot a"))
document.addEventListener("click",(event)=>{
    
    const index = dots.indexOf(event.target)
    if(index !== -1){
        changeImg(index);
    }
})
const mml = document.getElementsByClassName("mml")[0]
mml.onmouseenter = ()=>{
    toggleChange1()
}

mml.onmouseleave =()=>{
    toggleChange1()
}

function changeImg(dir){
    //获取当前图片
    const current = document.querySelector(".mml .img-list1 .current1")

    //获取下一个图片
    let next;
    if(dir === "next"){
        next = current.nextElementSibling || imgArr1[0]
    }else if(dir === "prev"){
        next = current.previousElementSibling || imgArr1.at(-1)
    }else{
        next = imgArr1[dir]
    }

        //获取当前显示的图片
        const index = imgArr1.indexOf(next)

        //切换显示状态
        current.classList.remove("current1")
        next.classList.add("current1")

        //切换active,获取到当前要显示的小点
        const currentAvtive = document.querySelector(".active")
        currentAvtive.classList.remove("active")
        dots[index].classList.add("active")

}


//跑马灯
const con3 = document.querySelector(".wrapper-main3 .con3")
const demo1 = document.querySelector(".wrapper-main3 .con3 .demo1")
const demo2 = document.querySelector(".wrapper-main3 .con3 .demo2")
const indemo =document.querySelector(".wrapper-main3 .con3 .indemo ")

demo2.innerHTML = demo1.innerHTML

const toggleChange3 =(function(){
    let timer =null
    return ()=>{
        if(timer===null){
            timer=setTimeout(function mar(){
                if(con3.scrollLeft>=demo1.offsetWidth)
                {
                    con3.scrollLeft=0
                }else {
                    con3.scrollLeft++
                }    
                timer= setTimeout(mar,25)
            },25)
        }
        else{
            clearTimeout(timer);
            timer=null;
        }
    }
})()

toggleChange3();

//mouseenter = 鼠标移入元素,鼠标进来时干什么
 con3.onmouseenter = () => {
      toggleChange3()
 }

 //mouseleave = 鼠标移出元素,鼠标出去时干什么
 con3.onmouseleave = () => {
      toggleChange3()
 }