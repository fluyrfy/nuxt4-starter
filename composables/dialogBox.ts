export const dialogBox = () => {
	const questionDialog = ref([
		{
			type: 0,
			content: "您好請問有什麼能夠協助您"
		}
	]);

	return {
		questionDialog
	};
};
