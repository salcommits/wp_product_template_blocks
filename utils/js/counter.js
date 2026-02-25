( function ( $ ) {
	// Counter
	window[ 'invdCounter' ] = function () {
		var $counters = $( '.invd-counter' );
		$counters.each( function () {
			if (
				$( 'body' ).hasClass( 'wp-admin' ) &&
				$( this ).parents( '.wp-block-ideabox-counter.is-selected' )
					.length === 0
			) {
				return;
			}
			if (
				$( window ).scrollTop() >
				$( this ).offset().top - window.innerHeight
			) {
				var $element = $( this ).find( '.invd-counter-number' ),
					data = {
						fromValue: $element.attr( 'data-from-value' ),
						toValue: $element.attr( 'data-to-value' ),
						delimiter: $element.attr( 'data-delimiter' ),
						duration: $element.attr( 'data-duration' ),
						onComplete: function () {
							$element.addClass( 'invd-counter-complete' );
						},
					},
					decimalDigits = data.toValue.toString().match( /\.(.*)/ );

				if ( decimalDigits ) {
					data.rounding = decimalDigits[ 1 ].length;
				}
				if ( 'none' === data.delimiter ) {
					data.delimiter = '';
				}

				if ( $( 'body' ).hasClass( 'wp-admin' ) ) {
					data.onComplete = function () {};
					$element.empty();
				}

				if ( ! $element.hasClass( 'invd-counter-complete' ) ) {
					$element.numerator( data );
				}
			}
		} );
	};

	if ( $( '.invd-counter' ).length > 0 ) {
		$( window ).on( 'scroll', function () {
			invdCounter();
		} );
	}
} )( jQuery );
