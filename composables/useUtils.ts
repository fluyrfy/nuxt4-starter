export const useUtils = () => {
	const hello = () => {
		console.log("Hello from useUser");
	};
	const envPath = () => {
		return useRuntimeConfig().public.API_BASE
	}
	return {
		hello,
		envPath
	};
};
