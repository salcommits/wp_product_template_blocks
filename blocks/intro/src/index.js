/**
 * WordPress dependencies
 */
import { __ } from '@wordpress/i18n';
import { Fragment } from '@wordpress/element';
import { toggleFormat, registerFormatType } from '@wordpress/rich-text';
import { RichTextToolbarButton, RichTextShortcut } from '@wordpress/block-editor';

/**
 * Block constants
 */
const name = 'carno-blocks-block/intro';

export const intro = {
	name,
	title: __( 'Intro' ),
	tagName: 'intro',
	className: null,
	attributes: {
		style: 'style',
	},
	
	edit( { isActive, value, onChange } ) {
		const onToggle = () => {
			onChange(
				toggleFormat( value, {
					type: name,
					attributes: {
						style: 'font-size: 18px;',
					},
				} ) 
			);
		};
		return (
			<Fragment>
				<RichTextShortcut
					type="primary"
					character="i"
					onUse={ onToggle }
				/>
				<RichTextToolbarButton
					icon="heading"
					title={ __( 'Intro' ) }
					onClick={ onToggle }
					isActive={ isActive }
					shortcutType="primary"
					shortcutCharacter="i"
				/>
			</Fragment>
		);

	},
};

function registerFormats () {
	[
		intro,
	].forEach( ( { name, ...settings } ) => registerFormatType( name, settings ) );
};
registerFormats();