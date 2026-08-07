$(document).ready(function(){

    $(".menu-btn").click(function(){

        $(".nav-left").slideToggle();

        $(".nav-right").slideToggle();

    });

});

$('.topbar-slider').slick({
    dots:false,
    arrows:true,
    prevArrow:$('.topbar-prev'),
    nextArrow:$('.topbar-next'),
    slidesToShow:1,
    slidesToScroll:1,
    autoplay:true,
    autoplaySpeed:3500,
    fade:true,
    speed:600
});

/* Collection Hover Animation */

$(".collection-card").mouseenter(function(){

    $(this).addClass("active");

});

$(".collection-card").mouseleave(function(){

    $(this).removeClass("active");

});

$(document).ready(function () {

    $('.hero-slider').slick({
    dots: false,
    arrows: true,
    autoplay: true,
    autoplaySpeed: 5000,
    prevArrow: $('.hero-prev'),
    nextArrow: $('.hero-next')
});

});


$('.featured-slider').slick({

    slidesToShow:5,

    slidesToScroll:1,

    arrows:true,

    prevArrow:$('.feature-prev'),

    nextArrow:$('.feature-next'),

    infinite:true,

    autoplay:false,

    dots:false,

    responsive:[

        {
            breakpoint:1400,
            settings:{
                slidesToShow:4
            }
        },

        {
            breakpoint:992,
            settings:{
                slidesToShow:3
            }
        },

        {
            breakpoint:768,
            settings:{
                slidesToShow:2
            }
        },

        {
            breakpoint:576,
            settings:{
                slidesToShow:1
            }
        }

    ]

});


$('.testimonial-slider').slick({
    dots: false,
    arrows: true,
    prevArrow: $('.testimonial-prev'),
    nextArrow: $('.testimonial-next'),
    centerMode: true,
    centerPadding: '110px', 
    slidesToShow: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    responsive: [
        { breakpoint: 991, settings: { centerPadding: '60px' } },
        { breakpoint: 600, settings: { centerPadding: '20px' } }
    ]
});