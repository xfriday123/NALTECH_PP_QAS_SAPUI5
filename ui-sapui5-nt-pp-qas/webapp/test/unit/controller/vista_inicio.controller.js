/*global QUnit*/

sap.ui.define([
	"nsntpp/ui-sapui5-nt-pp-qas/controller/vista_inicio.controller"
], function (Controller) {
	"use strict";

	QUnit.module("vista_inicio Controller");

	QUnit.test("I should test the vista_inicio controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
