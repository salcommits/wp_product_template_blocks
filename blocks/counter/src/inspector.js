import { InspectorControls, ColorPalette } from '@wordpress/block-editor';
import {
	PanelBody,
	TextControl,
	RangeControl,
	SelectControl,
	BaseControl,
} from '@wordpress/components';
import { __ } from '@wordpress/i18n';

const Inspector = ( props ) => {
	const { attributes, setAttributes } = props;

	const {
		startingNumber,
		endingNumber,
		numberPrefix,
		numberSuffix,
		delimiter,
		titleColor,
		titleFontSize,
		speed,
		numberColor,
		numberFontSize,
		spacing,
	} = attributes;

	const validateValue = ( value ) => {
		if ( isNaN( Number( value ) ) && ( value ) != '.' ) {
			return 0;
		}
		return ( value );
	};

	return (
		<InspectorControls>
			<PanelBody title={ __( 'Content', 'carno-blocks' ) }>
				<TextControl
					label={ __( 'Starting Number', 'carno-blocks' ) }
					value={ startingNumber }
					onChange={ ( startingNumber ) => {
						startingNumber = validateValue( startingNumber );
						setAttributes( { startingNumber } );
					} }
				/>
				<TextControl
					label={ __( 'Ending Number', 'carno-blocks' ) }
					value={ endingNumber }
					onChange={ ( endingNumber ) => {
						endingNumber = validateValue( endingNumber );
						setAttributes( { endingNumber } );
					} }
				/>
				<TextControl
					label={ __( 'Prefix Text', 'carno-blocks' ) }
					value={ numberPrefix }
					onChange={ ( numberPrefix ) => {
						setAttributes( { numberPrefix } );
					} }
				/>
				<TextControl
					label={ __( 'Suffix Text', 'carno-blocks' ) }
					value={ numberSuffix }
					onChange={ ( numberSuffix ) => {
						setAttributes( { numberSuffix } );
					} }
				/>
				<TextControl
					label={ __( 'Speed', 'carno-blocks' ) }
					value={ speed }
					onChange={ ( speed ) => {
						speed = validateValue( speed );
						setAttributes( { speed } );
					} }
				/>
				<SelectControl
					label={ __( 'Thousand Separator', 'carno-blocks' ) }
					value={ delimiter }
					options={ [
						{ value: ',', label: __( 'Comma', 'carno-blocks' ) },
						{ value: '.', label: __( 'Dot', 'carno-blocks' ) },
						{ value: 'none', label: __( 'None', 'carno-blocks' ) },
					] }
					onChange={ ( delimiter ) => setAttributes( { delimiter } ) }
				/>
			</PanelBody>
			<PanelBody
				title={ __( 'Style', 'carno-blocks' ) }
				initialOpen={ false }
			>
				<BaseControl label={ __( 'Number Color', 'carno-blocks' ) }>
					<ColorPalette
						value={ numberColor }
						onChange={ ( numberColor ) =>
							setAttributes( { numberColor } )
						}
					/>
				</BaseControl>
				<RangeControl
					label={ __( 'Number Font Size', 'carno-blocks' ) }
					value={ numberFontSize }
					onChange={ ( numberFontSize ) =>
						setAttributes( { numberFontSize } )
					}
					min={ 1 }
					max={ 100 }
					allowReset
				/>
				<hr />
				<BaseControl label={ __( 'Title Color', 'carno-blocks' ) }>
					<ColorPalette
						value={ titleColor }
						onChange={ ( titleColor ) =>
							setAttributes( { titleColor } )
						}
					/>
				</BaseControl>
				<RangeControl
					label={ __( 'Title Font Size', 'carno-blocks' ) }
					value={ titleFontSize }
					onChange={ ( titleFontSize ) => {
						setAttributes( { titleFontSize } );
					} }
					min={ 1 }
					max={ 100 }
					allowReset
				/>
				<hr />
				<RangeControl
					label={ __( 'Spacing', 'carno-blocks' ) }
					value={ spacing }
					onChange={ ( spacing ) => {
						setAttributes( { spacing } );
					} }
					min={ -100 }
					max={ 100 }
					allowReset
				/>
			</PanelBody>
		</InspectorControls>
	);
};

export default Inspector;
