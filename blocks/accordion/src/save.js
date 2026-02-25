// Import block dependencies and components
import Accordion from './accordion';

/**
 * WordPress dependencies
 */
import { Component } from '@wordpress/element';
import { RichText, InnerBlocks } from '@wordpress/block-editor';

export default class Save extends Component {
	constructor() {
		super( ...arguments );
	}

	render() {
		return (
			<Accordion { ...this.props }>
				<details open={ this.props.attributes.accordionOpen }>
					<summary className="accordion-title">
						<RichText.Content
							value={ this.props.attributes.accordionTitle }
						/>
					</summary>
					<div className="accordion-text">
						<InnerBlocks.Content />
					</div>
				</details>
			</Accordion>
		);
	}
}
