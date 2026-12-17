# 小喵英语 / MiaoEnglish

[进入 HTTPS 试用站](https://miaoenglish-web.vercel.app/) · [查看持续集成结果](https://github.com/freddie-yu/MiaoEnglish/actions/workflows/ci.yml)

面向中文家庭的英语练习网站。两条路线各有 21 周、105 次主课、42 次可选生活实践，保留 3D 小岛、拆音拼写和隔日复习。为便于手机试用，网页版按需加载媒体。

## 试用和本地数据

- 孩子可以切换「幼儿启蒙」和「小学进阶」。教师在「家长 / 老师」里可以预览其他周次，不打乱学生进度。
- 学习记录存放在当前网址的浏览器 localStorage。导出 CSV 可以留存，尚不支持跨地址自动恢复。请使用昵称，反馈时不要提交儿童照片、姓名、作业记录或私人资源。
- 公开网站不含教材扫描页或出版社录音。小学每课都有一条独立的示范音听辨练习。已有对应教材的用户可在小学「家长 / 老师 → 本机教材」导入配套原始音频目录或离线版的 assets 目录。按 SHA-256 匹配，通过 IndexedDB 留在这台设备上，移除不影响原文件。
- 资源来自本项目的课程与合成语音、原创图像和 [everyone-can-use-english](https://github.com/ZuodaoTech/everyone-can-use-english/tree/3d799132046993eade5a364ddd1e557906854eda/1000-hours) 的选定字母、音素和口型材料。上游注明音素示例来自剑桥。出处与校验值在 [resources.json](source/resources.json)，许可文本见 [lib](source/lib/)。第三方素材保留各自权利与署名。教材目录映射见 [textbook.json](source/textbook.json)。

## 开发

使用 Node.js 24、npm 和 Chrome。必要时将 CHROME_PATH 指向 Chrome 可执行文件。运行时无需 npm 服务或付费 API。

```sh
npm ci --ignore-scripts
npm test
```

- `npm run build` 校验本地媒体归档，恢复文件，运行拓展题库和学期校验、21 周错题调度模拟及公开听力检查，生成纯静态的 dist 目录。构建本身只使用 Node 内置模块。部署只发布 dist。
- `npm test` 另启动本机临时 HTTP 服务器，用桌面及手机尺寸运行 Chromium 冒烟测试。设置 BASE_URL 后可对已部署的 HTTPS 站复测。
- `npm run offline` 生成仅供本机使用的单文件 index.html。打包前请保留公开素材目录的原样，勿把私人教材加进 source/assets。
- `npm run plan` 导出逐日课程表。更改课程时请同步更新声音映射及词条，保留原有学习记录使用的 ID。
- `media/` 为分组的标准 tar.gz 媒体文件、Three.js 与字体。编辑图片或音频前先执行 `npm run restore`，然后在 source/assets 修改素材，最后用 `node tools/bundle.cjs` 重建归档并检查变更。禁止添加含私人信息或未获许可的材料。构建只会解包清单列出的普通文件。

## 发布

默认分支为 master。每次推送和 PR 都会运行 GitHub Actions。Vercel 项目 miaoenglish-web 与仓库相连，其他分支生成预览，master 自动构建正式试用站。生产构建会向 GitHub 公开接口核对当前提交的 CI 结果，只有相同提交的测试成功才会放行。检查失败或超时会保留上个正常版本。无需把 Vercel 凭据放入仓库。

GitHub 状态接口被限流、网络超时或测试失败时，先检查 Actions 和 Vercel 构建日志。修复后重新推送，或在该提交的 CI 成功后重新部署。查看 [version.json](https://miaoenglish-web.vercel.app/version.json) 可对照生产提交与构建指纹。

需要回退时优先在 Git 中还原引起问题的提交并重新运行检查，保留已发布历史。请勿把密钥、浏览器状态、导出记录或教材放入公开仓库。

