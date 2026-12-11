(function ($) {
  "use strict";

  // Preloader
  $(window).on('load', function () {
    if ($('#preloader').length) {
      $('#preloader').delay(100).fadeOut('slow', function () {
        $(this).remove();
      });
    }
  });

  // Back to top button
  $(window).scroll(function() {
    if ($(this).scrollTop() > 100) {
      $('.back-to-top').fadeIn('slow');
    } else {
      $('.back-to-top').fadeOut('slow');
    }
  });

  // Initiate the wowjs animation library
  new WOW().init();

  // Initiate superfish on nav menu
  $('.nav-menu').superfish({
    animation: {
      opacity: 'show'
    },
    speed: 400
  });

  // Mobile Navigation
  if ($('#nav-menu-container').length) {
    var $mobile_nav = $('#nav-menu-container').clone().prop({
      id: 'mobile-nav'
    });
    $mobile_nav.find('> ul').attr({
      'class': '',
      'id': ''
    });
    $('body').append($mobile_nav);
    $('body').prepend('<button type="button" id="mobile-nav-toggle"><i class="fa fa-bars"></i></button>');
    $('body').append('<div id="mobile-body-overly"></div>');
    $('#mobile-nav').find('.menu-has-children').prepend('<i class="fa fa-chevron-down"></i>');

    $(document).on('click', '.menu-has-children i', function(e) {
      $(this).next().toggleClass('menu-item-active');
      $(this).nextAll('ul').eq(0).slideToggle();
      $(this).toggleClass("fa-chevron-up fa-chevron-down");
    });

    $(document).on('click', '#mobile-nav-toggle', function(e) {
      $('body').toggleClass('mobile-nav-active');
      $('#mobile-nav-toggle i').toggleClass('fa-times fa-bars');
      $('#mobile-body-overly').toggle();
    });

    $(document).click(function(e) {
      var container = $("#mobile-nav, #mobile-nav-toggle");
      if (!container.is(e.target) && container.has(e.target).length === 0) {
        if ($('body').hasClass('mobile-nav-active')) {
          $('body').removeClass('mobile-nav-active');
          $('#mobile-nav-toggle i').toggleClass('fa-times fa-bars');
          $('#mobile-body-overly').fadeOut();
        }
      }
    });
  } else if ($("#mobile-nav, #mobile-nav-toggle").length) {
    $("#mobile-nav, #mobile-nav-toggle").hide();
  }

  // Header scroll class
  $(window).scroll(function() {
    if ($(this).scrollTop() > 100) {
      $('#header').addClass('header-scrolled');
    } else {
      $('#header').removeClass('header-scrolled');
    }
  });

  if ($(window).scrollTop() > 100) {
    $('#header').addClass('header-scrolled');
  }

  // Smooth scroll for the menu and links with .scrollto classes
  $('.nav-menu a, #mobile-nav a, .scrollto').on('click', function() {
    if (location.pathname.replace(/^\//, '') == this.pathname.replace(/^\//, '') && location.hostname == this.hostname) {
      var target = $(this.hash);
      if (target.length) {
        var top_space = 0;

        if ($('#header').length) {
          top_space = $('#header').outerHeight();

          if (! $('#header').hasClass('header-scrolled')) {
            top_space = top_space - 20;
          }
        }

        $('html, body').animate({
          scrollTop: target.offset().top - top_space
        }, 1500, 'easeInOutExpo');

        if ($(this).parents('.nav-menu').length) {
          $('.nav-menu .menu-active').removeClass('menu-active');
          $(this).closest('li').addClass('menu-active');
        }

        if ($('body').hasClass('mobile-nav-active')) {
          $('body').removeClass('mobile-nav-active');
          $('#mobile-nav-toggle i').toggleClass('fa-times fa-bars');
          $('#mobile-body-overly').fadeOut();
        }
        return false;
      }
    }
  });



  

  // Navigation active state on scroll
  var nav_sections = $('section');
  var main_nav = $('.nav-menu, #mobile-nav');
  var main_nav_height = $('#header').outerHeight();

  $(window).on('scroll', function () {
    var cur_pos = $(this).scrollTop();
  
    nav_sections.each(function() {
      var top = $(this).offset().top - main_nav_height,
          bottom = top + $(this).outerHeight();
  
      if (cur_pos >= top && cur_pos <= bottom) {
        main_nav.find('li').removeClass('menu-active menu-item-active');
        main_nav.find('a[href="#'+$(this).attr('id')+'"]').parent('li').addClass('menu-active menu-item-active');
      }
    });
  });

  // Intro carousel
  var introCarousel = $(".carousel");
  var introCarouselIndicators = $(".carousel-indicators");
  introCarousel.find(".carousel-inner").children(".carousel-item").each(function(index) {
    (index === 0) ?
    introCarouselIndicators.append("<li data-target='#introCarousel' data-slide-to='" + index + "' class='active'></li>") :
    introCarouselIndicators.append("<li data-target='#introCarousel' data-slide-to='" + index + "'></li>");

    $(this).css("background-image", "url('" + $(this).children('.carousel-background').children('img').attr('src') +"')");
    $(this).children('.carousel-background').remove();
  });

  $(".carousel").swipe({
    swipe: function(event, direction, distance, duration, fingerCount, fingerData) {
      if (direction == 'left') $(this).carousel('next');
      if (direction == 'right') $(this).carousel('prev');
    },
    allowPageScroll:"vertical"
  });

  // Skills section
  $('#skills').waypoint(function() {
    $('.progress .progress-bar').each(function() {
      $(this).css("width", $(this).attr("aria-valuenow") + '%');
    });
  }, { offset: '80%'} );

  // jQuery counterUp (used in Facts section)
  $('[data-toggle="counter-up"]').counterUp({
    delay: 10,
    time: 1000
  });

  $('.counter').counterUp({
    delay: 10,
    time: 2000
  });
  $('.counter').addClass('animated fadeInDownBig');
  $('h3').addClass('animated fadeIn');

  
  // Porfolio isotope and filter
  var portfolioIsotope = $('.portfolio-container').isotope({
    itemSelector: '.portfolio-item',
    layoutMode: 'fitRows'
  });

  $('#portfolio-flters li').on( 'click', function() {
    $("#portfolio-flters li").removeClass('filter-active');
    $(this).addClass('filter-active');

    portfolioIsotope.isotope({ filter: $(this).data('filter') });
  });

  // Clients carousel (uses the Owl Carousel library)
  $(".clients-carousel").owlCarousel({
    autoplay: true,
    dots: true,
    loop: true,
    responsive: { 0: { items: 2 }, 768: { items: 4 }, 900: { items: 6 }
    }
  });

  // Counter

  var a = 0;
$(window).scroll(function () {
    var oTop = $("#counter-box").offset().top - window.innerHeight;
    if (a == 0 && $(window).scrollTop() > oTop) {
        $(".counter").each(function () {
            var $this = $(this),
                countTo = $this.attr("data-number");
            $({
                countNum: $this.text()
            }).animate(
                {
                    countNum: countTo
                },

                {
                    duration: 950,
                    easing: "swing",
                    step: function () {
                        //$this.text(Math.ceil(this.countNum));
                        $this.text(
                            Math.ceil(this.countNum).toLocaleString("en")
                        );
                    },
                    complete: function () {
                        $this.text(
                            Math.ceil(this.countNum).toLocaleString("en")
                        );
                        //alert('finished');
                    }
                }
            );
        });
        a = 1;
    }
});


  // Testimonials carousel (uses the Owl Carousel library)
  $(".testimonials-carousel").owlCarousel({
    autoplay: true,
    dots: true,
    loop: true,
    items: 1
  });

  // vegetable carousel
  $(".vegetable-carousel").owlCarousel({
    autoplay: true,
    smartSpeed: 1500,
    center: false,
    dots: true,
    loop: true,
    margin: 25,
    nav : true,
    responsiveClass: true,
    responsive: {
        0:{
            items:1
        },
        576:{
            items:1
        },
        768:{
            items:2
        },
        992:{
            items:3
        },
        1200:{
            items:4
        }
    }
});

})(jQuery);

(function() {
  new PureCounter();
})()

//step 1: get DOM
let nextDom = document.getElementById('next');
let prevDom = document.getElementById('prev');

let carouselDom = document.querySelector('.carousel');
let SliderDom = carouselDom.querySelector('.carousel .list');
let thumbnailBorderDom = document.querySelector('.carousel .thumbnail');
let thumbnailItemsDom = thumbnailBorderDom.querySelectorAll('.item');
let timeDom = document.querySelector('.carousel .time');

thumbnailBorderDom.appendChild(thumbnailItemsDom[0]);
let timeRunning = 3000;
let timeAutoNext = 7000;

nextDom.onclick = function(){
    showSlider('next');    
}

prevDom.onclick = function(){
    showSlider('prev');    
}
let runTimeOut;
let runNextAuto = setTimeout(() => {
    next.click();
}, timeAutoNext)
function showSlider(type){
    let  SliderItemsDom = SliderDom.querySelectorAll('.carousel .list .item');
    let thumbnailItemsDom = document.querySelectorAll('.carousel .thumbnail .item');
    
    if(type === 'next'){
        SliderDom.appendChild(SliderItemsDom[0]);
        thumbnailBorderDom.appendChild(thumbnailItemsDom[0]);
        carouselDom.classList.add('next');
    }else{
        SliderDom.prepend(SliderItemsDom[SliderItemsDom.length - 1]);
        thumbnailBorderDom.prepend(thumbnailItemsDom[thumbnailItemsDom.length - 1]);
        carouselDom.classList.add('prev');
    }
    clearTimeout(runTimeOut);
    runTimeOut = setTimeout(() => {
        carouselDom.classList.remove('next');
        carouselDom.classList.remove('prev');
    }, timeRunning);

    clearTimeout(runNextAuto);
    runNextAuto = setTimeout(() => {
        next.click();
    }, timeAutoNext)    
}


const nextgen=document.querySelector('#nexts')
const prevgen=document.querySelector('#prevs')

function handleScrollNext (direction) {
  const cards = document.querySelector('.card-content')
  cards.scrollLeft=cards.scrollLeft += window.innerWidth / 2 > 600 ? window.innerWidth /2 : window.innerWidth -100
}

function handleScrollPrev (direction) {
  const cards = document.querySelector('.card-content')
  cards.scrollLeft=cards.scrollLeft -= window.innerWidth / 2 > 600 ? window.innerWidth /2 : window.innerWidth -100
}

nextgen.addEventListener('click', handleScrollNext)
prevgen.addEventListener('click', handleScrollPrev)

const wishlistButtons = document.querySelectorAll(
    '.product-actions button:nth-child(2)'
);

wishlistButtons.forEach(button => {

    button.addEventListener('click', () => {

        const icon = button.querySelector('i');

        icon.classList.toggle('fa-regular');
        icon.classList.toggle('fa-solid');

        button.classList.toggle('active');

    });

});

const track = document.getElementById("carouselTrack");
const original = document.getElementById("ropeGroup");

let position = 0;
let autoSpeed = 0.55;
let groupWidth = 0;
let lastTime = 0;
let animationFrame = null;

// BUILD CURVED ROPE

function buildRope() {

    original.querySelectorAll(".rope-svg")
        .forEach(el => el.remove());

    groupWidth = original.getBoundingClientRect().width;

    const ns = "http://www.w3.org/2000/svg";

    const svg = document.createElementNS(ns, "svg");

    svg.setAttribute("viewBox", `0 0 ${groupWidth} 125`);
    svg.setAttribute("preserveAspectRatio", "none");
    svg.classList.add("rope-svg");

    const curve = `M 0 25 Q ${groupWidth / 2} 110 ${groupWidth} 25`;

    ["rope-shadow", "rope-main", "rope-highlight"].forEach(cls => {

        const path = document.createElementNS(ns, "path");

        path.setAttribute("d", curve);
        path.classList.add(cls);

        svg.appendChild(path);
    });

    original.prepend(svg);

    // ALIGN PHOTOS WITH ROPE

    const items = [...original.querySelectorAll(".rope-item")];

    items.forEach((item, index) => {

        const x = item.offsetLeft + item.offsetWidth / 2;
        const t = x / groupWidth;

        const y =
            (1-t)*(1-t)*25 +
            2*(1-t)*t*110 +
            t*t*25;

        const slope =
            (2*(1-t)*(110-25) +
             2*t*(25-110)) / groupWidth;

        const angle = Math.atan(slope) * 180 / Math.PI;

        item.style.marginTop = (y + 38) + "px";

        const object = item.querySelector(".hanging-object");

        // Each photo follows the rope's angle
        object.style.transform = `rotate(${angle}deg)`;

        // Gentle independent swinging
        object.animate(
            [
                { rotate: "-1.5deg" },
                { rotate: "1.5deg" }
            ],
            {
                duration: 4000 + index * 250,
                iterations: Infinity,
                direction: "alternate",
                easing: "ease-in-out",
                delay: -index * 500
            }
        );
    });
}

// DUPLICATE COMPLETE ROPE GROUP

function createLoop() {

    track.querySelectorAll(".rope-group:not(#ropeGroup)")
        .forEach(el => el.remove());

    const clone = original.cloneNode(true);

    clone.removeAttribute("id");
    clone.setAttribute("aria-hidden", "true");

    // Disable click interaction on duplicated images
    clone.querySelectorAll(".photo-card").forEach(card => {
        card.style.cursor = "default";
    });

    track.appendChild(clone);
}

// INFINITE AUTO SCROLL

function animate(time) {

    if (!lastTime) lastTime = time;

    const delta = Math.min((time - lastTime) / 16.67, 2);

    lastTime = time;

    position -= autoSpeed * delta;

    if (groupWidth > 0) {
        if (position <= -groupWidth) {
            position += groupWidth;
        }
    }

    track.style.transform =
        `translate3d(${position}px, 0, 0)`;

    animationFrame = requestAnimationFrame(animate);
}

// PHOTO POPUP

const popup = document.getElementById("photoPopup");
const popupImage = document.getElementById("popupImage");

original.addEventListener("click", event => {

    const card = event.target.closest(".photo-card");

    if (!card) return;

    const img = card.querySelector("img");

    popupImage.src = img.src;

    popup.classList.add("open");

    document.body.style.overflow = "hidden";
});

// CLOSE POPUP

function closePopup() {

    popup.classList.remove("open");

    document.body.style.overflow = "";
}

document.getElementById("popupClose")
    .addEventListener("click", closePopup);

popup.addEventListener("click", event => {

    if (event.target === popup) {
        closePopup();
    }
});

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        closePopup();
    }
});

// INITIALISE

function initialise() {

    buildRope();

    createLoop();

    position = 0;
}

// WAIT FOR IMAGES AND LAYOUT

if (document.readyState === "complete") {
    initialise();
} else {
    window.addEventListener("load", initialise, { once: true });
}

// RESPONSIVE RECALCULATION

let resizeTimer;

window.addEventListener("resize", () => {

    clearTimeout(resizeTimer);

    resizeTimer = setTimeout(() => {

        initialise();

    }, 300);
});

// START AUTOMATIC MOVEMENT

animationFrame = requestAnimationFrame(animate);