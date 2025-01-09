<template>
	<div class="dashboard">
		<div class="dashboard_body">
			<div class="dashboard_body--tool">
				<div class="searchInput">
					<img class="icon" src="public/icon/icons_searched-for.svg" alt="searchInput">
					<el-input v-model="searchInput" placeholder="Search" />
				</div>
				<el-radio-group v-model="styleType" class="styleBtn">
					<el-radio-button :value="1">
						<img src="public/icon/List_icon.png" alt="">
					</el-radio-button>
					<el-radio-button :value="2">
						<img src="public/icon/grid_icon.png" alt="">
					</el-radio-button>
				</el-radio-group>
			</div>
			<div class="dashboard_body--content">
				<div class="contentItem">
					<div class="contentItem_header">
						<h5>Welcome Back  YGP</h5>
					</div>
					<div class="contentItem_body">
						<img src="public/img/WelcomeBackYGP.png" alt="">
					</div>
				</div>
				<div class="contentItem">
					<div class="contentItem_header">
						<h5>Task</h5>
						<el-button class="createTask">
							<img src="public/img/CreateTask.png" alt="">
						</el-button>
					</div>
					<div class="contentItem_body">
						<div v-for="item,index in taskList" :key="index" class="contentItem_body--item">
							<div class="taskTitle">
								{{ item.title }}
							</div>
							<div class="taskList" :class="computedClass">
								<el-button class="addBtn" @click="addTask(item)" :disabled="isEditing(item)">+</el-button>
								<!-- 橫向 -->
								<client-only v-if="styleType === 2">
									<Swiper :slides-per-view="'auto'" :space-between="10">
										<swiper-slide v-for="list,listIndex in item.list" :key="listIndex" class="taskList_item" @click="clickTaskItem(item.list, list)" :class="{selected:hasBeenSelected(list)}">
											<template v-if="!list.edit">
												<div class="taskList_item--header">
													<p>{{ list.title }}</p>
													<client-only>
														<el-dropdown trigger="click" popper-class="taskList_more" placement="bottom-start" @visible-change="event => handleVisibleChange(event, list)">
															<el-button class="moreBtn" :class="{ 'is-active': list.moreIsShow }">
																<img src="public/icon/icons_more.png" alt="">
															</el-button>
															<template #dropdown>
																<el-dropdown-item @click.native="editTaskItem(list)">編輯</el-dropdown-item>
																<el-dropdown-item @click="removeTaskItem(item.list, listIndex)">刪除</el-dropdown-item>
															</template>
														</el-dropdown>
													</client-only>
												</div>
												<div class="taskList_item--contnet">
													{{ list.content }}
												</div>
											</template>
											<div v-else class="taskList_item--edit">
												<el-input v-model="list.title" placeholder="請填入主題" />
												<el-input v-model="list.content" type="textarea" :autosize="{ minRows: 2, maxRows: 4 }" placeholder="請填入內文"  />
												<div class="edit_footer">
													<el-button @click="list.edit = false">取消</el-button>
													<el-button>儲存</el-button>
												</div>
											</div>
										</swiper-slide>
									</Swiper>
								</client-only>
								<!--列表-->
								<template v-if="styleType === 1">
									<div v-for="list,listIndex in item.list" :key="listIndex" class="taskList_item" @click="clickTaskItem(item.list, list)" :class="{selected:hasBeenSelected(list)}">
										<template v-if="!list.edit">
											<div class="taskList_item--header">
												<p>{{ list.title }}</p>
												<client-only>
													<el-dropdown trigger="click" popper-class="taskList_more" placement="bottom-start" @visible-change="event => handleVisibleChange(event, list)">
														<el-button class="moreBtn" :class="{ 'is-active': list.moreIsShow }">
															<img src="public/icon/icons_more.png" alt="">
														</el-button>
														<template #dropdown>
															<el-dropdown-item @click.native="editTaskItem(list)">編輯</el-dropdown-item>
															<el-dropdown-item @click="removeTaskItem(item.list, listIndex)">刪除</el-dropdown-item>
														</template>
													</el-dropdown>
												</client-only>
											</div>
											<div class="taskList_item--contnet">
												{{ list.content }}
											</div>
										</template>
										<div v-else class="taskList_item--edit">
											<el-input v-model="list.title" placeholder="請填入主題" />
											<el-input v-model="list.content" type="textarea" :autosize="{ minRows: 2, maxRows: 4 }" placeholder="請填入內文"  />
											<div class="edit_footer">
												<el-button @click="list.edit = false">取消</el-button>
												<el-button>儲存</el-button>
											</div>
										</div>
									</div>
								</template>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
		<div class="dashboard_ygpAi">
			<Header />
			<div class="dashboard_ygpAi--Ai">
				<DialogBox />
			</div>
		</div>
	</div>
</template>

