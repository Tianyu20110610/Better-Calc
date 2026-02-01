let nums=""
function nine(){
    nums=nums+"9"
    document.getElementById("box").innerHTML=nums
}
function eight(){
    nums=nums+"8"
    document.getElementById("box").innerHTML=nums
}
function seven(){
    nums=nums+"7"
    document.getElementById("box").innerHTML=nums
}
function six(){
    nums=nums+"6"
    document.getElementById("box").innerHTML=nums
}
function five(){
    nums=nums+"5"
    document.getElementById("box").innerHTML=nums
}
function four(){
    nums=nums+"4"
    document.getElementById("box").innerHTML=nums
}
function three(){
    nums=nums+"3"
    document.getElementById("box").innerHTML=nums
}
function two(){
    nums=nums+"2"
    document.getElementById("box").innerHTML=nums
}
function one(){
    nums=nums+"1"
    document.getElementById("box").innerHTML=nums
}
function zero(){
    nums=nums+"0"
    document.getElementById("box").innerHTML=nums
}
function dot(){
    nums=nums+"."
    document.getElementById("box").innerHTML=nums
}
function clr(){
    nums=""
    document.getElementById("box").innerHTML="0"
}
function plus(){
    nums=nums+"+"
    document.getElementById("box").innerHTML=nums
}
function min(){
    nums=nums+"-"
    document.getElementById("box").innerHTML=nums
}
function x(){
    nums=nums+"x"
    document.getElementById("box").innerHTML=nums
}
function dvd(){
    nums=nums+"/"
    document.getElementById("box").innerHTML=nums
}

function eql(){
    if (nums.includes('+')){
        NUMS = nums.split('+')
        let num1 = Number(NUMS[0])
        let num2 = Number(NUMS[1])
        document.getElementById("box").innerHTML=num1+num2
    }
    else if(nums.includes('-')){
        NUMS = nums.split('-')
        let num1 = Number(NUMS[0])
        let num2 = Number(NUMS[1])
        document.getElementById("box").innerHTML=num1-num2
    }
    else if(nums.includes('x')){
        NUMS = nums.split('x')
        let num1 = Number(NUMS[0])
        let num2 = Number(NUMS[1])
        document.getElementById("box").innerHTML=num1*num2
    }
    else if(nums.includes('/')){
        NUMS = nums.split('/')
        let num1 = Number(NUMS[0])
        let num2 = Number(NUMS[1])
        document.getElementById("box").innerHTML=num1/num2
    }
}



    