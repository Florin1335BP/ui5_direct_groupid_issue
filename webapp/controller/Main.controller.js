sap.ui.define(
	["./BaseController", "sap/ui/core/Fragment"],
	function (BaseController, Fragment) {
		"use strict";

		return BaseController.extend("myapp.controller.Main", {
			onBindObject(_, batch) {
				const vboxId = batch ? "batchVBox" : "directVBox";
				const model = batch ? "batchModel" : "catalogModel";
				const fragmentId = batch ? "batch" : "direct";

				this.byId(vboxId).bindObject({
					model,
					path: "/Orders(1)",
				});
				this.byId(Fragment.createId(fragmentId, "bindButton")).setVisible(
					false,
				);
				this.byId(
					Fragment.createId(fragmentId, "loadMoreContentButton"),
				).setVisible(true);
			},

			async onLoadMoreContent(_, batch) {
				const vboxId = batch ? "batchVBox" : "directVBox";
				const fragmentId = batch ? "batch" : "direct";
				const fragmentName = batch
					? "myapp.view.Batch2"
					: "myapp.view.DirectGroupId2";

				const moreContent = await this.loadFragment({
					name: fragmentName,
				});
				this.byId(vboxId).addItem(moreContent);
				this.byId(
					Fragment.createId(fragmentId, "loadMoreContentButton"),
				).setVisible(false);
			},
		});
	},
);
