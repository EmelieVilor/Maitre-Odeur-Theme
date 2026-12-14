<?php

function maitreodeur_setup() {
    add_theme_support( 'wp-block-styles' );
}
add_action( 'after_setup_theme', 'maitreodeur_setup' );

function maitreodeur_styles() {
    wp_enqueue_style(
        'maitreodeur-style',
        get_stylesheet_uri(),
        array(),
        wp_get_theme()->get( 'Version' )
    );
}
add_action( 'wp_enqueue_scripts', 'maitreodeur_styles' );