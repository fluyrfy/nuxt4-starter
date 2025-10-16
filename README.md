# Nuxt Starter

---

## 1) 快速開始

### 需求

- Node 20.19.3

### 一鍵啟動

    # 安裝依賴
    npm ci

    # 本地開發
    npm run dev

    # 建置產出
    npm run build

    # 本地預覽 (若適用)
    <start-script>   # 例：start:dev 或 start:stg

---

## 2) 指令對照表

> 對應 `package.json` 的 `scripts`；。

#### Core（啟動 / 建置）

| 目的         | 指令                 | 備註                                             |
| ------------ | -------------------- | ------------------------------------------------ |
| 安裝依賴     | `npm ci`             | 本地首次也可 `npm install`                       |
| 本地開發     | `npm run dev`        | 使用 `.env.development`（`nuxt dev --dotenv …`） |
| 建置         | `npm run build`      | 產出 `.output/`                                  |
| 啟動（dev）  | `npm run start:dev`  | 載入 `.env.development`                          |
| 啟動（stg）  | `npm run start:stg`  | 載入 `.env.staging`                              |
| 啟動（prod） | `npm run start:prod` | 載入 `.env.production`                           |

#### 品質（型別 / Lint / 格式化）

| 目的      | 指令                | 備註             |
| --------- | ------------------- | ---------------- |
| 型別檢查  | `npm run typecheck` | Nuxt typecheck   |
| Lint      | `npm run lint`      | ESLint 全專案    |
| Lint 修復 | `npm run lint:fix`  | 自動修復可修項目 |
| 格式化    | `npm run format`    | Prettier `-w .`  |

#### Git Hooks / 專案準備

| 目的               | 指令                  | 備註                              |
| ------------------ | --------------------- | --------------------------------- |
| 安裝後準備         | `npm run postinstall` | `nuxt prepare`                    |
| 設定 Husky         | `npm run prepare`     | 初始化 Husky、`chmod +x .husky/*` |
| lint-staged 執行器 | `npm run lint-staged` | 由 Husky hook 觸發                |

#### 產物框架（FSD 結構）

| 目的                 | 指令                         | 備註                    |
| -------------------- | ---------------------------- | ----------------------- |
| 產生 Entity（完整）  | `npm run gen:entity`         | `fsd e -s ui,model,api` |
| 產生 Feature（完整） | `npm run gen:feature`        | `fsd f -s ui,model,api` |
| 產生 Widget（完整）  | `npm run gen:widget`         | `fsd w -s ui,model`     |
| 產生 Entity（精簡）  | `npm run gen:entity:simple`  | `fsd e -s ui,model`     |
| 產生 Feature（精簡） | `npm run gen:feature:simple` | `fsd f -s ui,model`     |

#### 測試

| 目的       | 指令                   | 備註                             |
| ---------- | ---------------------- | -------------------------------- |
| 單元測試   | `npm test`             | Vitest（`"test": "vitest run"`） |
| 端對端測試 | `npm run test:e2e`     | Playwright                       |
| 安裝瀏覽器 | `npm run e2e:browsers` | `playwright install --with-deps` |

---

## 3) 設定與密鑰

- 環境檔：根目錄放置 .env\*
  - .env.development / .env.staging / .env.production
- 請勿把密鑰提交到 Git：改用 GitLab CI 變數或密鑰管理
- **命名規範**
  - **公開給瀏覽器**：`NUXT_PUBLIC_*`（例如：`NUXT_PUBLIC_API_BASE`）
  - **僅伺服器端**：`NUXT_*`（例如：`NUXT_API_SECRET`）
- **原則**
  - 值放 `.env.*`，**不要**在應用程式中用 `process.env.FOO`；改用 `useRuntimeConfig()`。
  - 在 `nuxt.config.ts` 只負責**宣告預設值**與型別。
- 優先順序（高→低）：GitLab CI 變數 ＞ .env.\* 檔 ＞ 預設值

---

## 4) 分支與發版

