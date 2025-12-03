/* global QUnit */
QUnit.config.autostart = false;

sap.ui.getCore().attachInit(function () {
	"use strict";

	sap.ui.require([
		"nsntpp/ui-sapui5-nt-pp-qas/test/unit/AllTests"
	], function () {
		QUnit.start();
	});
});
