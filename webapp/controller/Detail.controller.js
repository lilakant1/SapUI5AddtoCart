sap.ui.define([
    "sap/ui/core/mvc/Controller",
], (Controller) => {
    "use strict";
    // Controller logic goes here
    return Controller.extend("addtocartfiori.controller.Detail", {
        onInit: function() {
            // Initialization logic
        },

        onNavBackToDetail: function(){
            var oSplitApp = this.getView().getParent(); // get SplitApp instance
            oSplitApp.to("welcomePage"); 
        }
});
})