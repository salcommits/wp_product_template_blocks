/**
 * Block Name: Logo Carousel Block
*/

// Import block dependencies and components
import attributes from './attributes';
import edit from './edit';
import save from './save';

// Import CSS
import './editor.scss';
import './style.scss';

const { __ } = wp.i18n;
const { registerBlockType } = wp.blocks;

/**
 * Register: Logo Carousel Block.
 */
registerBlockType( 'carno-blocks-block/carousel', {
	title: __( 'Logo Carousel' ),
	icon: {
		src: 'slides',
		foreground: '#993D55'
	},
	category: 'carno-blocks',
	keywords: [
		__( 'Logo Carousel' ),
	],
	attributes, 
	edit,
	save,
} );