<script setup lang="ts">
const searchInput = ref<string>("");
const styleType = ref<number>(2);
const computedClass = computed(() => ({
  list: styleType.value === 1,
  grid: styleType.value === 2,
}));
const taskContentClick = ref<any>([]);
const isEditing = (item:any) => {
  return item.list && item.list.some((task:any) => task.edit === true);
};
const taskList = ref<any>([
	{
		id: '1',
		title: '產品瑕疵或損壞',
		list: [
			{
				id: '1-1',
				title: '功能不如預期',
				content: 'Inside the textInside the textInside the textInside the textInside the textInside the text'
			},
			{
				id: '1-2',
				title: '功能不如預期',
				content: 'Inside the textInside the textInside the textInside the textInside the textInside the text'
			}
		]
	},
	{
		id: '2',
		title: '產品瑕疵或損壞',
		list: [
			{
				id: '2-1',
				title: '功能不如預期',
				content: 'Inside the textInside the textInside the textInside the textInside the textInside the text'
			},
			{
				id: '2-2',
				title: '功能不如預期',
				content: 'Inside the textInside the textInside the textInside the textInside the textInside the text'
			}
		]
	}
])

const addTask = (item:any) => {
	const obj = {
		title: '新增的標題',
		content: '新增的內文',
		edit: true,
		moreIsShow: false
	}
	item.list.push(obj)
}
const clickTaskItem = (list:any, item:any) => {
	// 檢查是否已經選擇了該項目
	const hasIndex = taskContentClick.value.findIndex((id: any) => id === item.id);
	if (hasIndex !== -1) {
		taskContentClick.value.splice(hasIndex, 1);
	} else {
		list.forEach((task: any) => {
			const index = taskContentClick.value.findIndex((id: any) => id === task.id);
			if (index !== -1) {
				taskContentClick.value.splice(index, 1);
			}
		});
		taskContentClick.value.push(item.id);
	}
}
const hasBeenSelected = (item:any) => {
	const hasOne = taskContentClick.value.some((value:any) => value === item.id)
	return hasOne
}
const editTaskItem = (item:any) => {
	item.edit = !item.edit;
	item.moreIsShow = false;
}
const removeTaskItem = (list:any, index:number) => {
	list.splice(index, 1);
}
const handleVisibleChange = (val: boolean, item:any) => {
	item.moreIsShow = val;
}

</script>

