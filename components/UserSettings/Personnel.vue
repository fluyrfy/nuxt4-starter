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
    </div>
  </div>
</template>

<script setup lang="ts">
const memberSearch = ref('')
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
  }
}
</style>
