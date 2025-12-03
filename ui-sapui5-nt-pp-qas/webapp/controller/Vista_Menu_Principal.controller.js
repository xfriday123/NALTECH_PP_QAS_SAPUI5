sap.ui.define([
	"sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/m/MessageBox",
    "sap/ui/core/BusyIndicator",
    "sap/m/Dialog",
    "sap/m/Button",
    "sap/m/List",
    "sap/m/StandardListItem",
    "sap/ui/core/Fragment"
], function (Controller, MessageToast, MessageBox, BusyIndicator, Dialog, Button, List, StandardListItem, Fragment) {
	"use strict";

	return Controller.extend("nsntpp.uisapui5ntppqas.controller.Vista_Menu_Principal", {

		varTableURL: "",
		varTableDocument: "",
		varTableT_CEN: "",
		varTableT_CON: "",
		varTableT_CON_DET: "",
		varTableT_CRONOGRAMA: "",
		varTableT_CTR_DET: "",
		varTableT_DOC: "",
		varTableT_EMP: "",
		varTableT_FAC: "",
		varTableT_FAC_DET: "",
		varTableT_FAC_POS: "",
		varTableT_OC: "",
		varTableT_OC_DET: "",
		varTableT_TIP_CAR: "",
		varTableT_USER: "",
		varTableT_USUARIO_EMP: "",
		varTableT_USUARIO_PRO: "",
		varTableT_USUARIO_LOGIN: "",
        token: "",       
        varGlobalContadorIniS: 0,
        varGlobalContadorIniE: 0, 
		onInit: function () {

			this.getView().addStyleClass("sapUiSizeCompact");
			//this.getRouter().getRoute("Vista_Menu_Principal").attachMatched(this._onRouteMatched, this);

			// Llamar modelo
			var oThis = this;
			var oModel = oThis.getView().getModel("myParam");
		},

        //Begin I@MM-01/03/2022-Ticket-2022-581
        /*Función que trae los maestros de la Empresa. RUC EMPRESA – RUC PROVEEDOR*/ 
        llenarTablas: function (tabla, json) {
            this.getView().setBusy(true);
            //var url = "/odatabnv/odata2.svc/";
            var url = "" + this.varTableURL + "/";
            var oModelOData = new sap.ui.model.odata.v2.ODataModel(url, true);
            var oModel = this.getView().getModel("myParam");
            /*oModelOData.read("/" + tabla + "?$format=json", {*/
            $.ajax({
                type: "GET",
                url: this.varTableURL + "/" + tabla + "?$format=json",
                success: function (response) {
                    console.log(response);
                    try {
                        var oModelJSON = new sap.ui.model.json.JSONModel(response.value);
                        var tamTabla = oModelJSON.getData().length;
                        var vector = [];
                        var llave = {};
                        for (var i = 0; i < tamTabla; i++) {
                            llave = {};
                            llave = oModelJSON.getData()[i];
                            llave.selectItem = false;
                            vector.push(llave);
                        }
                        oModel.setProperty("/" + json, vector);
                    } catch (err) {
                        if (tabla === "T_EMPRESA_EMP") {
                            oModel.setProperty("/empresaCombo", []);
                        }
                        oModel.setProperty("/" + json, []);
                    }
                    //this.getView().byId("idTableUser").getBinding("rows").refresh(true);
                    this.getView().setBusy(false);
                }.bind(this),
                error: function (oError) {
                    if (tabla === "T_EMPRESA_EMP") {
                        oModel.setProperty("/empresaCombo", []);
                    }
                    oModel.setProperty("/" + json, []);
                    //this.getView().byId("idTableUser").getBinding("rows").refresh(true);
                    this.getView().setBusy(false);
                    // Mensaje de Alerta de que termino el tiempo de sesión
                    var dialogMensajeSesion = new sap.m.Dialog({
                        draggable: true,
                        resizable: true,
                        contentWidth: "auto",
                        title: "Mensaje de alerta",
                        content: [
                            new sap.m.Label({
                                text: "No se pudo establecer conexión con la base de datos. Por favor, acceder nuevamente o contactarse con el área de TI.",
                                wrapping: true,
                                width: "100%"
                            })
                        ],
                        state: "Warning",
                        type: "Message",
                        endButton: new sap.m.Button({
                            press: function () {
                                //this.getRouter().navTo("Vista_Login");
                                this.getView().setBusy(true);
                                window.location.reload();
                                dialogMensajeSesion.close();
                                this.getView().setBusy(true);
                            }.bind(this),
                            text: "Aceptar"
                        }),
                        afterClose: function () {
                            dialogMensajeSesion.destroy();
                        },
                        verticalScrolling: false
                    });
                    dialogMensajeSesion.open();
                }.bind(this)
            });
        },
        /*Funcion que alberga la opción de TUTORIALES:*/
        onOpenDialog: function () {

            var oList = new List({
                items: [
                    new StandardListItem({
                        title: "Ingreso a Portal de Proveedores",
                        icon: "sap-icon://document", 
                        type: "Active",
                        press: this.f_get_documento_manual_1.bind(this)
                    }),
                    new StandardListItem({
                        title: "Recepción de Facturas de Proveedores",
                        icon: "sap-icon://pdf-attachment", 
                        type: "Active",
                        press: this.f_get_documento_manual_2.bind(this)
                    }),
                    new StandardListItem({
                        title: "Video Instructivo",
                        icon: "sap-icon://video", 
                        type: "Active",
                        /* press: this.onItemPress.bind(this, "#") */
                    })
                ]
            });

            var oDialog = new Dialog({
                title: "Tutoriales",
                content: oList,
                beginButton: new Button({
                    text: "Cerrar",
                    press: function () {
                        oDialog.close();
                    }
                }),
                afterClose: function () {
                    oDialog.destroy();
                }
            });

            oDialog.open();
        },
        /*función que llama la función  para obtener un archivo.*/
        f_get_documento_manual_1: function () {
            //this.f_get_archivo_fm("introduccion-programacion-sap-abap-paso.pdf");
            this.f_get_archivo_fm("Manual-de-usuario-Ingreso-a-nuevo-URL-Portal-de-proveedores.pdf");      
        },
        /*función que llama la función para obtener un archivo.*/
        f_get_documento_manual_2: function () {
            //this.f_get_archivo_fm("introduccion-programacion-sap-abap-paso.pdf");
            this.f_get_archivo_fm("Manual-de-usuario-Recepcion-de-Facturas-de-Proveedores.pdf");  
        },
        /*crea un enlace temporal para descargar un archivo con un nombre especificado y una URI*/
        f_get_archivo_fm: function (p_nombre_archivo) {


            var uri = "/dmsfm/" + p_nombre_archivo;
            var link = document.createElement("a");
            link.download = p_nombre_archivo;
            link.href = uri;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            
            /*
            $.ajax({
                method: "GET",
                url: "/dmsfm/" + p_nombre_archivo,
                //url: "https://rivercon.com/SmartProviderDocs/introduccion-programacion-sap-abap-paso.pdf",
                success: function (response) {

                    console.log('response');
                    console.log(response);
                }.bind(this),
                error: function (oError) {
                    console.log('oError');
                    console.log(oError);
                }.bind(this)
            });
            */

        },
        /*: La función permite abrir una URL específica (sUrl) en una nueva pestaña cuando se activa.*/
        onItemPress: function (sUrl) {
            window.open(sUrl, "_blank");
        },
        /*Esta función abre un diálogo modal (ayudaDialog) y carga una página especificada en un iframe dentro del diálogo. Si el diálogo o el iframe no existen, muestra un mensaje de error en la consola.*/
        f_open_ayuda: function () {
            var oDialog = this.byId("ayudaDialog");

            if (!oDialog) {
                console.error("Dialog no encontrado.");
                return;
            }

            //var sUrl = "https://rivercon-odoo17.odoo.com/es_PE";  // Reemplaza con la URL de tu página externa
            var sUrl = "../botpopup.html";  // Reemplaza con la URL de tu página externa
            var oIframe = oDialog.$().find('iframe')[0];
            
            if (oIframe) {
                oIframe.src = sUrl;
            } else {
                console.error("iframe no encontrado.");
            }
            oDialog.open();
        },
        /*La función cierra el diálogo modal (ayudaDialog) cuando es llamada.*/
        onCloseDialog: function () {
            this.byId("ayudaDialog").close();
        },
        /*Este código busca un material específico en una lista (listMatDetraccion) del modelo. Si encuentra una coincidencia, asigna el valor NUMTP de ese material a oRespuesta, lo muestra en la consola y lo devuelve.*/
        funObtenerIndIndicador: function () {

            var oThis = this;
			var oModel = oThis.getView().getModel("myParam");

            var oRespuesta = "";
            var oMaterial = this.getView().byId("idMaterial").getValue();

            var oDataIndiAdmi = oModel.getProperty("/listMatDetraccion");

            for (var i = 0; i < oDataIndiAdmi.length; i++) {
                if (oDataIndiAdmi[i].DE_NUM_MATERIAL === oMaterial) {
                    oOcion1 = 1;
                    oRespuesta = oDataIndiAdmi[i].NUMTP;
                }
            }

            console.log(oRespuesta);
            return oRespuesta;
        },
        /*Esta función busca un material en listMatDetraccion y, si lo encuentra, usa su código (NUMTP) para buscar un porcentaje correspondiente en codigoDetr. Devuelve el porcentaje encontrado o una cadena vacía si no hay coincidencias.*/
        funObtenerIndPorcentage: function () {

            var oThis = this;
			var oModel = oThis.getView().getModel("myParam");

            var oRespuesta = "";
            var oMaterial = this.getView().byId("idMaterial").getValue();

            var oDataIndiComp = oModel.getProperty("/codigoDetr");
            var oDataIndiAdmi = oModel.getProperty("/listMatDetraccion");

            var oOcion1 = 0;
            var oIndicador = "";
            for (var i = 0; i < oDataIndiAdmi.length; i++) {
                if (oDataIndiAdmi[i].DE_NUM_MATERIAL === oMaterial) {
                    oOcion1 = 1;
                    oIndicador = oDataIndiAdmi[i].NUMTP;
                }
            }
            console.log(oIndicador);

            if (oOcion1 === 1) {
                for (var i = 0; i < oDataIndiComp.length; i++) {
                    if (oDataIndiComp[i].codigo === oIndicador) {
                        oRespuesta = oDataIndiComp[i].porcent;
                    }
                }
            } else {
                oRespuesta = "";
            }

            console.log("Respuesta: " + oRespuesta);
            return oRespuesta;
        },
        /*Esta función busca un material en listMatDetraccion y, si lo encuentra, usa su código (NUMTP) para buscar el monto correspondiente en codigoDetr. Devuelve el monto encontrado o una cadena vacía si no hay coincidencias.*/
        funObtenerIndMonto: function () {

            var oThis = this;
			var oModel = oThis.getView().getModel("myParam");

            var oRespuesta = "";
            var oMaterial = this.getView().byId("idMaterial").getValue();

            var oDataIndiComp = oModel.getProperty("/codigoDetr");
            var oDataIndiAdmi = oModel.getProperty("/listMatDetraccion");

            var oOcion1 = 0;
            var oIndicador = "";
            for (var i = 0; i < oDataIndiAdmi.length; i++) {
                if (oDataIndiAdmi[i].DE_NUM_MATERIAL === oMaterial) {
                    oOcion1 = 1;
                    oIndicador = oDataIndiAdmi[i].NUMTP;
                }
            }
            console.log(oIndicador);

            if (oOcion1 === 1) {
                for (var i = 0; i < oDataIndiComp.length; i++) {
                    if (oDataIndiComp[i].codigo === oIndicador) {
                        oRespuesta = oDataIndiComp[i].monto;
                    }
                }
            } else {
                oRespuesta = "";
            }

            console.log("Respuesta: " + oRespuesta);
            return oRespuesta;
        },
        //End I@MM-01/03/2022-Ticket-2022-581
        /*Esta función obtiene datos de usuario en bloques mediante iteraciones de llamadas GET a un servicio web, almacena los datos en una lista en el modelo y obtiene un token CSRF para su uso posterior.*/
        metObtenerUsuarioPrincipal: function () {

            var oView = this.getView();
            var oModel = oView.getModel("myParam");
            this.oWebServiceURl = oModel.getProperty("/listUrlWeservice/wsClientes");//I@GM-28/10/2021-Ticket-2021-CCC

            var token = {
                "csrfToken": ""
            };

            var oToken = new sap.ui.model.json.JSONModel(token);
            sap.ui.getCore().setModel(oToken, 'oToken');
            var tokenModel = sap.ui.getCore().getModel("oToken").getData();

            console.log("Token2", tokenModel);

            console.log(this.varTableURL);
            console.log(this.varTableT_USER);
            
            var oThis = this;
            var oModel9 = oThis.getView().getModel("myParam");
            this.oGlobalStop10 = "S";
            this.oGlobalIteracion0 = "0";
            oModel9.setProperty("/oListaVectorCabeceraDetalle", []);
            this.oEntrar = "N";
            while (this.oGlobalStop10 === "S") {
                $.ajax({
                    type: "GET",
                    async: false,
                    //url: "cpbl/browse/obtUser",
                    url: this.varTableURL + "/" + this.varTableT_USER + "?$skiptoken=" + this.oGlobalIteracion0 + "&$format=json",
                    headers: {
                        ContentType: 'application/json',
                        Accept: 'application/json',
                        cache: false,
                        'X-CSRF-Token': 'Fetch'
                    },
                    success: function (data, textStatus, request) {

                        var oDataHana = data.value;

                        console.log(oDataHana.length);
                        if (oDataHana.length !== 0) {

                            var oMatriz = oModel9.getProperty("/oListaVectorCabeceraDetalle");
                            var oVector = {};
                            if (oDataHana.length !== 0) {
                                for (var i = 0; i < oDataHana.length; i++) {
                                    oVector = {};
                                    oVector = oDataHana[i];
                                    oMatriz.push(oVector);
                                }
                                oModel9.setProperty("/oListaVectorCabeceraDetalle", oMatriz);
                            } else {
                                oModel9.setProperty("/oListaVectorCabeceraDetalle", []);
                            }
                            console.log(oModel9.getProperty("/oListaVectorCabeceraDetalle"));

                            var oParametro10 = parseInt(this.oGlobalIteracion0, 10);
                            oParametro10 = oParametro10 + 1000;
                            this.oGlobalIteracion0 = oParametro10.toString();
                            console.log(this.oGlobalIteracion0);
                            this.oGlobalStop10 = "S";
                        } else {
                            this.oGlobalStop10 = "N";
                            this.oEntrar = "S";
                        }

                        if (this.oEntrar === "S") {
                            var oVectorCabeceraDetalle = oModel9.getProperty("/oListaVectorCabeceraDetalle");
                            console.log(data);
                            console.log(textStatus);
                            console.log(request);
                            oModel.setProperty("/listTblOdataUsuarioPrincipal", oVectorCabeceraDetalle);

                            console.log(oModel.getProperty("/listTblOdataUsuarioPrincipal"));
                            var oListTblOdataUsuarioPrincipal = oModel.getProperty("/listTblOdataUsuarioPrincipal/0/Resp");
                            console.log(oListTblOdataUsuarioPrincipal);
                            this.oGlobalCodUsusarioPrincipal = oListTblOdataUsuarioPrincipal;
                            oModel.setProperty("/varUsuarioPrincipalPalicativo", this.oGlobalCodUsusarioPrincipal);
                            // this.getView().byId("idUserPrincipal").setText(oListTblOdataUsuarioPrincipal);//D@OH-18/10/2021-
                            //this.crearModeloPerfilUsuario(this.oGlobalCodUsusarioPrincipal);//I@GM-28/10/2021-Ticket-2021-CCC
                            //this.onUsuarioSelect2(oListTblOdataUsuarioPrincipal);//D@GM-28/10/2021-Ticket-2021-CCC




                            //this.funOdataTablaImportarSelectClente();
                            tokenModel["csrfToken"] = request.getResponseHeader('X-CSRF-Token');
                            this.token = tokenModel["csrfToken"];

                            oModel.setProperty("/varUsuarioPrincipalTokken", tokenModel["csrfToken"]);
                            console.log(oModel.getProperty("/varUsuarioPrincipalTokken"));
                            console.log(this.token);
                            //this.metObtenerWebservice(); // I@OH
                        }

                    }.bind(this),
                    error: function (XMLHttpRequest, textStatus, errorThrown) {
                        console.log("Status: " + textStatus);
                        console.log("Error: " + errorThrown);
                        console.log("LLENA USUARIO GLOBAL");
                        //sap.m.URLHelper.redirect("logout.html", false);
                        //window.location.replace('./logout');
                        this.oGlobalStop10 = "N";
                        //INI SOLO DEBUG
                        // this.oGlobalCodUsusarioPrincipal = "oherrera@rivercon.com";
                        // this.getView().byId("idUserPrincipal").setText("oherrera@rivercon.com");
                        // this.onUsuarioSelect2("oherrera@rivercon.com");
                        // oModel.setProperty("/varUsuarioPrincipalPalicativo", this.oGlobalCodUsusarioPrincipal);
                        // this.funOdataTablaImportarSelectClente();
                        //FIN

                    }.bind(this)
                });
            }
        },
        /*Esta función redirige al usuario a la página de cierre de sesión (./logout) para finalizar su sesión actual.*/
		LogOffPress: function () {
            window.location.replace('./logout');
			//sap.m.URLHelper.redirect("logout.html", false);
			//this.getRouter().navTo("Vista_Login");
		},
        onPress_logout: function () { window.location.replace('./logout'); },

		_onRouteMatched: function () {

            var oView = this.getView();
			var oModel = oView.getModel("myParam");
			oView.setModel(oModel);
            this.getView().setBusy(true);

            this.varGlobalContadorIniS = 0;
			this.varGlobalContadorIniE = 0;

            this.getView().byId("idItem1").setVisible(false);
            this.getView().byId("idItem2").setVisible(false);
            this.getView().byId("idItem3").setVisible(false);
            this.getView().byId("idItem4").setVisible(false);
            this.getView().byId("idItem5").setVisible(false);
            this.getView().byId("idItem6").setVisible(false);
            this.getView().byId("idItem7").setVisible(false);
            this.getView().byId("idItem8").setVisible(false);
            this.getView().byId("idItem9").setVisible(false);
            this.metTipoDeFechas();

            var o_ruc_pvr = oModel.getProperty("/usuarioLogin");
            var o_ruc_emp = oModel.getProperty("/usuarioRuc");
            console.log(o_ruc_pvr);
            console.log(o_ruc_emp);

            if (window.g_global_opc_pvr_emp === undefined || window.g_global_opc_pvr_emp === "" || window.g_global_opc_pvr_emp === null) {
                $.ajax({
                    type: "GET",
                    // async: false,
                    url: "cpbl/browse/obtUser",
                    headers: {
                        ContentType: 'application/json',
                        Accept: 'application/json',
                        cache: false,
                        'X-CSRF-Token': 'Fetch'
                    },
                    success: function (data, textStatus, request) {
                        var oView = this.getView();
                        var oModel = oView.getModel("myParam");
                        oView.setModel(oModel);

                        window.g_global_opc_pvr_emp = 1;

                        console.log(data.value);
                        oModel.setProperty("/listTblOdataUsuarioPrincipal", data.value);

                        console.log(oModel.getProperty("/listTblOdataUsuarioPrincipal"));
                        var oListTblOdataUsuarioPrincipal = oModel.getProperty("/listTblOdataUsuarioPrincipal/0/Resp");
                        console.log(oListTblOdataUsuarioPrincipal);


                        var v_token = request.getResponseHeader('X-CSRF-Token');
                        console.log('v_token', v_token);
                        this.token = v_token;


                        // Tablas
                        this.varTableURL = oModel.getProperty("/listTablasOData/clistTablasODataURL");
                        this.varTableDocument = oModel.getProperty("/listTablasOData/clistTablasODataDocument");
                        this.varTableT_CEN = oModel.getProperty("/listTablasOData/clistTablasODataT_CEN");
                        this.varTableT_CON = oModel.getProperty("/listTablasOData/clistTablasODataT_CON");
                        this.varTableT_CON_DET = oModel.getProperty("/listTablasOData/clistTablasODataT_CON_DET");
                        this.varTableT_CRONOGRAMA = oModel.getProperty("/listTablasOData/clistTablasODataT_CRONOGRAMA");
                        this.varTableT_CTR_DET = oModel.getProperty("/listTablasOData/clistTablasODataT_CTR_DET");
                        this.varTableT_DOC = oModel.getProperty("/listTablasOData/clistTablasODataT_DOC");
                        this.varTableT_EMP = oModel.getProperty("/listTablasOData/clistTablasODataT_EMP");
                        this.varTableT_FAC = oModel.getProperty("/listTablasOData/clistTablasODataT_FAC");
                        this.varTableT_FAC_DET = oModel.getProperty("/listTablasOData/clistTablasODataT_FAC_DET");
                        this.varTableT_FAC_POS = oModel.getProperty("/listTablasOData/clistTablasODataT_FAC_POS");
                        this.varTableT_OC = oModel.getProperty("/listTablasOData/clistTablasODataT_OC");
                        this.varTableT_OC_DET = oModel.getProperty("/listTablasOData/clistTablasODataT_OC_DET");
                        this.varTableT_TIP_CAR = oModel.getProperty("/listTablasOData/clistTablasODataT_TIP_CAR");
                        this.varTableT_USER = oModel.getProperty("/listTablasOData/clistTablasODataT_USER");
                        this.varTableT_USUARIO_EMP = oModel.getProperty("/listTablasOData/clistTablasODataT_USUARIO_EMP");
                        this.varTableT_USUARIO_PRO = oModel.getProperty("/listTablasOData/clistTablasODataT_USUARIO_PRO");
                        this.varTableT_USUARIO_LOGIN = oModel.getProperty("/listTablasOData/clistTablasODataT_USUARIO_LOGIN");
                        this.varTableT_MAT_DETRACCION = oModel.getProperty("/listTablasOData/clistTablasODataT_MAT_DETRACCION"); //I@MM-01/03/2022-Ticket-2022-581
                        this.varTableT_SERV_DETRACCION = oModel.getProperty("/listTablasOData/clistTablasODataT_SERV_DETRACCION"); //I@MM-01/03/2022-Ticket-2022-581

                        this.llenarTablas("" + this.varTableT_MAT_DETRACCION + "", "listMatDetraccion"); //I@MM-01/03/2022-Ticket-2022-581
                        this.llenarTablas("" + this.varTableT_SERV_DETRACCION + "", "listServDetraccion"); //I@MM-01/03/2022-Ticket-2022-581

                        if (oModel.getProperty("/listUsuPrincipal/cUsuPrincipal")) {
                            oModel.setProperty("/usuarioLogin", oListTblOdataUsuarioPrincipal);
                            oModel.setProperty("/usuarioLogin3", oListTblOdataUsuarioPrincipal);
                            //this.oGlobalUsuarioAlternativo = oListTblOdataUsuarioPrincipal;
                            oModel.setProperty("/usuarioLoginAlternativo", oListTblOdataUsuarioPrincipal);
                            //this.metObtenerUsuarioPrincipal();
                            oModel.setProperty("/listUsuPrincipal/cUsuPrincipal", false);
                        }

                        
                        var oModel = this.getView().getModel("myParam");

                        console.log(oModel.getProperty("/usuarioLogin"));
                        //this.getItemVisibles();

                        this.getView().byId("idItem1").setVisible(false);
                        this.getView().byId("idItem2").setVisible(false);
                        this.getView().byId("idItem3").setVisible(false);
                        this.getView().byId("idItem4").setVisible(false);
                        this.getView().byId("idItem5").setVisible(false);
                        this.getView().byId("idItem6").setVisible(false);
                        this.getView().byId("idItem7").setVisible(false);
                        this.getView().byId("idItem8").setVisible(false);
                        this.getView().byId("idItem9").setVisible(false);

                        this.getDataRucEmpresa();
                    }.bind(this),
                    error: function (XMLHttpRequest, textStatus, errorThrown) {
                        console.log("Status: " + textStatus);
                        console.log("Error: " + errorThrown);
                        MessageToast.show("Su tiempo de conexión ha caducado, por favor actualice la página");
                        this.getView().setBusy(false);

                    }.bind(this)
                });
            } else {

                var oView = this.getView();
                var oModel = oView.getModel("myParam");
                oView.setModel(oModel);

                var oListTblOdataUsuarioPrincipal = o_ruc_pvr;
                console.log(oListTblOdataUsuarioPrincipal);

                var v_token = request.getResponseHeader('X-CSRF-Token');
                console.log('v_token', v_token);
                this.token = v_token;


                // Tablas
                this.varTableURL = oModel.getProperty("/listTablasOData/clistTablasODataURL");
                this.varTableDocument = oModel.getProperty("/listTablasOData/clistTablasODataDocument");
                this.varTableT_CEN = oModel.getProperty("/listTablasOData/clistTablasODataT_CEN");
                this.varTableT_CON = oModel.getProperty("/listTablasOData/clistTablasODataT_CON");
                this.varTableT_CON_DET = oModel.getProperty("/listTablasOData/clistTablasODataT_CON_DET");
                this.varTableT_CRONOGRAMA = oModel.getProperty("/listTablasOData/clistTablasODataT_CRONOGRAMA");
                this.varTableT_CTR_DET = oModel.getProperty("/listTablasOData/clistTablasODataT_CTR_DET");
                this.varTableT_DOC = oModel.getProperty("/listTablasOData/clistTablasODataT_DOC");
                this.varTableT_EMP = oModel.getProperty("/listTablasOData/clistTablasODataT_EMP");
                this.varTableT_FAC = oModel.getProperty("/listTablasOData/clistTablasODataT_FAC");
                this.varTableT_FAC_DET = oModel.getProperty("/listTablasOData/clistTablasODataT_FAC_DET");
                this.varTableT_FAC_POS = oModel.getProperty("/listTablasOData/clistTablasODataT_FAC_POS");
                this.varTableT_OC = oModel.getProperty("/listTablasOData/clistTablasODataT_OC");
                this.varTableT_OC_DET = oModel.getProperty("/listTablasOData/clistTablasODataT_OC_DET");
                this.varTableT_TIP_CAR = oModel.getProperty("/listTablasOData/clistTablasODataT_TIP_CAR");
                this.varTableT_USER = oModel.getProperty("/listTablasOData/clistTablasODataT_USER");
                this.varTableT_USUARIO_EMP = oModel.getProperty("/listTablasOData/clistTablasODataT_USUARIO_EMP");
                this.varTableT_USUARIO_PRO = oModel.getProperty("/listTablasOData/clistTablasODataT_USUARIO_PRO");
                this.varTableT_USUARIO_LOGIN = oModel.getProperty("/listTablasOData/clistTablasODataT_USUARIO_LOGIN");
                this.varTableT_MAT_DETRACCION = oModel.getProperty("/listTablasOData/clistTablasODataT_MAT_DETRACCION"); //I@MM-01/03/2022-Ticket-2022-581
                this.varTableT_SERV_DETRACCION = oModel.getProperty("/listTablasOData/clistTablasODataT_SERV_DETRACCION"); //I@MM-01/03/2022-Ticket-2022-581

                this.llenarTablas("" + this.varTableT_MAT_DETRACCION + "", "listMatDetraccion"); //I@MM-01/03/2022-Ticket-2022-581
                this.llenarTablas("" + this.varTableT_SERV_DETRACCION + "", "listServDetraccion"); //I@MM-01/03/2022-Ticket-2022-581

                if (oModel.getProperty("/listUsuPrincipal/cUsuPrincipal")) {
                    oModel.setProperty("/usuarioLogin", oListTblOdataUsuarioPrincipal);
                    oModel.setProperty("/usuarioLogin3", oListTblOdataUsuarioPrincipal);
                    //this.oGlobalUsuarioAlternativo = oListTblOdataUsuarioPrincipal;
                    oModel.setProperty("/usuarioLoginAlternativo", oListTblOdataUsuarioPrincipal);
                    //this.metObtenerUsuarioPrincipal();
                    oModel.setProperty("/listUsuPrincipal/cUsuPrincipal", false);
                }


                var oModel = this.getView().getModel("myParam");

                console.log(oModel.getProperty("/usuarioLogin"));
                //this.getItemVisibles();

                this.getView().byId("idItem1").setVisible(false);
                this.getView().byId("idItem2").setVisible(false);
                this.getView().byId("idItem3").setVisible(false);
                this.getView().byId("idItem4").setVisible(false);
                this.getView().byId("idItem5").setVisible(false);
                this.getView().byId("idItem6").setVisible(false);
                this.getView().byId("idItem7").setVisible(false);
                this.getView().byId("idItem8").setVisible(false);
                this.getView().byId("idItem9").setVisible(false);

                this.getDataRucEmpresa2(o_ruc_emp);
            }
            //$("#splash-screen").remove();
            //this.showmessagepopover();
		},
        /*Esta función verifica si el RUC del usuario está definido. Si lo está, busca la descripción correspondiente en la lista de proveedores y la almacena en el modelo. Luego, llama a otra función para actualizar la visibilidad de elementos en la vista.*/
        met_ruc_proveedor_seleccionado: function () {

			var oModel = this.getView().getModel("myParam");
			var usuarioRucProv = oModel.getProperty("/usuarioLogin");
			if (usuarioRucProv !== null && usuarioRucProv !== undefined) {
				oModel.setProperty("/usuarioLogin", usuarioRucProv);

				var varListaRucDes = oModel.getProperty("/listaProveedoresRUC");
				for (var i = 0; i < varListaRucDes.length; i++) {
					if (varListaRucDes[i].codigo === usuarioRucProv) {
						var varDescripcionDelRuc = varListaRucDes[i].descripcion;
					}
				}
				oModel.setProperty("/usuarioLoginDescripcionRuc", varDescripcionDelRuc);

			} else {
				usuarioRucProv = "";
				oModel.setProperty("/usuarioLogin", usuarioRucProv);
			}
			this.getItemVisibles();
		},
        /*Esta función muestra un diálogo de tipo mensaje con un icono, título, imagen, y un botón para cerrar. La imagen ocupa el 100% del espacio en el diálogo, que se destruye al cerrarse.*/
        showmessagepopover:function(){
            var dialog = new sap.m.Dialog({
				icon: "sap-icon://expense-report",
				title: "Noticia",
				type: "Message",
				state: "Information",
				content: [
					new sap.ui.layout.VerticalLayout({
						width: "100%",
						content: [							
                            new sap.m.Image({
                                src: "../img/avisologo2.png",
                                width: "100%"
                            })									
						]
					})
				],
				beginButton: new sap.m.Button({
					text: "Cerrar",
					icon: "sap-icon://decline",
					press: function () {
						dialog.close();
					}
				}),
				afterClose: function () {
					dialog.destroy();
				}
			});

			dialog.open();
        },
        /*Esta función toma los datos de un registro de oVectorJSON, los asigna a un objeto llave, y luego envía estos datos mediante una solicitud POST a un servicio OData para su inserción. Si la solicitud tiene éxito, imprime "OK"; si falla, imprime "ERROR".*/
        funInsertarRegistro1: function () {

            var llave = {};
            /*llave.AUTORIZACION = "ESTAN";
            llave.EMAIL = "customer.support@ingredion.com";
            llave.ESTADO = "a";
            llave.ESTADOG = "O";
            llave.LIFNR = "0010010757";
            llave.MONTO_MAXIMO = "";
            llave.NOM_USUARIO = "INGREDION PERU SA";
            llave.SEC_1 = "x";
            llave.SEC_2 = "x";
            llave.SEC_3 = "";
            llave.SEC_4 = "";
            llave.SEC_5 = "";
            llave.SEC_6 = "x";
            llave.SEC_7 = "x";
            llave.SEC_8 = "";
            llave.TIPO_CARGA = "";
            llave.TOLERANCIA = "not";
            llave.US_CONTRASENA = "s86798129812g";
            llave.US_CONTRASENA2 = "";
            llave.US_USUARIO = "20100068649";*/

            var oVectorJSON = [{
                "ALMACEN": "",
                "CENTROS": "",
                "CENTROV": "",
                "COMPRADORS": "",
                "COMPRADORV": "",
                "DE_ANO": "2022",
                "DE_CANTIDAD": " 1.000",
                "DE_CANTIDAD_A_FACTURAR": "",
                "DE_COD_EMPRESA": "",
                "DE_CONDICION": "",
                "DE_DESCRIPCION": "MANT./REPAR. MAQUINARIA (PROPIO)",
                "DE_DIRECCION": "",
                "DE_DOC_MATERIAL": "",
                "DE_ESTADO": "APROBADO",
                "DE_FACTURA": "",
                "DE_FEC_ACEPTACION": "2022-05-06",
                "DE_FEC_CONTABILIZACION": "2022-05-06",
                "DE_FEC_REGISTRO": "2022-05-06",
                "DE_FLAC": "",
                "DE_GUIA_REMISION": "",
                "DE_HOJA_ENTRADA": "1000065720",
                "DE_IGV": "",
                "DE_LIBERADO": "",
                "DE_MONEDA": "PEN",
                "DE_NUMERO_ORDEN": "4200048147",
                "DE_NUM_ACEPTACION": "",
                "DE_NUM_ARTICULO": "",
                "DE_NUM_DOC_SAP": "",
                "DE_NUM_FACTURA": "",
                "DE_NUM_MATERIAL": "",
                "DE_NUM_SERVICIO": "000000000001000082",
                "DE_PEDIDO": "",
                "DE_POSICION": "10",
                "DE_POS_DOC_MATERIAL": "0001",
                "DE_PRECIO": "30",
                "DE_SITUACION1": "Entregado",
                "DE_SITUACION2": "",
                "DE_SUBTOTAL": "",
                "DE_TIPO": "H",
                "DE_TOTAL": "200.00",
                "DE_UND_MEDIDA": "UN",
                "DOC_PROVEEDOR": "",
                "EM_RUC": "20221084684",
                "LOTE": "",
                "NON_CENTRO": "",
                "NOTA_RECEPCION": "",
                "NROSOLICITU": "",
                "NRO_CONTRATO": "",
                "RECEPTOR": "",
                "REFERENCIA": "",
                "SOLICITUDS": "",
                "UBICACION": "",
                "USUARIO": "",
                "US_RUC": "20601842158"
            }]

            for (var i = 0; i < oVectorJSON.length; i++) {
                llave = {};
                llave.ALMACEN = oVectorJSON[i].ALMACEN;
                llave.CENTROS = oVectorJSON[i].CENTROS;
                llave.CENTROV = oVectorJSON[i].CENTROV;
                llave.COMPRADORS = oVectorJSON[i].COMPRADORS;
                llave.COMPRADORV = oVectorJSON[i].COMPRADORV;
                llave.DE_ANO = oVectorJSON[i].DE_ANO;
                llave.DE_CANTIDAD = oVectorJSON[i].DE_CANTIDAD;
                llave.DE_CANTIDAD_A_FACTURAR = oVectorJSON[i].DE_CANTIDAD_A_FACTURAR;
                llave.DE_COD_EMPRESA = oVectorJSON[i].DE_COD_EMPRESA;
                llave.DE_CONDICION = oVectorJSON[i].DE_CONDICION;
                llave.DE_DESCRIPCION = oVectorJSON[i].DE_DESCRIPCION;
                llave.DE_DIRECCION = oVectorJSON[i].DE_DIRECCION;
                llave.DE_DOC_MATERIAL = oVectorJSON[i].DE_DOC_MATERIAL;
                llave.DE_ESTADO = oVectorJSON[i].DE_ESTADO;
                llave.DE_FACTURA = oVectorJSON[i].DE_FACTURA;
                llave.DE_FEC_ACEPTACION = oVectorJSON[i].DE_FEC_ACEPTACION;
                llave.DE_FEC_CONTABILIZACION = oVectorJSON[i].DE_FEC_CONTABILIZACION;
                llave.DE_FEC_REGISTRO = oVectorJSON[i].DE_FEC_REGISTRO;
                llave.DE_FLAC = oVectorJSON[i].DE_FLAC;
                llave.DE_GUIA_REMISION = oVectorJSON[i].DE_GUIA_REMISION;
                llave.DE_HOJA_ENTRADA = oVectorJSON[i].DE_HOJA_ENTRADA;
                llave.DE_IGV = oVectorJSON[i].DE_IGV;
                llave.DE_LIBERADO = oVectorJSON[i].DE_LIBERADO;
                llave.DE_MONEDA = oVectorJSON[i].DE_MONEDA;
                llave.DE_NUMERO_ORDEN = oVectorJSON[i].DE_NUMERO_ORDEN;
                llave.DE_NUM_ACEPTACION = oVectorJSON[i].DE_NUM_ACEPTACION;
                llave.DE_NUM_ARTICULO = oVectorJSON[i].DE_NUM_ARTICULO;
                llave.DE_NUM_DOC_SAP = oVectorJSON[i].DE_NUM_DOC_SAP;
                llave.DE_NUM_FACTURA = oVectorJSON[i].DE_NUM_FACTURA;
                llave.DE_NUM_MATERIAL = oVectorJSON[i].DE_NUM_MATERIAL;
                llave.DE_NUM_SERVICIO = oVectorJSON[i].DE_NUM_SERVICIO;
                llave.DE_PEDIDO = oVectorJSON[i].DE_PEDIDO;
                llave.DE_POSICION = oVectorJSON[i].DE_POSICION;
                llave.DE_POS_DOC_MATERIAL = oVectorJSON[i].DE_POS_DOC_MATERIAL;
                llave.DE_PRECIO = oVectorJSON[i].DE_PRECIO;
                llave.DE_SITUACION1 = oVectorJSON[i].DE_SITUACION1;
                llave.DE_SITUACION2 = oVectorJSON[i].DE_SITUACION2;
                llave.DE_SUBTOTAL = oVectorJSON[i].DE_SUBTOTAL;
                llave.DE_TIPO = oVectorJSON[i].DE_TIPO;
                llave.DE_TOTAL = oVectorJSON[i].DE_TOTAL;
                llave.DE_UND_MEDIDA = oVectorJSON[i].DE_UND_MEDIDA;
                llave.DOC_PROVEEDOR = oVectorJSON[i].DOC_PROVEEDOR;
                llave.EM_RUC = oVectorJSON[i].EM_RUC;
                llave.LOTE = oVectorJSON[i].LOTE;
                llave.NON_CENTRO = oVectorJSON[i].NON_CENTRO;
                llave.NOTA_RECEPCION = oVectorJSON[i].NOTA_RECEPCION;
                llave.NROSOLICITU = oVectorJSON[i].NROSOLICITU;
                llave.NRO_CONTRATO = oVectorJSON[i].NRO_CONTRATO;
                llave.RECEPTOR = oVectorJSON[i].RECEPTOR;
                llave.REFERENCIA = oVectorJSON[i].REFERENCIA;
                llave.SOLICITUDS = oVectorJSON[i].SOLICITUDS;
                llave.UBICACION = oVectorJSON[i].UBICACION;
                llave.USUARIO = oVectorJSON[i].USUARIO;
                llave.US_RUC = oVectorJSON[i].US_RUC;
                console.log(llave);

                var url = "" + this.varTableURL + "/";
                var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);

                var oVectorJSON2 = JSON.stringify(llave);
                var oHeaders = { 'X-CSRF-Token': this.token };
                $.ajax(this.varTableURL + "/" + this.varTableT_OC_DET, {
                    headers: oHeaders,
                    data: oVectorJSON2,
                    type: "POST",
                    contentType: "application/json",
                    dataType: "json",
                    async: false,
                    success: function (data) {
                        console.log("OK");
                    }.bind(this),
                    error: function (data) {
                        console.log("ERROR");
                    }.bind(this)
                });
            }
        },
        /*Esta función prepara un conjunto de datos de usuario (llave), lo convierte a JSON y lo envía a un servicio OData mediante una solicitud POST. Muestra "OK" en caso de éxito o "ERROR" si la solicitud falla.*/
        funInsertarRegistro2: function () {

            var llave = {};
            llave.AUTORIZACION = "ESTAN";
            llave.EMAIL = "ventas@ertiza.com";
            llave.ESTADO = "a";
            llave.ESTADOG = "O";
            llave.LIFNR = "90000164";
            llave.MONTO_MAXIMO = "";
            llave.NOM_USUARIO = "ERTIZA SISTEMAS DE PESAJE";
            llave.SEC_1 = "x";
            llave.SEC_2 = "x";
            llave.SEC_3 = "";
            llave.SEC_4 = "";
            llave.SEC_5 = "";
            llave.SEC_6 = "x";
            llave.SEC_7 = "x";
            llave.SEC_8 = "";
            llave.TIPO_CARGA = "";
            llave.TOLERANCIA = "not";
            llave.US_CONTRASENA = "bba970ed264e55dc313cad301aa0e";
            llave.US_CONTRASENA2 = "lwSefixDJ246";
            llave.US_USUARIO = "20601842158";													

            var url = "" + this.varTableURL + "/";
            var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);

            var oVectorJSON = JSON.stringify(llave);	
            var oHeaders = { 'X-CSRF-Token': this.token };
            $.ajax(this.varTableURL + "/" + this.varTableT_USER, {
                headers: oHeaders,
                data: oVectorJSON,
                type: "POST",
                contentType: "application/json",
                dataType: "json",
                success: function (data) {
                    console.log("OK");
                }.bind(this),
                error: function (data) {
                    console.log("ERROR");
                }.bind(this)
            });
        },
        /*    Esta función toma datos de un pedido en el objeto llave, los convierte a JSON y los envía mediante una solicitud POST a un servicio OData para registrar la información. Si la solicitud tiene éxito, imprime "OK"; si falla, imprime "ERROR".*/  
        funInsertarRegistro3: function () {

            var llave = {};
            /*llave.AUTORIZACION = "ESTAN";
            llave.EMAIL = "customer.support@ingredion.com";
            llave.ESTADO = "a";
            llave.ESTADOG = "O";
            llave.LIFNR = "0010010757";
            llave.MONTO_MAXIMO = "";
            llave.NOM_USUARIO = "INGREDION PERU SA";
            llave.SEC_1 = "x";
            llave.SEC_2 = "x";
            llave.SEC_3 = "";
            llave.SEC_4 = "";
            llave.SEC_5 = "";
            llave.SEC_6 = "x";
            llave.SEC_7 = "x";
            llave.SEC_8 = "";
            llave.TIPO_CARGA = "";
            llave.TOLERANCIA = "not";
            llave.US_CONTRASENA = "s86798129812g";
            llave.US_CONTRASENA2 = "";
            llave.US_USUARIO = "20100068649";*/

            llave.ALMACEN = "";
            llave.CENTROS = "";
            llave.CENTROV = "";
            llave.COMPRADORS = "";
            llave.COMPRADORV = "";
            llave.DE_ANO = "2022";
            llave.DE_CANTIDAD = " 1.000";
            llave.DE_CANTIDAD_A_FACTURAR = "";
            llave.DE_COD_EMPRESA = "";
            llave.DE_CONDICION = "";
            llave.DE_DESCRIPCION = "FLETE AVES VIVAS";
            llave.DE_DIRECCION = "";
            llave.DE_DOC_MATERIAL = "";
            llave.DE_ESTADO = "APROBADO";
            llave.DE_FACTURA = "";
            llave.DE_FEC_ACEPTACION = "2022-03-04";
            llave.DE_FEC_CONTABILIZACION = "2022-03-04";
            llave.DE_FEC_REGISTRO = "2022-03-04";
            llave.DE_FLAC = "";
            llave.DE_GUIA_REMISION = "";
            llave.DE_HOJA_ENTRADA = "1000059910";
            llave.DE_IGV = "";
            llave.DE_LIBERADO = "";
            llave.DE_MONEDA = "PEN";
            llave.DE_NUMERO_ORDEN = "4200043307";
            llave.DE_NUM_ACEPTACION = "";
            llave.DE_NUM_ARTICULO = "";
            llave.DE_NUM_DOC_SAP = "";
            llave.DE_NUM_FACTURA = "";
            llave.DE_NUM_MATERIAL = "";
            llave.DE_NUM_SERVICIO = "000000000001000052";
            llave.DE_PEDIDO = "";
            llave.DE_POSICION = "40";
            llave.DE_POS_DOC_MATERIAL = "0001";
            llave.DE_PRECIO = "30";
            llave.DE_SITUACION1 = "Entregado";
            llave.DE_SITUACION2 = "";
            llave.DE_SUBTOTAL = "";
            llave.DE_TIPO = "H";
            llave.DE_TOTAL = "2,376.00";
            llave.DE_UND_MEDIDA = "UN";
            llave.DOC_PROVEEDOR = "";
            llave.EM_RUC = "20221084684";
            llave.LOTE = "";
            llave.NON_CENTRO = "";
            llave.NOTA_RECEPCION = "";
            llave.NROSOLICITU = "";
            llave.NRO_CONTRATO = "";
            llave.RECEPTOR = "";
            llave.REFERENCIA = "";
            llave.SOLICITUDS = "";
            llave.UBICACION = "";
            llave.USUARIO = "";
            llave.US_RUC = "10157305102";													

            var url = "" + this.varTableURL + "/";
            var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);

            var oVectorJSON = JSON.stringify(llave);	
            var oHeaders = { 'X-CSRF-Token': this.token };
            $.ajax(this.varTableURL + "/" + this.varTableT_OC_DET, {
                headers: oHeaders,
                data: oVectorJSON,
                type: "POST",
                contentType: "application/json",
                dataType: "json",
                success: function (data) {
                    console.log("OK");
                }.bind(this),
                error: function (data) {
                    console.log("ERROR");
                }.bind(this)
            });
        },
        /*Esta función toma datos de un pedido en el objeto llave, los convierte a JSON y los envía mediante una solicitud POST a un servicio OData para registrar la información. Si la solicitud tiene éxito, imprime "OK"; si falla, imprime "ERROR".*/
        funInsertarRegistro4: function () {

            var llave = {};
            /*llave.AUTORIZACION = "ESTAN";
            llave.EMAIL = "customer.support@ingredion.com";
            llave.ESTADO = "a";
            llave.ESTADOG = "O";
            llave.LIFNR = "0010010757";
            llave.MONTO_MAXIMO = "";
            llave.NOM_USUARIO = "INGREDION PERU SA";
            llave.SEC_1 = "x";
            llave.SEC_2 = "x";
            llave.SEC_3 = "";
            llave.SEC_4 = "";
            llave.SEC_5 = "";
            llave.SEC_6 = "x";
            llave.SEC_7 = "x";
            llave.SEC_8 = "";
            llave.TIPO_CARGA = "";
            llave.TOLERANCIA = "not";
            llave.US_CONTRASENA = "s86798129812g";
            llave.US_CONTRASENA2 = "";
            llave.US_USUARIO = "20100068649";*/

            llave.ALMACEN = "";
            llave.CENTROS = "";
            llave.CENTROV = "";
            llave.COMPRADORS = "";
            llave.COMPRADORV = "";
            llave.DE_ANO = "2022";
            llave.DE_CANTIDAD = " 1.000";
            llave.DE_CANTIDAD_A_FACTURAR = "";
            llave.DE_COD_EMPRESA = "";
            llave.DE_CONDICION = "";
            llave.DE_DESCRIPCION = "APOYO EN PROCESOS PRODUCTIVOS";
            llave.DE_DIRECCION = "";
            llave.DE_DOC_MATERIAL = "";
            llave.DE_ESTADO = "APROBADO";
            llave.DE_FACTURA = "";
            llave.DE_FEC_ACEPTACION = "2022-03-04";
            llave.DE_FEC_CONTABILIZACION = "2022-03-04";
            llave.DE_FEC_REGISTRO = "2022-03-04";
            llave.DE_FLAC = "";
            llave.DE_GUIA_REMISION = "";
            llave.DE_HOJA_ENTRADA = "1000059914";
            llave.DE_IGV = "";
            llave.DE_LIBERADO = "";
            llave.DE_MONEDA = "PEN";
            llave.DE_NUMERO_ORDEN = "4200043307";
            llave.DE_NUM_ACEPTACION = "";
            llave.DE_NUM_ARTICULO = "";
            llave.DE_NUM_DOC_SAP = "";
            llave.DE_NUM_FACTURA = "";
            llave.DE_NUM_MATERIAL = "";
            llave.DE_NUM_SERVICIO = "000000000001000144";
            llave.DE_PEDIDO = "";
            llave.DE_POSICION = "10";
            llave.DE_POS_DOC_MATERIAL = "0001";
            llave.DE_PRECIO = "30";
            llave.DE_SITUACION1 = "Entregado";
            llave.DE_SITUACION2 = "";
            llave.DE_SUBTOTAL = "";
            llave.DE_TIPO = "H";
            llave.DE_TOTAL = "492.00";
            llave.DE_UND_MEDIDA = "UN";
            llave.DOC_PROVEEDOR = "";
            llave.EM_RUC = "20221084684";
            llave.LOTE = "";
            llave.NON_CENTRO = "";
            llave.NOTA_RECEPCION = "";
            llave.NROSOLICITU = "";
            llave.NRO_CONTRATO = "";
            llave.RECEPTOR = "";
            llave.REFERENCIA = "";
            llave.SOLICITUDS = "";
            llave.UBICACION = "";
            llave.USUARIO = "";
            llave.US_RUC = "10157305102";													

            var url = "" + this.varTableURL + "/";
            var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);

            var oVectorJSON = JSON.stringify(llave);	
            var oHeaders = { 'X-CSRF-Token': this.token };
            $.ajax(this.varTableURL + "/" + this.varTableT_OC_DET, {
                headers: oHeaders,
                data: oVectorJSON,
                type: "POST",
                contentType: "application/json",
                dataType: "json",
                success: function (data) {
                    console.log("OK");
                }.bind(this),
                error: function (data) {
                    console.log("ERROR");
                }.bind(this)
            });
        },

		onAfterRendering: function (oEvent) {

            var oView = this.getView();
			var oModel = oView.getModel("myParam");
			oView.setModel(oModel);
            this.getView().setBusy(true);

            this.varGlobalContadorIniS = 0;
			this.varGlobalContadorIniE = 0;

            this.getView().byId("idItem1").setVisible(false);
            this.getView().byId("idItem2").setVisible(false);
            this.getView().byId("idItem3").setVisible(false);
            this.getView().byId("idItem4").setVisible(false);
            this.getView().byId("idItem5").setVisible(false);
            this.getView().byId("idItem6").setVisible(false);
            this.getView().byId("idItem7").setVisible(false);
            this.getView().byId("idItem8").setVisible(false);
            this.getView().byId("idItem9").setVisible(false);
            this.metTipoDeFechas();

            var o_ruc_pvr = oModel.getProperty("/usuarioLogin"); /* QUITAR PARA CLIENTE PRUEBA */
            /* var o_ruc_pvr = "99999999999"; */ /* QUITAR PARA CLIENTE PRUEBA */
            var o_ruc_emp = oModel.getProperty("/usuarioRuc");
            console.log(o_ruc_pvr);
            console.log(o_ruc_emp);

            if (window.g_global_opc_pvr_emp === undefined || window.g_global_opc_pvr_emp === "" || window.g_global_opc_pvr_emp === null) {
                $.ajax({
                    type: "GET",
                    // async: false,
                    url: "cpbl/browse/obtUser",
                    headers: {
                        ContentType: 'application/json',
                        Accept: 'application/json',
                        cache: false,
                        'X-CSRF-Token': 'Fetch'
                    },
                    success: function (data, textStatus, request) {
                        var oView = this.getView();
                        var oModel = oView.getModel("myParam");
                        oView.setModel(oModel);

                        window.g_global_opc_pvr_emp = 1;

                        console.log(data.value);
                        oModel.setProperty("/listTblOdataUsuarioPrincipal", data.value);

                        console.log(oModel.getProperty("/listTblOdataUsuarioPrincipal"));
                        var oListTblOdataUsuarioPrincipal = oModel.getProperty("/listTblOdataUsuarioPrincipal/0/Resp"); /* QUITAR PARA CLIENTE PRUEBA */
                        /* var oListTblOdataUsuarioPrincipal = "99999999999"; */ /* QUITAR PARA CLIENTE PRUEBA */
                        console.log(oListTblOdataUsuarioPrincipal);


                        var v_token = request.getResponseHeader('X-CSRF-Token');
                        console.log('v_token', v_token);
                        this.token = v_token;


                        // Tablas
                        this.varTableURL = oModel.getProperty("/listTablasOData/clistTablasODataURL");
                        this.varTableDocument = oModel.getProperty("/listTablasOData/clistTablasODataDocument");
                        this.varTableT_CEN = oModel.getProperty("/listTablasOData/clistTablasODataT_CEN");
                        this.varTableT_CON = oModel.getProperty("/listTablasOData/clistTablasODataT_CON");
                        this.varTableT_CON_DET = oModel.getProperty("/listTablasOData/clistTablasODataT_CON_DET");
                        this.varTableT_CRONOGRAMA = oModel.getProperty("/listTablasOData/clistTablasODataT_CRONOGRAMA");
                        this.varTableT_CTR_DET = oModel.getProperty("/listTablasOData/clistTablasODataT_CTR_DET");
                        this.varTableT_DOC = oModel.getProperty("/listTablasOData/clistTablasODataT_DOC");
                        this.varTableT_EMP = oModel.getProperty("/listTablasOData/clistTablasODataT_EMP");
                        this.varTableT_FAC = oModel.getProperty("/listTablasOData/clistTablasODataT_FAC");
                        this.varTableT_FAC_DET = oModel.getProperty("/listTablasOData/clistTablasODataT_FAC_DET");
                        this.varTableT_FAC_POS = oModel.getProperty("/listTablasOData/clistTablasODataT_FAC_POS");
                        this.varTableT_OC = oModel.getProperty("/listTablasOData/clistTablasODataT_OC");
                        this.varTableT_OC_DET = oModel.getProperty("/listTablasOData/clistTablasODataT_OC_DET");
                        this.varTableT_TIP_CAR = oModel.getProperty("/listTablasOData/clistTablasODataT_TIP_CAR");
                        this.varTableT_USER = oModel.getProperty("/listTablasOData/clistTablasODataT_USER");
                        this.varTableT_USUARIO_EMP = oModel.getProperty("/listTablasOData/clistTablasODataT_USUARIO_EMP");
                        this.varTableT_USUARIO_PRO = oModel.getProperty("/listTablasOData/clistTablasODataT_USUARIO_PRO");
                        this.varTableT_USUARIO_LOGIN = oModel.getProperty("/listTablasOData/clistTablasODataT_USUARIO_LOGIN");
                        this.varTableT_MAT_DETRACCION = oModel.getProperty("/listTablasOData/clistTablasODataT_MAT_DETRACCION"); //I@MM-01/03/2022-Ticket-2022-581
                        this.varTableT_SERV_DETRACCION = oModel.getProperty("/listTablasOData/clistTablasODataT_SERV_DETRACCION"); //I@MM-01/03/2022-Ticket-2022-581

                        this.llenarTablas("" + this.varTableT_MAT_DETRACCION + "", "listMatDetraccion"); //I@MM-01/03/2022-Ticket-2022-581
                        this.llenarTablas("" + this.varTableT_SERV_DETRACCION + "", "listServDetraccion"); //I@MM-01/03/2022-Ticket-2022-581

                        if (oModel.getProperty("/listUsuPrincipal/cUsuPrincipal")) {
                            oModel.setProperty("/usuarioLogin", oListTblOdataUsuarioPrincipal);
                            oModel.setProperty("/usuarioLogin3", oListTblOdataUsuarioPrincipal);
                            //this.oGlobalUsuarioAlternativo = oListTblOdataUsuarioPrincipal;
                            oModel.setProperty("/usuarioLoginAlternativo", oListTblOdataUsuarioPrincipal);
                            //this.metObtenerUsuarioPrincipal();
                            oModel.setProperty("/listUsuPrincipal/cUsuPrincipal", false);
                        }

                        
                        var oModel = this.getView().getModel("myParam");

                        console.log(oModel.getProperty("/usuarioLogin"));
                        //this.getItemVisibles();

                        this.getView().byId("idItem1").setVisible(false);
                        this.getView().byId("idItem2").setVisible(false);
                        this.getView().byId("idItem3").setVisible(false);
                        this.getView().byId("idItem4").setVisible(false);
                        this.getView().byId("idItem5").setVisible(false);
                        this.getView().byId("idItem6").setVisible(false);
                        this.getView().byId("idItem7").setVisible(false);
                        this.getView().byId("idItem8").setVisible(false);
                        this.getView().byId("idItem9").setVisible(false);

                        this.getDataRucEmpresa();
                    }.bind(this),
                    error: function (XMLHttpRequest, textStatus, errorThrown) {
                        console.log("Status: " + textStatus);
                        console.log("Error: " + errorThrown);
                        MessageToast.show("Su tiempo de conexión ha caducado, por favor actualice la página");
                        this.getView().setBusy(false);

                    }.bind(this)
                });
            } else {

                var oView = this.getView();
                var oModel = oView.getModel("myParam");
                oView.setModel(oModel);

                var oListTblOdataUsuarioPrincipal = o_ruc_pvr;
                console.log(oListTblOdataUsuarioPrincipal);

                // Tablas
                this.varTableURL = oModel.getProperty("/listTablasOData/clistTablasODataURL");
                this.varTableDocument = oModel.getProperty("/listTablasOData/clistTablasODataDocument");
                this.varTableT_CEN = oModel.getProperty("/listTablasOData/clistTablasODataT_CEN");
                this.varTableT_CON = oModel.getProperty("/listTablasOData/clistTablasODataT_CON");
                this.varTableT_CON_DET = oModel.getProperty("/listTablasOData/clistTablasODataT_CON_DET");
                this.varTableT_CRONOGRAMA = oModel.getProperty("/listTablasOData/clistTablasODataT_CRONOGRAMA");
                this.varTableT_CTR_DET = oModel.getProperty("/listTablasOData/clistTablasODataT_CTR_DET");
                this.varTableT_DOC = oModel.getProperty("/listTablasOData/clistTablasODataT_DOC");
                this.varTableT_EMP = oModel.getProperty("/listTablasOData/clistTablasODataT_EMP");
                this.varTableT_FAC = oModel.getProperty("/listTablasOData/clistTablasODataT_FAC");
                this.varTableT_FAC_DET = oModel.getProperty("/listTablasOData/clistTablasODataT_FAC_DET");
                this.varTableT_FAC_POS = oModel.getProperty("/listTablasOData/clistTablasODataT_FAC_POS");
                this.varTableT_OC = oModel.getProperty("/listTablasOData/clistTablasODataT_OC");
                this.varTableT_OC_DET = oModel.getProperty("/listTablasOData/clistTablasODataT_OC_DET");
                this.varTableT_TIP_CAR = oModel.getProperty("/listTablasOData/clistTablasODataT_TIP_CAR");
                this.varTableT_USER = oModel.getProperty("/listTablasOData/clistTablasODataT_USER");
                this.varTableT_USUARIO_EMP = oModel.getProperty("/listTablasOData/clistTablasODataT_USUARIO_EMP");
                this.varTableT_USUARIO_PRO = oModel.getProperty("/listTablasOData/clistTablasODataT_USUARIO_PRO");
                this.varTableT_USUARIO_LOGIN = oModel.getProperty("/listTablasOData/clistTablasODataT_USUARIO_LOGIN");
                this.varTableT_MAT_DETRACCION = oModel.getProperty("/listTablasOData/clistTablasODataT_MAT_DETRACCION"); //I@MM-01/03/2022-Ticket-2022-581
                this.varTableT_SERV_DETRACCION = oModel.getProperty("/listTablasOData/clistTablasODataT_SERV_DETRACCION"); //I@MM-01/03/2022-Ticket-2022-581

                this.llenarTablas("" + this.varTableT_MAT_DETRACCION + "", "listMatDetraccion"); //I@MM-01/03/2022-Ticket-2022-581
                this.llenarTablas("" + this.varTableT_SERV_DETRACCION + "", "listServDetraccion"); //I@MM-01/03/2022-Ticket-2022-581

                if (oModel.getProperty("/listUsuPrincipal/cUsuPrincipal")) {
                    oModel.setProperty("/usuarioLogin", oListTblOdataUsuarioPrincipal);
                    oModel.setProperty("/usuarioLogin3", oListTblOdataUsuarioPrincipal);
                    //this.oGlobalUsuarioAlternativo = oListTblOdataUsuarioPrincipal;
                    oModel.setProperty("/usuarioLoginAlternativo", oListTblOdataUsuarioPrincipal);
                    //this.metObtenerUsuarioPrincipal();
                    oModel.setProperty("/listUsuPrincipal/cUsuPrincipal", false);
                }


                var oModel = this.getView().getModel("myParam");

                console.log(oModel.getProperty("/usuarioLogin"));
                //this.getItemVisibles();

                this.getView().byId("idItem1").setVisible(false);
                this.getView().byId("idItem2").setVisible(false);
                this.getView().byId("idItem3").setVisible(false);
                this.getView().byId("idItem4").setVisible(false);
                this.getView().byId("idItem5").setVisible(false);
                this.getView().byId("idItem6").setVisible(false);
                this.getView().byId("idItem7").setVisible(false);
                this.getView().byId("idItem8").setVisible(false);
                this.getView().byId("idItem9").setVisible(false);

                this.getDataRucEmpresa2(o_ruc_emp);
            }

			/* var oView = this.getView();
			var oModel = oView.getModel("myParam");
			oView.setModel(oModel);
            this.getView().setBusy(true);

            this.varGlobalContadorIniS = 0;
			this.varGlobalContadorIniE = 0;

            this.getView().byId("idItem1").setVisible(false);
            this.getView().byId("idItem2").setVisible(false);
            this.getView().byId("idItem3").setVisible(false);
            this.getView().byId("idItem4").setVisible(false);
            this.getView().byId("idItem5").setVisible(false);
            this.getView().byId("idItem6").setVisible(false);
            this.getView().byId("idItem7").setVisible(false);
            this.getView().byId("idItem8").setVisible(false);
            this.getView().byId("idItem9").setVisible(false);
            this.metTipoDeFechas();

            $.ajax({
                type: "GET",
                // async: false,
                url: "cpbl/browse/obtUser",
                headers: {
                    ContentType: 'application/json',
                    Accept: 'application/json',
                    cache: false,
                    'X-CSRF-Token': 'Fetch'
                },
                success: function (data, textStatus, request) {
                    var oView = this.getView();
                    var oModel = oView.getModel("myParam");
                    oView.setModel(oModel);

                    console.log(data.value);
                    oModel.setProperty("/listTblOdataUsuarioPrincipal", data.value);

                    console.log(oModel.getProperty("/listTblOdataUsuarioPrincipal"));
                    var oListTblOdataUsuarioPrincipal = oModel.getProperty("/listTblOdataUsuarioPrincipal/0/Resp");
                    console.log(oListTblOdataUsuarioPrincipal);


                    var v_token = request.getResponseHeader('X-CSRF-Token');
                    console.log('v_token', v_token);
                    this.token = v_token;


                    // Tablas
                    this.varTableURL = oModel.getProperty("/listTablasOData/clistTablasODataURL");
                    this.varTableDocument = oModel.getProperty("/listTablasOData/clistTablasODataDocument");
                    this.varTableT_CEN = oModel.getProperty("/listTablasOData/clistTablasODataT_CEN");
                    this.varTableT_CON = oModel.getProperty("/listTablasOData/clistTablasODataT_CON");
                    this.varTableT_CON_DET = oModel.getProperty("/listTablasOData/clistTablasODataT_CON_DET");
                    this.varTableT_CRONOGRAMA = oModel.getProperty("/listTablasOData/clistTablasODataT_CRONOGRAMA");
                    this.varTableT_CTR_DET = oModel.getProperty("/listTablasOData/clistTablasODataT_CTR_DET");
                    this.varTableT_DOC = oModel.getProperty("/listTablasOData/clistTablasODataT_DOC");
                    this.varTableT_EMP = oModel.getProperty("/listTablasOData/clistTablasODataT_EMP");
                    this.varTableT_FAC = oModel.getProperty("/listTablasOData/clistTablasODataT_FAC");
                    this.varTableT_FAC_DET = oModel.getProperty("/listTablasOData/clistTablasODataT_FAC_DET");
                    this.varTableT_FAC_POS = oModel.getProperty("/listTablasOData/clistTablasODataT_FAC_POS");
                    this.varTableT_OC = oModel.getProperty("/listTablasOData/clistTablasODataT_OC");
                    this.varTableT_OC_DET = oModel.getProperty("/listTablasOData/clistTablasODataT_OC_DET");
                    this.varTableT_TIP_CAR = oModel.getProperty("/listTablasOData/clistTablasODataT_TIP_CAR");
                    this.varTableT_USER = oModel.getProperty("/listTablasOData/clistTablasODataT_USER");
                    this.varTableT_USUARIO_EMP = oModel.getProperty("/listTablasOData/clistTablasODataT_USUARIO_EMP");
                    this.varTableT_USUARIO_PRO = oModel.getProperty("/listTablasOData/clistTablasODataT_USUARIO_PRO");
                    this.varTableT_USUARIO_LOGIN = oModel.getProperty("/listTablasOData/clistTablasODataT_USUARIO_LOGIN");
                    this.varTableT_MAT_DETRACCION = oModel.getProperty("/listTablasOData/clistTablasODataT_MAT_DETRACCION"); //I@MM-01/03/2022-Ticket-2022-581
                    this.varTableT_SERV_DETRACCION = oModel.getProperty("/listTablasOData/clistTablasODataT_SERV_DETRACCION"); //I@MM-01/03/2022-Ticket-2022-581

                    this.llenarTablas("" + this.varTableT_MAT_DETRACCION + "", "listMatDetraccion"); //I@MM-01/03/2022-Ticket-2022-581
                    this.llenarTablas("" + this.varTableT_SERV_DETRACCION + "", "listServDetraccion"); //I@MM-01/03/2022-Ticket-2022-581

                    if (oModel.getProperty("/listUsuPrincipal/cUsuPrincipal")) {
                        oModel.setProperty("/usuarioLogin", oListTblOdataUsuarioPrincipal);
                        oModel.setProperty("/usuarioLogin3", oListTblOdataUsuarioPrincipal);
                        //this.oGlobalUsuarioAlternativo = oListTblOdataUsuarioPrincipal;
                        oModel.setProperty("/usuarioLoginAlternativo", oListTblOdataUsuarioPrincipal);
                        //this.metObtenerUsuarioPrincipal();
                        oModel.setProperty("/listUsuPrincipal/cUsuPrincipal", false);
                    }

                    
                    var oModel = this.getView().getModel("myParam");

                    console.log(oModel.getProperty("/usuarioLogin"));
                    //this.getItemVisibles();

                    this.getView().byId("idItem1").setVisible(false);
                    this.getView().byId("idItem2").setVisible(false);
                    this.getView().byId("idItem3").setVisible(false);
                    this.getView().byId("idItem4").setVisible(false);
                    this.getView().byId("idItem5").setVisible(false);
                    this.getView().byId("idItem6").setVisible(false);
                    this.getView().byId("idItem7").setVisible(false);
                    this.getView().byId("idItem8").setVisible(false);
                    this.getView().byId("idItem9").setVisible(false);

                    this.getDataRucEmpresa();
                }.bind(this),
                error: function (XMLHttpRequest, textStatus, errorThrown) {
                    console.log("Status: " + textStatus);
                    console.log("Error: " + errorThrown);
                    MessageToast.show("Su tiempo de conexión ha caducado, por favor actualice la página");
                    this.getView().setBusy(false);

                }.bind(this)
            }); */
            //$("#splash-screen").remove();
            //this.showmessagepopover();
		},
        /*   Esta función obtiene el año actual y lo almacena en el modelo bajo la propiedad /oGlobalTipoFechaAnio01.*/ 
        metTipoDeFechas: function () {

            var oView = this.getView();
            var oModel = oView.getModel("myParam");

            var today = new Date();
            var aa = today.getFullYear();

            oModel.setProperty("/oGlobalTipoFechaAnio01", aa);
            console.log(oModel.getProperty("/oGlobalTipoFechaAnio01"));
        },
        /*La función consulta un servicio OData para obtener y almacenar en el modelo una lista de empresas (por RUC), la ordena, y la actualiza en la interfaz de usuario. En caso de error, muestra un mensaje de alerta al usuario.*/
        getDataRucEmpresa: function () {

            var oView = this.getView();
            var oModel = oView.getModel("myParam");
            oView.setModel(oModel);

            //var url = "/odatabnv/odata2.svc/";
            var url = "" + this.varTableURL + "/";
            var oModelJson = new sap.ui.model.odata.v2.ODataModel(url, true);
            //oModelJson.read("/T_CENs?$format=json", {
            /*oModelJson.read("/" + this.varTableT_CEN + "?$format=json", {*/
            $.ajax({
                type: "GET",
                //async: false,
                url: this.varTableURL + "/" + this.varTableT_CEN + "?$format=json",
                success: function (response) {
                    var oModelJSON = new sap.ui.model.json.JSONModel(response.value);
                    console.log(oModelJSON);
                    var tamTabla = oModelJSON.getData().length;
                    var vector = [];
                    var llave = {};
                    for (var i = 0; i < tamTabla; i++) {
                        llave = {};
                        llave.descripcion = oModelJSON.getData()[i].DES_EM;
                        llave.codigo = oModelJSON.getData()[i].RUC_EM;
                        vector.push(llave);
                    }
                    vector.sort((a, b) => (a.descripcion > b.descripcion) ? 1 : ((b.descripcion > a.descripcion) ? -1 : 0));
                    oModel.setProperty("/usuarioRuc", vector[0].codigo);
                    oModel.setProperty("/listaEmpresasRUC", vector);

                    oModel.setSizeLimit(1000);
                    var idComboTipoDoc = this.getView().byId("idRUC");
                    idComboTipoDoc.getBinding("items").refresh(true);
                    var firstItem = idComboTipoDoc.getItems()[0];
                    idComboTipoDoc.setSelectedItem(firstItem, true);
                    var varRUC = this.getView().byId("idRUC").getSelectedItem();
                    var descripcion = varRUC.getBindingContext("myParam").getObject().descripcion;
                    console.log(varRUC);
                    oModel.setProperty("/usuarioRucDes", descripcion);
                    this.getView().byId("idRUC").setValueState("None");

                    this.getDataResFacReg();
                    this.getDataUser();

                    this.varGlobalContadorIniS++;
                    if ((this.varGlobalContadorIniS + this.varGlobalContadorIniE) === 3) {
                        this.getView().setBusy(false);
                        this.getItemVisibles();
                    }
                }.bind(this),
                error: function (oError) {
                    this.varGlobalContadorIniE++;
                    if ((this.varGlobalContadorIniS + this.varGlobalContadorIniE) === 3) {
                        this.getView().setBusy(false);
                        this.getItemVisibles();
                    }
                    oModel.setProperty("/listaEmpresasRUC", []);
                    // Mensaje de Alerta de que termino el tiempo de sesión
                    var dialogMensajeSesion = new sap.m.Dialog({
                        draggable: true,
                        resizable: true,
                        contentWidth: "auto",
                        title: "Mensaje de alerta",
                        content: [
                            new sap.m.Label({
                                text: "No se pudo establecer conexión con la base de datos. Por favor, acceder nuevamente o contactarse con el área de TI.",
                                wrapping: true,
                                width: "100%"
                            })
                        ],
                        state: "Warning",
                        type: "Message",
                        endButton: new sap.m.Button({
                            press: function () {
                                //this.getRouter().navTo("Vista_Login");
                                window.location.reload();
                                dialogMensajeSesion.close();
                            }.bind(this),
                            text: "Aceptar"
                        }),
                        afterClose: function () {
                            dialogMensajeSesion.destroy();
                        },
                        verticalScrolling: false
                    });
                    dialogMensajeSesion.open();
                }.bind(this)
            });

            
        },
        /* obtiene y almacena en el modelo una lista de empresas por RUC desde un servicio OData, actualiza el selector de RUC en la interfaz y maneja errores mostrando un mensaje de alerta al usuario si falla la conexión.*/ 
        getDataRucEmpresa2: function (s_ruc_emp) {

            var oView = this.getView();
            var oModel = oView.getModel("myParam");
            oView.setModel(oModel);

            //var url = "/odatabnv/odata2.svc/";
            var url = "" + this.varTableURL + "/";
            var oModelJson = new sap.ui.model.odata.v2.ODataModel(url, true);
            //oModelJson.read("/T_CENs?$format=json", {
            /*oModelJson.read("/" + this.varTableT_CEN + "?$format=json", {*/
            $.ajax({
                type: "GET",
                //async: false,
                url: this.varTableURL + "/" + this.varTableT_CEN + "?$format=json",
                success: function (response) {
                    var oModelJSON = new sap.ui.model.json.JSONModel(response.value);
                    console.log(oModelJSON);
                    var tamTabla = oModelJSON.getData().length;
                    var vector = [];
                    var llave = {};
                    for (var i = 0; i < tamTabla; i++) {
                        llave = {};
                        llave.descripcion = oModelJSON.getData()[i].DES_EM;
                        llave.codigo = oModelJSON.getData()[i].RUC_EM;
                        vector.push(llave);
                    }
                    vector.sort((a, b) => (a.descripcion > b.descripcion) ? 1 : ((b.descripcion > a.descripcion) ? -1 : 0));
                    oModel.setProperty("/usuarioRuc", vector[0].codigo);
                    oModel.setProperty("/listaEmpresasRUC", vector);

                    oModel.setSizeLimit(1000);
                    var idComboTipoDoc = this.getView().byId("idRUC");
                    idComboTipoDoc.getBinding("items").refresh(true);
                    var firstItem = idComboTipoDoc.getItems()[0];
                    idComboTipoDoc.setSelectedItem(firstItem, true);
                    var varRUC = this.getView().byId("idRUC").getSelectedItem();
                    var descripcion = varRUC.getBindingContext("myParam").getObject().descripcion;
                    console.log(varRUC);
                    oModel.setProperty("/usuarioRucDes", descripcion);
                    this.getView().byId("idRUC").setValueState("None");

                    this.getDataResFacReg();
                    this.getDataUser();

                    this.varGlobalContadorIniS++;
                    if ((this.varGlobalContadorIniS + this.varGlobalContadorIniE) === 3) {
                        this.getView().setBusy(false);
                        this.getItemVisibles();
                    }
                }.bind(this),
                error: function (oError) {
                    this.varGlobalContadorIniE++;
                    if ((this.varGlobalContadorIniS + this.varGlobalContadorIniE) === 3) {
                        this.getView().setBusy(false);
                        this.getItemVisibles();
                    }
                    oModel.setProperty("/listaEmpresasRUC", []);
                    // Mensaje de Alerta de que termino el tiempo de sesión
                    var dialogMensajeSesion = new sap.m.Dialog({
                        draggable: true,
                        resizable: true,
                        contentWidth: "auto",
                        title: "Mensaje de alerta",
                        content: [
                            new sap.m.Label({
                                text: "No se pudo establecer conexión con la base de datos. Por favor, acceder nuevamente o contactarse con el área de TI.",
                                wrapping: true,
                                width: "100%"
                            })
                        ],
                        state: "Warning",
                        type: "Message",
                        endButton: new sap.m.Button({
                            press: function () {
                                //this.getRouter().navTo("Vista_Login");
                                window.location.reload();
                                dialogMensajeSesion.close();
                            }.bind(this),
                            text: "Aceptar"
                        }),
                        afterClose: function () {
                            dialogMensajeSesion.destroy();
                        },
                        verticalScrolling: false
                    });
                    dialogMensajeSesion.open();
                }.bind(this)
            });

            
        },
        /*obtiene los datos de usuarios desde un servicio OData, los almacena en el modelo y actualiza la interfaz según el perfil del usuario. Maneja permisos de acceso y muestra mensajes de error en caso de fallas en la conexión.*/
        getDataUser: function () {

            var oView = this.getView();
            var oModel = oView.getModel("myParam");
            oView.setModel(oModel);

            this.getView().byId("productInput").setVisible(false);

            //var url = "/odatabnv/odata2.svc/";
            var url = "" + this.varTableURL + "/";
            var oModelJson = new sap.ui.model.odata.v2.ODataModel(url, true);

            /*oModelJson.read("/" + this.varTableT_USER + "?$format=json", {*/
            var oThis = this;
            var oModel9 = oThis.getView().getModel("myParam");
            this.oGlobalStop10 = "S";
            this.oGlobalIteracion0 = "0";
            oModel9.setProperty("/oListaVectorCabeceraDetalle", []);
            this.oEntrar = "N";
            while (this.oGlobalStop10 === "S") {
                $.ajax({
                    type: "GET",
                    async: false,
                    url: this.varTableURL + "/" + this.varTableT_USER + "?$skiptoken=" + this.oGlobalIteracion0 + "&$format=json",
                    success: function (response) {

                        var oDataHana = response.value;

                        console.log(oDataHana.length);
                        if (oDataHana.length !== 0) {

                            var oMatriz = oModel9.getProperty("/oListaVectorCabeceraDetalle");
                            var oVector = {};
                            if (oDataHana.length !== 0) {
                                for (var i = 0; i < oDataHana.length; i++) {
                                    oVector = {};
                                    oVector = oDataHana[i];
                                    oMatriz.push(oVector);
                                }
                                oModel9.setProperty("/oListaVectorCabeceraDetalle", oMatriz);
                            } else {
                                oModel9.setProperty("/oListaVectorCabeceraDetalle", []);
                            }
                            console.log(oModel9.getProperty("/oListaVectorCabeceraDetalle"));

                            var oParametro10 = parseInt(this.oGlobalIteracion0, 10);
                            oParametro10 = oParametro10 + 1000;
                            this.oGlobalIteracion0 = oParametro10.toString();
                            console.log(this.oGlobalIteracion0);
                            this.oGlobalStop10 = "S";
                        } else {
                            this.oGlobalStop10 = "N";
                            this.oEntrar = "S";
                        }

                        if (this.oEntrar === "S") {
                            //var oModelJSON = new sap.ui.model.json.JSONModel(response.value);
                            var oModelJSON = oModel9.getProperty("/oListaVectorCabeceraDetalle");
                            console.log(oModelJSON);
                            var tamTabla = oModelJSON.length;
                            var vector = [];
                            var llave = {};
                            for (var i = 0; i < tamTabla; i++) {
                                llave = {};
                                llave.descripcion = oModelJSON[i].NOM_USUARIO;
                                llave.codigo = oModelJSON[i].US_USUARIO;
                                llave.tipo = oModelJSON[i].AUTORIZACION;
                                vector.push(llave);
                            }
                            var model = this.getView().getModel();
                            model.setSizeLimit(500);
                            oModel.setProperty("/listaProveedoresRUC", vector);

                            var varTamCodigoRucProv = oModel.getProperty("/listaProveedoresRUC");
                            var varTamCodigoRucProvLogin = oModel.getProperty("/usuarioLogin");
                            var varTamCodigoRucProvLoginAlter = oModel.getProperty("/usuarioLoginAlternativo");
                            var varopcValidarExisteRUC = "N";
                            for (var z = 0; z < varTamCodigoRucProv.length; z++) {
                                var varCodiProveedor = oModel.getProperty("/listaProveedoresRUC/" + z + "/codigo");
                                var varAdminiProveedor = oModel.getProperty("/listaProveedoresRUC/" + z + "/descripcion");
                                var varAdminiTipo = oModel.getProperty("/listaProveedoresRUC/" + z + "/tipo");
                                if (varTamCodigoRucProvLoginAlter === varCodiProveedor && varAdminiTipo === "ADMIN") {
                                    varopcValidarExisteRUC = "S";
                                } else if (varTamCodigoRucProvLoginAlter === varCodiProveedor && varAdminiTipo === "AVANZ") {
                                    varopcValidarExisteRUC = "S";
                                } else if (varTamCodigoRucProvLoginAlter === varCodiProveedor && varAdminiTipo === "ESTAN") {
                                    varopcValidarExisteRUC = "N";
                                    oModel.setProperty("/usuario_empresa_des", varAdminiProveedor);
                                }
                            }
                            if (varopcValidarExisteRUC === "S") {

                                var varTamCodigoRucProvLogin1 = "";
                                if (oModel.getProperty("/listOpcUsuario/cOpcUsuario") === "0") {
                                    varTamCodigoRucProvLogin1 = varTamCodigoRucProvLogin;
                                } else if (oModel.getProperty("/listOpcUsuario/cOpcUsuario") === "1") {
                                    varTamCodigoRucProvLogin1 = oModel.getProperty("/listUsuario");
                                }

                                for (var k = 0; k < varTamCodigoRucProv.length; k++) {
                                    if (parseInt(oModel.getProperty("/listaProveedoresRUC/" + k + "/codigo"), 10) === parseInt(varTamCodigoRucProvLogin1, 10)) {
                                        var comboDetra = this.getView().byId("idRUCProveedor");
                                        comboDetra.getBinding("items").refresh(true);
                                        var firstItem = comboDetra.getItems()[k];
                                        comboDetra.setSelectedItem(firstItem, true);

                                        var valor1 = oModel.getProperty("/listaProveedoresRUC/" + k + "/descripcion");
                                        var valor2 = oModel.getProperty("/listaProveedoresRUC/" + k + "/codigo");
                                        oModel.setProperty("/usuarioLoginDescripcionRuc", valor1);

                                        var productInput = this.getView().byId("productInput");
                                        productInput.setValue(valor2 + " - " + valor1);
                                    }
                                }

                                this.getView().byId("idRUCProveedor").setEditable(false);
                                this.getView().byId("idRUCProveedor").setVisible(false);
                                this.getView().byId("productInput").setVisible(true);
                                this.getView().byId("idRUCProveedorNoAdmin1").setVisible(false);
                                this.getView().byId("idRUCProveedorNoAdmin2").setVisible(false);
                            } else {
                                this.getView().byId("idRUCProveedor").setEditable(false);
                                this.getView().byId("idRUCProveedor").setVisible(false);
                                this.getView().byId("productInput").setVisible(false);
                                this.getView().byId("idRUCProveedorNoAdmin1").setVisible(false);
                                this.getView().byId("idRUCProveedorNoAdmin2").setVisible(true);
                                //oModel.setProperty("/listUsuario", oListTblOdataUsuarioPrincipal);
                                oModel.setProperty("/listUsuario", oModel.getProperty("/usuarioLogin3"));
                                oModel.setProperty("/usuarioLogin", oModel.getProperty("/usuarioLogin3"));
                                oModel.setProperty("/usuarioLoginDescripcionRuc", oModel.getProperty("/usuario_empresa_des"));
                            }

                            this.varGlobalContadorIniS++;
                            if ((this.varGlobalContadorIniS + this.varGlobalContadorIniE) === 3) {
                                this.getView().setBusy(false);
                                this.getItemVisibles();
                            }
                        }

                    }.bind(this),
                    error: function (oError) {
                        this.oGlobalStop10 = "N";
                        this.varGlobalContadorIniE++;
                        if ((this.varGlobalContadorIniS + this.varGlobalContadorIniE) === 3) {
                            this.getView().setBusy(false);
                            this.getItemVisibles();
                        }
                        oModel.setProperty("/listaProveedoresRUC", []);
                        // Mensaje de Alerta de que termino el tiempo de sesión
                        var dialogMensajeSesion = new sap.m.Dialog({
                            draggable: true,
                            resizable: true,
                            contentWidth: "auto",
                            title: "Mensaje de alerta",
                            content: [
                                new sap.m.Label({
                                    text: "No se pudo establecer conexión con la base de datos. Por favor, acceder nuevamente o contactarse con el área de TI.",
                                    wrapping: true,
                                    width: "100%"
                                })
                            ],
                            state: "Warning",
                            type: "Message",
                            endButton: new sap.m.Button({
                                press: function () {
                                    this.getRouter().navTo("Vista_Login");
                                    this.getView().setBusy(true);
                                    window.location.reload();
                                    dialogMensajeSesion.close();
                                    this.getView().setBusy(true);
                                }.bind(this),
                                text: "Aceptar"
                            }),
                            afterClose: function () {
                                dialogMensajeSesion.destroy();
                            },
                            verticalScrolling: false
                        });
                        dialogMensajeSesion.open();
                    }.bind(this)
                });
            }
        },

		onBeforeRendering: function (oEvent) {

            var oView = this.getView();
			var oModel = oView.getModel("myParam");

            var o_ruc_pvr = oModel.getProperty("/usuarioLogin");
            console.log(o_ruc_pvr);

            if (window.g_global_opc_pvr_emp === undefined || window.g_global_opc_pvr_emp === "" || window.g_global_opc_pvr_emp === null) {
                console.log('onbeforerendering');
                var oModel = this.getView().getModel("myParam");
                let indicadorMaestro = oModel.getProperty("/indicadorBuscarMaestro");
                if(!indicadorMaestro){
                    $.ajax({
                        type: "GET",
                        async: false,
                        url: "/cpbl/browse/obtUser",
                        headers: {
                            ContentType: 'application/json', 
                            Accept: 'application/json',
                            cache: false, 
                            'X-CSRF-Token': 'Fetch'
                        },
                        success: function (result, textStatus, request) {
        
                            console.log('result onBeforeRendering'); console.log(result);
                            var v_token = request.getResponseHeader('X-CSRF-Token');
                            console.log('v_token', v_token);
                            this.token = v_token;
        
                            
                            oModel.setProperty("/token",v_token);
                            oModel.setProperty("/usuario",result.value[0].Resp);
                            oModel.setProperty("/usuarioLogin",result.value[0].Resp);
        
                            // if(result.value[0].email=="pmsap@corpmontana.com" || result.value[0].email=="P000002") { 
                            //     oModel.setProperty("/mandante","110");
                            // }
                            // else {
                            //    oModel.setProperty("/mandante","120");
                            // }
        
                        }.bind(this),
                        error: function (error) {
                            console.log(error);
                            console.log("Seteando mandante por defecto");
                            //oModel.setProperty("/mandante","110");
                            oModel.setProperty("/token","E");
                            oModel.setProperty("/usuario","E");
                        }.bind(this),
                    });
                } 
            } else {
                oModel.setProperty("/usuario",o_ruc_pvr);
                oModel.setProperty("/usuarioLogin",o_ruc_pvr);
            }
		},
		onExit: function () {

		},
		getRouter: function () {

			return sap.ui.core.UIComponent.getRouterFor(this);
		},
        /**
         * Actualiza el RUC del usuario en el modelo basado en la selección del evento.
         * Si se selecciona un RUC válido, se guarda en el modelo y se muestra un mensaje de confirmación.
         * Si no se selecciona ningún RUC, se muestra un mensaje de error y se establece un estado de error.
         */
		changeRucEvt: function (evt) {

			var oModel = this.getView().getModel("myParam");
			var usuarioRuc = "";
			var usuarioRucDes = "";
			var item = evt.getSource().getSelectedItem();
			if (item !== null && item !== undefined) {
				usuarioRuc = item.getKey();
				usuarioRucDes = item.getBindingContext("myParam").getObject();
				oModel.setProperty("/usuarioRuc", usuarioRuc);
				oModel.setProperty("/usuarioRucDes", usuarioRucDes.descripcion);
				sap.m.MessageToast.show("Se actualizó el RUC de la empresa : " + usuarioRuc);
				evt.getSource().setValueState("None");
			} else {
				usuarioRuc = "";
				oModel.setProperty("/usuarioRuc", usuarioRuc);
				oModel.setProperty("/usuarioRucDes", usuarioRucDes);
				sap.m.MessageToast.show("No ha seleccionado ningún RUC de la empresa.");
				evt.getSource().setValueState("Error");
			}
			this.getDataResFacReg();
		},
        /** Actualiza el RUC del proveedor en el modelo, muestra un mensaje de confirmación o error según la selección, y busca la descripción del RUC seleccionado para almacenarla en el modelo. */
		changeRucEvtProv: function (evt) {

			var oModel = this.getView().getModel("myParam");
			var usuarioRucProv = "";
			var item = evt.getSource().getSelectedItem();
			if (item !== null && item !== undefined) {
				usuarioRucProv = item.getKey();
				oModel.setProperty("/usuarioLogin", usuarioRucProv);
				sap.m.MessageToast.show("Se actualizó el RUC del proveedor : " + usuarioRucProv);
				evt.getSource().setValueState("None");

				var varListaRucDes = oModel.getProperty("/listaProveedoresRUC");
				for (var i = 0; i < varListaRucDes.length; i++) {
					if (varListaRucDes[i].codigo === usuarioRucProv) {
						var varDescripcionDelRuc = varListaRucDes[i].descripcion;
					}
				}
				oModel.setProperty("/usuarioLoginDescripcionRuc", varDescripcionDelRuc);

			} else {
				usuarioRucProv = "";
				oModel.setProperty("/usuarioLogin", usuarioRucProv);
				sap.m.MessageToast.show("No ha seleccionado ningún RUC de proveedor.");
				evt.getSource().setValueState("Error");
			}
			this.getItemVisibles();
		},
        /** Abre un diálogo de selección para buscar y seleccionar proveedores, mostrando una lista con el RUC y la descripción de cada proveedor desde el modelo; permite búsqueda y confirmación de selección. */
		handleValueHelp: function (oEvent) {

			this.inputId = oEvent.getSource().getId();
			var oModel = this.getView().getModel("myParam");
			sap.ui.getCore().setModel(oModel);

			var pressDialog = new sap.m.SelectDialog({
				noDataText: "No existen datos de proveedores",
				title: "Lista de Proveedores",
				search: [this.handleSearch, this],
				confirm: [this.handleClose, this],
				// close: [this.handleClose, this],
				items: {
					path: "myParam>/listaProveedoresRUC",
					template: new sap.m.StandardListItem({
						icon: "sap-icon://building",
						title: "{myParam>descripcion}",
						description: "RUC : {myParam>codigo}",
						type: "Active"
					})
				}/*,
				beginButton: new sap.m.Button({
					text: "Close",
					type: "Reject",
					press: function () {
						pressDialog.close();
					},
					afterClose: function () {
						pressDialog.destroy();
					}
				})*/
			});
			pressDialog.setModel(oModel);
			this.getView().addDependent(pressDialog);
			pressDialog.open();
		},
        /** Filtra la lista de proveedores en el diálogo de selección según el valor ingresado, buscando coincidencias en el código y la descripción del proveedor. */
		handleSearch: function (oEvt) {

			var sValue = oEvt.getParameter("value");

			var oFilter = new sap.ui.model.Filter({
				filters: [
					new sap.ui.model.Filter("codigo", sap.ui.model.FilterOperator.Contains, sValue),
					new sap.ui.model.Filter("descripcion", sap.ui.model.FilterOperator.Contains, sValue)
				],
				and: false
			});
			
			var oBinding = oEvt.getSource().getBinding("items");
			oBinding.filter([oFilter], "Application");
		},
        /*Al cerrar el diálogo de selección, obtiene el RUC y la descripción del proveedor seleccionado, los muestra en el campo de entrada y actualiza el modelo con el RUC y su descripción; además, muestra un mensaje de confirmación y llama a funciones de actualización. */
		handleClose: function (oEvent) {

			var oModel = this.getView().getModel("myParam");

			var aContexts = oEvent.getParameter("selectedContexts");
			if (aContexts.length) {
				var valor = aContexts.map(function (oContext) {
					return oContext.getObject().descripcion;
				}).join(", ");
				var valor2 = aContexts.map(function (oContext) {
					return oContext.getObject().codigo;
				}).join(", ");
				var productInput = this.getView().byId("productInput");
				productInput.setValue(valor2 + " - " + valor);
				oModel.setProperty("/usuarioLogin", valor2);
				sap.m.MessageToast.show("Se actualizó el RUC del proveedor : " + valor2);
				oModel.setProperty("/usuarioLoginDescripcionRuc", valor);
				this.getDataResFacReg();
				this.getItemVisibles();

                oModel.setProperty("/listOpcUsuario/cOpcUsuario", "1");
                oModel.setProperty("/listUsuario", valor2);
			}
			oEvent.getSource().getBinding("items").filter([]);
		},
        /*Abre un diálogo para registrar una factura miscelánea, permitiendo al usuario elegir entre cargar un archivo XML o realizar el registro manualmente; ambos botones redirigen a vistas específicas, y el diálogo se cierra al elegir una opción o al presionar "Cerrar". */
		btnItemSin: function () {
			var dialog = new sap.m.Dialog({
				icon: "sap-icon://batch-payments",
				title: "Registro factura por Misceláneos",
				type: "Message",
				state: "Information",
				content: [
					new sap.ui.layout.VerticalLayout({
						width: "100%",
						content: [
							new sap.m.Toolbar({
								width: "100%",
								content: [
									new sap.m.Text({
										text: "¿De qué forma quiere realizar dicho procedimiento?",
										width: "100%"
									})
								]
							}),
							new sap.m.Button({
								text: "Carga XML",
								icon: "sap-icon://upload",
								width: "100%",
								type: "Transparent",
								press: function () {
									this.getRouter().navTo("Vista_Registro_Factura_Sin_Vale");
									dialog.close();
								}.bind(this)
							}),
							new sap.m.Button({
								text: "Manual",
								icon: "sap-icon://keyboard-and-mouse",
								width: "100%",
								type: "Transparent",
								press: function () {
									this.getRouter().navTo("Vista_Registro_Factura_Manual");
									dialog.close();
								}.bind(this)
							})
						]
					})
				],
				beginButton: new sap.m.Button({
					text: "Cerrar",
					icon: "sap-icon://decline",
					press: function () {
						dialog.close();
					}
				}),
				afterClose: function () {
					dialog.destroy();
				}
			});

			dialog.open();

		},
        /*Abre un diálogo para registrar una factura, permitiendo elegir entre cargar un archivo XML o realizar el registro manual; ambos botones redirigen a las vistas correspondientes, y el diálogo se cierra al seleccionar una opción o al presionar "Cerrar". */
		btnItemFac: function () {
			var dialog = new sap.m.Dialog({
				icon: "sap-icon://expense-report",
				title: "Registro de factura",
				type: "Message",
				state: "Information",
				content: [
					new sap.ui.layout.VerticalLayout({
						width: "100%",
						content: [
							new sap.m.Toolbar({
								width: "100%",
								content: [
									new sap.m.Text({
										text: "¿De qué forma quiere realizar dicho procedimiento?",
										width: "100%"
									})
								]
							}),
							new sap.m.Button({
								text: "Carga XML",
								icon: "sap-icon://upload",
								width: "100%",
								type: "Transparent",
								press: function () {
									this.getRouter().navTo("Vista_Registro_Factura");
									dialog.close();
								}.bind(this)
							}),
							new sap.m.Button({
								text: "Manual",
								icon: "sap-icon://keyboard-and-mouse",
								width: "100%",
								type: "Transparent",
								press: function () {
									this.getRouter().navTo("Vista_Registro_Factura_Manual");
									dialog.close();
								}.bind(this)
							})
						]
					})
				],
				beginButton: new sap.m.Button({
					text: "Cerrar",
					icon: "sap-icon://decline",
					press: function () {
						dialog.close();
					}
				}),
				afterClose: function () {
					dialog.destroy();
				}
			});

			dialog.open();

		},
        /*Navega a la vista de registro de factura según la longitud del RUC del usuario: si el RUC tiene 11 caracteres, redirige a "Vista_Registro_Factura"; de lo contrario, a "Vista_Registro_Factura_E". Luego, elimina la pantalla de carga. */
		btnItemFacNew: function () {

            var oModel = this.getView().getModel("myParam");

            var o_usu_emp = oModel.getProperty("/usuarioRuc");

            if (o_usu_emp.length === 11) {
			    this.getRouter().navTo("Vista_Registro_Factura");
            } else {
                this.getRouter().navTo("Vista_Registro_Factura_E");
            }
            $("#splash-screen").remove();
		},
        /*Navega a la vista de registro de factura sin vale según la longitud del RUC del usuario: si el RUC tiene 11 caracteres, redirige a "Vista_Registro_Factura_Sin_Vale"; de lo contrario, a "Vista_Registro_Factura_Sin_Vale_E". Luego, actualiza los datos del centro. */
		btnItemSinNew: function () {

            var oModel = this.getView().getModel("myParam");

            var o_usu_emp = oModel.getProperty("/usuarioRuc");

            if (o_usu_emp.length === 11) {
			    this.getRouter().navTo("Vista_Registro_Factura_Sin_Vale");
            } else {
                this.getRouter().navTo("Vista_Registro_Factura_Sin_Vale_E");
            }
			this.getDataCentro();
		},
        /*Redirige a la vista "Vista_Orden_Compra" para gestionar la orden de compra. */
		btnItem1: function () {

			this.getRouter().navTo("Vista_Orden_Compra");
		},
        /* Redirige a la vista "Vista_Reporte_Factura" para ver o generar el reporte de facturas. */
		btnItem2: function () {
			this.getRouter().navTo("Vista_Reporte_Factura");
		},
        /* Redirige a la vista "Vista_Registro_Consignacion" para gestionar el registro de consignaciones. */
		btnItemConsignacion: function () {
			this.getRouter().navTo("Vista_Registro_Consignacion");
		},
        /* Redirige a la vista de registro de devolución sin pedido según la longitud del RUC del usuario: si el RUC tiene 11 caracteres, redirige a "Vista_Registro_PedConDev"; de lo contrario, a "Vista_Registro_PedConDev_E". */
		btnItemDevSinPedido: function () {

            var oModel = this.getView().getModel("myParam");

            var o_usu_emp = oModel.getProperty("/usuarioRuc");

            if (o_usu_emp.length === 11) {
			    this.getRouter().navTo("Vista_Registro_PedConDev");
            } else {
                this.getRouter().navTo("Vista_Registro_PedConDev_E");
            }
		},
        /* Redirige a la vista "Vista_Reporte_Consiganciones" para ver o generar el reporte de consignaciones. */
		btnItemReporConsignacion: function () {
			this.getRouter().navTo("Vista_Reporte_Consiganciones");
		},
        /* Redirige a la vista "Vista_Registro_Contratista" para gestionar el registro de contratistas. */
		btnItemContratista: function () {
			//this.btnDialogMensajeApliNotFound();
			this.getRouter().navTo("Vista_Registro_Contratista");
		},
        /* Redirige a la vista "Vista_Administrador_Usuarios" para administrar usuarios en el sistema. */
		btnItemAdmiUsuarios: function () {
			//this.btnDialogMensajeApliNotFound();
			this.getRouter().navTo("Vista_Administrador_Usuarios");
		},
        /* Redirige a la vista de registro de pedido con devolución según la longitud del RUC del usuario: si el RUC tiene 11 caracteres, redirige a "Vista_Registro_PedConDev"; de lo contrario, a "Vista_Registro_PedConDev_E". */
		btnItemPedConDevo: function () {
			
            var oModel = this.getView().getModel("myParam");

            var o_usu_emp = oModel.getProperty("/usuarioRuc");

            if (o_usu_emp.length === 11) {
			    this.getRouter().navTo("Vista_Registro_PedConDev");
            } else {
                this.getRouter().navTo("Vista_Registro_PedConDev_E");
            }
		},
        /* Redirige a la vista "Vista_Reporte_Fac_Registradas" para ver o generar el reporte de facturas registradas. */
		btnItem10: function () {
			this.getRouter().navTo("Vista_Reporte_Fac_Registradas");
		},
		/* Redirige a la vista "Vista_Reporte_Vale" para ver o generar el reporte de vales. */
		btnItemVale: function () {
			this.getRouter().navTo("Vista_Reporte_Vale");
		},
        /* Alterna el modo de edición de un contenedor de tiles, cambiando el texto del botón entre "Editar" y "Guardar" según el estado actual del contenedor. */
		btnEditar: function (evt) {

			var oTileContainer = this.byId("idContainer");
			var newValue = !oTileContainer.getEditable();
			oTileContainer.setEditable(newValue);
			evt.getSource().setText(newValue ? "Guardar" : "Editar");
		},
        /* Obtiene los datos del centro y los proveedores desde una base de datos a través de dos solicitudes AJAX. 
        - La primera solicitud obtiene los centros de la empresa filtrados por RUC y actualiza el modelo con los datos obtenidos.
        - La segunda solicitud obtiene la lista de proveedores y también actualiza el modelo. 
        En caso de error de conexión, muestra un mensaje de alerta y redirige al usuario a la pantalla de inicio de sesión. */
		getDataCentro: function () {

			var oView = this.getView();
			var oModel = oView.getModel("myParam");
			oView.setModel(oModel);

			//var url = "/odatabnv/odata2.svc/";
			var url = "" + this.varTableURL + "/";
			var oModelJson = new sap.ui.model.odata.v2.ODataModel(url, true);
			var varRUC = oModel.getProperty("/usuarioRuc");
			var filters = [];
			var filter;

			filter = new sap.ui.model.Filter("RUC_EM", sap.ui.model.FilterOperator.EQ, varRUC);
			filters.push(filter);

			//oModelJson.read("/T_EMPs?$format=json", {
			/*oModelJson.read("/" + this.varTableT_EMP + "?$format=json", {
				filters: filters,*/
            $.ajax({
                type: "GET",
                url: this.varTableURL + "/" + this.varTableT_EMP + "?$format=json&$filter=RUC_EM eq '" + varRUC + "'",
                success: function (response) {
                    var oModelJSON = new sap.ui.model.json.JSONModel(response.value);
                    var tamTabla = oModelJSON.getData().length;
					var vector = [];
					var llave = {};
					for (var i = 0; i < tamTabla; i++) {
						llave = {};
						llave.descripcion = oModelJSON.getData()[i].DES_CEN;
						llave.codigo = oModelJSON.getData()[i].COD_CEN;
						vector.push(llave);
					}
					oModel.setProperty("/listCentroEmp", vector);
				}.bind(this),
				error: function (oError) {
					oModel.setProperty("/listCentroEmp", []);
					// Mensaje de Alerta de que termino el tiempo de sesión
					var dialogMensajeSesion = new sap.m.Dialog({
						draggable: true,
						resizable: true,
						contentWidth: "auto",
						title: "Mensaje de alerta",
						content: [
							new sap.m.Label({
								text: "No se pudo establecer conexión con la base de datos. Por favor, acceder nuevamente o contactese con el área de TI.",
								wrapping: true,
								width: "100%"
							})
						],
						state: "Warning",
						type: "Message",
						endButton: new sap.m.Button({
							press: function () {
								this.getRouter().navTo("Vista_Login");
								this.getView().setBusy(true);
								window.location.reload();
								dialogMensajeSesion.close();
								this.getView().setBusy(true);
							}.bind(this),
							text: "Aceptar"
						}),
						afterClose: function () {
							dialogMensajeSesion.destroy();
						},
						verticalScrolling: false
					});
					dialogMensajeSesion.open();
				}.bind(this)
			});

            /*oModelJson.read("/" + this.varTableT_USER + "?$format=json", {*/
            $.ajax({
                type: "GET",
                url: this.varTableURL + "/" + this.varTableT_USER + "?$format=json",
                success: function (response) {
                    var oModelJSON = new sap.ui.model.json.JSONModel(response.value);
                    var tamTabla = oModelJSON.getData().length;
					var vector = [];
					var llave = {};
					for (var i = 0; i < tamTabla; i++) {
						llave = {};
						llave.descripcion = oModelJSON.getData()[i].NOM_USUARIO;
						llave.codigo = oModelJSON.getData()[i].US_USUARIO;
						llave.tipo = oModelJSON.getData()[i].AUTORIZACION;
						vector.push(llave);
					}
					var model = this.getView().getModel();
					oModel.setSizeLimit(vector.length);
					oModel.setProperty("/listaProveedoresRUC", vector);
				}.bind(this),
				error: function (oError) {
					oModel.setProperty("/listaProveedoresRUC", []);
					// Mensaje de Alerta de que termino el tiempo de sesión
					var dialogMensajeSesion = new sap.m.Dialog({
						draggable: true,
						resizable: true,
						contentWidth: "auto",
						title: "Mensaje de alerta",
						content: [
							new sap.m.Label({
								text: "No se pudo establecer conexión con la base de datos. Por favor, acceder nuevamente o contactese con el área de TI.",
								wrapping: true,
								width: "100%"
							})
						],
						state: "Warning",
						type: "Message",
						endButton: new sap.m.Button({
							press: function () {
								this.getRouter().navTo("Vista_Login");
								this.getView().setBusy(true);
								window.location.reload();
								dialogMensajeSesion.close();
								this.getView().setBusy(true);
							}.bind(this),
							text: "Aceptar"
						}),
						afterClose: function () {
							dialogMensajeSesion.destroy();
						},
						verticalScrolling: false
					});
					dialogMensajeSesion.open();
				}.bind(this)
			});
		},

		/*funcionChangue: function(){
			
			var carousel = this.getView().byId("carouselSample");
			setTimeout(function() { carousel.next(); }, 2500);
			//carousel.placeAt("content");
		}*/
        /* Muestra un diálogo informativo que indica que el ítem está en desarrollo, con un botón "Aceptar" para cerrar el diálogo. */
		btnDialogMensajeApliNotFound: function () {

			var dialog = new sap.m.Dialog({
				icon: "sap-icon://expense-report",
				title: "Mensaje",
				type: "Message",
				state: "Information",
				content: [
					new sap.m.Text({
						text: "Este Item esta en Desarrollo",
						width: "100%"
					})
				],
				beginButton: new sap.m.Button({
					text: "Aceptar",
					icon: "sap-icon://accept",
					press: function () {
						dialog.close();
					}
				}),
				afterClose: function () {
					dialog.destroy();
				}
			});

			dialog.open();
		},
        /* Obtiene los datos de usuario desde el servidor y ajusta la visibilidad de los elementos de la vista basándose en los permisos del usuario. 
        Dependiendo del tipo de usuario (ADMIN, AVANZ, o usuario estándar), se mostrarán u ocultarán diferentes elementos de la interfaz.
        - Si el usuario tiene permisos de "ADMIN", se mostrarán ciertos ítems específicos.
        - Si el usuario tiene permisos de "AVANZ", se mostrarán los ítems correspondientes a las secciones que tiene habilitadas.
        - Si el usuario no tiene acceso o no se encuentran datos, se ocultan todos los ítems.
        - En caso de error de conexión, muestra un mensaje de alerta indicando problemas de sesión o acceso a Internet. */
		getItemVisibles: function () {
			console.log("getItemVisibles");

			// Llamar modelo
			var oThis = this;
			var oModel = oThis.getView().getModel("myParam");

			var varUsuario = oModel.getProperty("/usuarioLogin");
			var usuarioReal = oModel.getProperty("/usuarioReal");
			var tipoDeUsuario = oModel.getProperty("/tipoDeUsuario");
            console.log(varUsuario);
            console.log(usuarioReal);
			
			console.log(usuarioReal);
			console.log(tipoDeUsuario);
			//var url = "/odatabnv/odata2.svc/";
			var url = "" + this.varTableURL + "/";
			var oModelJson = new sap.ui.model.odata.v2.ODataModel(url, true);

            var filters = [];
            var filter;
            var varOpcFilter = "";
            if (tipoDeUsuario === "AVANZ") {
                filter = new sap.ui.model.Filter("US_USUARIO", sap.ui.model.FilterOperator.EQ, usuarioReal);
                filters.push(filter);
                varOpcFilter = usuarioReal;
            } else {
                filter = new sap.ui.model.Filter("US_USUARIO", sap.ui.model.FilterOperator.EQ, varUsuario);
                filters.push(filter);
                varOpcFilter = varUsuario;
            }
			console.log("/" + this.varTableT_USER + "?$format=json");
			console.log(filters);
			//oModelJson.read("/T_USERs?$format=json", {
			/*oModelJson.read("/" + this.varTableT_USER + "?$format=json", {
				filters: filters,*/
            console.log(this.varTableURL + "/" + this.varTableT_USER + "?$format=json&$filter=US_USUARIO eq '" + varOpcFilter + "'");
            $.ajax({
                type: "GET",
                url: this.varTableURL + "/" + this.varTableT_USER + "?$format=json&$filter=US_USUARIO eq '" + varOpcFilter + "'",
                success: function (response) {
                    console.log(response);
                    console.log(new sap.ui.model.json.JSONModel(response));
					var oModelJSON = new sap.ui.model.json.JSONModel(response.value);
					var vartblUser = oModelJSON.getData();
					console.log(vartblUser[0]);
					if (vartblUser.length !== 0) {
						var varAutorizacion = vartblUser[0].AUTORIZACION;
						var varSeccion1 = vartblUser[0].SEC_1;
						var varSeccion2 = vartblUser[0].SEC_2;
						var varSeccion3 = vartblUser[0].SEC_3;
						var varSeccion4 = vartblUser[0].SEC_4;
						var varSeccion5 = vartblUser[0].SEC_5;
						var varSeccion6 = vartblUser[0].SEC_6;
						var varSeccion7 = vartblUser[0].SEC_7;
						var varSeccion8 = vartblUser[0].SEC_8;

						this.getView().byId("idItem10").setVisible(true);
						if (varAutorizacion === "ADMIN") {
							this.getView().byId("idItem1").setVisible(true);
							this.getView().byId("idItem2").setVisible(true);
							this.getView().byId("idItem3").setVisible(false);
							this.getView().byId("idItem4").setVisible(false);
							this.getView().byId("idItem5").setVisible(false);
							this.getView().byId("idItem6").setVisible(true);
							this.getView().byId("idItem7").setVisible(true);
							this.getView().byId("idItem8").setVisible(false);
							this.getView().byId("idItem9").setVisible(true);
						} else if (varAutorizacion === "AVANZ") {
							if (varSeccion1 === "x") {
								this.getView().byId("idItem1").setVisible(true);
							} else {
								this.getView().byId("idItem1").setVisible(false);
							}

							if (varSeccion2 === "x") {
								this.getView().byId("idItem2").setVisible(true);
							} else {
								this.getView().byId("idItem2").setVisible(false);
							}

							if (varSeccion3 === "x") {
								this.getView().byId("idItem3").setVisible(true);
							} else {
								this.getView().byId("idItem3").setVisible(false);
							}

							if (varSeccion4 === "x") {
								this.getView().byId("idItem4").setVisible(true);
							} else {
								this.getView().byId("idItem4").setVisible(false);
							}

							if (varSeccion5 === "x") {
								this.getView().byId("idItem5").setVisible(true);
							} else {
								this.getView().byId("idItem5").setVisible(false);
							}

							if (varSeccion6 === "x") {
								this.getView().byId("idItem6").setVisible(true);
							} else {
								this.getView().byId("idItem6").setVisible(false);
							}

							if (varSeccion7 === "x") {
								this.getView().byId("idItem7").setVisible(true);
							} else {
								this.getView().byId("idItem7").setVisible(false);
							}

							if (varSeccion8 === "x") {
								this.getView().byId("idItem8").setVisible(true);
							} else {
								this.getView().byId("idItem8").setVisible(false);
							}
							
							// this.getView().byId("idItem1").setVisible(false);
							// this.getView().byId("idItem2").setVisible(false);
							// this.getView().byId("idItem3").setVisible(false);
							// this.getView().byId("idItem4").setVisible(false);
							// this.getView().byId("idItem5").setVisible(false);
							// this.getView().byId("idItem6").setVisible(false);
							
							// this.getView().byId("idItem10").setVisible(true);
							// this.getView().byId("idItem7").setVisible(true);
							// this.getView().byId("idItem11").setVisible(true);
							// this.getView().byId("idItem8").setVisible(true);
							
							this.getView().byId("idItem9").setVisible(false);
						
							
						}else {
							if (varSeccion1 === "x") {
								this.getView().byId("idItem1").setVisible(true);
							} else {
								this.getView().byId("idItem1").setVisible(false);
							}

							if (varSeccion2 === "x") {
								this.getView().byId("idItem2").setVisible(true);
							} else {
								this.getView().byId("idItem2").setVisible(false);
							}

							if (varSeccion3 === "x") {
								this.getView().byId("idItem3").setVisible(true);
							} else {
								this.getView().byId("idItem3").setVisible(false);
							}

							if (varSeccion4 === "x") {
								this.getView().byId("idItem4").setVisible(true);
							} else {
								this.getView().byId("idItem4").setVisible(false);
							}

							if (varSeccion5 === "x") {
								this.getView().byId("idItem5").setVisible(true);
							} else {
								this.getView().byId("idItem5").setVisible(false);
							}

							if (varSeccion6 === "x") {
								this.getView().byId("idItem6").setVisible(true);
							} else {
								this.getView().byId("idItem6").setVisible(false);
							}

							if (varSeccion7 === "x") {
								this.getView().byId("idItem7").setVisible(true);
							} else {
								this.getView().byId("idItem7").setVisible(false);
							}

							if (varSeccion8 === "x") {
								this.getView().byId("idItem8").setVisible(true);
							} else {
								this.getView().byId("idItem8").setVisible(false);
							}
							this.getView().byId("idItem9").setVisible(false);
						}
					} else {
						this.getView().byId("idItem1").setVisible(false);
						this.getView().byId("idItem2").setVisible(false);
						this.getView().byId("idItem3").setVisible(false);
						this.getView().byId("idItem4").setVisible(false);
						this.getView().byId("idItem5").setVisible(false);
						this.getView().byId("idItem6").setVisible(false);
						this.getView().byId("idItem7").setVisible(false);
						this.getView().byId("idItem8").setVisible(false);
						this.getView().byId("idItem9").setVisible(false);
						this.getView().byId("idItem10").setVisible(false);
					}
				}.bind(this),
				error: function (oError) {
					// Mensaje de Alerta de que termino el tiempo de sesión
					var dialogMensajeSesion = new sap.m.Dialog({
						draggable: true,
						resizable: true,
						contentWidth: "auto",
						title: "Mensaje de alerta",
						content: [
							new sap.m.Label({
								text: "Se concluyo la sesión o no tiene acceso a internet.",
								wrapping: true,
								width: "100%"
							})
						],
						state: "Warning",
						type: "Message",
						endButton: new sap.m.Button({
							press: function () {
								//this.getRouter().navTo("Vista_Login");
								window.location.reload();
								dialogMensajeSesion.close();
							}.bind(this),
							text: "Aceptar"
						}),
						afterClose: function () {
							dialogMensajeSesion.destroy();
						},
						verticalScrolling: false
					});
					dialogMensajeSesion.open();
				}.bind(this)
			});
		},
        /* Obtiene los detalles de las facturas del usuario desde la base de datos utilizando una solicitud AJAX con paginación. 
        Filtra por el RUC del usuario y el RUC de la empresa, y organiza los datos por fecha de registro.
        Los resultados se almacenan en el modelo y se actualiza la interfaz con el número de registros de factura encontrados.
        Si hay error en la solicitud, se maneja mediante un contador de intentos y se actualiza la visibilidad de los elementos en la interfaz.
        Además, gestiona la visibilidad de elementos y el color del valor de un campo de entrada dependiendo de los datos obtenidos. */
		getDataResFacReg: function () {

			var oView = this.getView();
			var oModel = oView.getModel("myParam");
			oView.setModel(oModel);

			var url = "" + this.varTableURL + "/";
			var oModelJson = new sap.ui.model.odata.v2.ODataModel(url, true);

			var varUsuario = oModel.getProperty("/usuarioLogin");
			var varRUC = oModel.getProperty("/usuarioRuc");
			var allFilters = [];
			var sorters = [];
			var filter;
			var sorter;
			filter = new sap.ui.model.Filter("US_RUC", sap.ui.model.FilterOperator.EQ, varUsuario);
			allFilters.push(filter);
			filter = new sap.ui.model.Filter("EM_RUC", sap.ui.model.FilterOperator.EQ, varRUC);
			allFilters.push(filter);

			sorter = new sap.ui.model.Sorter("FC_FEC_REGISTRO", false);
			sorters.push(sorter);
			/*oModelJson.read("/" + this.varTableT_FAC + "?$format=json", {
				filters: allFilters,*/
            var oThis = this;
            var oModel9 = oThis.getView().getModel("myParam");
            this.oGlobalStop10 = "S";
            this.oGlobalIteracion0 = "0";
            oModel9.setProperty("/oListaVectorCabeceraDetalle", []);
            this.oEntrar = "N";
            while (this.oGlobalStop10 === "S") {
                $.ajax({
                    type: "GET",
                    async: false,
                    url: this.varTableURL + "/" + this.varTableT_FAC + "?$format=json&$skiptoken=" + this.oGlobalIteracion0 + "&$filter=US_RUC eq '" + varUsuario + "' and EM_RUC eq '" + varRUC + "'",
                    sorters: sorters,
                    success: function (response) {

                        var oDataHana = response.value;

                        console.log(oDataHana.length);
                        if (oDataHana.length !== 0) {

                            var oMatriz = oModel9.getProperty("/oListaVectorCabeceraDetalle");
                            var oVector = {};
                            if (oDataHana.length !== 0) {
                                for (var i = 0; i < oDataHana.length; i++) {
                                    oVector = {};
                                    oVector = oDataHana[i];
                                    oMatriz.push(oVector);
                                }
                                oModel9.setProperty("/oListaVectorCabeceraDetalle", oMatriz);
                            } else {
                                oModel9.setProperty("/oListaVectorCabeceraDetalle", []);
                            }
                            console.log(oModel9.getProperty("/oListaVectorCabeceraDetalle"));

                            var oParametro10 = parseInt(this.oGlobalIteracion0, 10);
                            oParametro10 = oParametro10 + 1000;
                            this.oGlobalIteracion0 = oParametro10.toString();
                            console.log(this.oGlobalIteracion0);
                            this.oGlobalStop10 = "S";
                        } else {
                            this.oGlobalStop10 = "N";
                            this.oEntrar = "S";
                        }

                        if (this.oEntrar === "S") {
                            var oVectorCabeceraDetalle = oModel9.getProperty("/oListaVectorCabeceraDetalle");
                            var oModelJSON = new sap.ui.model.json.JSONModel(oVectorCabeceraDetalle);
                            var tamTabla = oModelJSON.getData().length;
                            var vector = [];

                            var llave = {};
                            for (var i = 0; i < tamTabla; i++) {
                                llave = {};
                                llave.FC_FEC_REGISTRO = oModelJSON.getData()[i].FC_FEC_REGISTRO;
                                vector.push(llave);
                            }
                            oModel.setProperty("/listT_FAC_Details", vector);

                            //Reporte de factura
                            this.getView().byId("idItem7Registro").setValue(vector.length);

                            this.getView().byId("idItem7Registro").setValueColor("Good");
                            for (var j = 0; j < vector.length; j++) {
                                if (vector[j].FC_FEC_REGISTRO === "") {
                                    this.getView().byId("idItem7Registro").setValueColor("Error");
                                }
                            }
                            this.varGlobalContadorIniS++;
                            if ((this.varGlobalContadorIniS + this.varGlobalContadorIniE) === 3) {
                                this.getView().setBusy(false);
                                this.getItemVisibles();
                            }
                        }
                    }.bind(this),
                    error: function (oError) {
                        this.varGlobalContadorIniE++;
                        if ((this.varGlobalContadorIniS + this.varGlobalContadorIniE) === 3) {
                            this.getView().setBusy(false);
                            this.getItemVisibles();
                        }
                        this.oGlobalStop10 = "N";
                    }.bind(this)
                });
            }
		}
	});
});