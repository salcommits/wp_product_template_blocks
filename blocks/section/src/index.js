/**
 * BLOCK: Section
 */
 
import { registerBlockType } from '@wordpress/blocks';
import { InnerBlocks } from '@wordpress/block-editor';
import { __ } from '@wordpress/i18n';
import { Fragment } from '@wordpress/element';
import './style.scss';
import './editor.scss';
import Inspector from './inspector';
import classnames from 'classnames';

const blockAttributes = {
	sectionType: {
		type: 'string',
		default: 'container',
	},
	align: {
		type: 'string',
		default: 'content',
	},
	backgroundColor: {
		type: 'string',
	},
	backgroundImage: {
		type: 'string',
	},
	backgroundOpacity: {
		type: 'number',
		default: 0,
	},
};

registerBlockType( 'carno-blocks-block/section', {
	title: __( 'Carno Section', 'carno-blocks' ),
	description: __( 'Section element block with custom background image or color. Used to control other block alignments', 'carno-blocks' ),
	icon: 'align-wide',
	category: 'carno-blocks',
	keywords: [
		__( 'section', 'carno-blocks' ),
		__( 'carn Blocks', 'carno-blocks' ),
		__( 'carn', 'carno-blocks' ),
	],
	attributes: blockAttributes,

	getEditWrapperProps() {
		return { 'data-align': 'full' };
	},

	edit: function( props ) {
		const { attributes, className } = props;

		const wrapperStyle = {
			backgroundColor: attributes.backgroundColor,
			backgroundImage: attributes.backgroundImage && 'url(' + attributes.backgroundImage + ')',
		};

		const classes = classnames(
			className,
			'section-wrapper',
			dimRatioToClass( attributes.backgroundOpacity ),
			{
				'has-background-dim': attributes.backgroundOpacity !== 0,
			},
		);
		
		const wrapperClasses = classnames(
			'section-inner',
			attributes.align,
		);

		return (
			<Fragment>
				<Inspector { ...props } />
				<section style={ wrapperStyle } className={ classes }>
					<div className={ attributes.sectionType }>
						<div className={ wrapperClasses }>
							<InnerBlocks />
						</div>
					</div>
				</section>
			</Fragment>
		);
	},

	save: function( props ) {
		const { attributes, className } = props;

		const wrapperStyle = {
			backgroundColor: attributes.backgroundColor,
			backgroundImage: attributes.backgroundImage && 'url(' + attributes.backgroundImage + ')',
		};

		const classes = classnames(
			className,
			'section-wrapper',
			dimRatioToClass( attributes.backgroundOpacity ),
			{
				'has-background-dim': attributes.backgroundOpacity !== 0,
			},
		);
		
		const wrapperClasses = classnames(
			'section-inner',
			attributes.align,
		);

		return (
			<section style={ wrapperStyle } className={ classes }>
				<div className={ attributes.sectionType }>
					<div className={ wrapperClasses }>
						<InnerBlocks.Content />
					</div>
				</div>
			</section>
		);
	},

} );

function dimRatioToClass( ratio ) {
	return ( ratio === 0 ) ?
		null :
		'has-background-dim-' + ( 10 * Math.round( ratio / 10 ) );
}
