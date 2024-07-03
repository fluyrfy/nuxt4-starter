<template>
	<div class="loginPage">
		<div class="loginPage_element">
			<h1>Login Page</h1>
			<NuxtLink to="/">Index</NuxtLink>
		</div>
	</div>
</template>

<script setup>
definePageMeta({
	layout: "login"
});
</script>

<style lang="scss">
.loginPage {
	box-sizing: border-box;
	height: calc(var(--vh, 1vh) * 100);
	padding: 10px 10px 0 10px;
	overflow: hidden;
	*,
	*::before,
	*::after {
		box-sizing: inherit;
	}

	&_element {
		height: 100%;
		border-radius: 10px 10px 0 0;
		background-color: $bg-EFF4F6;
	}
}
</style>
