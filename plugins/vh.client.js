export default defineNuxtPlugin(() => {
	const setVh = () => {
		const vh = window.innerHeight * 0.01;
		document.documentElement.style.setProperty("--vh", `${vh}px`);
	};

	const setup = () => {
		// 在 setup() 内部注册生命周期钩子和事件监听器
		onMounted(() => {
			setVh();
			window.addEventListener("resize", setVh);
		});

		onBeforeUnmount(() => {
			window.removeEventListener("resize", setVh);
		});

		setVh();

		return {};
	};

	return { setup };
});
