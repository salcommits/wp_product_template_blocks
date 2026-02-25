/**
 * BLOCK: Accordion Block
 */

// Import block dependencies and components
import Edit from './edit';
import Save from './save';

// Import CSS
import './style.scss';
import './editor.scss';

// Components
import { __ } from '@wordpress/i18n';

// Extend component
import { Component } from '@wordpress/element';

// Register block
import { registerBlockType } from '@wordpress/blocks';

const blockAttributes = {
	accordionTitle: {
		type: 'array',
		selector: '.accordion-title',
		source: 'children',
	},
	accordionText: {
		type: 'array',
		selector: '.accordion-text',
		source: 'children',
	},
	accordionAlignment: {
		type: 'string',
	},
	accordionOpen: {
		type: 'boolean',
		default: false,
	},
};

// Register the block
registerBlockType( 'carno-blocks-block/accordion', {
	title: __( 'Accordion', 'carno-blocks' ),
	description: __(
		'Add accordion block with a title and text.',
		'carno-blocks'
	),
	icon: 'editor-ul',
	category: 'carno-blocks',
	keywords: [
		__( 'accordion', 'carno-blocks' ),
		__( 'carn', 'carno-blocks' ),		
		__( 'tabs', 'carno-blocks' ),
	],
	
	attributes: blockAttributes,

	settings_data: {
		accordion_accordionOpen: {
			title: __( 'Open by default', 'carno-blocks' ),
		},
	},

	// Render the block components
	edit: ( props ) => {
		return <Edit { ...props } />;
	},

	// Save the attributes and markup
	save: ( props ) => {
		return <Save { ...props } />;
	},

} );
