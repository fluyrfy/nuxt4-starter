<template>
	<div class="defaultLayouts_header">
		<div class="YG_Pilot">
			<img src="/public/YG_Pilot_text.png" alt="YG_Pilot_logo" />
		</div>

		<div class="defaultLayouts_header--tool">
			<el-switch v-model="versionStore.version" active-text="v2" inactive-text="v1" />
			<el-button>
				<img src="/public/icon/group-add.svg" alt="" />
				<p>{{ $t("invite") }}</p>
			</el-button>
			<el-button>
				<p>{{ $t("help") }}</p>
			</el-button>
			<el-button @click="signOut">
				<p>{{ $t("signOut") }}</p>
			</el-button>
			<el-dropdown>
				<span class="el-dropdown-link">
					<img src="/public/icon/userimg.svg" alt="" />
				</span>
			</el-dropdown>
		</div>
	</div>
</template>

<script setup>
import { useVersionStore } from "~/stores/version";
const versionStore = useVersionStore();
const Cookies = useCookie("user");
const { account_logout } = frontendApi();
const signOut = () => {
	Cookies.value = null;
	navigateTo("/login");
	account_logout();
};
</script>

<style lang="scss">
.defaultLayouts_header {
	height: 36px;
	@include flex(center, space-between);
	.YG_Pilot {
		height: 100%;
		.img {
			max-width: 100%;
			max-height: 100%;
			display: block;
		}
	}

	&--tool {
		@include flex(center, center);
		.el-button {
			border-radius: 30px;
			border: 1px solid #d8d8d8;
			background-color: #f7f7f5;
			padding: 0 8px;
			transition: background-color 0.3s ease;
			img {
				margin: 0;
			}
			p {
				color: #adadad;
			}
			&:hover {
				background-color: #1b6fee;
				border-color: #ffffff;
				p {
					color: #ffffff;
				}
				img {
					filter: brightness(0) invert(1);
				}
			}
		}
		.el-button > * {
			transition: background-color 0.3s ease;
		}
		.el-button + .el-button {
			margin-left: 8px;
		}
		.el-dropdown {
			@include flex(center, center);
			margin-left: 8px;
			.el-dropdown-link {
				width: 36px;
				height: 36px;
				img {
					max-width: 100%;
					max-width: 100%;
					display: block;
				}
			}
		}
	}
}
</style>
