import { registerBlockType } from '@wordpress/blocks';
import { useBlockProps, RichText, URLInputButton  } from '@wordpress/block-editor';
import { Fragment, useEffect  } from '@wordpress/element';
import { __ } from '@wordpress/i18n';
import Inspector from './inspector';
import classnames from 'classnames';
import './style.scss';
import './editor.scss';

registerBlockType('carno-blocks-block/signpost', {
    title: __('Carno Signpost', 'carno-blocks'),
	icon: 'block-default',
	category: 'carno-blocks',
	attributes: {
		contentType: {
			type: 'string',
			default: 'signpost-standard'
		},
		signpostStyle: {
			type: 'string',
			default: 'signpost-default'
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
			default: window.location.protocol + "//" + window.location.host + "/" +'wp-content/plugins/carno-blocks/blocks/signpost/src/signpost-block-default-image.jpg',
			//default: window.location.protocol + "//" + window.location.host + "/" +'wp-content/themes/forte/images/signpost-block-primary-background.jpg',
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
		buttonURL: {
			type: 'string',
			source: 'attribute',
			selector: 'a',
			attribute: 'href',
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
		iframeTitle: {
			type: 'string',
			default: '',
		},
		iframeTitleDefault: {
			type: 'string',
		}
	},

	edit: (props) => {

		const { 
			attributes, 
			setAttributes,
			isSelected, 
			clientId,
		} = props;

		useEffect(() => {

			setAttributes( 
				{ blockId: clientId },
			)
		}, [])



		const blockProps = useBlockProps();

		const signpostClasses = classnames(
			'invd-signpost',
			attributes.contentType,
			attributes.signpostStyle,
			attributes.backgroundStyle,
		);

		const wrapperStyle = {
			backgroundImage: attributes.backgroundImage && 'url(' + attributes.backgroundImage + ')',
		};

		const postTitle = wp.data.select("core/editor").getEditedPostAttribute( 'title' );
        // Set to sentance case
		const postTitleLower = postTitle.toLowerCase();
		const postTitleFirst = postTitleLower.charAt(0).toUpperCase();
		const postTitleRest = postTitleLower.slice(1);
		const setPostTitle = postTitleFirst+postTitleRest+' iframe';

		useEffect(() => {
			setAttributes( 
				{ iframeTitleDefault: setPostTitle},
			)
		}, [])

		function setIframeTitle() {

			if(attributes.iframeTitle == null){
				return attributes.iframeTitleDefault; 
			} else if(attributes.iframeTitle === ''){
				return attributes.iframeTitleDefault; 
			}else{
				return attributes.iframeTitle; 
			}
		}


		return (
			<Fragment>
			<Inspector { ...props } />
			<div {...blockProps}>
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
									onChange={(beSignpostText) => setAttributes({ beSignpostText : beSignpostText })}
								/>
								}

								{attributes.contentType == 'signpost-iframe' && 
									<iframe loading={'lazy'} allowtransparency={'true'} marginHeight={'0'} marginWidth={'0'} className={'responsive'} title={setIframeTitle()} id={attributes.blockId} src={attributes.iframeUrl} frameBorder={'0'} height={attributes.iframeHeight} width={attributes.iframeWidth} scrolling={'no'}/>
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
							</div>			
						</div>
					</div>
				
				{ isSelected &&
				<>
				    <p className="signpost-btn-link-title">Click to add a button link.</p>
					<URLInputButton
						url={attributes.buttonURL}
						// onChange={onChangeButtonURL}
						onChange={ ( buttonURL ) =>
							setAttributes( { buttonURL: buttonURL } )
						}
					/>	
				</>	
				}
				</div>
			</div>
			</Fragment>
		);
	},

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

		function setIframeTitle() {

			if(attributes.iframeTitle == null){
				return attributes.iframeTitleDefault; 
			} else if(attributes.iframeTitle === ''){
				return attributes.iframeTitleDefault; 
			}else{
				return attributes.iframeTitle; 
			}
		}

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
										<iframe loading={'lazy'} allowtransparency={'true'} marginHeight={'0'} marginWidth={'0'} className={'responsive'} title={setIframeTitle()} id={attributes.blockId} src={attributes.iframeUrl} frameBorder={'0'} height={attributes.iframeHeight} width={attributes.iframeWidth} scrolling={'no'} ></iframe>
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
	},
});
