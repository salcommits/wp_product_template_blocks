const attributes= {
    sliderId: {
        type: 'number',
        default: 1
    },
    images: {
        type: 'array'
    },
    deskPress: {
        type: 'boolean',
        default: true
    },
    tabPress: {
        type: 'boolean',
        default: false
    },
    phonePress: {
        type: 'boolean',
        default: false
    },
    deskItemsPerView: {
        type: 'number',
        default: 4
    },
    tabItemsPerView: {
        type: 'number',
        default: 2
    },
    phoneItemsPerView: {
        type: 'number',
        default: 1
    },
    spaceBtnItems: {
        type: 'number',
        default: 30
    },
    autoPlay: {
        type: 'boolean',
        default: false
    },
    sliderLoop: {
        type: 'boolean',
        default: true
    },
    showNavigation: {
        type: 'boolean',
        default: true
    },
    showPagination: {
        type: 'boolean',
        default: false
    },
    enableBorder: {
        type: 'boolean',
        default: false
    },
};

export default attributes; 
