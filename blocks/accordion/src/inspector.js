/**
 * Inspector Controls.
 */

/**
 * Setup the block.
 */
import { __ } from '@wordpress/i18n';
import { Component } from '@wordpress/element';

/**
 * Import block dependencies.
 */
import { InspectorControls } from '@wordpress/block-editor';

/**
 * Import Inspector components.
 */
import { PanelBody, RangeControl, ToggleControl } from '@wordpress/components';

/**
 * Create an Inspector Controls wrapper Component.
 */
export default class Inspector extends Component {
	constructor( props ) {
		super( ...arguments );
	}

	render() {
		return (
			<InspectorControls key="inspector">
				<PanelBody>
					<ToggleControl
						label={ __( 'Open by default', 'carno-blocks' ) }
						checked={ this.props.attributes.accordionOpen }
						onChange={ () =>
							this.props.setAttributes( {
								accordionOpen: ! this.props.attributes
									.accordionOpen,
							} )
						}
					/>
				</PanelBody>
			</InspectorControls>
		);
	}
}
