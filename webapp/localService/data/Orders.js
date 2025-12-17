module.exports = {
	getInitialDataSet() {
		const data = [];
		for (let i = 0; i < 50; i++) {
			data.push({
				OrderID: i,
			});
		}
		return data;
	},
	executeAction: function (actionDefinition, actionData, keys) {
		console.log("Updating the data for " + JSON.stringify(keys));
		if (keys.OrderID === "1") {
			this.throwError("Testing Error", 400, {
				error: { message: "Not Allowed on this object", code: "123" },
			});
		} else {
			this.base.updateEntry(keys, { description: "My Custom Description" });
		}
	},
};
