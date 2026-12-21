# RSolvent 博客升级与验证记录

基于 `3836e55` 的本地工作区。用 Hugo Extended 0.161.1 执行 `hugo --minify`，生成中文 21 页、英文 20 页。浏览器检查使用本地静态服务和 Microsoft Edge，未修改线上站点。

## 三张背景图的处理记录

用 [Real-ESRGAN 的 Vulkan 版](https://github.com/xinntao/Real-ESRGAN/releases/tag/v0.2.5.0) 在 RTX 4080 Laptop GPU 上做 4 倍模型推理，再由 Hugo 从推理结果缩小到 3840 × 2160。三张原图均保留在 `assets/backgrounds/`，导入银河图时也保留了 `pics/` 中的原文件。

| 原文件 | 原尺寸 | 模型 | 4 倍推理结果 | 保存的 PNG 母图 |
| --- | --- | --- | --- | --- |
| `summer-final.png` | 1664 × 936 | `realesrgan-x4plus-anime` | 6656 × 3744 | 3840 × 2160 |
| `mirror-final.png` | 1664 × 936 | `realesrgan-x4plus-anime` | 6656 × 3744 | 3840 × 2160 |
| `atlas-space.webp` | 1344 × 756 | `realesrgan-x4plus` | 5376 × 3024 | 3840 × 2160 |

本机的临时推理日志位于 `%TEMP%\rs-atlas-build\upscale\`，文件名与原图同名，扩展名为 `.log`。已核对三份 GPU 完成记录和六张中间图、母图的 PNG 尺寸。站点构建从母图生成 WebP，无需重新运行模型。

Hugo 按原图宽度上限生成 q90 WebP。浏览器逐张解码了三组共九张图，每组尺寸均为 1920 × 1080、2560 × 1440、3840 × 2160。还验证了横屏首页随视口宽度选择相应文件。竖屏首页继续使用原有的竖构图 `summer-mobile-v2.png`。

## 浏览器检查

| 检查项 | 实测结果 |
| --- | --- |
| 双语页面 | 在 1280 × 760 和 390 × 844 下分别打开 17 条路由，覆盖中英文首页、文章、归档、关于、搜索、链接、分类和 Atlas，另含中文分类详情。34 次检查均通过，页面没有横向溢出。 |
| 深色与导航 | 用浅色系统偏好和旧的亮色缓存打开，页面仍为深色。首页只显示封面导航，进入文章区后 56 px 横栏吸顶，距顶部 14 px。测试了移动菜单、切换语言、搜索、前进和后退。 |
| 播放器 | 首次点击、触摸、空格键依次测得约 1206、1204、1211 毫秒，音量由 0 单调升到 0.5。手动暂停时渐强停止，刷新后保持暂停，可手动再播，单曲结束后停止。 |
| PJAX | 从 122.0 调至 121.9 MHz，连续 15 次站内导航后仍在播放且频率保留。累计 1 次播放、0 次暂停、1 个媒体音频源，音频节点和 Web Audio 实例保持相同。 |
| Atlas 操作 | 验证地球与介绍切换、语言切换、坐标、缩放、复位、航线回放及减少动态效果。320、390、640、768、1024、1440 px 六档宽度下，时间轴末项完整可见，与默认播放器无重叠。 |

### 省级点亮

首次测试用的是新浏览器环境，遗漏了旧页面缓存。在原本地预览中，旧版地理数据缺少 `Geo.provinces`，导致绘图中断。Atlas 现按文件内容给地图数据、脚本和样式分别加版本号。用升级前后的数据包分别测试了中英文足迹处理，旧数据仍可显示基础地图，不会把国内足迹扩大为整国高亮。

省界使用 [GeoJSON.CN 中国省级数据](https://geojson.cn/data/atlas/china) 1.5.3，已随站点打包。用 34 个行政区各自的代表坐标逐一验证，每个点仅命中对应的一个多边形。经纬度未命中时可在文章的 `[[locations]]` 中设置 `province = "浙江省"` 等字段。

用临时文章生成中英文测试页面，检查实际绘制时使用的高亮区域。10 条记录含重复到访、上海的字段兜底和日本的海外足迹。两种语言都只点亮了北京、上海、浙江、新疆、台湾、香港、澳门七个省级区域和海外的日本。统计为 2 个国家、7 个省市、9 座城市。没有点亮整块中国地图。

临时测试文章未写入博客。当前没有公开足迹，演示路线中增加了杭州，便于预览浙江的点亮效果。有公开足迹时会自动使用文章数据。

### 验证范围

移动端使用 Edge 触摸与视口模拟，未在实体手机上测试。Giscus 的仓库和分类标识尚未配置，已调整深色主题与容器样式，未验证真实评论加载。Hugo 仍提示既有的语言名称和语言代码字段将弃用，本次构建成功。

## 完整文件清单

相对仓库根目录列出，共 20 个修改、6 个新增、4 个重命名、2 个删除。重命名按一个文件计，未纳入原有未跟踪的图片草稿及本机临时测试文件。

### 修改

| 文件 | 改动 |
| --- | --- |
| `archetypes/default.md` | 新文章预留省级字段 |
| `assets/scss/custom.scss` | 夜色玻璃、横栏、正文宽度及移动布局 |
| `layouts/_partials/atlas-data.html` | 导出文章的省级字段 |
| `layouts/_partials/home-cover.html` | 首页响应式封面与竖屏构图 |
| `layouts/atlas.html` | 银河背景、单行顶栏、经纬度、脉冲与双语界面 |
| `layouts/baseof.html` | 固定深色，组织封面、背景、文章区及常驻播放器 |
| `static/atlas/app.js` | 球面明暗、航线、城市脉冲、省份匹配、统计和时间轴定位 |
| `static/atlas/geo.js` | 本地地理数据包和 34 个省级多边形 |
| `static/atlas/licenses.txt` | 地理数据来源及版本 |
| `static/atlas/style.css` | Atlas 色板、玻璃控件、排版及时间轴避让 |
| `static/music/player.css` | 334 px 桌面宽度、调频悬停和声波样式 |
| `static/music/radio-audio.js` | 频谱响应与声波范围 |
| `static/music/radio-hud.js` | 首播渐强、音量同步及会话暂停记忆 |
| `static/music/site.js` | 首次真实交互触发播放，避免与播放器按钮冲突 |
| `themes/hugo-theme-stack-4.0.0/assets/scss/partials/sidebar.scss` | 移除旧切换按钮样式 |
| `themes/hugo-theme-stack-4.0.0/assets/ts/main.ts` | 移除旧配色初始化 |
| `themes/hugo-theme-stack-4.0.0/assets/ts/menu.ts` | 移动菜单及 PJAX 离页清理 |
| `themes/hugo-theme-stack-4.0.0/layouts/_partials/comments/provider/giscus.html` | 固定 Giscus 深色主题 |
| `themes/hugo-theme-stack-4.0.0/layouts/_partials/sidebar/left.html` | 头像、导航、语言切换及移动菜单按钮 |
| `themes/hugo-theme-stack-4.0.0/layouts/baseof.html` | 主题基础模板固定深色 |

### 新增

- `assets/backgrounds/atlas-space.webp`
- `assets/backgrounds/atlas-space-4k.png`
- `assets/backgrounds/mirror-final-4k.png`
- `assets/backgrounds/summer-final-4k.png`
- `layouts/_partials/scene-image.html`
- `docs/upgrade-verification.md`

### 重命名

为英文页面显式标记语言，恢复对应路由。Git 文件内容哈希均与原文件一致。

- `content/page/about/index.md` → `content/page/about/index.en.md`
- `content/page/archives/index.md` → `content/page/archives/index.en.md`
- `content/page/links/index.md` → `content/page/links/index.en.md`
- `content/page/search/index.md` → `content/page/search/index.en.md`

### 删除

- `themes/hugo-theme-stack-4.0.0/assets/ts/colorScheme.ts`
- `themes/hugo-theme-stack-4.0.0/layouts/_partials/head/colorScheme.html`
