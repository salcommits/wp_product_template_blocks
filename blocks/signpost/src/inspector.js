/**
 * WordPress dependencies
 */
 
 import { __ } from '@wordpress/i18n';
 import { Component, Fragment } from '@wordpress/element';
 import { InspectorControls, URLInputButton, PanelColorSettings, MediaUpload } from '@wordpress/block-editor';
 import { PanelBody, RangeControl, SelectControl, RadioControl, ToggleControl, TextControl, Button, Spinner } from '@wordpress/components';
 


 /**
  * Inspector controls
  */
 export default class Inspector extends Component {
 
     render() {
         const { attributes, setAttributes } = this.props;
		 const { show } = attributes
		 const { buttonTarget } = attributes
		 const { addButtonTitle } = attributes
		 const { buttonTitle } = attributes

         return (
             <InspectorControls key="inspector">
                 <PanelBody 
                    title={ __( 'Signpost Settings', 'carno-blocks' ) } 
                    initialOpen={true}
                 >
					<SelectControl
						label={ __( 'Signpost Type', 'carno-blocks' ) }
						value={ attributes.contentType }
						onChange={ ( contentType ) => setAttributes( { contentType } ) }
						options={ [
							{ value: 'signpost-standard', label: __( 'Standard', 'carno-blocks' ) },
							{ value: 'signpost-iframe', label: __( 'iFrame', 'carno-blocks' ) },
						] }
					/>

						{attributes.contentType == 'signpost-iframe' && 
				
							<Fragment>
								<TextControl
								label={__("Add your iFrame url here.", "carno-blocks")}
								placeholder="iFrame url..."
								value={ attributes.iframeUrl }
								onChange={(iframeUrl) => setAttributes({ iframeUrl })}
								/>,
								<TextControl
								label={__("iFrame Height", "carno-blocks")}
								placeholder="150px"
								value={ attributes.iframeHeight }
								onChange={(iframeHeight) => setAttributes({ iframeHeight })}
								/>,
								<TextControl
								label={__("iFrame Width", "carno-blocks")}
								placeholder="100%"
								value={ attributes.iframeWidth }
								onChange={(iframeWidth) => setAttributes({ iframeWidth })}
								/>
								<TextControl
								label={__("iFrame Title", "carno-blocks")}
								value={ attributes.iframeTitle }
								onChange={(iframeTitle) => setAttributes({ iframeTitle })}
								/>
							</Fragment>
						
						}	


					<SelectControl
						label={ __( 'Signpost Style', 'carno-blocks' ) }
						value={ attributes.signpostStyle }
						onChange={ ( signpostStyle ) => setAttributes( { signpostStyle } ) }
						options={ [
							{ value: 'signpost-default', label: __( 'Signpost Default', 'carno-blocks' ) },
							{ value: 'signpost-image', label: __( 'Signpost Image', 'carno-blocks' ) },
							{ value: 'signpost-text', label: __( 'Signpost Text', 'carno-blocks' ) },
							{ value: 'signpost-text-bg', label: __( 'Signpost Text Background', 'carno-blocks' ) },
							{ value: 'signpost-text-small', label: __( 'Signpost Text Small', 'carno-blocks' ) },
							{ value: 'signpost-share-price', label: __( 'Signpost Shareprice', 'carno-blocks' ) },
							{ value: 'signpost-rns', label: __( 'Signpost RNS', 'carno-blocks' ) },
							
						] }
					/>

					<RadioControl
						label="Show button?"
						selected={ attributes.signpostHasButton }
						options={ [
							{ value: 'signpost-has-button', label: __( 'Yes', 'carno-blocks' ) },
							{ value: 'signpost-no-button', label: __( 'No', 'carno-blocks' ) },
						] }
						onChange={ ( signpostHasButton ) => setAttributes( { signpostHasButton } ) }
					/>


					<RadioControl
						label="Background style"
						selected={attributes.backgroundStyle}
						options={[
							{ label: 'No Background Image', value: 'no-background-image' },
							{ label: 'Background Image', value: 'has-background-image' },
						]}
						onChange={ ( backgroundStyle ) => setAttributes( { backgroundStyle } ) }
					/>
		
                 </PanelBody>

				 	{attributes.signpostHasButton == 'signpost-has-button' && 
						<PanelBody
						title={ __( 'Button Settings', 'carno-blocks' ) } 
						initialOpen={true}
						className="signpost-block-btn-settings"
					>
						<SelectControl
						label="Button styles"
						value={attributes.buttonClass}
						options={[
							{ label: 'Default', value: 'btn-signpost-block' },
							{ label: 'Primary', value: 'btn-signpost-block btn-primary' },
							{ label: 'Primary Inverse', value: 'btn-signpost-block btn-primary-inverse' },
							{ label: 'Secondary', value: 'btn-signpost-block btn-secondary' },
							{ label: 'Secondary Inverse', value: 'btn-signpost-block btn-secondary-inverse' },
							{ label: 'Link', value: 'btn-signpost-block btn-link' },
							{ label: 'Link Inverse', value: 'btn-signpost-block btn-link-inverse' },
							{ label: 'Link Download', value: 'btn-signpost-block btn-download' },
							{ label: 'Link Download Inverse', value: 'btn-signpost-block btn-download-inverse' },
							{ label: 'Button Icon', value: 'btn-signpost-block btn-icon' },
						]}
						onChange={ ( buttonClass ) => setAttributes( { buttonClass } ) }
						/>
							<ToggleControl
							className="invd-btn-add-target"
							label="Open in a new tab?"
							help={buttonTarget ? "Yes" : "No"}
							checked={buttonTarget}
							onChange={(buttonTarget) => setAttributes({ buttonTarget })}
							/>
							<RadioControl
							label="Button Title"
							selected={attributes.addButtonTitle}
							options={[
								{ label: 'Add a button title', value: 'add-button-title' },
								{ label: 'No button title', value: 'no-button-title' },
							]}
							onChange={ ( addButtonTitle ) => setAttributes( { addButtonTitle } ) }
							/>
							{attributes.addButtonTitle == 'add-button-title' && 
							<TextControl
							className={addButtonTitle ? "invd-add-title-tag" : "invd-hide-title-tag"}
							placeholder={__("Add an optional title tag.", "carno-blocks")}
							value={buttonTitle}
							onChange={(buttonTitle) => setAttributes({ buttonTitle })}
							/>
						    }
						</PanelBody>
	 				}	 
				{attributes.backgroundStyle == 'has-background-image' && 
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
				} 
             </InspectorControls>
         );
     }
 
 }