完整規範請見：[Git Flow Handbook](https://git.yuntek.com.tw/handbook/git-flow)

---

## 5) 程式品質

在 MR 與分支 Push 會跑以下檢查（依 .gitlab-ci.yml）：

- lint：規範程式風格
- typecheck：型別正確性
- test：單元測試
- test:e2e：E2E（只在送 staging 的 MR 或 staging 分支執行）

---

## 6) 環境與網址

| 環境        | 分支       | 範例網址                          |
| ----------- | ---------- | --------------------------------- |
| 開發 (dev)  | develop    | https://<project>-dev.example.com |
| 驗收 (stg)  | staging    | https://<project>-stg.example.com |
| 正式 (prod) | production | https://<project>.example.com     |

---

## 7) 專案結構

> 採用 [FSD (Feature-Sliced Design)](https://feature-sliced.design/) 思路：由「功能」拆分，而非僅由頁面或技術層拆分。

<pre>
project-root/
├─ .editorconfig
├─ .env.development
├─ .env.production
├─ .env.staging
├─ .eslintignore
├─ .eslintrc.cjs
├─ .gitignore
├─ .husky/
│  ├─ _
│  │  └─ .gitignore
│  └─ pre-commit
├─ .nvmrc
├─ .prettierignore
├─ .prettierrc
├─ README.md
├─ app/                              # Nuxt 應用根目錄（FSD 放在此層）
│  ├─ assets/                        # 樣式/圖片等資產（Nuxt 也支援專用 assets/ 根目錄）
│  │  └─ scss/
        ├─ base/
        │  └─ global.scss             # 入口（reset、normalize、:root CSS vars、排版）
        └─ tools/                     # 只放「工具」：變數、函式、mixin（不輸出 CSS）
          ├─ _variables.scss         # SASS 變數
          ├─ _mixins.scss            # 共用 mixins
          └─ _index.scss             # 統一匯出（@forward）
│  │  └─ images/
│  ├─ composables/                   # 可重用組合函式
│  │  └─ useExample.ts
│  ├─ entities/                      # FSD: 業務實體（User/Product…）
│  │  └─ example/
│  │     ├─ api/
│  │     │  └─ index.ts
│  │     ├─ model/
│  │     │  ├─ index.ts
│  │     │  └─ types.ts
│  │     └─ ui/
│  │        └─ ExampleCard.vue
│  ├─ features/                      # FSD: 使用者動作/用例（AddToCart/SignIn…）
│  │  └─ example/
│  │     ├─ model/
│  │     │  └─ index.ts
│  │     └─ ui/
│  │        └─ ExampleButton.vue
│  ├─ layouts/                       # 版型
│  │  └─ default.vue
│  ├─ middleware/                    # 中介層
│  │  └─ auth.global.ts
│  ├─ pages/                         # 路由頁
│  │  ├─ index.vue
│  ├─ plugins/                       # Nuxt 插件
│  │  └─ example.client.ts
│  ├─ server/                        # Nitro/伺服器端路由/處理
│  │  ├─ api/
│  │  └─ middleware/
│  │     └─ example.ts
│  ├─ shared/                        # FSD: 共用庫（ui/lib/api/config/types）
│  │  ├─ api/                        # HTTP 客戶端/端點封裝
│  │  │  └─ http.ts
│  │  ├─ config/                     # 常數/設定
│  │  │  └─ runtime.ts
│  │  ├─ lib/                        # 工具/helpers
│  │  │  └─ date.ts
│  │  ├─ types/                      # 型別定義
│  │  │  └─ common.ts
│  │  └─ ui/                         # 共用 UI 元件
│  │     └─ BaseButton.vue
│  ├─ stores/                        # Pinia stores
│  │  └─ counter.ts
│  ├─ utils/                         # 工具集
│  │  └─ logger.ts
│  └─ widgets/                       # FSD: 可複用頁級區塊（Header 等）
│     └─ example/
│        └─ ui/
│           └─ ExampleHeader.vue
├─ i18n/                             # 多國語言資源
│  └─ locales/
│     ├─ en.json
│     └─ zh-TW.json
├─ nuxt.config.ts                    # 只宣告預設/型別（值由 .env.* 注入）
├─ package.json
├─ playwright.config.ts
├─ public/                           # 靜態資源
│  └─ favicon.ico
├─ tests/                            # 測試（unit/e2e）
│  ├─ e2e/
│  │  └─ example.spec.ts
│  └─ unit/
│     └─ example.spec.ts
├─ tsconfig.json
└─ vitest.config.ts
</pre>

### FSD 約定

- 依賴方向：shared → entities → features → widgets → pages → app
- 共用程式放：shared/{ui, lib, api, config, styles}
- 實體放：entities/entity/{ui, model, api}
- 功能放：features/feature/{ui, model, api}
- Widget：由多個 feature/entity 組成，用於頁面區塊
- 頁面（pages）：只組版面與組裝，不直接呼叫低層模型
- 測試：就近（同資料夾）或集中 tests/，一致即可
- 命名：檔案 kebab-case；型別/類別 PascalCase；函式/變數 camelCase
- 匯出：每層提供 index.ts（barrel）匯出公開 API

### 參考資料

- 📘 [Applying FSD in Nuxt 3 (community example)](https://github.com/RomanVtiurin/nuxt3-feature-sliced)
- 🧱 [Feature-Sliced Architecture applied to Vue/Nuxt (discussion)](https://github.com/feature-sliced/documentation/discussions/483)

## CSS 命名與組織（FSD + BEM）

> 配合 FSD：每個 slice / feature / widget 的樣式限定在自己的範圍。

### 規範概要

- 採用 **BEM**：`Block__Element--Modifier`
- 每個 slice 的樣式都在該 slice 內，避免全域污染
- 禁用 ID 選擇器；避免深層複雜選擇器

### 命名原則

- Block 以該 slice/元件名為前綴，例如：`user-card`
- Element 僅一層：不寫 `user-card__header__title`
  - 方案 A：長元素名 `user-card__header-title`
  - 方案 B：把 `header` 拆成新的子 Block：`user-card-header`
- Modifier 僅描述狀態或樣式變體：`--highlighted`, `--disabled`

### 檔案位置（Nuxt 例）

- 共用工具（變數/mixins）：`app/assets/scss/tools/`
- 全域底層（reset/normalize/root vars）：`app/assets/scss/base/global.scss`
- 各 slice 的樣式放在該 slice 目錄下（例如 `app/widgets/user-card/ui/`）

### 範例 1：長元素名

SCSS：
.user-card {
display: grid;
gap: 12px;

&--highlighted { box-shadow: 0 0 0 2px var(--color-primary); }

&**header { display: flex; align-items: center; }
&**header-title { font-weight: 700; }
&\_\_header-actions { margin-left: auto; display: flex; gap: 8px; }

&**avatar { width: 40px; height: 40px; border-radius: 50%; }
&**name { font-size: 14px; }
}

模板（Vue/Nuxt）：

<div class="user-card user-card--highlighted">
  <div class="user-card__header">
    <h3 class="user-card__header-title">Alice</h3>
    <div class="user-card__header-actions">
      <button class="btn">Follow</button>
      <button class="btn">Message</button>
    </div>
  </div>

  <img class="user-card__avatar" />
  <div class="user-card__name">Alice</div>
</div>

### 範例 2：拆成子 Block

SCSS：
.user-card { /_ 外層卡片 _/ }
.user-card-header {
display: flex; align-items: center;
&**title { font-weight: 700; }
&**actions { margin-left: auto; display: flex; gap: 8px; }
}

模板：

<div class="user-card">
  <div class="user-card-header">
    <h3 class="user-card-header__title">Alice</h3>
    <div class="user-card-header__actions">...</div>
  </div>
</div>

### Do / Don't

Do

- `.product-card`, `.product-card__price`, `.product-card__price--sale`
- `.form-field`, `.form-field__label`, `.form-field__input`

Don't

- `.header`, `.btn`（無前綴且易污染）
- `#main .card > div:first-child span { ... }`（過度複雜）
- `user-card__header__title`（元素的元素）

**Maintainer:** Frank Liao (@frank.l)
