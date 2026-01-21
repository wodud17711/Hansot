$(function(){

    // 스크롤시 네비 변경하기

    let desktopGnb1 = $("nav.desktopGnb1");
    let desktopGnb2 = $("nav.desktopGnb2");


    desktopGnb2.hide();

    $(window).scroll(function(){
        if(window.innerWidth < 1200) return;

        let scrollTop = $(window).scrollTop();
        // alert(scrollTop);
        if(scrollTop >= 40){
            desktopGnb2.show();
            desktopGnb1.hide();
        }
        if(scrollTop < 40){
            desktopGnb1.show();
            desktopGnb2.hide();
        }
    })

    // 햄버거 버튼 클릭시 모바일 메뉴가 보이도록 설정

    let hambergerBtn = $('.hambergerBar');
    let close = $('.close');
    let mobileGnb = $('.mobileGnb li');
    let mobileMenu = $('.mobileGnb .mobileMenu');


    hambergerBtn.click(function(){
        mobileMenu.show();
        $('body').addClass('hidden');
    })

    close.click(function(){
        mobileMenu.hide();
        $('body').removeClass('hidden');
    })


    // 캐로셀 동작구문

    let carousel_btn = $('.carousel_btn li').not('.carousel_btn li:last-child, .carousel_btn li.pause');
    let carousel_gallery = $(".gallery li");
    let current = 0;

    carousel_gallery.css('left', '100%');
    carousel_gallery.eq(current).css('left', 0);

    // carousel_btn.click(function(){
    //     carousel_btn.removeClass('active');
    //     $(this).addClass('active');
        
    //     current = $(this).index();

    //     clearInterval(clock);
    //     carousel_gallery.css('left','100%');
    //     carousel_gallery.eq(current).animate({'left':0},200);
    //     move();
        

    // })

    carousel_btn.click(function(){
        carousel_btn.removeClass('active');
        $(this).addClass('active');
        
        current = $(this).index();
    
        carousel_gallery.css('left','100%');
        carousel_gallery.eq(current).animate({'left':0},200);

        if(carousel_pause_btn.is(':visible')){
            clearInterval(clock);
            move();
        }
    })


    // function move_btn(current){
    //     clock = window.setInterval(function(){
    //             prev = carousel_gallery.eq(current);
    //             prev.css('left',0).animate({'left':'-100%'},200);
    //             carousel_btn.removeClass('active');
    //             carousel_btn.eq(current+1).addClass('active');
    //             current = current+1;

    //             if(current==8) current=0;

    //             let next = carousel_gallery.eq(current);
    //             next.css('left','100%').animate({'left':0},200);
    //             carousel_btn.eq(current).addClass('active');

    //             }, 1000);
    // }






    // 1초마다 자동으로 동작하는 캐로셀

    //패스 

    move();

    function move(){
        clock = window.setInterval(function(){
                let prev = carousel_gallery.eq(current);
                prev.css('left',0).animate({'left':'-100%'},200);
                carousel_btn.removeClass('active');
                carousel_btn.eq(current+1).addClass('active');
                current = current+1;

                if(current==8) current=0;

                let next = carousel_gallery.eq(current);
                next.css('left','100%').animate({'left':0},200);
                carousel_btn.eq(current).addClass('active');

                },1000);
    }


    //캐로셀 일시정지, 재생버튼 동작구문

    let carousel_pause_btn = $('.carousel_btn li.pause');
    let carousel_play_btn = $('.carousel_btn li.play');

    

    carousel_pause_btn.click(function(){
        $(this).hide();
        carousel_play_btn.show();
        clearInterval(clock);
        carousel_gallery.eq(current).css('left',0);
        carousel_btn.eq(current).addClass('active');
    })
    

    carousel_play_btn.click(function(){
        $(this).hide();
        carousel_pause_btn.show();
        move();
    })

    // fixed nav를 클릭시 메뉴 활성화

    let fixedMenu = $('nav.desktopGnb2 li');

    fixedMenu.click(function(){
        fixedMenu.removeClass('active');
        $(this).addClass('active');
    })

    // scroll시 fixed nav 메뉴 활성화

    let section = $('#wrapper>section')
    let section1Poy = section.eq(0).offset().top;
    let section2Poy = section.eq(1).offset().top;
    let section3Poy = section.eq(2).offset().top;
    let section4Poy = section.eq(3).offset().top;
    let section5Poy = section.eq(4).offset().top;
    let section6Poy = section.eq(5).offset().top;

    // alert(section2Poy);

    $(window).scroll(function(){
        let myScrollT = $(window).scrollTop();
        let myScrollTop = myScrollT+150;
        // alert(myScrollTop);

        if(myScrollTop >= section1Poy && myScrollTop < section2Poy){
            fixedMenu.removeClass('active');
            fixedMenu.eq(2).addClass('active');
        }
        else if(myScrollTop >= section2Poy && myScrollTop <section3Poy){
            fixedMenu.removeClass('active');
            fixedMenu.eq(3).addClass('active');
        }
        else if(myScrollTop >= section3Poy && myScrollTop <section4Poy){
            fixedMenu.removeClass('active');
            fixedMenu.eq(4).addClass('active');
        }
        else if(myScrollTop >= section4Poy && myScrollTop <section5Poy){
            fixedMenu.removeClass('active');
            fixedMenu.eq(5).addClass('active');
        }
        else if(myScrollTop >= section5Poy && myScrollTop <section6Poy){
            fixedMenu.removeClass('active');
            fixedMenu.eq(6).addClass('active');
        }
        else{
            fixedMenu.removeClass('active');
            fixedMenu.eq(7).addClass('active');
        }
    })

    
    // footer 영역의 토글 구현

    let companyInfoBtn = $('#footer .md_copyright .companyInfo');
    let companyInfo = $('#footer .md_copyright div');
    let toggleBtn = companyInfoBtn.find('span');
    
    companyInfo.hide();
    companyInfoBtn.click(function(){
        toggleBtn.toggleClass('down');
        companyInfo.toggle();
    })


})