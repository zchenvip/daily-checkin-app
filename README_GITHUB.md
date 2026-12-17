# 📱 每日打卡 Android App

一个纯网页 + Capacitor 打包的安卓 App。

---

## 🚀 最快上手（3 步得到 APK）

### 第 1 步：创建 GitHub 仓库

1. 打开 https://github.com/new
2. Repository name 填 `daily-checkin-app`，选 **Private**（推荐）或 **Public**
3. 不要勾选 "Add a README"，直接 **Create repository**

### 第 2 步：上传这个文件夹

有两种方法，选一种：

**方法 A —— GitHub 网页直接上传（不用装 Git）**

1. 下载这个文件夹为 zip → 解压
2. 在 GitHub 仓库页面 → **Add file → Upload files**
3. 把解压后的**所有文件和文件夹**拖进去（包括 `.github/` 隐藏文件夹）
4. 下面 Commit message 填 "init" → **Commit changes**

**方法 B —— Git 命令行**

```bash
cd android-app
git init
git add .
git commit -m "init: daily check-in app"
git branch -M main
git remote add origin https://github.com/你的用户名/daily-checkin-app.git
git push -u origin main
```

### 第 3 步：等 GitHub Actions 自动构建

1. 去仓库页面点顶部的 **Actions** tab
2. 等绿色对勾 ✅ 出现（大概 3-5 分钟）
3. 点进去 → 滚动到底部 **Artifacts**
4. 下载 **daily-checkin-debug-apk** → 传到安卓手机 → 安装

> 如果 Actions 是灰色的，去 **Settings → Actions → General → Workflow permissions** 选 **Read and write permissions**。

---

## 🔄 以后怎么更新

### 改了网页内容之后：

```bash
# 1. 把最新的 daily-checkin.html 复制到 www/
cp /你的电脑上/daily-checkin.html www/index.html

# 2. 提交
git add www/index.html
git commit -m "update: 改了日记卡排版"
git push
```

push 完去到 Actions tab 等新的 APK 下载就行。

---

## 📦 工程结构

```
android-app/
├── www/
│   └── index.html              ← 📝 你的网页源码（改这里）
├── capacitor.config.ts        ← App 名字、ID、颜色
├── package.json               ← 依赖
├── .github/
│   └── workflows/
│       ├── build-apk.yml      ← push 自动构建 debug APK
│       └── build-release.yml  ← 打 tag 自动构建 release APK
├── .gitignore
└── README.md
```

> ⚠️ `android/` 目录**不需要提交**！Capacitor 会在 Actions 里自动生成，本地开发时第一次用 `npm run add:android` 即可。

---

## 🎨 想改 App 名字、图标

### 改 App 名字

编辑 `capacitor.config.ts`：
```ts
appName: '我的打卡',   // ← 改这里
```

### 改图标（两种方法）

**方法 1 —— 最快（用 AI 生成）**

1. 用 seedream 或任何 AI 生一张 **1024×1024** 的 PNG（粉色、你的 App 主题）

2. 把生成的图片放到项目根目录下（如 app-icon.png）
3. 在 `capacitor.config.ts` 中配置：
```ts
plugins: {
  SplashScreen: {
    launchShowDuration: 800,
    backgroundColor: '#fce7f3',
    showSpinner: false,
    icon: {
      android: 'res/drawable/app_icon.png',
      ios: 'Resources/assets/app_icon.png',
    },
  },
},
```

**方法 2 —— 手动生成**

1. 使用 [App Icon Generator](https://icon.kitchen/) 或 [ImageMagick]
2. 生成 1024×1024 PNG
3. 放到 `www/` 目录下，更新 `capacitor.config.ts` 的 `SplashScreen.icon.android` 和 `icon.ios`

---

## 📡 数据存储

本应用使用 `localStorage` 存储数据，数据存在于手机本地。如果清除浏览器数据，数据会被清除。

---

## 📋 License

MIT License - 见 [LICENSE](LICENSE) 文件。
