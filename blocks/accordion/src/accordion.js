/**
 * Accordion Wrapper
 */

// Setup the block
import { Component } from '@wordpress/element';

// Import block dependencies and components
import classnames from 'classnames';

/**
 * Create a Accordion wrapper Component
 */
export default class Accordion extends Component {
	constructor( props ) {
		super( ...arguments );
	}

	render() {
		return (
			<div
				className={ classnames(
					this.props.className,
					this.props.attributes.accordionAlignment
						? 'align-' + this.props.attributes.accordionAlignment
						: undefined,
					'block-accordion',
					this.props.attributes.accordionFontSize
						? 'font-size-' +
								this.props.attributes.accordionFontSize
						: null
				) }
			>
				{ this.props.children }
			</div>
		);
	}
}
