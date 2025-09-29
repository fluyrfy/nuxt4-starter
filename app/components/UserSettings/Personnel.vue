<template>
  <div class="userSettings-Personnel">
    <div class="addPersonnelLink">
      <p>{{ $t('addPersonnelLink') }}</p>
      <el-button class="lightblue">{{ $t('copyLink') }}</el-button>
    </div>
    <div class="personnelMember">
      <div class="personnelMember_header">
        <p>{{ $t('member') }}</p>
        <div dev-v-memberSearch class="memberSearch">
          <div class="icon">
            <img src="public/icon/icons_searched.svg" alt="" />
          </div>
          <el-input v-model="memberSearch" :placeholder="$t('enterToSearch')" />
        </div>
      </div>
      <div class="personnelMember_table">
        <el-table :data="tableData" empty-text=" ">
          <el-table-column :label="$t('user')">
            <template #default="scope">
              <div class="userItem">
                <div class="userItem_img">
                  <img src="/logo.gif" alt="" />
                </div>
                <div class="userItem_content">
                  <p>YG</p>
                  <p class="email">yunteng@gmail.com</p>
                </div>
              </div>
            </template>
          </el-table-column>
          <el-table-column :label="$t('settings')" width="100">
            <template #default="scope">
              <el-dropdown trigger="click">
                <el-button class="icons_more"
                  ><img src="public/icon/icons_more.png" alt=""
                /></el-button>
                <template #dropdown>
                  <el-dropdown-menu>
                    <el-dropdown-item>{{ $t('delete') }}</el-dropdown-item>
                  </el-dropdown-menu>
                </template>
              </el-dropdown>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const memberSearch = ref('')
const tableData = ref([{}])
</script>

<style lang="scss" scoped>
.userSettings-Personnel {
  .addPersonnelLink {
    height: 50px;
    margin-bottom: 10px;
    @include flex(center, space-between);
    border-bottom: 1px solid #e1e1e1;
    p {
      color: #2f2f2f;
    }
  }
  .personnelMember {
    padding: 10px 0;
    box-sizing: border-box;
    &_header {
      @include flex(center, space-between);
      .memberSearch {
        width: 140px;
        @include flex;
        ::v-deep(.el-input) {
          .el-input__wrapper {
            box-shadow: none;
            padding: 0 6px;
          }
        }
        .icon {
          @include flex;
        }
      }
    }
    &_table {
      padding: 10px;
      border-bottom: 1px solid #e1e1e1;
    }
    ::v-deep(.el-table) {
      width: 100%;
      .el-table__cell {
        border-bottom: 1px solid #999;
        background-color: #ffffff;
        &:nth-child(2) {
          text-align: center;
        }
        .cell {
          padding: 0 10px;
          font-size: 14px;
          color: #2f2f2f;
        }
        .userItem {
          @include flex(center, flex-start);
          cursor: default;
          .userItem_img {
            width: 36px;
            height: 36px;
            border-radius: 50%;
            margin-right: 10px;
            @include flex;
            img {
              max-width: 100%;
              display: flex;
            }
          }
          .userItem_content {
            p {
              font-size: 14px;
              color: #2f2f2f;
            }
            .email {
              color: #7e7e7e;
            }
          }
        }
        .icons_more {
          width: 24px;
          height: 24px;
          border-radius: 50%;
          overflow: hidden;
          &:hover {
            background-color: #eaf2f8;
          }
        }
      }
      .el-table__inner-wrapper:before {
        background-color: #999;
      }
    }
  }
}
</style>
