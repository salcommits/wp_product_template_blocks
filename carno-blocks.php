<?php

/**
 * Plugin Name:       Carno Blocks
 * Description:       Carno CMS Block Library of custom Gutenberg blocks
 * Requires at least: 5.8
 * Requires PHP:      7.0
 * Version:           1.0.10
 * Author:            Carno
 * License:           GPL-2.0-or-later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       carno-blocks
 *
 * @package           create-block
 */

/**
 * Registers the block using the metadata loaded from the `block.json` file.
 * Behind the scenes, it registers also all assets so they can be enqueued
 * through the block editor in the corresponding context.
 *
 * @see https://developer.wordpress.org/block-editor/tutorials/block-tutorial/writing-your-first-block-type/
 */
function create_block_carno_blocks_block_init()
{

	$blocks = array(
		'section',
		'button',
		'intro',
		'accordion',
		'signpost',
		'iframe',
		'carousel',
		'counter'
	);

	foreach($blocks as $block) {
		register_block_type(plugin_dir_path(__FILE__) . 'blocks/'. $block);
	}
	
	// Register Accordion script to enable closing of sections when new opened
	wp_register_script( 'accordion-script', plugin_dir_url( __FILE__ ) . 'utils/js/accordion-script.js' , '', '', true );
	wp_enqueue_script( 'accordion-script' );
	
	// Register Counter block scripts
	wp_register_script( 'carn-jquery-numerator', plugin_dir_url( __FILE__ ) . 'utils/js/jquery-numerator.min.js' , array( 'jquery'), '', true );
	wp_enqueue_script( 'carn-jquery-numerator' );
    
	wp_register_script( 'carn-counter-script', plugin_dir_url( __FILE__ ) . 'utils/js/counter.js', array( 'carn-jquery-numerator' ), '', true );
	wp_enqueue_script( 'carn-counter-script' );
	
	// Register Carousel scripts and styles
	wp_enqueue_style( 'swiper-bundle-css', plugin_dir_url( __FILE__ ) . 'utils/css/swiper-bundle.css' );
	if(!is_admin()){
		wp_enqueue_script( 'swiper-bundle-js', plugin_dir_url( __FILE__ ) . 'utils/js/swiper-bundle.js', '', '', true );
		wp_enqueue_script( 'block-js', plugin_dir_url( __FILE__ ) . 'utils/js/block-plugin.js', array('jquery' ), '', true );
	}
	
}
add_action('init', 'create_block_carno_blocks_block_init');

function carno_blocks_block_categories( $categories ) {
	
	$custom_block = array(
        'slug'  => 'carno-blocks',
        'title' => __( 'Carno CMS', 'carno-blocks' ),
    );

    $categories_sorted = array();
    $categories_sorted[0] = $custom_block;

    foreach ($categories as $category) {
        $categories_sorted[] = $category;
    }

    return $categories_sorted;
}
add_action( 'block_categories_all', 'carno_blocks_block_categories', 10, 2 );

