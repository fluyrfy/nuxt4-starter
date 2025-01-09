<template>
	<div class="defaultLayouts">
		<div class="defaultLayouts_element">
			<slot />
		</div>
	</div>
</template>

<script setup>
</script>

<style lang="scss">
.defaultLayouts {
	box-sizing: border-box;
	*,
	*::before,
	*::after {
		box-sizing: inherit;
	}
	&_element {
		height: calc(var(--vh, 1vh) * 100);
		overflow: hidden;
		padding: 20px;
	}
}
</style>
