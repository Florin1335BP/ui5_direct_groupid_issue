sap.ui.define(["./BaseController"], function (BaseController) {
	"use strict";

	return BaseController.extend("myapp.controller.Main", {
		onBindObject() {
			this.byId("page").bindObject({
				model: "catalogModel",
				path: "/Orders(1)",
			})
			this.byId("bindButton").setVisible(false);
			this.byId("loadMoreContentButton").setVisible(true);
		},

		async onLoadMoreContent() {
			const moreContent = await this.loadFragment({
				name: "myapp.view.PageContent",
			});
			this.byId("page").addContent(moreContent);
			this.byId("loadMoreContentButton").setVisible(false);
		},
	});
});
