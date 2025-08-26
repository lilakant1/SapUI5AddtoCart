sap.ui.define([
    "sap/ui/core/mvc/Controller",
], (Controller) => {
    "use strict";
    // Controller logic goes here
    return Controller.extend("addtocartfiori.controller.Master2", {
        onInit: function() {
            // Initialization logic
        },

        onBackToCategories: function(){
            var oSplitApp = this.getView().getParent(); // get SplitApp instance
            oSplitApp.to("master1"); 
        },

      onNavToProductList: function (oEvent) {
    var oItem = oEvent.getSource();

    // ✅ get ProductId from CustomData
    var sProductId = oItem.data("ProductId"); 

    // ✅ get model
    var oModel = this.getView().getModel("ProductJSONModel");

    var aProducts = oModel.getProperty("/ProductCollection");
    var iIndex = aProducts.findIndex(p => p.ProductId === sProductId);

    if (iIndex !== -1) {
        // get path like "/ProductCollection/3"
        var sPath = "/ProductCollection/" + iIndex;

        // get SplitApp
        var oSplitApp = this.getView().getParent().getParent();
        // Get the actual detail XMLView
var oDetailView = oSplitApp.getDetailPages()[0];   

        // bind detail page with product path
        oDetailView.bindElement({
            path: sPath,
            model: "ProductJSONModel"
        });

        // navigate to detail page
        console.log("Befire navigation");
        oSplitApp.toDetail(oDetailView);
        console.log("After navigation");
    }
},



_getProductIndexById: function (sProductId) {
    var aProducts = this.getView().getModel("ProductJSONModel").getProperty("/ProductCollection");
    return aProducts.findIndex(p => p.ProductId === sProductId);
}
});
})