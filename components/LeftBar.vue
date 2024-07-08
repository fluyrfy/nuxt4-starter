<template>
	<div class="CMPT-LeftBar">
		<div class="CMPT-LeftBar_tool">
			<el-button class="icon">
				<img src="~/public/icon/icons_minify.svg" alt="" />
			</el-button>
			<el-button class="icon">
				<img src="~/public/icon/filled.svg" alt="" />
			</el-button>
		</div>
		<div class="CMPT-LeftBar_body">
			<p>CMPT-LeftBar_body</p>
		</div>
	</div>
</template>

<script setup>
</script>

<style lang="scss">
.CMPT-LeftBar {
	height: 100%;
	width: 230px;
	flex-shrink: 0;
	border-radius: 10px;
	padding: 8px;
	background-color: #eff4f6;
	&_tool {
		padding: 0 8px;
		margin: 20px 0;
		@include flex(center, space-between);
	}

	&_body {
		height: calc(100% - 66px);
		overflow: auto;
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