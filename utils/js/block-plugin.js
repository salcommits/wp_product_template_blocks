;(function($){

    let container = document.querySelectorAll('.swiper-container');

    container.forEach( function( index ) {

      // column 
      const dcol          = $(index).data('desktop');
      const tcol          = $(index).data('tablet');
      const mcol          = $(index).data('mobile');
      
      // column Space 
      const dcol_space    = $(index).data('space');
    //   const tcol_space    = $(index).data('tspace');
    //   const mcol_space    = $(index).data('mspace');
      
      // carousel settings 
      const autoplayCount = $(index).data('autoplay');
    //   const speed         = $(index).data('speed');
      const loop          = $(index).data('loop');
    //   const pause         = $(index).data('pause');

      let autoPlayMode    = ( autoplayCount == 1 ) ? true : false; 
      let loopMode        = ( loop == 1 ) ? true : false; 
    //   let pauseMode       = ( pause == 1 ) ? true : false; 

      // Carousel Main Code 
      let id = $(index).data('sliderid');
      let lcbSliderSelector = '.lcb_logo_slider_'+ id;

      var mySwiper = new Swiper( lcbSliderSelector , {
        loop: loopMode,
        autoplay: autoPlayMode,
        // speed: speed,
        pagination: {
          el: '.swiper-pagination',
          type: 'bullets',
          clickable: true,
          dynamicBullets: true
        },
        navigation: {
          nextEl: '.swiper-button-next',
          prevEl: '.swiper-button-prev',
        },

        breakpoints: {

          320: {
            slidesPerView: mcol,
			slidesPerGroup: mcol,
            spaceBetween: dcol_space
          },

          601: {
            slidesPerView: tcol,
			slidesPerGroup: tcol,
            spaceBetween: dcol_space
          },

          992: {
            slidesPerView: dcol,
			slidesPerGroup: dcol,
            spaceBetween: dcol_space
          }
        }
     });
      // close carousel main code 
      
    //   if ( pauseMode == true ) {
    //     $(ptsSelector).hover(function() {

    //     (this).swiper.autoplay.stop();

    //     }, function() {

    //         (this).swiper.autoplay.start();

    //     });
    //   }
    });

})(jQuery); 
