import { registerBlockType } from '@wordpress/blocks';
import { useBlockProps} from '@wordpress/block-editor';
import { Fragment, useEffect} from '@wordpress/element';
import { __ } from '@wordpress/i18n';
import Inspector from './inspector';
import './style.scss';
import './editor.scss';

registerBlockType('carno-blocks-block/iframe', {
    title: __('Carno iFrame', 'carno-blocks'),
	icon: 'block-default',
	category: 'carno-blocks',
	attributes: {
		iframeUrl: {
			type: 'string',
			default: ''
		},
		iframeHeight: {
			type: 'string',
			default: '2000'
		},
		iframeWidth: {
			type: 'string',
			default: '100%'
		},
		blockId: {
			type: 'string'
		},
		iframeTitle: {
			type: 'string',
			default: ''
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
			setAttributes( { blockId: clientId } )
		}, [])


		const blockProps = useBlockProps();

		// https://ir.tools.carn.com/clients/ch/romande-energie/sm7/default.aspx?culture=en-US
		// 2000
		// 100%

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
				<div className="iframe-block-wrap">
					<iframe loading={'lazy'} allowtransparency={'true'} marginHeight={'0'} marginWidth={'0'} className={'responsive'} title={setIframeTitle()} id={attributes.blockId} src={attributes.iframeUrl} frameBorder={'0'} height={attributes.iframeHeight} width={attributes.iframeWidth} scrolling={'no'}></iframe>
				</div>
			</div>
			</Fragment>
		);
	},

	save: (props) => {

		const { attributes } = props;
		const blockProps = useBlockProps.save();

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
				<div className="iframe-block-wrap">
					<iframe loading={'lazy'} allowtransparency={'true'} marginHeight={'0'} marginWidth={'0'} className={'responsive'} title={setIframeTitle()} id={attributes.blockId} src={attributes.iframeUrl} frameBorder={'0'} height={attributes.iframeHeight} width={attributes.iframeWidth} scrolling={'no'} ></iframe>
				</div>
			</div>
		);
	}
});
