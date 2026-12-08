<div align="center">

# 🐾 Antigravity Gemini 娘桌面伴侣 v4.0

**为 Google Antigravity 2.0 打造的粉金异瞳「Gemini 娘」独立桌面宠物**  
**106 款原生 720p 24fps VP9-Alpha 透明真动画 · 6 态 AI 工作实时联动 · 零改写 `app.asar`**

<p>
  <a href="https://github.com/Chenxuan-Xie/antigravity-gemini-pet/actions/workflows/verify.yml"><img src="https://img.shields.io/github/actions/workflow/status/Chenxuan-Xie/antigravity-gemini-pet/verify.yml?branch=main&label=CI&style=flat-square" alt="CI" /></a>
  <img src="https://img.shields.io/badge/version-v4.0.0-8b5cf6?style=flat-square" alt="Version v4.0.0" />
  <img src="https://img.shields.io/badge/animations-106%20HD%20WebM%20(Core%2018%20内置)-ec4899?style=flat-square" alt="106 HD WebMs" />
  <img src="https://img.shields.io/badge/video-720p%2024fps%20VP9--Alpha-06b6d4?style=flat-square" alt="720p 24fps VP9-Alpha" />
  <img src="https://img.shields.io/badge/app.asar-零改写%20Zero--Patch-10b981?style=flat-square" alt="Zero app.asar Patch" />
  <img src="https://img.shields.io/badge/Windows-10%2F11-0078d4?style=flat-square" alt="Windows 10/11" />
  <img src="https://img.shields.io/badge/macOS-12%2B%20Beta-1f2937?style=flat-square&logo=apple" alt="macOS 12+ Beta" />
  <img src="https://img.shields.io/badge/node-%3E%3D22-339933?style=flat-square" alt="Node.js 22+" />
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-f59e0b?style=flat-square" alt="MIT License" /></a>
</p>

<p>
  <b>简体中文</b> · <a href="docs/README_en.md">English</a> · <a href="#-快速开始一键独立安装">一键安装</a> · <a href="#-解锁全量-106-款高清动画包">106 动作扩展包</a> · <a href="#-实机动态演示">实机演示</a> · <a href="#-完整-106-动作图鉴与目录">全量目录</a>
</p>

<img src="docs/assets/demo-dual-theme.gif" alt="Gemini 娘桌宠 v4.0 浅色与深色双主题实机动态演示" width="960" />

<p><sub>▲ 浅色暖白 / 深色暖炭黑双主题实机动态演示（原生 VP9-Alpha 透明通道 · A/B 双缓冲零闪烁 · 贴合聊天输入框右上角零裁切）</sub></p>

</div>

