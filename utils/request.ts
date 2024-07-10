import type { NitroFetchRequest } from "nitropack";
import type { FetchOptions } from "ofetch";

interface Params {
	url: NitroFetchRequest;
	params: FormData | FetchOptions<any>;
	method: "GET" | "POST";
	contentType: string | undefined;
	responseTypeText: "json";
}

export async function useCustomApi({ method, url, params, contentType, responseTypeText }: Params) {
	const env = useRuntimeConfig();
	const requestURL = env.public.API_BASE + url;
	const headers = {
		"Content-Type": contentType || "form-data"
	};
	try {
		const data = await $fetch(requestURL, {
			method,
			headers: method === "POST" ? undefined : headers,
			body: method === "POST" ? params : undefined,
			responseType: responseTypeText
		});
		return data;
	} catch (error) {
		console.error("Error occurred:", error);
		throw new Error("Failed to fetch data from the API");
	}
}
