<template>
	<div class="index">
		<h1>Index Page</h1>

		<NuxtLink to="/login">Login</NuxtLink>
	</div>
</template>

<script setup>
// const env = useRuntimeConfig()
const { getTechnique, techniqueGetAll } = frontendApi();
const getApiForm = async () => {
	// const res = await getTechnique({id: 1})
	const res = await techniqueGetAll();
	console.log(res);
};

// getApiForm();
</script>

<style lang="scss">
.index {
	color: $font-4F;
}
</style>
