<template>
	<div class="indexPage">
		<div class="indexPage_element">
			<div class="defaultDiv">
				<div class="dialogue_logo">
					<img src="~/public/logoGIF/logo01.gif" alt="dialogue_logo" />
					<img src="~/public/logoGIF/dialogue_logo--ellipse 81.svg" alt="" />
				</div>

				<div class="linkToPage">
					<el-button type="primary" tag="a" :href="localePath('/dialogBox')">
						<img src="~/public/icon/emoji-people.svg" alt="" />
						<p>前往對話</p>
					</el-button>
				</div>
			</div>
			<!-- <div class="indexPage_body">
				<p>indexPage_body</p>
			</div> -->
		</div>
	</div>
</template>

<script setup>
</script>

<style lang="scss">
.indexPage {
	height: 100%;
	.dialogue_logo {
		width: 104px;
		img {
			max-width: 100%;
		}
		@include flex(center, center, column);
	}

	&_element {
		width: 100%;
		height: 100%;
		.defaultDiv,
		.indexPage_body {
			width: 100%;
			height: 100%;
			@include flex(center, center, column);
		}
		.linkToPage {
			width: 100%;
			margin-top: 5%;
			@include flex(center, center);
			.el-button {
				width: 100%;
				max-width: 340px;
				border-radius: 16px;
				padding: 26px 0;
				height: auto;
				border: 0px solid #f7f7f5;
				background: #f7f7f5;
				box-shadow: 0px 0px 20px 0px rgba(0, 0, 0, 0.15);
				p {
					color: #2f2f2f;
					margin-top: 10px;
				}
				span {
					flex-direction: column;
				}
			}
		}
	}
}
</style>