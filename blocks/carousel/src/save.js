const Save = ({ attributes }) => {
    const { className, sliderId, images, deskItemsPerView, tabItemsPerView, phoneItemsPerView, spaceBtnItems, autoPlay, sliderLoop, showNavigation, showPagination, enableBorder } = attributes; 
    // slider id 
    let lcbClass = `lcb_logo_slider_${sliderId}`;
    return(
        <div className={`swiper-container ${lcbClass} ${className}`} data-desktop={deskItemsPerView} data-tablet={tabItemsPerView} data-mobile={phoneItemsPerView} data-autoplay={autoPlay} data-space={ spaceBtnItems} data-loop={ sliderLoop} data-sliderId={sliderId}>
            <div className="swiper-wrapper">
                {
                    images &&
                    images.map( (logo) => {
                        return(
                            <div className={enableBorder ? `swiper-slide single-logo single-logo-border` : `swiper-slide single-logo`} >
                                <img src={ logo.url } alt={ logo.alt } className={`wp-image-${logo.id}`} />
                            </div>
                        )
                    })
                }
            </div>
            {
                showPagination &&
                <div className="swiper-pagination"></div>
            }
            {
                showNavigation &&
                <div className="navigation">
                    <div className={`swiper-button-prev`} ></div>
                    <div className={`swiper-button-next`} ></div>
                </div>
            }
    </div>
      
    );
}
export default Save; 