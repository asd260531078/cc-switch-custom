# 本地定制差异

## 基线与维护约定

- 本项目仓库：[asd260531078/cc-switch-custom](https://github.com/asd260531078/cc-switch-custom)。`origin` 用于本项目上传；官方仓库为 `farion1231/cc-switch`，同步时按官方标签抓取并核实，不将其作为推送目标。
- 仓库初始化时仅有 Apache 2.0 许可证，其[原始记录](https://github.com/asd260531078/cc-switch-custom/blob/186fdb999d30a77aa95106bd05f7e5758004299c/LICENSE)保留在 Git 历史中；合入官方源码后，根目录 `LICENSE` 沿用官方 MIT 及原版权声明。
- 上游唯一基线：[farion1231/cc-switch](https://github.com/farion1231/cc-switch)。本地起点为官方 `v3.20.2` / `f3b18df12007d0fd79fd8ad8d310880664015197`，分支 `codex/fix-claude-desktop-deeplink`。
- 当前源码合入官方正式版 `v4.0.67` / `60e977cdca622636e9b0a7400de2b8a85625a070`，定制版本为 `4.0.6701`。[本版更新说明](release-notes/v4.0.6701-zh.md) · [当前公开的定制安装包](https://github.com/asd260531078/cc-switch-custom/releases/latest)
- 官方优先、定制最小化：保留目录、接口、配置与业务行为；优先复用官方能力，不做无关重构、格式化或依赖升级。按功能维护可独立撤销的差异。
- 每次修复或同步前重新检查最新稳定版、相关提交和 PR 状态，区分已发布、已合并、未合并。先验证需求、配置和数据兼容，再让官方接管；部分覆盖时只保留未覆盖部分。不能因名称相同或发生冲突就删掉必要行为。
- 冲突逐项按功能解决，不整文件覆盖。涉及实际用户数据时先备份并明确迁移、回滚。同步后更新本表、删除失效兼容代码，再执行对应回归；不保证未经验证的未来版本兼容。
- 历史版本的上传与构建发布授权只适用于对应发布任务；本次官方同步不自动授权推送、发布、安装或改动真实用户配置。

## UPSTREAM-4.0.67 年度报告与单个供应商代理

从定制版 v4.0.6601（`f0ca8107`）合入官方 v4.0.67 的 27 个提交。年度报告入口接入本仓库的升级摘要和关于页，沿用独立更新源、公钥、Windows x64 MSI 和 macOS Universal 构建方式。保留原有预设编号、Desktop/Pi 仅导入、Codex 认证与模型目录，关于页继续去掉邀星和官网推广。

供应商代理与网站 Logo 可分别保存和清除。更换预设会重置未填完的代理账号。Pi、Oh My Pi 和 Step Code 共用元数据筛选，保留 Logo 和用量设置，Step Code 官方卡保留账号绑定。Codex 用量先匹配完整、大小写一致的定价，再使用官方规则。Qoder 只对旧记录进行缓存扣重，防止分叉日志重复扣减。

SQLite 结构版本仍为 32，启动时补建小时汇总和三张本机活动统计表。同步前的本地回退标签为 `backup/before-upstream-v4.0.67-20270101`。[升级与回退说明](release-notes/v4.0.6701-zh.md)

## UPSTREAM-4.0.66 会话恢复、隐私过滤与请求补价

从定制版 v4.0.6501（`a3967fd2`）合入官方 v4.0.66 的 78 个提交。保留 Windows x64 MSI、macOS Universal、独立更新源与公钥。巴西葡萄牙语补齐定制导入、Logo 和更新提示。Desktop 和 Pi 继续区分仅导入与启用。启用 Desktop 映射时保留路由预检，保存成功后切换失败会单独提示。网站 Logo 沿用公网 HTTPS 校验，不放开 IPv6 虚拟地址。

19 套运行时目录共 2,350 项，选择编号均不变，99 项内容更新。CodeBuddy Official 更名为 WorkBuddy Code Official。两个通用模板未变。撤下的定制预设不重新加入。手工保存只更新同一拼写的模型，带前缀或冒号的完整 ID 仍优先精确查价，保留仅大小写不同的价格与缓存单价。

SQLite 结构版本仍为 32。同步前本地回退标签 `backup/before-upstream-v4.0.66-20261231`。从上次公开版升级前请阅读 [本版说明](release-notes/v4.0.6601-zh.md)。

## UPSTREAM-4.0.65 Grok Build Desktop 与用量导出

从定制版 v4.0.6402（`33f4c33c`）合入官方 v4.0.65 的 27 个提交。定制版 v4.0.6501 保留独立更新通道、公钥、MSI 和 macOS Universal 构建方式。保留 Desktop/Pi 仅导入、Codex 认证与模型目录、网站 Logo 和区分大小写的精确查价。Grok Build 官方卡编辑 Logo 时保留命令行和桌面端账号绑定。

对照前后 19 套运行时预设目录（Antigravity 与 Gemini 共用），从 2,349 项变为 2,350 项。撤下 18 项 OspreyAI，保留旧图标，空出的编号不复用。19 项 WahoAI 追加在各自目录末尾。其余 2,331 项名称与选择编号均未改变，其中 43 项配置跟随官方更新。保留 OpenCode 的 V-API 所需模型定义。WorkBuddy 先保留原 Pi 和 Chat 条目顺序，再加入新预设。

SQLite 结构版本仍为 32。升级后部分零费用记录会重新计价。安装了 Grok Build Desktop 的用户请留意用量记录和配置同步的变化。同步前本地回退标签为 `backup/before-upstream-v4.0.65-20261229`。[升级与回退说明](release-notes/v4.0.6501-zh.md)

## 4.0.6402 供应商预设调整

沿用 v4.0.6401 的官方基线和数据库版本 32。撤下定制中转预设、搜索别名和图标推荐，保留已保存的供应商及其本地图标。表单编号跳过撤下的条目，避免旧编号指向其他供应商。详见下方 PROVIDER-PRESET-1。

## UPSTREAM-4.0.64 应用开关、Step Code 与 Codex 模型目录

从定制版 v4.0.6201（`78a0b1b5`）合入官方 v4.0.63 和 v4.0.64 共 79 个提交。四处版本统一为 `4.0.6401`。按应用和功能限制配置读写，支持 Step Code 账号、额度和模型管理，修复 Codex 登录、工作区、推理强度、Windows 工具检测和同名 Skills 清理。保留本仓库更新地址、签名公钥、Windows x64 MSI 与 macOS Universal 构建方式。同步签名参数传递和第三方工作流版本固定，仅发布任务保留仓库写权限。

原 2,139 个预设名称与编号保持不变，新增 267 项，其中 Step Code 139 项。保留 Token-AI、MX-AI、MyToken API 的置顶和搜索，保留官方直连与登录入口。WorkBuddy 不展示已撤下的 Command Code，保留旧编号。网站 Logo 继续按完整地址缓存，关于页与八语 README 仍排除推广入口。

Codex 深链同时兼容原有模型列表与官方模型能力目录。默认模型依次取 URL 指定值、显式列表首项、内嵌 TOML 指定值、目录首项。只保留允许导入的能力字段，保留 API Key 模板和官方登录兼容。Desktop 和 Pi 继续区分仅导入与显式启用。路由关闭时，需路由的 Desktop 卡可仅导入，启用时在保存前拒绝。

SQLite 从 31 升到 32，`mcp_servers` 和 `skills` 新增 `enabled_stepcode`，默认关闭。旧库先备份再迁移，备份失败默认暂停。保留大小写精确查价和用户自定义价格。回退源码标签为 `backup/before-upstream-v4.0.64-20261228`，回退数据库须恢复升级前备份。[本版更新与回退说明](release-notes/v4.0.6401-zh.md)

## UPSTREAM-4.0.62 Codex 会话保存、用量估算与 OpenCode 新地址

从定制版 v4.0.6101（`4b0c4187`）合入官方 v4.0.62 的 35 个提交，四处版本统一为 `4.0.6201`。Codex 历史迁移保留 UUID 独立备份目录，优先原地更新，保护运行中的追加写入。聚合压缩可回退到新选模型，直连保存保留推理强度，官方卡保留所选模型与统一历史下的 WebSocket 偏好。同步 Gemini Native 工具按需加载和地址修复、Claude 5.6 路由目录、统一供应商添加按钮、Kimi 托盘额度、Qoder 账号菜单、Antigravity 额度提示及 Windows NVM 2.x 识别。

一次性 Node 脚本实际加载 `4b0c4187`、官方 `v4.0.62` 和合并后源码的预设与表单编号映射，另以官方 `v4.0.61` 核对字段变化。19 个应用共用 18 套目录（Antigravity 复用 Gemini）。合并前后均为 **2,139 项**，名称、数组下标和选择编号逐项一致，新增、删除、移位均为 0。2,125 项配置未变，11 套目录的 14 项原位更新（OpenCode Go 11 项、Zen 3 项），全部与官方配置一致。另有 **2 个通用模板**，三版名称、位置、类型编号与配置完全一致。

- Claude Code、Codex、WorkBuddy 各更新 Go 和 Zen，OpenCode、Pi、Oh My Pi、MiniMax Code、DeepSeek Harness、Kimi Code、GitHub Copilot CLI、Qoder 各更新 Go。Claude Code 新地址配套使用 `ANTHROPIC_AUTH_TOKEN`。Desktop 的 Go 已使用新地址，目录没有 Zen，150 项均未变。新旧 Go 地址继续识别套餐，Zen 不套用 Go 额度或峰谷规则。
- 官方 1,978 项均有同名条目，其中 1,976 项配置一致。Codex 与 WorkBuddy 各有 1 个同名 Gemini 保留定制，另有 161 个定制独有条目。按应用与名称匹配官方目录时，77 项下标相同，199 项选择编号相同。定制编号以旧版为准。19 个应用的可见分组和顺序均未改变，保留自定义配置、Token-AI、MX-AI、MyToken API（十方）置顶、十方搜索、隐藏规则和官方 API Key 模板。

保留 Desktop 默认模型置顶、多模型稳定路由编号、Desktop/Pi 仅导入与显式启用、Pi 独立 UUID 与原始模型 ID、Codex API Key 模板与官方登录兼容、终端内联表、任意用量脚本显式启用、Anthropic 精确主机名判断。网站 Logo 继续使用独立缓存与公网 HTTPS 逐跳校验，移除无用的 Tauri 资源协议时保留图片解码依赖。八语保留定制导入、Logo 和升级提示，关于页无官方推广，八份 README 无赞助入口。打包主页、更新源和签名公钥不变。CI 保留路径筛选与原任务超时，后端 PR 单独并行执行 Windows Clippy，macOS 测试不再开启增量编译。

SQLite schema 仍为 31，无结构迁移。仅用 `INSERT OR IGNORE` 为 `kimi-k3.2-flash` 和 `k3.2-flash` 补缺，保留自定义价格和原始大小写精确查价优先的回退逻辑。同步 Codex Ultrafast 计价、Claude Code 和 Codex 扣除首字等待的估速及历史思考强度展示。回退标签为 `backup/before-upstream-v4.0.62-20261225`（`4b0c4187`）。[本版更新与回退说明](release-notes/v4.0.6201-zh.md)

## UPSTREAM-4.0.61 聚合档位绑定、桌面重启与峰谷计价

从定制版 v4.0.5801（`3a8ee84d`）合入官方 v4.0.59 至 v4.0.61 的 80 个提交，四处源码版本统一为 `4.0.6101`。采用 Claude Code 聚合四档独立模型绑定、Codex/Claude Desktop/Antigravity 切换后一键重启、DeepSeek 峰谷计价与请求日志「思考强度」列、OpenCode 桌面版检测、OpenClaw SQLite 会话读取、打包版会话图片 `blob:` CSP、Skills 缺失记录清理与 skills.sh 200 条搜索、SOCKS5 远端 DNS 解析、macOS 全屏/多屏托盘交互，以及 Codex 工具/压缩、DeepSeek 思考保留与 Antigravity 切号修复。

用一次性 Node 脚本加载合并前后与官方 `v4.0.61` 的运行时目录，逐项对照名称、数组下标、表单选择编号及配置内容。19 个应用共用 18 套目录（Antigravity 与 Gemini 共用），2,108 个旧条目位置和编号全部不变，其中 177 项原位更新，另在末尾追加 31 项，共 2,139 项；2 个通用模板的位置与类型编号不变并同步默认模型更新。新增项包括官方 `Anthropic API`、`Gemini API` 及 `Vercel Token Pass`、`OpenDesign`，与既有定制官方 API Key 模板并存；19 个应用沿用自定义配置、Token-AI、MX-AI、MyToken API（十方）的置顶顺序与既有可见性规则。

保留网站 Logo 的独立 `iconUrl` 缓存与公网 HTTPS 校验、Desktop/Pi 仅导入与显式启用、Pi 独立编号与原始模型 ID、Codex API Key 认证与官方登录兼容、多模型导入候选、任意用量脚本显式启用、`api.anthropic.com` 直连校验、关于页去除官方 Star/官网推广入口、更新按钮后台自动下载禁用保护、多语言 README 无赞助约定，以及本仓库更新源、签名公钥、打包主页与 CI 按路径触发策略（同步补齐 `opencode_config.rs` 与 `services/desktop_app/**` 路径）。

SQLite schema 仍为 31，无新增表结构或补列迁移。模型价格表通过 `INSERT OR IGNORE` 补入 Claude Opus 5.6、Claude Sonnet 5.6、Gemini Helium 与 Mistral 5 Flash/Nano 标准价，不覆盖自定义价格；查价继续沿用原始大小写精确匹配优先再规范化回退。同步前回退标签为 `backup/before-upstream-v4.0.61-20261224`（`3a8ee84d`）。[本版更新与回退说明](release-notes/v4.0.6101-zh.md)

## UPSTREAM-4.0.58 供应商保存、原生接口与请求计价

从定制版 v4.0.5302（`0ed700b8`）合入官方 v4.0.54 至 v4.0.58 的 146 个提交。采用应用安装管理、授权中心排序、Codex 和 Grok Build 的 Gemini 原生上游、DeepSeek 目录、Kimi K3.1 Pro 和 MiniMax 套餐拆分。定制的官方 API Key 模板保留原分类和默认配置。

用一次性 Node 脚本加载合并前后和官方两版的运行时目录，逐项对照名称、数组下标、表单选择编号及配置内容。19 个应用共用 18 套目录（Antigravity 与 Gemini 共用），2,045 个旧条目位置和编号全部不变，其中 105 项内容原位更新，另在末尾追加 63 项，共 2,108 项。2 个通用模板的位置、类型编号和内容均不变，单独计数。新增项包括 ModelGo、OpenKodo 和 MiniMax 按量付费版本。WorkBuddy 在前 132 个 Pi 源条目之后保留自己的旧目录，再接入新增的 Pi 条目，避免挤动 77 个选择编号。19 个应用沿用自定义配置、Token-AI、MX-AI、MyToken API（十方）的置顶顺序和原搜索规则。

供应商表单一次提示所有问题，网站 Logo 的公网 HTTPS 地址检查接入共用保存校验，独立表单和官方账号绑定保留读取、修改、清除及独立缓存。保留 Codex、Gemini、Grok Build 导入模型候选，Desktop 多模型与 Fable、重复档位及 `[1m]` 转换，Desktop/Pi 仅导入和显式启用，Pi 独立 UUID 与原始模型 ID，Codex API Key 和保留官方登录。任意用量脚本仍需显式启用。保留定制关于页、多语言仓库入口、更新源和签名公钥、双平台草稿发布及手动 WSL2 检查，按路径运行的 CI 增补 Codex、DeepSeek Harness 配置路径。

数据库结构版本仍为 31。启动时按需为 `proxy_request_logs` 补思考强度和计价档位，为 `session_log_sync` 补思考强度同步标记，修复旧库 `proxy_config` 空值升级。新增价格用 `INSERT OR IGNORE` 补缺，按原始大小写精确查价后再回退。可选 modelinfo.dev，默认仍用 models.dev。同步前回退标签为 `backup/before-upstream-v4.0.58-20261219`（`0ed700b8`）。[本版更新与回退说明](release-notes/v4.0.5801-zh.md)

## UPSTREAM-4.0.53 官方账号卡片、上游流式与会话兼容

在定制版 v4.0.5201（`ebd18250`）上合入官方 v4.0.53 的 44 个提交。采用按账号生成独立卡片、按供应商设置上游流式、选择导入本机 MCP 和 Codex 旧会话沿用原供应商的行为。Codex 从非当前卡打开终端时，含点号或等号的自定义供应商 ID 通过内联表传入，避免命令行将名称拆开。升级前未绑定的旧卡首次选择账号时，保留空值占位。

逐项对照 2,043 个应用预设及 2 个通用模板，已有选择编号不变。跟进官方对 79 项预设的更新。WorkBuddy 的 AICodeMirror 和 AWS Bedrock 追加到原列表尾部，沿用现有可见性规则。保留 Token-AI、MX-AI、MyToken API（十方）、自定义配置、网站 Logo 和导入模型列表。更新官方卡片绑定时可同时保存或清除 Logo。

保留 Desktop/Pi 仅导入、Codex 深链认证、用量脚本显式启用、独立更新通道和签名公钥。Windows 延续原 MSI 安装路径记录，新安装包的主页指向本仓库。数据库结构保持 31，价格按原始名称优先匹配，新增价格只补缺。升级对历史用量估算的影响见[本版更新与回退说明](release-notes/v4.0.5302-zh.md)。

## UPSTREAM-4.0.52 模型工具、额度保护与 WorkBuddy 国际版

从定制仓库 `2ebad2dd` 合入官方 v4.0.51、v4.0.52 的 59 个提交。采用 Codex 缓存、额度保护、工具模式与官方子任务支持，Claude Desktop 请求覆盖与 Fable 深链，WorkBuddy 版本选择、额度进度和 Antigravity 修复。数据库结构保持 31。[本版更新与回退说明](release-notes/v4.0.5201-zh.md)

Desktop 深链将 Fable 档加入原有多模型解析，继续处理 `[1m]` 和只保存的选择。自定义用量脚本仍需显式启用。定价先按原始模型名和大小写查找，现有匹配都未命中时才尝试 Claude 点号版本别名。保留原有预设顺序、Token-AI 和 MX-AI、网站 Logo、Pi 导入、Codex 认证和独立签名更新通道。

## UPSTREAM-4.0.50 新客户端、路由与云同步

合入官方 v4.0.44 至 v4.0.50 的 268 个提交。新增 ZCode、Qoder CLI、Antigravity 的路由、故障转移和模型深链、云同步加密、按模型设置 Codex Fast/Lite，以及全部应用的配置目录设置。

保留 Desktop/Pi 仅导入与显式启用、Pi UUID 和原始模型 ID、Desktop 多模型及各档选择、Codex 的 API Key 认证与模型目录、Gemini/Grok Build 模型候选、Claude Code 终端模型菜单、CodeBuddy 账号初始化校验。网站 Logo 独立缓存并检查公网 HTTPS、重定向和体积，六个独立客户端表单补齐 Logo 的读取、保存和清除。任意用量脚本须显式开启。模型价格优先匹配大小写，再回退查找，新增价格只补缺。

逐个对照 v4.0.4301 的 16 套既有应用预设目录，共 1,771 个选择编号全部原位保留，新增 117 个条目均在末尾。Antigravity 共用 Gemini 目录，另有 2 个通用模板保序。ZCode 有 10 个预设，Qoder CLI 有 127 个预设。19 个应用都可优先选自定义配置、Token-AI 和 MX-AI。Codex 的 Gemini 直连在原位置合并新模型及推理档位，MCode 的独有 OpenAI API 预设保留原位。

关于页和多语言 README 保留定制入口。本仓库沿用独立签名、公钥、更新和降级入口，按路径运行 CI，手动运行完整 WSL2 检查，发布配置使用 GitHub 托管的 macOS Universal 和 Windows x64 构建机。

SQLite 从 28 升至 31，依次补齐 ZCode 开关、扩充代理配置以支持 Antigravity、补齐 Qoder CLI 开关。回退到 v4.0.4301 须恢复升级前数据库。[升级与回退说明](release-notes/v4.0.5001-zh.md)

本机 macOS 通过锁定依赖安装、类型检查、前端格式检查及构建，379 个前端测试文件共 5,284 项全部通过。Rust 1.95 在隔离 HOME 和 TMPDIR 中通过格式检查和全目标 Clippy；定向单测 3,049 项通过、3 项按项目标记跳过，全套集成测试 257 项通过，其中深链导入 18 项单独复测通过。使用上一版三张迁移相关表的定义和模拟数据演练连续启动两次，再恢复数据库备份，核对了版本、旧开关、路由设置、Logo 和大小写不同的自定义价格。本次仅验收本地源码，Windows 真机安装和发布包未验收。

## UPSTREAM-4.0.43 授权中心、工具管理与深链

合入官方 v4.0.41 至 v4.0.43 的 62 个提交。采用 CodeBuddy、Copilot Auto、官方账号额度自动查询开关、托盘 Antigravity 账号切换、OpenCode 2 工具管理，以及 Codex 直连切换与会话读取修复。旧账户设置沿用原有的自动查询默认值。

合并前的本地修改单独保存在 `4ad71ea0`。Claude Code 终端沿用供应商自带的模型菜单，Claude Desktop 深链和表单保留模型列表及各档选择，Codex、Gemini 和 Grok Build 表单保留导入模型候选。保留 Desktop/Pi 仅导入与显式启用、Codex 认证、网站 Logo、既有预设顺序和本仓库签名更新通道。

SQLite schema 升至 28，以缺列才补的方式增加 CodeBuddy 的 MCP 和 Skills 开关，原有应用开关继续保留。[升级与回退说明](release-notes/v4.0.4301-zh.md)

## UPSTREAM-4.0.40 账号、插件和本地数据库

以公开的二开版 `v4.0.3801`（`708f92cd`）为起点，合入官方 v4.0.39 至 v4.0.40 的 72 个提交。Grok 官方卡同时保留网站 Logo 与 xAI 授权中心账号绑定。Claude Desktop 和 Pi 保留仅导入与显式启用；供应商 Logo 仍以独立 URL 保存；任意用量脚本仍须显式启用。采用官方 MCP 深链风险预览和导入校验。StringAI 追加在对应的预设列表末尾，既有选择 ID 和 Token-AI/MX-AI 排序保留。

SQLite schema 保持 27，主库启用 WAL。采用官方的路由读缓存与备份恢复流程，模型价格缓存沿用区分大小写的定价查找，后续再按规范化 ID 回退。保留独立更新源、签名公钥和 Windows/macOS 发布流程。[升级与回退说明](release-notes/v4.0.4002-zh.md)

## UPSTREAM-4.0.38 插件、深链与本地用量

在定制提交 `314185a7` 上合入官方 v4.0.36 至 v4.0.38 的 78 个提交。WorkBuddy 深链要求模型，Pi 继续支持从内嵌配置读取模型，Codex 保留多模型目录。打开更新页采用官方的系统浏览器适配，下载和验签仍使用本仓库的更新源和公钥。供应商预设保留原有排列，同时引入 Pi 的 Mistral 原生协议和 Claude 预设的小写 `[1m]`。

本地统计按查询加载价格快照。快照和数据库都优先使用大小写完全一致的模型价格，再按规范化 ID 查找。供应商费用倍率只作用于本地路由请求的参考花费。升级与回退见[本版发布说明](release-notes/v4.0.3801-zh.md)。

## UPSTREAM-4.0.35 Codex 兼容、会话与用量同步

合入官方正式标签的 20 个提交。Claude Code 和 Claude Desktop 的 ChatGPT 账号卡片更新 Codex 客户端版本标识，支持获取 GPT-6.2 模型。会话管理显示 Codex `/goal` 的完整目标，请求详情支持复制完整请求 ID。采用官方聚合模式、终端、路由、用量日期和 Skills 卸载修复。

数据库访问沿用官方的 `AppType` 参数，SQLite schema 仍为 27。GPT-6.2 Sol/Astra 本地估算价格沿用官方标准短上下文价，价格种子补缺并保留自定义价格。Desktop/Pi 的仅导入与显式启用、Codex 深链认证和模型目录、Logo、预设既有顺序及独立更新源均保留。

同步前的源码指针为本地标签 `backup/before-upstream-v4.0.35-20261118`（`6366a9c5`），上一个公开定制版为 `v4.0.3401`。[升级与回退说明](release-notes/v4.0.3501-zh.md)

## UPSTREAM-4.0.34 技能仓库与数据库升级

合入官方正式标签的 68 个提交，四处版本统一为 `4.0.3401`。采用 GitLab、Gitea、Forgejo 技能仓库，启动时发现新版立即开始后台下载，以及 Gemini CLI、Copilot 模型能力、S3 兼容和失效链接处理修复。[本版更新说明](release-notes/v4.0.3401-zh.md)

保留 Desktop/Pi 仅导入与显式启用、Pi UUID/原始模型、Codex 认证和模型目录、Logo URL 缓存、定制预设顺序与独立更新通道。Codex 的 Copilot 预设在原位置采用官方图片能力修复。深链网站 Logo 继续使用本仓库的独立 URL 路径，移除已被替代的图标下载命令。

数据库从 schema 26 升至 27。两个 Skills 表新增仓库主机列，旧 GitHub 仓库沿用默认主机。旧版安装包为 `v4.0.3301`，回退需恢复升级前的数据库及相关配置。同步前的源码指针保存在本地标签 `backup/before-upstream-v4.0.34-20261118`（`38c1eef7`）。

## UPSTREAM-4.0.33：新客户端、隐私过滤与会话兼容同步

从 v4.0.25 合入 v4.0.26–v4.0.33 的 237 个官方提交，四处应用版本统一为 `4.0.3301`。新增 Copilot CLI、WorkBuddy、缺省关闭的路由隐私过滤器，采用 Codex 新会话分组、正文搜索、界面密度/缩放、多语言、套餐额度及同步和路由修复。[本次更新说明](release-notes/v4.0.3301-zh.md)

保留 Desktop/Pi 仅导入与显式启用、Pi UUID/原始模型、Codex 深链认证与模型目录、网站 Logo、任意脚本显式启用和独立更新签名。Desktop 映射采用官方完整档位；补齐主模型与各档同时存在时的直连模型，保留 `[1m]` 转换，删除被官方映射构建器覆盖的旧重复档位辅助函数。Codex 模型目录文件路径采用官方绝对路径行为。

九个既有预设目录的 1,049 个运行时选择 ID 全部保留，10 个新官方条目追加，289 个既有源码条目采用官方更新。所有同名官方预设的运行时内容与 v4.0.33 一致；定制 API 模板、Token-AI/MX-AI 优先排序与原有可见性规则保留。新增语言补齐定制导入与 Logo 文案，移除关于页推广文案和 README 赞助区。

数据库 schema 从 24 升至 26，新增 Copilot CLI、WorkBuddy 的 MCP/Skills 开关，旧记录缺省关闭；沿用官方幂等补列。价格种子补缺不覆盖自定义价格；Hydrogen Orchestrator 费用采用官方基础模型回退并保留精确自定义价。真实升级会涉及状态迁移与历史费用补算，安装/回退须备份并按本版说明恢复对应数据库、账号与客户端配置/会话，不能仅换旧包。

源码固定基于正式标签，不包含官方标签后的 main 提交。回退标签 `backup/before-upstream-v4.0.33-20261116` 保留同步前 `5e4931f1`；旧版安装包为本仓库 `v4.0.2501`。验收证据、安装限制及数据回退要求见本版更新说明。

## UPSTREAM-4.0.25 多账号、MCP 连通性与路由安全同步

从 v4.0.20 合入官方 v4.0.21–v4.0.25 的 188 个提交，四处应用版本统一为 `4.0.2501`。采用 DeepSeek Harness、Claude 多账号、MCP 连通性检查、Codex 官方额度保护、用量自动汇率和本地路由安全修复。保留定制深链、Logo、应用标识、独立更新签名及推广入口移除约定。[本次更新说明](release-notes/v4.0.2501-zh.md)

九套预设目录保留原有选择 ID，追加 38 个官方条目，更新 146 个既有条目。已退出上游目录的 DIT.ai 继续由定制可见性规则隐藏，保留原有位置。五个新官方 OpenAI API 模板与原定制模板并存，保留定制模型、认证和默认值。DeepSeek Harness 复用 Pi 衍生预设。

数据库 schema 升至 24，增补 DeepSeek Harness 开关和用量导入解析状态。Codex 额度保护及汇率自动获取均需显式启用。macOS 发布 runner 随上游移至 `macos-15`，沿用本仓库发布流程、Dependabot 配置和 PR 管理方式。

本机通过 3,719 项前端测试和 4,679 项 Rust 测试（11 项跳过），通过 TypeScript、格式检查、Rust Clippy 和前端构建。数据库迁移、路由与导入测试使用隔离数据。Windows 实机、真实账号登录及安装升级需另行验收。

同步前的本地回退标签为 `backup/before-upstream-v4.0.25-20261103`（`bbf68fb2`）。

## UPSTREAM-4.0.20：新客户端、托盘面板与稳定性同步

从 v4.0.15 合入官方 v4.0.16–v4.0.20 的 185 个提交，四处应用版本统一为 `4.0.2001`，四语言摘要与详情见 `docs/release-notes/v4.0.2001-zh.md`。采用 Antigravity、Kimi Code、Oh My Pi 管理、托盘面板、应用分组/排序、托管 ChatGPT 浏览器登录、Windows 更新重启防护及会话、额度与 Skills 修复。

保留 Desktop/Pi 双动作、仅保存不写 live、Pi UUID/原始模型、Codex 深链认证与目录、网站 Logo、任意脚本显式启用及本仓库更新/签名/发布策略。火山固定套餐查询与官方保持缺省关闭；Skill 深链采用官方共享仓库语义，不假定已安装到 Claude。README/关于页不恢复已移除的推广入口。

九应用 968 个旧运行预设的位置保留，43 个新预设追加，434 个官方既有条目更新覆盖。上游已删除的中转预设保留原 ID，由既有可见性规则隐藏；Kimi/Oh My Pi 继承 Pi 目录的定制条目。Grok 托管预设由新版官方完整模板接管；定制 OpenAI API 模板同步恢复官方 API 的 1.05M 上下文，已有默认模型、模型 ID 及用户保存配置不自动改写。

数据库 schema 从 20 升到 23，新增客户端开关缺省关闭，保留原数据和开关，迁移回归使用内存旧形状及重复执行。新增价格 seed 与历史种子修正沿官方行为，保留自定义价及本地大小写精确查价规则。实际启动仍可能迁移数据库/账号配置并导入会话用量；回退需恢复迁移前数据库、设备状态和客户端配置，schema 23 不能直接交给 schema 20 旧版。

本地回退标签 `backup/before-upstream-v4.0.20-20261026` 保留同步前 `9d3e07a`。源码与 `v4.0.2001` 标签已推送，Windows x64/macOS Universal App 已公开；CI、10 个资产的 SHA-256/更新签名、包体元数据及公开更新清单验收通过。未安装或改动真实用户配置，实机升级仍未验收；详见本版更新说明。

## UPSTREAM-4.0.15：Desktop 统一模式、用量显示与稳定性同步

从 v4.0.12 合入官方 v4.0.13–v4.0.15 的 98 个提交；四处应用版本统一为 `4.0.1501`，四语言更新摘要与详情见 `docs/release-notes/v4.0.1501-zh.md`。同步 Desktop 直连/路由/聚合、Codex 审批与子代理模型、用量币种及视图设置、Windows 设置恢复、CLI 更新和路由协议修复。

保留 Desktop/Pi 双动作、Pi UUID 与原始模型、Codex 深链认证/模型目录、网站 Logo、任意脚本缺省禁用等定制。Desktop 显式启用映射卡通过官方模式控制器进入路由，保留直连回退指针；已有路由/聚合保留模式。只导入仍不写 live/settings/mode。统一异步导入命令在阻塞任务里执行同步模式操作。Windows 绿色版下载和 fallback 均指本仓库，未发布的 ARM64 包回退发布页。

九种应用 936 个旧运行预设的位置保留，32 个新增预设追加；158 个官方既有条目更新已覆盖。自定义 OpenAI 预设的上下文跟随官方 272K 保守上限，模型 ID 与默认模型不改。独立 updater/公钥、应用标识、发布平台、工作流触发策略和推广移除约定保留。

数据库 schema 仍为 20；显示汇率只转换展示金额，新增价格 seed 不覆盖自定义价。本地修正官方 NOCASE 查询在同名大小写双行时的歧义：原始 ID 精确命中优先，其次规范化精确命中，最后稳定的大小写不敏感回退；不修改、合并或删除价格行。真实启动可能转换旧 Desktop 映射模式及回填历史零费用，回退需数据库、设备 settings/live-state、Desktop 配置和已有会话备份，不能只换旧包。

源码已同步到远端 `main`，`v4.0.1501` 已公开并设为最新版，发布源码固定为 `a3f5a01`。CI、Windows x64/macOS Universal 构建、10 个资产的 SHA-256/更新签名、安装包元数据及公开更新清单验收通过；详见本版发布说明。未安装或操作真实用户配置，Windows 10/11 真机升级和 macOS 隔离区首次启动仍未验收。回退标签 `backup/before-upstream-v4.0.15-20261018-01a14b0f` 保留同步前 `31fbb7f`。

## UPSTREAM-4.0.12：工具管理、图标与深链同步

从 v4.0.9 合入官方 v4.0.10–v4.0.12 的 101 个提交，基线为正式标签 `v4.0.12`，四处源码版本统一为 `4.0.1201`；四语言摘要覆盖本次更新，详情见 `docs/release-notes/v4.0.1201-zh.md`。采用官方工具安装冲突诊断、确认计划卸载、Node 要求检查、本地推理预设、图标上传与图标库、首字时间与会话扫描、Skills 恢复及 Windows/WSL 修复。

保留 Desktop/Pi 两个显式导入动作、Pi 缺省只保存和独立 UUID、原始模型 ID；复用官方 Pi 协议选择与动态引用防护。Desktop 的显式 Anthropic 格式沿原模型规则使用直连，其他格式存入 `meta.apiFormat` 并走 Proxy。采用官方 pending/ack 冷启动处理、Codex/Grok 配置白名单；Codex API Key 模板及内嵌配置缺省 `requires_openai_auth=false`，显式值与模型目录保留，运行时仍由官方投影处理 bearer token 和登录保留。切换式应用的首次仅保存也采用官方 `add_without_switching`，显式启用后才写客户端配置。

网站 Logo 继续独立保存完整 `meta.iconUrl`，使用既有后端重编码/公网 HTTPS 校验/完整 URL 缓存；不采用官方确认框等待下载并把 URL 转为 `icon` 的路径。本地上传的 PNG 图标和「我的图标」可用，错误图片回退。任意 `usageScript` 缺省仍不启用，需 `usageEnabled=true`；没有脚本的 coding-plan 固定额度查询沿官方默认启用，显式关闭保留。九种应用旧预设数组位置保持不变，官方新增条目追加；KAT-Coder/StreamLake 原位升级，Local 分类兼容现有可见性规则。Token-AI、MX-AI、官方 API 预设、独立更新源/公钥、应用标识、工作流策略保留；README 和新增土耳其语不恢复赞助/关于页官方推广。

数据库 schema 仍为 20，无结构迁移；图标库在已有 settings 表存 JSON，未知条目字段保留，导入仅在暂存库清理非法图标。新增 Codex 旧官方历史分组迁回 `openai` 在真实 App 启动时才执行，不改 Codex 配置；会话、数据库及原配置须在真实升级前备份。连续迁移的备份代际目录增加 UUID，避免同秒备份覆盖，旧备份仍可识别。回退需退出应用并恢复升级前相应数据库/配置/会话副本；只换旧安装包不能撤销会话迁移。源码同步阶段只改本地源码及隔离测试；后续构建发布验收见本版发布说明，没有安装或运行真实 App。

本地验收见 `docs/release-notes/v4.0.1201-zh.md`。Windows 10/11 真机安装、真实卸载、OAuth/API、用户数据升级和云端同步未验收。

## UPSTREAM-4.0.9：正式版修复同步

从 v4.0.4 合入官方 v4.0.5–v4.0.9 的 111 个提交，使用正式标签 `v4.0.9`，不包含标签之后的未发布 main 提交。新增 Codex Copilot 托管账号、子代理模型/推理强度设置、模型选择弹窗、压缩会话读取与可选开关、WSL 连接地址；同步 Codex 线程、协议转换、Windows 重启提示、用量统计、Skills、模型列表获取和启动语言等修复。详情见 `docs/release-notes/v4.0.901-zh.md`。

源码版本统一为 `4.0.901`，四种语言摘要涵盖全部本次更新。保留 Desktop/Pi 只导入与显式启用、Codex 深链认证和模型目录、网站 Logo、自定义配置/Token-AI/MX-AI、官方 API 预设及独立更新源、公钥和应用标识。九种应用的旧预设数组位置保持不变，新条目追加到末尾；Pi Agent Plan 按原 providerKey 原位更新官方端点，新增 Coding Plan 另行追加。README 不恢复赞助区，关于页不恢复官方 Star/官网推广。CI 按路径检查和手动 WSL2 完整套件策略不变，采用官方 nextest archive 修复；Windows x86_64/macOS Universal 发布与草稿策略保留。

数据库 schema 仍为 20，无新增结构迁移。新配置字段使用可选值或兼容默认值。新增 Sonnet 5.5/Haiku 5.5 标准档定价通过 `INSERT OR IGNORE` 补缺失项，保留用户自定义价格；本地费用统计同步官方 1h 缓存写入分项和缓存 Token 修复，不发生真实扣费。价格及 5m/1h 倍率已对照 [Anthropic 官方定价](https://platform.claude.com/docs/en/about-claude/pricing)核对；Haiku 长提示词的高档不由当前单行价格表表达。本次不启用会话压缩、不安装、不改真实配置/数据库、不推送或发布。

本地验收（2026-10-12）：

- 冻结锁文件安装、TypeScript、前端格式和 renderer 构建通过；仍有 Vite 大包提示。
- 前端全量 214 文件、2652 项通过；随后 Pi 预设位置调整的相关 2 文件、29 项复验通过。
- 九种应用旧预设 ID、四处版本、独立更新源/公钥/应用标识、数据库 schema 和定制入口已核对。三份工作流 YAML 通过；隔离虚拟资产验证 latest.json 生成及三个平台映射，缺少 Windows 签名按预期失败。
- 固定 Rust 1.95、锁文件及隔离 HOME/TMPDIR 下运行后端全量测试：库测试 3581 项、集成测试 197 项通过，9 项原有忽略；Rust 格式和 `cargo clippy --locked --offline --all-targets -- -D warnings` 通过。
- Windows 10/11 真机、真实 OAuth/API、真实数据升级和安装包未验收。

## UPSTREAM-4.0.4：4.0 正式版同步

在已同步的 v4.0.2 上合入官方 v4.0.3、v4.0.4，共 38 个上游提交。支持 OpenCode 2.0 原生配置、MCP/提示词整页编辑与未保存提醒、备份空间总览、Codex Credits 余额，修复推理强度转换、Skills 部署、流式工具调用和缓存 Token 统计等问题。项目切换器默认隐藏，保留官方的窄窗口和 macOS 重启修复。

版本统一为 `4.0.401`，四种语言的本版摘要涵盖这次同步内容。保留 Desktop/Pi 导入、Codex 深链认证与模型目录、网站 Logo、Token-AI/MX-AI 和官方 API 预设；追加新预设时保留已有定制。官方新增的可关闭 Star 推广条继续排除，关于页仍显示本仓库 GitHub 与更新记录。独立更新源、公钥、应用标识及 CI 触发策略保持不变；发布工作流改为正式版标记，仍先创建草稿。

数据库 schema 保持 20，没有新增数据库迁移。OpenCode 新格式通过可选 `opencodeConfigFormat` 元数据区分，旧配置可继续读写，非法新格式在保存前拒绝；回退旧版前需备份并留意其不识别新格式。Credits 只做余额展示，Token 修复只调整统计口径，不改变本地费用计算公式或发生真实扣费。本次不推送、不发布、不安装、不操作真实用户配置或备份。

官方新增的 `withClaudeGatewayDefaults` 按分类为网关默认关闭 auto mode 服务端检查。本仓库 Claude 官方 API Key 预设沿用 `third_party` 分类，因此额外按实际 URL 的精确主机名识别 `api.anthropic.com`，保持官方直连默认行为；保留显式设置，不把带同名子串的网关误认成官方。已有供应商不批量改写。

本地验收（2026-10-08）：

- 冻结锁文件安装、TypeScript 检查、前端格式检查和 renderer 构建通过；仍有 Vite 大包提示。
- 前端全量覆盖 201 个文件、2383 项：2380 项首次通过，其余为 Claude 官方 API 预设误加网关开关、Kimi 新增默认开关的快照和本版摘要长度。修复官方直连判断、更新预期并缩短摘要后，相关 7 个文件共 82 项全部通过，含 6 项新增端点回归。新回归先复现官方直连误判再验证修复。
- 隔离临时目录运行全部 Rust 测试：库测试 3418 项、集成测试 197 项通过，9 项原有忽略；`cargo fmt --check` 与 `cargo clippy --locked --offline --all-targets -- -D warnings` 通过。
- 四处应用版本一致；独立更新源、公钥、应用标识、数据库 schema、CI 触发策略及 Logo/深链核心定制保留。三份工作流 YAML 和差异空白检查通过。未运行 GitHub Actions、安装包构建、Windows 10/11 真机或真实上游请求验收。

## UPSTREAM-4.0.2：此前的 4.0 预览版同步

同步官方全新界面、直连/路由/聚合模式、会话阅读器、配置关键字段写入和 4.0.1/4.0.2 修复。保留 Desktop/Pi 仅导入与显式启用、Codex 深链的 API Key 模板和精确模型目录、网站 Logo、Token-AI/MX-AI 优先预设、独立更新源及签名。网站 Logo 通过新版共享 `ProviderIconBox` 展示；模型能力目录优先采用官方新增规格，保留旧 Pi 模型 key 的必要兼容。官方已覆盖的 Sol/Luna/Opus 5.5 定价与模型条目不重复维护。

关于页继续去掉官方 Star 与官网推广入口；新版更新摘要详情指向本仓库，四种语言都有 `4.0.201` 摘要。CI 保留按路径检查和手动 WSL2 全量策略；发行工作流保留 Windows x86_64 与 macOS Universal/ad-hoc 签名，在创建草稿前检查所有本项目平台的更新签名及 `latest.json`，4.0 包使用预览标记。

数据库 schema 从 19 升到 20，新增 Pi MCP 启用列，升级本身不向 Pi 写配置。应用首次迁移前会自动备份；真实安装前仍需用户额外备份。4.0 打开过的数据库不能直接交给 3.x 或旧 4.0 使用，回退需退出应用并恢复迁移前备份。本次只同步源码并使用隔离测试数据，不安装、不改写真实配置/数据库，不推送或发布。

认证兼容核对参考 [OWASP ASVS 5.0.0](https://owasp.org/projects/asvs)、[Authentication](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html) 和 [Session Management](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html)：保留新版原生登录/暂存凭据切换，拒绝从未验证的供应商 OAuth 快照恢复登录；测试使用虚拟原生登录。密钥仅在显式启用时由后端投影，预览保持脱敏，Logo 下载不携带凭据。本记录不代表完整 ASVS 合规认证；真实 OAuth、Windows 10/11、安装包与数据库升级仍需实机验收。

本地验收（2026-10-06）：

- `pnpm install --frozen-lockfile`、`pnpm typecheck`、`pnpm format:check`、`pnpm build:renderer` 通过。构建保留 Vite 大包提示，未扩展到无关打包重构。
- `pnpm exec vitest run --maxWorkers=4 --minWorkers=1` 覆盖 196 文件、2312 项，2309 项通过；其余 3 项测试适配新版预设选择和本仓库更新链接后，连同相关测试共 24 项定向复验全部通过。生产可见性及草稿投影断言保留。
- 隔离测试目录下运行 `cargo test --locked --manifest-path src-tauri/Cargo.toml -- --test-threads=1`，库测试 3375 项通过、9 项原有忽略；适配新版原生登录 fixture 及 Codex 深链金标后，以 `--test '*'` 重跑全部集成测试，197 项通过。
- `cargo fmt --check --manifest-path src-tauri/Cargo.toml`、`cargo clippy --locked --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings` 通过；四处应用版本、独立更新源/公钥和标识一致。
- 三份工作流 YAML 校验通过；使用虚拟文件检查 `latest.json` 平台/版本/签名，并验证缺失 Windows 签名会在上传前失败。未执行 GitHub Actions 或安装包构建；金标末尾的预期空行保留，其余差异空白检查通过。

## UPSTREAM-3.20.4：上一代官方同步与新模型导入

合入官方 v3.20.3、v3.20.4 的修复和 MiniMax Code 支持，保留本项目的 Claude Desktop/Pi 深链、外部 Logo、供应商预设顺序、赞助展示取舍和独立更新源。官方 v3.20.4 将数据库 schema 从 18 升到 19；首次打开真实旧库前应在应用设置中额外导出/备份，回退旧版时按官方备份恢复旧 schema 数据，不直接用新库覆盖旧版。

官方 API 直连预设的模型目录补入 `gpt-6-sol`、`gpt-6-luna` 和 `claude-opus-5-5`；已有默认模型与已保存供应商配置不自动改写。Pi 的能力与思考档位使用官方模型规格，深链导入保留精确模型 ID。应用内用量定价新增官方标准价的 seed 行，只补缺失行，保留用户自定义价；长上下文、Fast、区域和批处理档价不由现有单行定价表表达。

模型 ID、上下文与价格依据：[GPT-6 Sol](https://developers.openai.com/api/docs/models/gpt-6-sol)、[GPT-6 Luna](https://developers.openai.com/api/docs/models/gpt-6-luna)、[Claude 模型目录](https://platform.claude.com/docs/en/models/overview)。深链仍使用原有客户端协议和用户链接指定的端点；供应商是否开放这些模型，需要真实端点验证。本站之外的链接生成器如仍发送旧模型 ID，须由其维护者在对应项目单独更新。

Codex 供应商深链额外支持逗号分隔的 `models` 参数，并可从内嵌配置的 `modelCatalog.models` 读取模型 ID。显式列表保存为供应商模型目录，导入确认框会显示；只有单个 `model` 的旧链接不自动推断端点还支持哪些模型，也不修改 ChatGPT Work 的账号模型菜单。

本地验证（2026-09-23）：前端类型与格式检查、renderer 构建通过；前端单测 1270 项通过；Rust 库测试 2942 项通过、9 项原有忽略，深链导入/导入导出/供应商服务集成测试合计 82 项通过；`cargo fmt --check`、`cargo clippy --locked --all-targets -- -D warnings` 通过。测试使用内存数据库及隔离 HOME。未进行 Windows 10/11 实机安装、真实 API 请求、真实用户数据库升级或发布包验收。

## CD-DL-1：Claude Desktop 一键导入

**目的**：让 `ccswitch://v1/import?resource=provider&app=claude-desktop` 完成解析、预览、保存和显式切换。

| 范围 | 最小定制 | 官方接管后可移除的条件 |
| --- | --- | --- |
| `src-tauri/src/deeplink/{parser,provider}.rs` | 规范化三个 Desktop 别名；复用 Claude env 合并、URL 参数优先；补齐 Desktop JSON/TOML 和凭据转换，合并后继续验证 URL | 官方通过普通/内嵌配置、别名、优先级和校验回归 |
| `src-tauri/src/commands/provider.rs`、deeplink builder | 复用官方模型建议逻辑及 `[1m]` 转换；直连保存实际 Claude 模型 ID；本地路由保留多个档位映射到同一模型的独立入口 | 官方覆盖直连模型清单、非 Claude 模型路由、重复档位和现有元数据兼容 |
| `src-tauri/src/services/provider/mod.rs`、deeplink importer | Desktop `add_to_live=false` 仅保存；显式 `enabled=true` 再调用官方 switch | 首次及已有供应商的“只导入”均不改变当前项/设备设置/live 文件，切换沿用官方备份与回滚 |
| `src/lib/api/deeplink.ts`、`src/utils/deepLinkConfigPreview.ts`、`src/components/DeepLinkImportDialog.tsx`、四种语言文件 | 类型、模型展示、脱敏预览、Desktop 状态刷新，以及明确的两个导入动作 | 官方覆盖完整前端交互与失败状态 |

协议不增加参数、数据库不改表、不迁移：配置仍为官方 `settingsConfig.env` 与 `meta.claudeDesktopMode/claudeDesktopModelRoutes`。`config=` 使用 Base64 JSON/TOML 的 `env` 对象，不是完整 Desktop profile 或任意供应商导出格式；保留自定义 env。`ANTHROPIC_API_KEY` 可作为未提供 token 时的后备，最终转换为 Desktop 所需的 `ANTHROPIC_AUTH_TOKEN`。显式 URL 值优先，空值沿用现有合并规则。

模型沿用 v4.0.33 官方规则：安全 Claude 模型走直连，主模型与各档模型都保留；其他模型或接口格式生成完整官方映射档位，显式的各档参数覆盖相应档位，缺少的档位回退到主模型或首个已提供的档位。`[1m]` 后缀转换为元数据，重复上游模型仍保留独立路由档位。显式启用映射卡进入本地路由；使用期间需保持 CC Switch 运行，不代表已经验证上游可用。`configUrl` 继续保留官方的“不支持远程配置”错误。

Desktop 弹窗的“只导入”总是提交 `enabled=false`，即使链接写了 `enabled=true`；“导入并立即切换”提交 `enabled=true`。其他应用的导入语义保持官方行为。后端调用也可显式传入 `enabled`；Desktop 缺省为只导入。

**上游核查（2026-09-11）**：最新稳定 [v3.20.2](https://github.com/farion1231/cc-switch/releases/tag/v3.20.2) 发布于 2026-09-07。当前 [main `7726c834`](https://github.com/farion1231/cc-switch/commit/7726c83476f9ae1f8a5b812aa844cd166339aa55) 领先 12 个提交，相关 parser/provider/Desktop 配置文件与 tag 相同。问题 [#6368](https://github.com/farion1231/cc-switch/issues/6368)、[#3112](https://github.com/farion1231/cc-switch/issues/3112) 开放；PR [#6369](https://github.com/farion1231/cc-switch/pull/6369)、[#6489](https://github.com/farion1231/cc-switch/pull/6489)、[#3249](https://github.com/farion1231/cc-switch/pull/3249) 均未合并，不能视作稳定版已支持。已合并 [#2928](https://github.com/farion1231/cc-switch/pull/2928) 的自定义 env 保留能力继续复用。

## CX-DL-1：Codex 深链导入认证

从定制版 `3.20.202` 起，`src-tauri/src/deeplink/provider.rs` 生成的 API Key 供应商配置默认使用 `requires_openai_auth=false`，省去导入后手动编辑。API Key 继续保存在内部 `auth.OPENAI_API_KEY`；启用时复用官方逻辑注入供应商自己的 `experimental_bearer_token`，并按“保留官方登录”设置调整运行配置。开启保留时运行标志仍可为 `true`，请求凭据仍是第三方 Key，不覆盖这一兼容行为。

不增加协议参数、不迁移数据库、不自动修改已导入记录，也不改变链接的 `enabled` 语义。仅保存到已有供应商列表时不会切换；首个 Codex 供应商自动启用仍沿用官方行为。

本地验证（2026-09-11）：旧模板被新增断言复现为失败，修改后 12 项深链集成、45 项深链单元及 117 项 Codex 配置单元测试通过，格式和 Clippy 检查通过。集成测试覆盖 URL/内嵌配置、启用/保存、保留登录开/关共 8 个组合及切换回填；使用隔离目录与虚拟凭据。Windows 实机安装及真实上游调用不属于这些测试。

上游 `v3.20.2` 已包含运行时凭据注入与官方登录保留逻辑，但深链模板仍为 `true`。上游修正导入模板并通过上述回归后可撤销本项；撤销只恢复模板，不删除供应商或用户配置。对应测试位于 `src-tauri/tests/integration/deeplink_import.rs`。

## PROVIDER-PRESET-1：各应用官方 API 预设与默认顺序

添加供应商时保留自定义配置、官方直连和账号登录入口。已撤下二开添加的四家中转站及其搜索别名和图标推荐。旧图标仅供已保存的供应商显示，不修改已有配置或密钥。表单编号跳过已撤下的预设，新增条目仍追加到目录末尾。

Claude Code、Claude Desktop、Codex、Grok Build、OpenCode、OpenClaw、Hermes、Pi 补齐 OpenAI、Claude、Gemini、Grok 官方 API Key 模板，保留已有官方账号登录入口。Gemini CLI 仅支持 Gemini 原生协议，因此补充 Gemini 官方 API Key 模板。新增条目追加到预设数组，保留旧条目的选择 ID；内部沿用 `third_party` 分类，以保留 API Key、连通检测等操作，不触发 `official` 浏览器登录限制。

各应用使用已有的协议适配：Codex/Grok Build 的 Claude 预设使用 Anthropic Messages 和 `x-api-key`；Gemini 预设走 Google 官方 OpenAI 兼容入口。Claude Code/Desktop 的 Gemini 预设沿用 Gemini Native。Pi 使用独立的 `cc-switch-*` 标识，并复用现有模型能力与思考档位；OpenClaw 的默认模型引用在提交时绑定实际 Provider Key，Hermes 在切换时由最终供应商 ID 与首个模型生成默认值。

接口根地址按 [OpenAI Responses](https://developers.openai.com/api/docs/guides/latest-model?model=gpt-5.2)、[Claude API](https://platform.claude.com/docs/en/api/overview)、[Gemini API](https://ai.google.dev/api/generate-content)、[Google OpenAI 兼容接口](https://ai.google.dev/gemini-api/docs/openai)、[xAI Responses](https://docs.x.ai/developers/model-capabilities/text/comparison)、[OpenCode 供应商](https://opencode.ai/docs/providers)、[Hermes 运行时](https://github.com/nousresearch/hermes-agent/blob/main/hermes_cli/runtime_provider.py) 和 [Pi 自定义模型契约](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/docs/models.md)核对。回归覆盖全部九个应用的预设可见性、搜索排序、实际表单填入/保存以及已有登录行为；浏览器隔离表单验证不替代 Windows 10/11 实机及真实上游请求验收。

本次局部修正复用原网格、按钮和颜色过渡，保持选择位置稳定，不增加列表位移动画。隔离表单已检查 1108px 浅色与 720px 深色容器，并核对 Pi、OpenCode、OpenClaw、Hermes、Claude Desktop、Codex 的相关界面。选择器的排序、搜索和 Responses 默认值保持一致；Grok 图标使用 `currentColor` 适配主题。Codex 预览仍有原高级配置区域的嵌套按钮警告，该区域未在本次修改范围内。

## REPO-DOC-1：移除仓库赞助宣传

按本项目展示要求，删除八种语言 README 的完整赞助区（横幅、广告表、优惠及招募链接），并删除 `.github/FUNDING.yml` 中的 GitHub Sponsor 入口。此项仅调整仓库展示，应用供应商预设、共用素材及官方 MIT 版权声明保留。

没有对应上游缺陷，这是本项目的展示偏好。同步官方时检查 README 和 FUNDING，避免重新引入赞助入口；用户恢复展示，或官方已移除相同内容时，可撤销对应定制差异。验证八种语言的相邻章节和链接结构、赞助入口残留以及代码目录无改动，无需运行应用测试。

## ABOUT-1：关于页不展示官方推广入口

“设置 → 关于”的版本卡片不显示指向 `farion1231/cc-switch` 的 Star 请求，也不显示指向 `ccswitch.io` 的“官方网站”按钮；八种语言中对应的无用文案一并移除。保留指向本项目仓库的 GitHub 按钮、更新日志和本项目更新通道。

这是本项目长期展示约定。以后同步官方更新时检查 `src/components/settings/AboutSection.tsx` 和八种语言的 `settings.starPrompt`、`settings.officialWebsite`，不要把这两个入口带回定制版。

## CI-COST-1：按改动范围运行检查

`.github/workflows/ci.yml` 对 main 推送和 PR 使用相同的文件范围筛选：前端源码、测试和依赖变动执行前端检查；`src-tauri/**`、Rust 工具链及 Cargo 配置变动执行 Linux、Windows、macOS 后端检查和 Windows/WSL2 原子写入契约和 Hermes WAL 读取检查。WSL2 契约复用 Windows 后端任务的测试二进制。main 推送比较推送前后的提交，覆盖一次推送中的全部提交。修改 CI 工作流本身执行全部检查；仅 README 改动时单独检查多语言一致性，其他纯文档及无关工作流变动只检测文件范围。需要完整验证时，在 Actions 的 CI 页面使用 Run workflow。

WSL2 完整套件曾连续 10 次运行到 90 分钟上限，取消每日调度，保留 `.github/workflows/wsl2-nightly.yml` 的历史路径，显示名改为 `WSL2 Full Suite (Manual)`，仅供手动诊断；同一分支的新运行会取消旧运行。此项只消除自动重复消耗，没有修复完整套件超时。前端检查任务及两个 jsdom 测试分片均设 15 分钟上限，常规后端检查上限 45 分钟，后端 PR 的 Windows Clippy 并行任务上限 30 分钟，CI gate 汇总成功/跳过结果；正式 Windows/macOS 发布、签名和更新元数据流程保持原有行为。

以后同步官方工作流时保留以上触发策略；只有完整 WSL2 套件恢复稳定、且维护者决定恢复定时检查时再增加调度。验证使用工作流语法检查及文件范围样例，无需为触发条件修改重新构建应用；GitHub 实际执行仍须在推送后核验。

## DIST-1：本仓库安装包与更新通道

复用 `.github/workflows/release.yml` 的官方构建、打包及 updater 元数据流程，首批发布 Windows x86_64 MSI/绿色版与 macOS 12+ Universal DMG/ZIP。缺少 Apple 证书时使用 ad-hoc 签名并验证两种架构，不能宣称已公证；Windows 无 Authenticode 证书。发布先保留草稿，检查 CI、安装包及更新元数据后再由维护者公开。

首版应用/安装器版本为 `3.20.201`，对应官方基线 `3.20.2` 的定制第 1 版。版本使用三段数字以满足 macOS / MSI，后续定制必须递增，不能覆盖已发布标签。`package.json`、Cargo 清单/锁文件、Tauri 配置同步版本；依赖版本不变。

Tauri 更新地址、公钥、About 发布说明、手动更新及数据库版本不匹配时的下载入口仅指向本仓库。保留官方 updater 签名校验，使用本项目独立密钥；Actions 仅保存加密 secret，禁止将私钥/密码提交或上传到 Release。本机签名材料位于不随 Git 传输的 `.git/cc-switch-custom-signing/`，迁移仓库时须另行安全备份。丢失私钥不能靠更改源码公钥让已安装版本继续自动更新，必须制定换钥迁移。

应用名、标识、数据目录和 `ccswitch://` 协议沿用官方，属于替换安装，不能承诺与官方版并行隔离。安装前退出旧版、使用官方设置备份/导出；回滚时退出定制版、重新安装明确版本的官方包（Windows 若拒绝降级，先卸载定制程序并保留数据），只有配置不兼容时才按官方恢复流程使用安装前备份。此次未安装或改写真实用户数据。

此项是发行渠道差异，无对应上游缺陷；以后同步保留本仓库来源、签名和数字版本策略。仅当用户决定恢复官方发行渠道并验证安装/数据/更新迁移后才能移除，不能仅因官方发布新版本而删掉。

**发行验证（2026-09-11）**：[v3.20.201](https://github.com/asd260531078/cc-switch-custom/releases/tag/v3.20.201) 已发布 10 个文件。源码标签固定为 `7fda070f`，后续仅修正发布脚本。macOS 包本机构建，Windows 包来自成功的 Actions 子任务；CI 全部通过。已核对包内版本/架构、DMG 挂载后的签名、Tauri 更新签名、元数据及 GitHub SHA-256。未做实机安装/协议唤起验收。重复构建已取消。工作流支持指定已有 tag 重建，失败产物仅留在 Actions，发布仍需检查草稿。

## Claude Desktop 导入验证与撤销

行为回归位于 `src-tauri/src/deeplink/tests.rs`、`src-tauri/tests/integration/deeplink_import.rs`、`tests/components/DeepLinkImportDialog.test.tsx`、`tests/utils/deepLinkConfigPreview.test.ts`。复用原有 Desktop 配置与模型建议测试；测试只使用内存数据库、隔离 home 和虚拟凭据。

2026-09-11 本地验证结果：

- `pnpm typecheck`、`pnpm format:check`、前端全量测试通过（135 个文件、1093 项）；`pnpm build:renderer` 成功，有 Vite 包体超过 500 kB 的提示，未扩大到无关构建重构。
- `cargo test --locked --lib deeplink:: -- --test-threads=1`：45 项通过；`cargo test --locked --lib claude_desktop -- --test-threads=1`：43 项通过；`cargo test --locked --test deeplink_import -- --test-threads=1`：11 项通过。以上 Cargo 命令在 `src-tauri` 下执行。
- `cargo fmt --check`、`cargo clippy --locked --all-targets`、`git diff --check` 通过；依赖清单及锁文件未变。
- macOS 隔离测试验证 DB 保存、现有/空/官方 current 保留、设备设置与 Desktop 文件不变，以及显式 direct/proxy 切换的 profile 写入。未写真实用户配置。
- 使用实际 React 弹窗和模拟 Tauri IPC，在本地浏览器检查 320/390/1280 px、明暗主题、密钥脱敏和键盘操作；两个动作实际分别发送 `enabled=false/true`。复用现有 Dialog/Button 与状态反馈，不增动效依赖。

Windows 10/11 尚未实机测试，Windows 字体/缩放/WebView 与系统 `ccswitch://` 唤起未验收；macOS 未运行安装包或改动已安装应用，也未向真实上游发模型请求。浏览器 IPC 模拟与隔离配置测试不等于安装后端到端验收。后续准备本地安装包时补齐这一步，届时重新核查上游状态。

撤销此功能时按上述文件中的 CD-DL-1 差异反向应用，保留后来无关变更；不要重置整个文件或分支。源码撤销不会删除已导入记录。实际启用后的 Desktop 配置恢复使用官方“恢复官方”流程及其备份，不通过删除用户目录回滚。
