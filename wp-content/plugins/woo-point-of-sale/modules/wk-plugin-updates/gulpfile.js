/**
 * Gulp js file for minifying css file.
 */
const gulp     = require( 'gulp' ); // npm install --save-dev gulp gulp-clean-css gulp-rename
const rename   = require( 'gulp-rename' );
const watch    = require( 'gulp-watch' );
const cleanCSS = require( 'gulp-clean-css' );

gulp.task(
	'MinfyCSS',
	function () {
		return gulp.src( './src/css/wkpu-updates.css' )
		.pipe( cleanCSS() )
		.pipe( rename( { suffix: ".min" } ) )
		.pipe( gulp.dest( './assets/css/' ) );
	}
);
gulp.task(
	'watch',
	function () {
		return gulp.watch( ['./src/css/wkpu-updates.css'], gulp.series( 'default' ) );
	}
);

gulp.task( 'default', gulp.series( ['MinfyCSS'] ) );
gulp.task( 'watch', gulp.series( ['watch'] ) );
