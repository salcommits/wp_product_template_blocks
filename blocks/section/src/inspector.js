/**
 * WordPress dependencies
 */
 
import { __ } from '@wordpress/i18n';
import { Component } from '@wordpress/element';
import { InspectorControls, PanelColorSettings, MediaUpload } from '@wordpress/block-editor';
import { PanelBody, RangeControl, SelectControl, ToggleControl, Button, Spinner } from '@wordpress/components';

/**
 * Inspector controls
 */
export default class Inspector extends Component {

	render() {
		const { attributes, setAttributes } = this.props;

		return (
			<InspectorControls key="inspector">
				<PanelBody title={ __( 'Section', 'carno-blocks' ) } >
					<SelectControl
						label={ __( 'Section Type', 'carno-blocks' ) }
						value={ attributes.sectionType }
						onChange={ ( sectionType ) => setAttributes( { sectionType } ) }
						options={ [
							{ value: 'container', label: __( 'Container', 'carno-blocks' ) },
							{ value: 'container-fluid', label: __( 'Container Fluid', 'carno-blocks' ) },
						] }
					/>
				</PanelBody>
				<PanelBody title={ __( 'Section Inner', 'carno-blocks' ) } >
					<SelectControl
						label={ __( 'Alignment', 'carno-blocks' ) }
						value={ attributes.align }
						onChange={ ( align ) => setAttributes( { align } ) }
						options={ [
							{ value: 'content', label: __( 'Content', 'carno-blocks' ) },
							{ value: 'wide', label: __( 'Wide', 'carno-blocks' ) },
							{ value: 'full', label: __( 'Full', 'carno-blocks' ) },
							{ value: 'offset-left', label: __( 'Offset Left', 'carno-blocks' ) },
							{ value: 'offset-right', label: __( 'Offset Right', 'carno-blocks' ) },
							{ value: 'custom', label: __( 'Custom', 'carno-blocks' ) },
						] }
					/>
				</PanelBody>
				<PanelBody title={ __( 'Background Image', 'carno-blocks' ) } >
					{ !! attributes.backgroundImage &&
						<MediaUpload
							title={ __( 'Set featured image', 'carno-blocks' ) }
							onSelect={ ( value ) => setAttributes( { backgroundImage: value.url } ) }
							type="image"
							modalClass="editor-post-featured-image__media-modal"
							render={ ( { open } ) => (
								<Button className="editor-post-featured-image__preview" onClick={ open }>
									{ attributes.backgroundImage &&
										<img src={ attributes.backgroundImage } alt={ __( 'Featured image', 'carno-blocks' ) } />
									}
									{ ! attributes.backgroundImage && <Spinner /> }
								</Button>
							) }
						/>
					}
					{ ! attributes.backgroundImage &&
						<MediaUpload
							onSelect={ ( value ) => setAttributes( { backgroundImage: value.url } ) }
							type="image"
							value={ attributes.backgroundImage }
							render={ ( { open } ) => (
								<Button className="button" onClick={ open }>
									{ __( 'Open Media Library', 'carno-blocks' ) }
								</Button>
							) }
						/>
					}
					{ !! attributes.backgroundImage &&
						<Button onClick={ () => setAttributes( { backgroundImage: undefined } ) } isLink isDestructive>
							{ __( 'Remove Image', 'carno-blocks' ) }
						</Button>
					}
				</PanelBody>
				<PanelBody title={ __( 'Background Opacity', 'carno-blocks' ) } >
					<RangeControl
						value={ attributes.backgroundOpacity }
						label={ __( 'Background Opacity (%)', 'carno-blocks' ) }
						onChange={ ( backgroundOpacity ) => setAttributes( { backgroundOpacity } ) }
						min={ 0 }
						max={ 100 }
						step={ 10 }
					/>
				</PanelBody>
				<PanelColorSettings
					title={ __( 'Color Settings' ) }
					colorSettings={ [
						{
							value: attributes.backgroundColor,
							onChange: ( backgroundColor ) => setAttributes( { backgroundColor } ),
							label: __( 'Background Color', 'carno-blocks' ),
						},
					] }
				>
				</PanelColorSettings>
			</InspectorControls>
		);
	}

}
