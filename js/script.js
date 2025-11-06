


// window.addEventListener("scroll",function(){
//     if(window.scrollY>100){
//         menu.style.background='blue'
//     }else{
//          menu.style.background='#212529'
//     }
// })

// window.addEventListener("scroll",function(){
//     if(window.scrollY>200){
//         menu.style.background='green'
//     }else{
//          menu.style.background='#212529'
//     }
// })


//2. ------------------------------------------------------------

window.addEventListener("scroll", function() {
    if (window.scrollY > 200) {
        menu.style.position = "fixed";
        menu.style.top = "-30px";
        menu.style.left = "0";
        menu.style.width = "100%";
        menu.style.background = "#fff";

        logo.style.height = "53px";

        nav_all.style.padding = "9px 30px";
    } else {
        menu.style.position = "relative";
        menu.style.top = "0";
        menu.style.background = "";

        logo.style.height = "";

        nav_all.style.padding = "";
    }
});


