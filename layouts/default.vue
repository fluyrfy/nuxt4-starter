<template>
	<div class="defaultLayouts">
		<div class="defaultLayouts_element">
			<LeftBar />
			<div class="defaultLayouts_page">
				<Header />
				<div class="defaultLayouts_body">
					<slot />
				</div>
			</div>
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
		@include flex(start, start, row);
	}
	&_page {
		width: 100%;
		height: 100%;
		margin-left: 10px;
	}

	&_body {
		width: 100%;
		height: calc(100% - 46px);
		overflow: auto;
		border-radius: 16px;
		margin-top: 10px;
		background-color: #fcfcfc;
		box-shadow: 0px 0px 20px 0px rgba(0, 0, 0, 0.15);
		position: relative;
		&::-webkit-scrollbar {
			width: 5px;
			z-index: 10;
			background: transparent;
		}
		&::-webkit-scrollbar-thumb {
			background: #c5c5c5af;
			border-radius: 8px;
		}
	}
}
</style>
