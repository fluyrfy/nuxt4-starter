module.exports = {
	env: {
		browser: true,
		es2023: true
	},
	extends: ["@nuxtjs", "prettier", "@nuxtjs/eslint-config-typescript"],
	parserOptions: {
		ecmaVersion: 2023,
		sourceType: "module",
		// parser: '@typescript-eslint/parser'
	},
	plugins: ["prettier"],
	rules: {
		"no-undef": "off",
		"prettier/prettier": "error"
	}
};
