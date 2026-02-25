import { registerBlockType } from '@wordpress/blocks';
import { useBlockProps, RichText, URLInputButton, BlockControls, URLPopover  } from '@wordpress/block-editor';
import { Fragment, useEffect, useState, render, Component    } from '@wordpress/element';
import { __ } from '@wordpress/i18n';
import Inspector from './inspector';
import classnames from 'classnames';
import defaultBgImage from "./default-image.jpg";
import './style.scss';
import './editor.scss';

import { ToolbarGroup, ToolbarButton, Popover  } from '@wordpress/components';
import { edit } from '@wordpress/icons';


function beTheClientId() {

	useEffect(() => {
		// attributes.blockId === '' 
		// && 
		setAttributes( { blockId: clientId } )

		return blockId;
	}, [])
}

class beSignpost extends Component {


	getInspectorControls = () => {
		const { attributes, setAttributes } = this.props;
 
		return (
			<Inspector { ...props } />
		);
	}
 
	getBlockControls = () => {
		const { attributes, setAttributes } = this.props;
 
		return (
			<BlockControls>
				<ToolbarGroup>
					<ToolbarButton
						icon={ edit }
						label="Add button link"
						onClick={ MyPopover }
					/>
             	</ToolbarGroup>
			</BlockControls>
		);
	}




