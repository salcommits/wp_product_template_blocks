/**
 * WordPress dependencies
 */
 import { registerBlockType } from '@wordpress/blocks';

 import { useBlockProps, URLInputButton, RichText, InspectorControls } from '@wordpress/block-editor';
 import { PanelBody, SelectControl, ToggleControl, TextControl } from '@wordpress/components';
 import { __ } from '@wordpress/i18n';

/**
 * Internal dependencies
 */
import json from '../block.json';
// import edit from './edit';
// import save from './save';

// Import CSS
import './editor.scss';

// Destructure the json file to get the name of the block
// For more information on how this works, see: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring_assignment
const { name } = json;

// Register the block
registerBlockType(name, {
	edit: props => {

        // Props parameter holds all the info.
        console.info(props);
    
        const {
            attributes: { 
               buttonText,
               buttonURL,
               buttonClass,
               buttonTitle,
               buttonTarget,
   
               },
            isSelected,
            className,
            setAttributes,
        } = props;
    
        const blockProps = useBlockProps( {
            className: buttonClass,
        } );

        return (
                    <>
                        <InspectorControls key="inspector">
                            <PanelBody 
                                title={ __( 'Button Styles', 'carno-blocks' ) } 
                                initialOpen={true}
                            >
                                <SelectControl
                                    label="Button styles"
                                    value={buttonClass}
                                    options={[
                                        { label: 'Default', value: '' },
                                        { label: 'Primary', value: 'btn-primary' },
                                        { label: 'Primary Inverse', value: 'btn-primary-inverse' },
                                        { label: 'Secondary', value: 'btn-secondary' },
                                        { label: 'Secondary Inverse', value: 'btn-secondary-inverse' },
                                        { label: 'Link', value: 'btn-link' },
                                        { label: 'Link Inverse', value: 'btn-link-inverse' },
                                        { label: 'Link Download', value: 'btn-download' },
                                        { label: 'Link Download Inverse', value: 'btn-download-inverse' },
                                        { label: 'Button Icon', value: 'btn-icon' },
                                    ]}
                                    onChange={ ( buttonClass ) => setAttributes( { buttonClass } ) }
                                />
                                <ToggleControl
                                        className="invd-btn-add-target"
                                        label="Open the link in a new tab?"
                                        help={buttonTarget ? "Yes" : "No"}
                                        checked={buttonTarget}
                                        onChange={(buttonTarget) => setAttributes({ buttonTarget: buttonTarget })}
                                />
                                <TextControl
                                    className={"invd-add-title-tag"}
                                    label="Add a 'title' to the link (optional)"
                                    placeholder={__("Add title tag.", "carno-blocks")}
                                    onChange={(buttonTitle) => setAttributes({ buttonTitle: buttonTitle })}
                                    value={buttonTitle}
                                />
                                <div className="invd-btn-block-container">
                                <p className="signpost-btn-link-title">Click to add a button link.</p>
                                <URLInputButton
                                className="invd"
                                        url={buttonURL}
                                        onChange={ ( buttonURL ) =>
                                            setAttributes( { buttonURL: buttonURL } )
                                        }
                                />	
                                </div>

                            </PanelBody>
                        </InspectorControls>
                        <RichText { ...blockProps }
                            tagName="a"
                            href={ buttonURL }
                            placeholder={ __( 'Button text...', 'invd' ) }
                            value={ buttonText }
                            title={ buttonTitle ? buttonTitle : null } 
                            target={ buttonTarget ? '_blank' : null } 
                            rel={ buttonTarget ? 'noopener noreferrer' : null }
                            // className={ buttonClass }
                            tabIndex="0"
                            onChange={ ( buttonText ) =>
                                setAttributes( { buttonText: buttonText } )
                            }
                        />
                        { isSelected &&
                            <>
                                {/* <p className="signpost-btn-link-title">Click to add a button link.</p>
                                <URLInputButton
                                    url={buttonURL}
                                    onChange={ ( buttonURL ) =>
                                        setAttributes( { buttonURL: buttonURL } )
                                    }
                                />	 */}
                            </>	
                        }
                       </>
            )
    },
    save: props => {

        const {
            attributes: { 
                buttonText,
                buttonURL,
                buttonClass,
                buttonTitle,
                buttonTarget,
    
                },
         } = props;
    
         const blockProps = useBlockProps.save( {
            className: buttonClass,
        } );

         return (
            
            <RichText.Content { ...blockProps }
            
            tagName="a"
            href={ buttonURL }
            title={buttonTitle ? buttonTitle : null }
            target={ buttonTarget ? '_blank' : null } 
            rel={ buttonTarget ? 'noopener noreferrer' : null }
            tabindex="0"
            value={buttonText} 
            />    

		);

    },
});