<style lang="scss">
.dashboard{
	height: 100%;
	width: 100%;
	@include flex(start, start, row);
	&_body{
		width: 50%;
		height: 100%;
		padding-right: 10px;
	}
	&_body--tool{
		height: 26px;
		@include flex(center, flex-start);
		.searchInput{
			width: 100%;
			height: 26px;
			@include flex(center, flex-start);
			border-radius: 30px;
			background: #FFF;
			padding: 0 8px;
			.icon{
				width: 24px;
				flex-shrink: 0;
				margin-right: 8px;
			}
			.el-input__wrapper{
				box-shadow: none;
				padding: 0;
				.el-input__inner{
					height: 20px;
					line-height: 20px;
					font-size: 14px;
					color: #999999;
					&::placeholder{
						color: #D1D1D1;
					}
				}
			}
		}
		.styleBtn{
			flex-shrink: 0;
			margin-left: 10px;
			border-radius: 10px;
			padding: 2px;
			background: #E9E7E6;
			@include flex(center, flex-start);
			.el-radio-button__inner{
				width: 26px;
				height: 22px;
				padding: 0;
				border-radius: 8px;
				@include flex;
				background: transparent;
				border: 0;
				box-shadow: none;
				img{
					filter: grayscale(100%) brightness(80%);
					opacity: 0.6;
				}
			}
			.el-radio-button.is-active{
				.el-radio-button__inner{
					background: #FFF;
					img{
						filter: grayscale(0%) brightness(100%);
						opacity: 1;
					}
				}
			}
		}
	}
	&_body--content{
		height: calc(100% - 36px);
		margin-top: 10px;
		overflow-y: auto;
		overflow-x: hidden;
		padding-right: 4px;
		&::-webkit-scrollbar {
			width: 5px;
			z-index: 10;
			background: transparent;
		}
		&::-webkit-scrollbar-thumb {
			background: #c5c5c5af;
			border-radius: 8px;
		}
		.contentItem{
			&_header{
				padding-bottom: 5px;
				@include flex(center, flex-start);
				border-bottom: 1px solid #7F7F7F;
				h5{
					width: 100%;
					color: #717171;
					font-weight: 700;
				}
				.createTask{
					width: 134px;
					height: auto;
					padding: 3px 5px;
					flex-shrink: 0;
					margin-left: 5px;
					span{
						display: flex;
					}
				}
			}
			&_body{
				margin-top: 10px;
				img{
					width: 100%;
				}
			}
			&_body--item{
				margin-bottom: 10px;
				.taskTitle{
					height: 20px;
					@include flex(center, flex-start);
					font-size: 14px;
					color: #7F7F7F;
					margin-bottom: 10px;
				}
				.taskList{
					@include flex(stretch, flex-start);
					.addBtn{
						width: 20px;
						height: auto;
						border-radius: 8px;
						flex-shrink: 0;
						background: rgba(27, 111, 238, 0.08);
						span{
							font-size: 18px;
							font-weight: 700;
							color: #1B6FEE;
						}
					}
					.el-button.is-disabled.addBtn{
						background: #E1E1E1;
						cursor: default;
						span{
							color: #7F7F7F;
						}
					}
					&.list{
						flex-direction: column-reverse;
						.addBtn{
							width: 100%;
						}
						.taskList_item{
							width: 100%;
							border-radius: 8px;
							flex-direction: column;
							padding: 4px 6px;
							margin-bottom: 10px;
							&--header{
								@include flex(center, space-between);
								padding: 5px 0;
								border-bottom: 1px solid #E1E1E1;
								p{
									font-size: 16px;
									color: #717171;
								}
								.moreBtn{
									width: 24px;
									height: 24px;
									flex-shrink: 0;
									margin-left: 4px;
									border-radius: 50%;
									&.is-active, &:hover{
										background: rgba(27, 111, 238, 0.08);
									}
								}
							}
							&--contnet{
								padding: 5px 0;
								display: -webkit-box;
								-webkit-line-clamp: 3; // 限制显示三行
								line-clamp: 3; 
								-webkit-box-orient: vertical;
								overflow: hidden;
								text-overflow: ellipsis;
								font-size: 16px;
								color: #7A7A7A;
							}
						}
					}
					&.grid{
						.swiper{
							width: calc(100% - 30px);
							margin-left: 8px;
							padding: 4px;
							.taskList_item{
								width: auto;
								width: 200px;
								border-radius: 8px;
								padding: 4px 6px;
								box-shadow: 0px 4px 4px 0px rgba(0, 41, 102, 0.25);
								&--header{
									@include flex(center, space-between);
									padding: 5px 0;
									border-bottom: 1px solid #E1E1E1;
									p{
										font-size: 16px;
										color: #717171;
									}
									.moreBtn{
										width: 24px;
										height: 24px;
										flex-shrink: 0;
										margin-left: 4px;
										border-radius: 50%;
										&.is-active, &:hover{
											background: rgba(27, 111, 238, 0.08);
										}
									}
								}
								&--contnet{
									padding: 5px 0;
									display: -webkit-box;
									-webkit-line-clamp: 3; // 限制显示三行
									line-clamp: 3; 
									-webkit-box-orient: vertical;
									overflow: hidden;
									text-overflow: ellipsis;
									font-size: 16px;
									color: #7A7A7A;
								}
							}
						}
					}
					&_item{
						width: 100%;
						border: 1px solid #E1E1E1;
						background: #EFEFEF;
						transition: all 0.2s ease-in;
						cursor: pointer;
						&.selected{
							background: #FFF;
						}
					}

					&_item--edit{
						padding: 6px 2px;
						.edit_footer{
							@include flex;
							margin-top: 20px;
							.el-button{
								width: 100%;
								height: 26px;
								border-radius: 8px;
								font-size: 14px;
								color: #2F2F2F;
								margin: 0;
								border-radius: 0 0 8px 0;
								background: linear-gradient(180deg, #7098FF 0%, #366FFF 100%);
								span{
									color: #FFF;
									font-size: 16px;
								}
								&:first-child{
									background: #ffffff;
									border-radius: 0 0 0 8px;
									span{
										color: #1B6FEE;
									}
								}
							}
						}
						.el-textarea{
							margin-top: 4px;
							.el-textarea__inner{
								border-radius: 3px;
								padding: 5px;
								box-shadow: 0 0 0 1px #E1E1E1 inset;
							}
						}
						.el-input__wrapper{
							border-radius: 3px;
							padding: 0 5px;
							box-shadow: 0 0 0 1px #E1E1E1 inset;
							.el-input__inner{
								height: 26px;
								line-height: 26px;
								font-size: 16px;
								color: #2F2F2F;
							}
						}
					}
				}
			}
		}
		.contentItem+.contentItem{
			margin-top: 10px;
		}
	}
	&_ygpAi{
		width: 50%;
		height: 100%;
		padding-left: 10px;
		&--Ai{
			height: calc(100% - 46px);
			margin-top: 10px;
			border-radius: 16px;
			overflow: hidden;
			box-shadow: 1px 3px 4px 0px rgba(0, 41, 102, 0.15);
		}
	}
}

.el-dropdown__popper.taskList_more{
	width: 70px;
	.el-dropdown-menu__item{
		padding: 6px 8px;
		font-size: 14px;
		color: #2F2F2F;
		border-bottom: 1px solid #E1E1E1;
		&:hover{
			background: rgba(27, 111, 238, 0.08);
			color: #1B6FEE;
		}
		&:last-child{
			border-bottom: 0;
		}
	}
}
</style>