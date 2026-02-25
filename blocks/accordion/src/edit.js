/**
 * Internal dependencies
 */
import Inspector from './inspector';
import Accordion from './accordion';

/**
 * WordPress dependencies
 */
import { __ } from '@wordpress/i18n';
import { Component } from '@wordpress/element';
import {
	RichText,
	AlignmentToolbar,
	BlockControls,
	InnerBlocks,
} from '@wordpress/block-editor';

export default class Edit extends Component {
	constructor() {
		super( ...arguments );
	}

	render() {
		return [
			// Show the block alignment controls on focus
			<BlockControls key="controls">
				<AlignmentToolbar
					value={ this.props.attributes.accordionAlignment }
					onChange={ ( value ) =>
						this.props.setAttributes( {
							accordionAlignment: value,
						} )
					}
				/>
			</BlockControls>,

			// Show the block controls on focus
			<Inspector key={ 'accordion-inspector-' + this.props.clientId } { ...this.props } />,

			// Show the button markup in the editor
			<Accordion key={ 'accordion-' + this.props.clientId } { ...this.props }>
				<RichText
					tagName="p"
					placeholder={ __( 'Accordion Title', 'carno-blocks' ) }
					value={ this.props.attributes.accordionTitle }
					className="accordion-title"
					onChange={ ( value ) =>
						this.props.setAttributes( { accordionTitle: value } )
					}
				/>

				<div className="accordion-text">
					<InnerBlocks />
				</div>
			</Accordion>,
		];
	}
}
