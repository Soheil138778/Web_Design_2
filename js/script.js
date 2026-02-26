$(document).ready(function(){
    $("#btn-goup").click(function(){
        scrollTo(0 , 0);
    });

    $(".header-top-searchbox-input").click(function(){
        $(".searchbox-items").css("display" , "block");
    });

    $(".header-top-cart").click(function(){
        $(".cart-sidebar").css("transform" , "translate(0%)")
        $(".cart-sidebar").css("transition" , "0.3s")
    })

    $(".aside-icon-close").click(function(){
        $(".cart-sidebar").css("transform" , "translate(-100%)")
        $(".cart-sidebar").css("transition" , "0.4s")
    })
    
    $(".header-top-searchbox-input").click(function(){
        $(".header-top-searchbox").css("border", "1px , solid , #ff922b")
        $(".header-top-searchbox").css("border-radius", "8px")
    })

})