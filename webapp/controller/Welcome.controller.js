sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("addtocartfiori.controller.Welcome", {
        onInit: function(){
        },
        onPromotedNamePress: function(oEvent) {
     var oCtx = oEvent.getSource().getBindingContext("ProductJSONModel");
    var sProductId = oCtx.getProperty("ProductId");

    this.getOwnerComponent().getRouter().navTo("Master2", {
        ProductId: sProductId
    });
},
        	onSearch: function(oEvent) {
    var sQuery = oEvent.getParameter("newValue"); // liveChange gives newValue
    var oList = this.byId("gridList");
    var oBinding = oList.getBinding("items");

    if (!sQuery) {
        oBinding.filter([]); // reset filter if empty
        return;
    }

    // create filter for Name property
    var oFilter = new sap.ui.model.Filter(
        "Name",
        sap.ui.model.FilterOperator.Contains,
        sQuery
    );

    oBinding.filter([oFilter]);
}

    });
})