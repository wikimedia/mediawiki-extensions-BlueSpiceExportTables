window.bs = window.bs || {};
window.bs.exportTables = window.bs.exportTables || {};

bs.exportTables.GridExportMenu = function ( config ) {
	this.grid = config.grid;
	bs.exportTables.GridExportMenu.super.call( this, config );
	if ( config.showCount ) {
		this.countLabel = new OO.ui.LabelWidget();
		this.countLabel.$element.css( { display: 'block', 'margin-bottom': '8px' } );
		this.$element.prepend( this.countLabel.$element );
	}
};

OO.inheritClass( bs.exportTables.GridExportMenu, bs.exportTables.ExportMenu );

bs.exportTables.GridExportMenu.prototype.updateCount = function () {
	if ( !this.countLabel ) {
		return;
	}
	const store = this.grid.store;
	this.countLabel.toggle( !store.totalApproximated );
	this.countLabel.setLabel( mw.message( 'bs-exporttables-menu-count', store.getTotal() ).text() );
};

bs.exportTables.GridExportMenu.prototype.export = function ( mode ) {
	this.grid.setLoading( true );
	bs.exportTables.GridExportMenu.super.prototype.export.call( this, mode ).then( () => {
		this.grid.setLoading( false );
	} );
};

bs.exportTables.GridExportMenu.prototype.provideDataTable = function () {
	if ( typeof this.dataProvider === 'function' ) {
		return this.dataProvider();
	}
	if ( typeof this.grid.provideExportData === 'function' ) {
		return this.grid.provideExportData();
	}
	const $dfd = $.Deferred(),
		$tmp = $( '<div>' ).append( this.grid.$table.clone() );
	$dfd.resolve( $tmp.html() );
	return $dfd.promise();
};
