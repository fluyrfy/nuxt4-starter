// commitlint.config.js
export default {
  extends: ['@commitlint/config-conventional'],

  rules: {
    // ===== 只保留真正需要調整的規則 =====

    // 標題最大長度改成 72 (內建 100)
    'header-max-length': [2, 'always', 72],

    // 新增最小長度限制 (內建沒有)
    'header-min-length': [2, 'always', 10],

    // 新增禁止句號 (內建沒有)
    'header-full-stop': [2, 'never', '.'],

    // 強制全小寫 (比內建更嚴格)
    'scope-case': [2, 'always', 'lower-case'],
    // 'subject-case': [2, 'always', 'lower-case'],
  },

  // ===== Commit Types 參考 =====
  // feat: 新功能
  // fix: 修復 bug
  // docs: 文檔更新
  // style: 程式碼格式 (不影響邏輯)
  // refactor: 重構
  // perf: 效能優化
  // test: 測試
  // build: 建置系統或外部依賴
  // ci: CI/CD 設定
  // chore: 雜項 (工具、配置等)
  // revert: 回退
}
