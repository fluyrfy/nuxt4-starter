import { defineStore } from "pinia";

export const useVersionStore = defineStore("version", {
	state: () => ({
		version: false,
		isBeta: false
	}),
	actions: {
		setVersion(newVersion) {
			this.version = newVersion;
		},
		toggleBetaMode() {
			this.isBeta = !this.isBeta;
		}
	}
});