	render() {

		const { 
			attributes, 
			setAttributes,
			isSelected, 
			clientId, 
		} = this.props;

		// useEffect(() => {
		// 	// attributes.blockId === '' 
		// 	// && 
		// 	setAttributes( { blockId: clientId } )
		// }, [])

		//const blockProps = useBlockProps();

		const signpostClasses = classnames(
			'invd-signpost',
			attributes.contentType,
			attributes.signpostStyle,
			attributes.backgroundStyle,
		);

		const wrapperStyle = {
			backgroundImage: attributes.backgroundImage && 'url(' + attributes.backgroundImage + ')',
		};

		const onChangeButtonText = newButtonText => {
			setAttributes({ buttonText: newButtonText});
		  };
  
		const onChangeButtonClass = newButtonClass => {
		setAttributes({ buttonClass: newButtonClass });
		};

		
		let beIframeId = "signpost-iframe-" + Math.random().toString(16).slice(2);
	
		const MyPopover = () => {
			alert( 'Editing' )
		}
		
		
		return ([


			this.getInspectorControls(),
			this.getBlockControls(),
			this.beTheClientId(),
			<Fragment>


			<div>
				<div className="signpost-wrap">
					<div className={ signpostClasses }> 
						{attributes.backgroundStyle == 'has-background-image' && 
							<div className="signpost-background signpost-block-group">
								<div className="signpost-content" style={ wrapperStyle }>
								</div>
							</div>
						}

						<div className="signpost-block-group signpost-inner">

							<div className={attributes.show ? "signpost-content hide-content" : "signpost-content"}>
								<RichText
									className="signpost-heading"
									tagName="h2"
									placeholder="Lorem ipsum"
									value={attributes.signpostTitle} 
									onChange={(signpostTitle) => setAttributes({ signpostTitle: signpostTitle })}
								/>

								{attributes.contentType !== 'signpost-iframe' && 
								<RichText
									className="signpost-content-area"
									tagName="div"
									placeholder="Praesent vehicula dui ligula, in rhoncus velit blandit ut. Nunc rhoncus purus eget nibh vulputate sagittis sed in nibh."
									value={attributes.beSignpostText}
									// onChange={(newBlockContent) => setAttributes({ blockContent: newBlockContent })}
									onChange={(beSignpostText) => setAttributes({ beSignpostText : beSignpostText })}
								/>
								}

								{attributes.contentType == 'signpost-iframe' && 
									<iframe loading={'lazy'} allowtransparency={'true'} marginHeight={'0'} marginWidth={'0'} className={'responsive'} id={attributes.blockId} src={attributes.iframeUrl} frameBorder={'0'} height={attributes.iframeHeight} width={attributes.iframeWidth} scrolling={'no'}/>
								
									//  https://irs.tools.carn.com/clients/uk/connectid_express/ticker_sedia/ticker.aspx?culture=en-GB

								}

								{attributes.signpostHasButton == 'signpost-has-button' && 
									<RichText
										tagName="a"
										href={ attributes.buttonURL }
										placeholder={ __( 'Button text...', 'invd' ) }
										value={ attributes.buttonText }
										title={attributes.buttonTitle ? attributes.buttonTitle : null }
										target={ attributes.buttonTarget ? '_blank' : null } 
										rel={ attributes.buttonTarget ? 'noopener noreferrer' : null }
										className={ attributes.buttonClass  }
										tabIndex="0"
										onChange={ ( newButtonText ) =>
											setAttributes( { buttonText: newButtonText } )
										}
										
									/>
								}

								{ isSelected &&
									<URLInputButton
									url={attributes.buttonURL}
									// onChange={onChangeButtonURL}
									onChange={ ( buttonURL ) =>
										setAttributes( { buttonURL: buttonURL } )
									}
									/>		
								}
								
							</div>			

						</div>
					</div>
				</div>
			</div>

			

			</Fragment>
		]);
	}
}

 
registerBlockType('carno-blocks-block/signpost', {
    title: __('Carno Signpost', 'carno-blocks'),
	icon: 'block-default',
	category: 'carno-blocks',
	attributes: {
		contentType: {
			type: 'string',
			default: 'signpost-text'
		},
		signpostStyle: {
			type: 'string',
			default: 'signpost-primary'
		},
		signpostTitle: {
			type: 'string',
			source: 'html',
			selector: '.signpost-heading',
		},
		beSignpostText: {
			type: 'string',
			source: 'html',
			selector: '.signpost-content-area',
		},
		backgroundStyle: {
			type: 'string',
			default: 'no-background-image'
		},
		addButtonTitle: {
			type: 'string',
			default: 'no-button-title'
		},
		backgroundImage: {
			type: 'string',
			default: window.location.protocol + "//" + window.location.host + "/" +'wp-content/plugins/carno-blocks/blocks/signpost/src/default-image.jpg',
		},
		show: {
			type: 'boolean',
			default: false,
		},
		iframeUrl: {
			type: 'string',
			default: ''
		},
		iframeHeight: {
			type: 'string',
			default: '150'
		},
		iframeWidth: {
			type: 'string',
			default: '100%'
		},
		buttonText: {
			type: 'string',
			default: '',
		},
		buttonUrl: {
			type: 'string',
			source: 'attribute',
			selector: 'a',
			attribute: 'href',
			default: '',
			placeholder: 'Click to add your link',
			label: 'test',
		},
    	buttonTitle: {
			type: 'string',
		  	default: '',
		},
		buttonTarget: {
			type: 'boolean',
			default: false,
		},
		buttonClass: {
			type: 'string',
			default: 'btn-signpost-block btn-link',
		},
		signpostHasButton: {
			type: 'string',
			default: 'signpost-has-button',
		},
		blockId: {
			type: 'string'
		},
	},

	edit: beSignpost,

	save: (props) => {

		const { attributes } = props;
		const blockProps = useBlockProps.save();
		const { blockId } = attributes;

		const signpostClasses = classnames(
			'invd-signpost',
			attributes.contentType,
			attributes.signpostStyle,
			attributes.backgroundStyle,
		);

		const wrapperStyle = {
			backgroundImage: attributes.backgroundImage && 'url(' + attributes.backgroundImage + ')',
		};

		const onChangeButtonText = newButtonText => {
			setAttributes({ buttonText: newButtonText});
		  };
  
		const onChangeButtonClass = newButtonClass => {
			setAttributes({ buttonClass: newButtonClass });
		};

		let beIframeId = "signpost-iframe-" + Math.random().toString(16).slice(2);
	
		return (
			<div {...blockProps}>
				<div className="signpost-wrap">
					<div className={ signpostClasses}>

						{attributes.backgroundStyle == 'has-background-image' && 
							<div className="signpost-background signpost-block-group">
								<div className="signpost-content" style={ wrapperStyle }>
								</div>
							</div>
						}

						<div className="signpost-block-group signpost-inner">

							<div className={attributes.show ? "signpost-content hide-content" : "signpost-content"}> 
									<RichText.Content 
									className="signpost-heading"
									tagName="h2"
									placeholder="Lorem ipsum"
									value={attributes.signpostTitle} 
									/>

									{attributes.contentType !== 'signpost-iframe' && 
										<RichText.Content
										tagName="div"
										className="signpost-content-area"
										placeholder="Praesent vehicula dui ligula, in rhoncus velit blandit ut. Nunc rhoncus purus eget nibh vulputate sagittis sed in nibh."
										value={attributes.beSignpostText}
										/>
									 }

									{attributes.contentType == 'signpost-iframe' && 
										// <iframe src={'https://irs.tools.carn.com/clients/uk/connectid_express/ticker_sedia/ticker.aspx?culture=en-GB'} height={'1200'} width={'450'}/>
										<iframe loading={'lazy'} allowtransparency={'true'} marginHeight={'0'} marginWidth={'0'} className={'responsive'} id={attributes.blockId} src={attributes.iframeUrl} frameBorder={'0'} height={attributes.iframeHeight} width={attributes.iframeWidth} scrolling={'no'} ></iframe>
									}

									{attributes.signpostHasButton == 'signpost-has-button' && 
										<RichText.Content
										tagName="a"
										href={ attributes.buttonURL }
										placeholder={ __( 'Button text...', 'invd' ) }
										value={attributes.buttonText} 
										title={attributes.buttonTitle ? attributes.buttonTitle : null }
										target={ attributes.buttonTarget ? '_blank' : null } 
										rel={ attributes.buttonTarget ? 'noopener noreferrer' : null }
										className={ attributes.buttonClass  }
										tabIndex="0"
										/> 
									}
							</div>
						</div>
					</div>
				</div>
			</div>
		);
	}
});
