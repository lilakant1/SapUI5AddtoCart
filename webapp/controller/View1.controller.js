sap.ui.define([
    "sap/ui/core/mvc/Controller"

], (Controller) => {
    "use strict";

    return Controller.extend("addtocartfiori.controller.View1", {
       onInit: function () {
   var oSplitApp = this.byId("SplitAppDemo");

    // Load Master1
    var oMaster1 = sap.ui.view({
        id: "master1",
        viewName: "addtocartfiori.view.Master", // path to Master1.view.xml
        type: sap.ui.core.mvc.ViewType.XML
    });

    // Load Master2
    var oMaster2 = sap.ui.view({
        id: "master2",
        viewName: "addtocartfiori.view.Master2", // path to Master2.view.xml
        type: sap.ui.core.mvc.ViewType.XML
    });

    //Load WelcomePage
    var oWelcomePage = sap.ui.view({
        id: "welcomePage",
        viewName: "addtocartfiori.view.Welcome",
        type: sap.ui.core.mvc.ViewType.XML
    })

    // Load Detail
    var oDetailPage = sap.ui.view({
        id: "detailView",
        viewName: "addtocartfiori.view.Detail", // path to Detail.view.xml
        type: sap.ui.core.mvc.ViewType.XML
    });

    // Add to SplitApp
    oSplitApp.addMasterPage(oMaster1);
    oSplitApp.addMasterPage(oMaster2);
    oSplitApp.addDetailPage(oWelcomePage);
    oSplitApp.addDetailPage(oDetailPage);

    // Set initial pages
    oSplitApp.toMaster("master1");
    oSplitApp.toDetail("welcomePage");
},


        getSplitAppObj: function () {
            return this.byId("SplitAppDemo");
        },

       



onNavBackToDetail: function () {
    this.byId("SplitAppDemo").backDetail();
}
    });
});