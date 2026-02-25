const defaultConfig = require( '@wordpress/scripts/config/webpack.config' );

module.exports = {
	...defaultConfig,

	entry: {
		"section": "./blocks/section/src/index.js",
		"button": "./blocks/button/src/index.js",
        "signpost": "./blocks/signpost/src/index.js",
		"iframe": "./blocks/iframe/src/index.js",
		"intro": "./blocks/intro/src/index.js",
		"accordion": "./blocks/accordion/src/index.js",
		"carousel": "./blocks/carousel/src/index.js",
		"counter": "./blocks/counter/src/index.js",
	}
}