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

         return (
             <InspectorControls key="inspector">
                 <PanelBody 
                    title={ __( 'Signpost Settings', 'carno-blocks' ) } 
                    initialOpen={true}
                 >
					<Fragment>
						<TextControl
						label={__("Add your iFrame url here.", "carno-blocks")}
						placeholder="iFrame url..."
						value={ attributes.iframeUrl }
						onChange={(iframeUrl) => setAttributes({ iframeUrl })}
						/>,
						<TextControl
						label={__("iFrame Height", "carno-blocks")}
						placeholder="2000"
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
                 </PanelBody>
             </InspectorControls>
         );
     }
 
 }