> 💡 **这是 [antigravity-enhancement-suite](https://github.com/Chenxuan-Xie/antigravity-enhancement-suite) 中「Gemini 娘桌面伴侣」模块的官方独立仓库。**  
> 如果你**只想轻量安装桌面宠物**，直接用本仓库即可；如果你还需要 **Claude 双色皮肤、3,059 词条中文汉化、多账号热切、第三方 API 中转、精确 Token 统计** 等 19 项完整功能，欢迎前往主套件仓库（两者端口完全兼容，自动安全共存）。

---

## ✨ 核心亮点

| 特性 | 说明 |
| :--- | :--- |
| 🎬 **106 款原生 720p 真透明动画** | 全部采用 `1280×720 @ 24fps` **VP9-Alpha** 透明 WebM，逐帧精抠，彻底告别静态贴图与黑边；仓库默认内置 **核心 18 款** 高频动画（约 55 MB）即装即用，另可一行命令解锁全部 **106 款** |
| 🤖 **6 态 AI 工作实时联动** | 自动感应 Antigravity 对话状态，实时演绎 **思考冒泡 / 忙碌调用工具 / 清点归档 / 等待审批 / 任务成功庆祝 / 异常垂头冒汗** |
| 🏮 **公历 + 农历节日自动装扮** | 零依赖 `Intl` 中国农历引擎，自动识别 **春节、端午、七夕、中秋、情人节、万圣节、圣诞节、生日、深夜暖灯** 等 9 种时节氛围（也支持右键手动预览） |
| 🎲 **全量随机池 + 零文字气泡** | 默认开启全量自动随机播放池（内置近期防重复队列），新增或放入自制 `.webm` 自动生效；支持一键开启 **零文字气泡模式**，动作照常演绎绝不遮挡代码与对话 |
| 🧲 **物理交互 + 自由缩放** | 慢拖沿输入框停靠、快拖甩抛带重力弹跳；**`Ctrl + 滚轮`** 支持 `64–180px` 无级缩放（含 4 档预设）；内置 **7 组萌音 WAV 音效** 与好感度计数 |
| 🛡️ **零改写 `app.asar` · 跨端口记忆** | 纯外部本地 CDP 无侵入注入，永不篡改官方安装包；偏好设置自动持久化到 `data/pet-prefs.json`，Antigravity 重启切换随机端口也不会丢失尺寸、位置与开关状态 |

---

## 🎥 实机动态演示

> 以下 3 组 GIF 均直接由 Chromium 渲染本仓库真实 `VP9-Alpha` 透明 WebM 录制，所见即所得。

### 1. 🤖 6 态 AI 实时工作联动（全部内置于核心包，装完即有）

<div align="center">
  <img src="docs/assets/demo-work-states.gif" alt="Gemini 娘 6 态 AI 实时工作联动动态演示" width="960" />
</div>

- `work_think` **深度思考冒泡** — 模型推理规划中
- `work_tool` **忙碌调用工具** — 执行终端命令 / 读写代码 / 检索
- `work_result` **清点归档结果** — 汇总输出与生成摘要
- `work_wait` **等待人工审批** — 提醒确认高风险操作（带提示音）
- `work_success` **任务成功庆祝** — 构建通过 / 回答完成撒彩带
- `work_error` **异常垂头冒汗** — 报错时温柔提醒

### 2. 🏮 传统佳节、四季时节 × 21 & 「吃什么」美食 × 12

<div align="center">
  <img src="docs/assets/demo-festivals-food.gif" alt="Gemini 娘节日装扮与美食系列动态演示" width="960" />
</div>

> 展示片段：`sea_lion_dance` 舞狮头 · `fireworks` 放烟花 · `sea_hongbao` 收红包 · `sea_christmas` 装点圣诞树 · `eat_hotpot` 涮火锅 · `eat_crab` 吃大闸蟹（通过 [106 动作高清包](#-解锁全量-106-款高清动画包) 一键解锁）。

### 3. 🎻 玩耍才艺 × 27 & 日常小动作 × 20 & 点击回应 × 5

<div align="center">
  <img src="docs/assets/demo-play-daily.gif" alt="Gemini 娘玩耍才艺与日常互动动态演示" width="960" />
</div>

> 展示片段：`play_gemini_stars` 双子星召唤术 · `play_violin` 小提琴演奏 · `play_cube` 玩魔方 · `act_nap` 原地小憩 · `act_code` 全息写代码 · `click_happy` 轻戳开心跃动。

### 4. 🖼️ 双主题全景与右键控制面板

<div align="center">
  <img src="docs/assets/showcase-gemini-pet.png" alt="Gemini 娘双主题工作台全景与控制面板" width="960" />
</div>

---

## 🚀 快速开始（一键独立安装）

### 环境要求

- **操作系统**：**Windows 10 / 11** 或 **macOS 12+（Apple Silicon / Intel）**
- **宿主应用**：Google Antigravity 2.0
- **运行环境**：[Node.js 22 LTS 或更高版本](https://nodejs.org/)（零第三方 npm 依赖；Windows 可 `winget install OpenJS.NodeJS.LTS`，macOS 可 `brew install node@22`）

### 📦 按系统选择对应版本（[前往 Releases 下载独立安装包](https://github.com/Chenxuan-Xie/antigravity-gemini-pet/releases)）

| 系统版本 | 独立安装包 | 安装方式 |
| :--- | :--- | :--- |
| **🪟 Windows 10 / 11** | `antigravity-gemini-pet-windows-v4.0.0.zip` | 解压后双击 **`双击一键安装.cmd`**（或运行 `install.ps1`） |
| **🍎 macOS 12+ (Beta)** | `antigravity-gemini-pet-macos-v4.0.0.tar.gz` | 解压后运行 **`bash ./install.sh`**（或右键打开 `双击一键安装.command`） |

### ⚡ 或使用在线一行命令安装（免手动下载，推荐）

**🪟 Windows（PowerShell）：**

```powershell
irm https://raw.githubusercontent.com/Chenxuan-Xie/antigravity-gemini-pet/main/install-online.ps1 | iex
```

**🍎 macOS（Terminal · 零改动 `Antigravity.app` 代码签名）：**

```bash
curl -fsSL https://raw.githubusercontent.com/Chenxuan-Xie/antigravity-gemini-pet/main/install-online.sh | bash
```

*(本地安装时若想一步到位顺便下载全量 106 款动画：Windows 加 `-WithFullPack`，macOS 加 `--with-full-pack`。)*

> **安装器会做什么？**
> 1. 将独立运行时复制到 `~/.gemini/antigravity-gemini-pet`（重复安装自动保留偏好设置与已下载的额外 `.webm` 动画）。
> 2. **Windows**：逐字节备份并无感包装桌面 / 开始菜单的 `Antigravity.lnk`；**macOS**：绝不写入 `/Applications/Antigravity.app` 内部，而是生成独立启动器 **`~/Applications/Antigravity Pet.app`**（复制官方图标，可拖入 Dock 常驻，完整保留 Apple 代码签名）。
> 3. 均通过 `--remote-debugging-port=0 --remote-debugging-address=127.0.0.1` 与实时系统代理（Windows 注册表 / macOS `scutil`）无侵入挂载。

---

## 📦 解锁全量 106 款高清动画包

仓库本体为了保持克隆轻快，默认内置 **核心 18 款** 高频动画（待机、拖拽、5 组点击、4 组移动转向、6 态工作联动、吃 Token，约 `55 MB`）。  
运行下方任意一种方式，即可下载安装全部 **106 款原生 720p 24fps VP9-Alpha 透明动画**（压缩包约 `356 MB`，复用 [GitHub Release `pet-pack-v4.0`](https://github.com/Chenxuan-Xie/antigravity-enhancement-suite/releases/tag/pet-pack-v4.0)）：

**在线一键安装（双平台均自动识别独立版与完整增强套件目录）：**

```powershell
# Windows (PowerShell)
irm https://raw.githubusercontent.com/Chenxuan-Xie/antigravity-gemini-pet/main/install-full-pack.ps1 | iex
```

```bash
# macOS (Terminal)
curl -fsSL https://raw.githubusercontent.com/Chenxuan-Xie/antigravity-gemini-pet/main/install-full-pack.sh | bash
```

**离线安装（适合浏览器先手动下载 `gemini-pet-v4-106-hd-pack.zip`）：**

```powershell
# Windows
powershell -ExecutionPolicy Bypass -File .\install-full-pack.ps1 -ZipPath "D:\Downloads\gemini-pet-v4-106-hd-pack.zip"
```

```bash
# macOS
bash ./install-full-pack.sh --zip ~/Downloads/gemini-pet-v4-106-hd-pack.zip
```

> 🔄 **无需重启热生效**：解压完成后，运行中的桌宠会在 **45 秒内自动扫描新素材**；也可以右键 Gemini 娘点击 **「🔄 重新扫描素材」** 立刻解锁全部 `106/106` 动作！

---

## 🎮 交互手势与个性化设置

| 操作 | 效果 |
| :--- | :--- |
| **左键单击** | 随机触发 5 组点击回应动画（开心跃动 / 害羞 / 傲娇 / 挠痒 / 挥手）与萌音 WAV 音效，累计好感度 |
| **慢速拖拽** | 沿聊天输入框顶部边缘微调停靠位置，或拖出进入 **自由桌面悬浮模式** |
| **快速甩抛** | 触发 `drag` 悬空反馈与重力弹跳物理效果（临界阻尼 + 落地反弹 + 摩擦停驻） |
| **`Ctrl + 鼠标滚轮`** | **`64–180px` 无级缩放**，并自动记忆为自定义尺寸（也可在右键菜单选 `迷你 72 / 紧凑 96 / 标准 122 / 大号 152`） |
| **右键单击** | 打开分类点播与设置面板：按分类即时点播任意动作、开关随机池、切换 9 种节日装扮、调节音量/气泡透明度 |
| **零文字气泡模式** | 右键面板关闭文字气泡后，所有动作、道具与节日特效照常演绎，彻底不弹出文字框 |
| **勿扰 / 静音 / 贴边隐藏** | 一键开启勿扰（暂停自主随机打断）、静音、固定防误触、或贴边收起小露头 |
| **自动记忆设置** | 所有尺寸、位置、开关、随机池、待办事项与好感度均通过 `POST /api/suite/pet-prefs` 原子写入 `data/pet-prefs.json` |

---

## 📚 完整 106 动作图鉴与目录

<div align="center">
  <img src="docs/assets/gemini-pet-catalog-106.png" alt="Gemini 娘 v4.0 全量 106 动作视觉总览图鉴" width="960" />
</div>

### 分类统计

| 分类 | 动作数 | 核心内置 | 扩展包新增 | 代表动作 |
| :--- | :---: | :---: | :---: | :--- |
| ✦ **核心基础** (`core`) | 2 | **2** | 0 | 待机呼吸休闲、拖拽悬空反馈 |
| ♥ **点击互动** (`clicks`) | 5 | **5** | 0 | 开心跃动、害羞惊讶、傲娇生气、挠痒咯咯笑、元气挥手 |
| 🏃 **移动转向** (`moves`) | 4 | **4** | 0 | 东张西望、螃蟹走路、原地漂浮踏步、原地左转奔跑 |
| 🔧 **AI 工作联动** (`work`) | 6 | **6** | 0 | 思考冒泡、忙碌点按、清点归档、等待审批、雀跃庆祝、报错冒汗 |
| 💰 **余额状态** (`balance`) | 6 | 0 | 6 | 钱袋满溢、金袋叮当、钱袋如常、数金皱眉、袋空如洗、分文不剩 |
| 💬 **碎碎念** (`whisper`) | 3 | 0 | 3 | 擦桌碎碎念、发呆碎碎念、对屏碎碎念 |
| ✨ **日常小动作 & 彩蛋** (`daily`) | 20 | 0 | 20 | 写代码、原地小憩、悠闲哼歌、伸懒腰、偷吃零食、深度思考碎碎念 |
| 🎮 **玩耍与才艺** (`play`) | 27 | 0 | 27 | 双子星召唤术、小提琴演奏、玩魔方、星光泡泡、宅舞、撸猫、荡秋千 |
| 🍜 **「吃什么」美食** (`eat`) | 12 | **1** | 11 | 吃 Token（内置）、涮火锅、大闸蟹、糖葫芦、长寿面、冰淇淋、西瓜 |
| 🎆 **时节与传统佳节** (`season`) | 21 | 0 | 21 | 放烟花、舞狮头、收红包、写福字、中秋月饼、端午粽子、圣诞树、南瓜灯 |
| **合计** | **106** | **18** | **88** | 全部为原生 `1280×720 @ 24fps` VP9-Alpha 透明 `.webm` |

<details>
<summary><b>📖 展开查看全部 106 项动作 ID 与中英文对照表（<code>✦</code> 表示仓库默认内置的核心 18 款）</b></summary>

#### 核心基础（2）
- ✦ `idle` — 待机呼吸休闲 (`Idle Breathing`)
- ✦ `drag` — 被鼠标拖拽悬空反馈 (`Dragged Dangling`)

#### 点击互动（5）
- ✦ `click_happy` — 开心跃动 (`Happy Jump`)
- ✦ `click_shy` — 害羞惊讶 (`Shy Blush`)
- ✦ `click_tsundere` — 傲娇生气 (`Tsundere Hmph`)
- ✦ `click_tickle` — 挠痒咯咯笑 (`Tickled Giggle`)
- ✦ `click_wave` — 元气挥手 (`Cheerful Wave`)

#### 移动转向（4）
- ✦ `turn` — 东张西望 (`Look Around`)
- ✦ `move_crab` — 螃蟹走路 (`Crab Walk`)
- ✦ `move_step` — 原地漂浮踏步 (`Bouncy Step`)
- ✦ `move_run` — 原地左转奔跑 (`Sprint & Stumble`)

#### AI 实时工作联动（6）
- ✦ `work_think` — 思考冒泡 (`Work Thinking`)
- ✦ `work_tool` — 忙碌点按 (`Work Tooling`)
- ✦ `work_result` — 清点归档 (`Work Archiving`)
- ✦ `work_wait` — 原地踱步张望 (`Work Waiting`)
- ✦ `work_success` — 雀跃庆祝 (`Work Success`)
- ✦ `work_error` — 垂头叹气冒汗 (`Work Error`)

#### 余额状态（6）
- `bal_full` — 钱袋满溢 (`Balance Overflowing`)
- `bal_jingling` — 金袋叮当 (`Balance Jingling`)
- `bal_normal` — 钱袋如常 (`Balance Steady`)
- `bal_frown` — 数金皱眉 (`Balance Counting`)
- `bal_empty` — 袋空如洗 (`Balance Almost Empty`)
- `bal_zero` — 分文不剩 (`Balance Zero`)

#### 碎碎念（3）
- `whisper_wipe` — 擦桌碎碎念 (`Whisper Wiping`)
- `whisper_daydream` — 发呆碎碎念 (`Whisper Daydreaming`)
- `whisper_screen` — 对屏碎碎念 (`Whisper To Screen`)

#### 日常小动作 & 思考彩蛋（20）
- `act_hum` — 悠闲哼歌 · `act_stretch` — 超大伸懒腰 · `act_knock` — 原地敲击桌面 · `act_squish` — 重力下蹲压缩
- `act_yawn` — 哈欠连天 · `act_nap` — 原地小憩沉眠 · `act_curtsy` — 星光礼裙屈膝礼 · `act_startled` — 被吓一跳
- `act_spin` — 360° 旋转展示 · `act_sneak_snack` — 偷吃零食被抓住 · `act_tail_pat` — 蓬松猫尾拍地 · `act_doze_wake` — 打瞌睡被惊醒
- `act_mirror` — 照镜子 · `act_outfit_try` — 整体换装试色 · `act_note` — 轻快记录 · `act_code` — 写代码
- `act_fan` — 摇扇纳凉 · `act_brush_teeth` — 晨间刷牙 · `txt_what_eat` — 是啊，吃什么 · `txt_deep_think` — 深度思考碎碎念

#### 玩耍与才艺（27）
- `play_cube` — 玩魔方 · `play_car` — 玩玩具汽车 · `play_bubbles` — 星光泡泡魔法 · `play_pop_orb` — 跳跃抓碎星光球
- `play_gamer_rage` — 玩游戏气急败坏 · `play_watergun` — 玩水枪 · `play_violin` — 小提琴演奏 · `play_gemini_stars` — 双子星召唤术
- `play_waltz` — 星光华尔兹 · `play_swing_dance` — 轻快摇摆舞 · `play_idol_dance` — 可爱宅舞 · `play_balloon` — 吹气球
- `play_animals` — 动物环绕 · `play_kite` — 放风筝 · `play_gift` — 拆礼物 · `play_dove` — 变鸽子
- `play_cards` — 扑克魔术 · `play_top` — 抽陀螺 · `play_flute` — 吹笛子 · `play_butterflies` — 蝴蝶蜜蜂环绕
- `play_pet_cat` — 撸猫 · `play_magic_flower` — 凭空生花 · `play_rocking_horse` — 骑木马 · `play_juggle` — 三球抛接
- `play_shuttlecock` — 踢毽子 · `play_gomoku` — 下五子棋 · `play_swing` — 荡秋千

#### 「吃什么」美食（12）
- ✦ `eat_token` — 吃 Token · `eat_rice` — 吃白饭 · `eat_snack` — 大口吃零食 · `eat_breakfast` — 吃早餐
- `eat_lunch` — 吃午餐 · `eat_dinner` — 吃晚餐 · `eat_icecream` — 吃冰淇淋融化 · `eat_crab` — 吃大闸蟹
- `eat_tanghulu` — 吃糖葫芦 · `eat_noodles` — 吃长寿面 · `eat_watermelon` — 吃西瓜 · `eat_hotpot` — 涮火锅

#### 时节与传统佳节（21）
- `fireworks` — 放烟花 · `sea_leaves` — 被落叶淹没 · `sea_mooncake` — 中秋赏月吃月饼 · `sea_snowman` — 堆雪人
- `sea_zongzi` — 吃粽子 · `sea_niangao` — 吃年糕 · `sea_qingtuan` — 吃青团 · `sea_laba` — 吃腊八粥
- `sea_chongyang` — 吃重阳糕 · `sea_hongbao` — 收红包 · `sea_fu` — 写福字 · `sea_qixi` — 穿针乞巧
- `sea_lion_dance` — 舞狮头 · `sea_pumpkin` — 讨糖南瓜灯 · `sea_chrysanthemum` — 插茱萸赏菊 · `sea_river_lantern` — 放河灯
- `sea_ghost` — 萌化小幽灵 · `sea_christmas` — 装点圣诞树 · `sea_sky_lantern` — 放孔明灯 · `sea_tangyuan` — 吃汤圆
- `sea_dumpling` — 吃饺子

</details>

---

## 🎨 放入自定义 `.webm` 动画

支持将你自己的透明背景 **VP9-Alpha `.webm`** 动画（命名符合 `[a-z0-9_-].webm`）直接放入：

```text
~/.gemini/antigravity-gemini-pet/assets/webm/
```

1. **替换内置动作**：同名覆盖（例如 `idle.webm`、`work_think.webm`）即可替换对应动作。
2. **新增扩展动作**：放入任意新 `.webm` 文件后，点击桌宠右键菜单 **「🔄 重新扫描素材」**（或等待 45 秒），即可自动出现在菜单与随机池中！
3. **升级不丢失**：重新运行 `install.ps1` 时会增量保留所有既有 `.webm` 文件与 `data/pet-prefs.json`。

---

## 🔒 架构、安全与隐私

- **纯本机回环**：`core/pet-server.mjs` 仅监听 `127.0.0.1`（默认 `19823`，若已被未启用桌宠的程序占用则自动回退 `19829`；若检测到完整增强套件已开启桌宠接口则直接安全复用）。
- **严格隔离防护**：校验 `Host` 与 `Origin` 阻断跨站请求；静态素材接口实施正则白名单 + `realpathSync` 符号链接逃逸防护 + HTTP `206` Range 流式读取；偏好写入严格清洗字段并采用临时文件原子替换。
- **自动随应用退场**：Antigravity 退出后，独立素材服务约 45 秒后自动优雅退出，不长驻后台耗内存。
- **零遥测、零云端上传**：除你主动运行在线安装脚本或下载 106 动作扩展包外，运行时**零外网请求**。

<details>
<summary><b>📂 仓库目录结构</b></summary>

```text
antigravity-gemini-pet/
├── core/
│   ├── pet-widget.js          # 桌宠前端核心（A/B 双缓冲渲染、AI 6 态感应、物理拖拽、9 种节日与设置面板）
│   └── pet-server.mjs         # 零依赖本地回环素材与偏好持久化 HTTP 服务
├── assets/
│   ├── sprites/idle.png       # 首帧高清占位立绘
│   ├── sounds/*.wav           # 7 组定制萌音 WAV 音效
│   └── webm/*.webm            # 默认内置的核心 18 款 720p 24fps VP9-Alpha 透明动画
├── tools/
│   ├── install-pet.cjs        # 独立安装器（增量合并、保留扩展包与偏好）
│   ├── uninstall-pet.cjs      # 无损卸载器（还原原始快捷方式）
│   ├── launch-pet.cjs         # 零改写启动器（透传系统代理 + 开启本地随机 CDP 端口）
│   ├── boot-pet.cjs           # 服务自检与 Node 22 原生 WebSocket CDP 热注入
│   ├── shortcut-helper.cjs    # Windows .lnk 逐字节备份与无损还原
│   ├── start-pet-silent.vbs   # 零黑框静默启动封装
│   ├── agy-paths.cjs          # Antigravity / Node 路径自动探测
│   ├── cdp-discovery.cjs      # DevToolsActivePort 与进程端口安全发现
│   └── native-proxy.cjs       # Windows 注册表代理读取与回环绕过
├── docs/
│   ├── README_en.md           # English documentation
│   └── assets/                # 4 组实机动态 GIF + 全景展示图 + 106 动作总览图鉴
├── tests/regression.mjs       # 服务端安全、Range、偏好持久化、PS 5.1 语法与 BOM 回归测试
├── install.ps1                # 本地一键安装脚本
├── install-online.ps1         # 在线一行安装脚本
├── install-full-pack.ps1      # 全量 106 动作高清包安装脚本（兼容独立版与完整套件）
├── uninstall.ps1              # 无损卸载脚本
├── 双击一键安装.cmd            # Windows 双击安装入口
└── 双击一键卸载.cmd            # Windows 双击卸载入口
```

</details>

---

## 🧹 无损卸载

- **🪟 Windows**：双击 **`双击一键卸载.cmd`**，或在 PowerShell 运行 `powershell -ExecutionPolicy Bypass -File .\uninstall.ps1`（追加 `-Purge` 彻底清空偏好与素材）
- **🍎 macOS**：运行 `bash ~/.gemini/antigravity-gemini-pet/uninstall.sh`（自动移除 `~/Applications/Antigravity Pet.app`；追加 `--purge` 彻底清空偏好与素材）

> 官方 `app.asar` 与 macOS `.app` 代码签名自始至终未被修改，卸载后即刻恢复 100% 原生状态。

---

## 🤝 致谢与开源协议

本项目基于 **MIT License** 开源，诚挚感谢以下优秀开源项目的启发与贡献（完整声明与协议见 [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md)）：

- **[oliverpan0755/antigravity-pet](https://github.com/oliverpan0755/antigravity-pet)**（MIT）— 粉金异瞳 Gemini 猫娘角色造型灵感、定制 WAV 音效包及星辰浮空拖尾灵感。
- **[PC2005-cloud/dsh-pet](https://github.com/PC2005-cloud/dsh-pet)**（MIT）— 全量 106 项桌面宠物动作分类架构、A/B 双缓冲零闪烁管线、公历/农历节日感知与拖拽抛掷物理机制启发。

> **免责与形象声明**：粉金异瞳 Gemini 猫娘为社区二次创作形象，**非 Google / Gemini 官方形象**；所有动画素材仅用于开源社区非商业交流与个人桌面美化，请勿用于商业用途。

---

## 🔥 强烈推荐：搭配 Antigravity 全能增强套件一起使用！

虽然本仓库支持**单独轻量安装**「Gemini 娘」桌面宠物，但如果你是 **Google Antigravity 2.0** 的日常重度用户，**我们更推荐直接安装 / 搭配我们的完整开源套件 —— [Antigravity Enhancement Suite](https://github.com/Chenxuan-Xie/antigravity-enhancement-suite)** 一起使用，体验会完整得多！

<p align="center">
  <a href="https://github.com/Chenxuan-Xie/antigravity-enhancement-suite">
    <img src="https://img.shields.io/badge/%E6%8E%A8%E8%8D%90%E6%90%AD%E9%85%8D-Antigravity%20Enhancement%20Suite%20(19%20%E6%A8%A1%E5%9D%97)-D97757?style=for-the-badge&logo=github" alt="Antigravity Enhancement Suite" />
  </a>
</p>

### 为什么推荐直接上完整套件？

1. 🐾 **原生内置同款 Gemini 娘 v4.0（无需重复安装）**
   - 套件已直接内置本仓库同款桌宠与 106 动作高清扩展包，可在侧边栏「控制中心」一键热启停；若你已下载过 `106` 动作包，也可直接复用，**零冲突、零改写 `app.asar`**。
2. 💰 **解锁 6 档账号额度实时联动**
   - 单独安装时「余额/额度」动画（`bal_full` → `bal_zero`）仅作为随机/点播动作；搭配套件的**多账号模块 (`accounts`)** 后，Gemini 娘会自动感知你当前 Google 账号的真实配额余量！
3. 🎨 **双色皮肤视觉绝配 + 3,059 词条全量中文汉化**
   - 本仓库全部 106 款动画均在套件的 **Claude 羊皮纸暖白 (`#FAF9F5`) / 暖炭黑 (`#1F1E1D`) 双色护眼皮肤**下逐帧精抠质检，配合自动同步的 **3,059+ 中文汉化**，整体观感最和谐统一。
4. ⚡ **19 项真模块化增强按需勾选（未勾选零捆绑）**
   - 👥 **多账号秒级热切换**（保留当前对话无感切换 + 配额胶囊）
   - 🔌 **第三方 API 中转站接入**（6 大预设共享密钥、批量导入、全模型并发测速赛马、同会话无缝衔接）
   - 📊 **精确 Token 用量统计中心 (`Alt+T`)**（本地只读解析 SQLite/Protobuf 零重复计数，支持 CSV/JSON 导出）
   - 🧠 **上下文健康 / KV 缓存透视 (`Alt+H`)**（实时 `tok/s` 测速 + Prompt Cache 断崖告警）
   - 🧭 **效率与诊断全家桶**：`Alt+K` 命令面板 · `Alt+F` 跨会话全文检索与 Brain 清理 · `Alt+P` 参数化提示词 · `Alt+B` 暂存匣 · 万能文件预览（PDF/Office/ZIP/ipynb）· 密钥防泄露护盾 · 智能防打扰通知 · 6 维网络体检医生。

### ⚡ 一行命令体验完整套件（图形化勾选安装）

```powershell
# 打开 19 模块可视化安装向导（推荐，已包含 Gemini 娘桌宠）
& { $installer = Join-Path $env:TEMP 'agy-suite-install.ps1'; Invoke-WebRequest 'https://raw.githubusercontent.com/Chenxuan-Xie/antigravity-enhancement-suite/main/install-online.ps1' -OutFile $installer; powershell -NoProfile -ExecutionPolicy Bypass -File $installer }
```

> 👉 **项目直达**：**[https://github.com/Chenxuan-Xie/antigravity-enhancement-suite](https://github.com/Chenxuan-Xie/antigravity-enhancement-suite)**  
> 觉得 Gemini 娘或增强套件好用的话，欢迎给两个仓库都点个 ⭐ **Star** 支持一下！
