import { BlockControls, InspectorControls, MediaPlaceholder, MediaUpload, MediaUploadCheck, PanelColorSettings } from '@wordpress/block-editor';
import { Button, ButtonGroup, ColorPicker, PanelBody, RangeControl, ToggleControl, Toolbar } from '@wordpress/components';
import SwiperCore, { Autoplay, Navigation, Pagination } from 'swiper/core';
import { Swiper, SwiperSlide } from 'swiper/react';

// import Swiper, { Autoplay, Navigation, Pagination } from 'swiper';
// import { SwiperSlide } from 'swiper/react';

const { Fragment } = wp.element;
const { __ } = wp.i18n;

// install Swiper modules
SwiperCore.use([Autoplay ]);
SwiperCore.use([Navigation]);
SwiperCore.use([Pagination]);

const Edit = ({ attributes, setAttributes, className }) => {
    const { sliderId, images, deskPress, tabPress, phonePress, deskItemsPerView, tabItemsPerView, phoneItemsPerView, spaceBtnItems, autoPlay, sliderLoop, showNavigation, showPagination, enableBorder, borderWidth, borderColor, navColor } = attributes; 
    const ids = [];
    if(images){
        images.map((image)=>{
             ids.push(image.id)
        });
    }
    return(
        <Fragment>
            <InspectorControls>
                <PanelBody
                    title={__('Logo Carousel Id')}
                    initialOpen= { true }
                >
                    <RangeControl
                        label="Set Logo Carousel Id"
                        value={ sliderId }
                        onChange={ ( sliderId ) => setAttributes( { sliderId } ) }
                        min={ 0 }
                    />
                    <p><i><b>Note:</b> Please set a unique number for each logo carousel</i></p>
                </PanelBody>
                <PanelBody
                    title={__('Carousel Items Settings')}
                    initialOpen= { false }
                >
                    <ButtonGroup style={{ marginBottom: '10px', float: 'right' }}>
                        <Button 
                            isSmall = { true }
                            isPressed={ deskPress }
                            onClick={ () => setAttributes({ 
                                deskPress: !deskPress, 
                                tabPress: false,
                                phonePress: false,
                            }) }
                        >
                            <span class="dashicons dashicons-desktop"></span>
                        </Button>
                        <Button 
                            isSmall = { true }
                            isPressed={ tabPress }
                            onClick={ () => setAttributes({ 
                                deskPress: false, 
                                tabPress: !tabPress,
                                phonePress: false,
                            }) }
                        >
                            <span class="dashicons dashicons-tablet"></span>
                        </Button>
                        <Button 
                            isSmall = { true }
                            isPressed={ phonePress }
                            onClick={ () => setAttributes({ 
                                deskPress: false, 
                                tabPress: false,
                                phonePress: !phonePress,
                            }) }
                        >
                            <span class="dashicons dashicons-smartphone"></span>
                        </Button>
                    </ButtonGroup>
                    {
                        deskPress &&
                        <RangeControl
                            label="Total Logos Per View"
                            value={ deskItemsPerView }
                            onChange={ ( deskItemsPerView ) => setAttributes( { deskItemsPerView } ) }
                            min={ 1 }
                            max={ 10 }
                        />
                    }
                    {
                        tabPress &&
                        <RangeControl
                            label="Total Logos Per View"
                            value={ tabItemsPerView }
                            onChange={ ( tabItemsPerView ) => setAttributes( { tabItemsPerView } ) }
                            min={ 1 }
                            max={ 10 }
                        />
                    }
                    {
                        phonePress &&
                        <RangeControl
                            label="Total Logos Per View"
                            value={ phoneItemsPerView }
                            onChange={ ( phoneItemsPerView ) => setAttributes( { phoneItemsPerView } ) }
                            min={ 1 }
                            max={ 10 }
                        />
                    }
                        <RangeControl
                            label="Space Between Items"
                            value={ spaceBtnItems }
                            onChange={ ( spaceBtnItems ) => setAttributes( { spaceBtnItems } ) }
                            min={ 0 }
                            max={ 100 }
                            help={`Unit in px`}
                        />
                </PanelBody>
                <PanelBody
                    title={__('Carousel Options')}
                    initialOpen= { false }
                >
                    <ToggleControl
                        label="AutoPlay"
                        checked={ autoPlay }
                        onChange={ () => setAttributes({ autoPlay: !autoPlay}) }
                    />
                    <ToggleControl
                        label="Loop"
                        checked={ sliderLoop }
                        onChange={ () => setAttributes({ sliderLoop: !sliderLoop}) }
                    />
                    <ToggleControl
                        label="Show Navigation"
                        checked={ showNavigation }
                        onChange={ () => setAttributes({ showNavigation: !showNavigation}) }
                    />
                    <ToggleControl
                        label="Show Pagination"
                        checked={ showPagination }
                        onChange={ () => setAttributes({ showPagination: !showPagination}) }
                    />
					<ToggleControl
                        label="Enable Border"
                        checked={ enableBorder }
                        onChange={ () => setAttributes({ enableBorder: !enableBorder }) }
                    />
                </PanelBody>
            </InspectorControls>
            <BlockControls>
                {
                images &&
                    <Toolbar>
                        <MediaUploadCheck>
                            <MediaUpload
                                multiple={ true }
                                gallery={ true }
                                onSelect={ media => setAttributes({ 
                                    images: media 
                                })}
                                allowedTypes={["image"]}
                                value={ids}
                                render={({ open }) => {
                                    return (
                                        <Button
                                            className="components-button components-toolbar-button has-icon"
                                            style={{ marginRight: '-10px' }}
                                            label={__(
                                                "Edit Images"
                                            )}
                                            onClick={ open }
                                            icon="edit"
                                        />
                                    );
                                }}
                            />
                        </MediaUploadCheck>
                        <Button
                            className="components-button components-toolbar-button has-icon"
                            style={{ marginRight: '-10px' }}
                            label={__(
                                "Delete Images"
                            )}
                            onClick={ () => setAttributes({ images: null }) }
                            icon="trash"
                        />
                    </Toolbar>
                }
            </BlockControls>
            <div className={`lcb-wrapper ${className}`}>
                <Swiper
                    spaceBetween={ spaceBtnItems }
                    slidesPerView={ deskItemsPerView }
                    autoplay={ autoPlay }
                    loop={ sliderLoop }
                    navigation={ showNavigation }
                    pagination={ showPagination }
                >
                    {
                        images ? (
                            images.map( (logo) => {
                                return(
                                    <SwiperSlide>
                                        <div className={`single-logo`} 
                                            style={{
                                                border: enableBorder ? `${borderWidth}px solid ${borderColor}` : null
                                            }}
                                        >
                                            <img src={ logo.url } alt={ logo.alt } id={logo.id} />
                                        </div>
                                    </SwiperSlide>
                                )
                            })
                        ) : (
                            <MediaPlaceholder
                                multiple= { true }
                                icon="format-image"
                                onSelect={ media => setAttributes({ 
                                    images: media    
                                })}
                                onFilesPreUpload={ media => setAttributes({ 
                                    images: media
                                })}
                                onSelectURL={ false }
                                allowedTypes={["image"]}
                                labels = { { title: 'Add Logos' } }
                            />
                        )
                    }
                </Swiper>
            </div>
        </Fragment>
    );
}
export default Edit; 
