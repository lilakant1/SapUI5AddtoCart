sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    return Controller.extend("addtocartfiori.controller.Master", {
    onInit: function() {
        // Initialization code here
        
    },

  onCategorySelect: function(oEvent) {
    var oModel = this.getView().getModel("ProductJSONModel"); //instance of model
    var aProducts = oModel.getProperty("/ProductCollection"); //get the property of model 

    // Get selected category text and data count
    var oSelected = oEvent.getSource().getBindingContext("ProductJSONModel").getProperty();
    var sCategory = oSelected.text;   // e.g., "Laptops"
    var iCount = oSelected.data;      // e.g., 10

    // Filter products in ProductCollection by category
    var aFilteredProducts = aProducts.filter(function(p){
        return p.Category === sCategory;
    });

    // Limit array to 'data' count
    aFilteredProducts = aFilteredProducts.slice(0, iCount);

    // Save filtered products to a model property for Master2
    oModel.setProperty("/FilteredProducts", aFilteredProducts);

    // Navigate to Master2 page
    var oSplitApp = this.getView().getParent();
    oSplitApp.to("master2");
}



});
} )