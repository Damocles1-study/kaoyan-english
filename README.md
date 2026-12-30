# 英语一复盘中心

**[立即试读 · The Spot That Stayed Put](https://damocles1-study.github.io/kaoyan-english/新版/演示阅读.html?tab=read&word=frame)** · [按年份选卷](https://damocles1-study.github.io/kaoyan-english/) · [新版选篇](https://damocles1-study.github.io/kaoyan-english/新版/) · [词汇复习](https://damocles1-study.github.io/kaoyan-english/词汇背诵.html)

我用这套网页读英语、查词、复盘选项。遇到一道选错的题，可以直接回到原句，看看自己是漏读了一个词，还是多推了一步。

[![点 frame 显示右栏语境词卡，展开第一段译文，第二段仍然保留英文](docs/screenshots/reading.png)](https://damocles1-study.github.io/kaoyan-english/新版/演示阅读.html?tab=read&word=frame)

卡片向左挪，照片上的黑点留在原处。这里的 *frame* 应该理解成什么？点原文标色词，右边会同时显示原句、搭配和易混义。窄屏上词卡从底部展开，收起后可以接着读。

## 选项说的是事实，为什么还会选错？

[试做第一题](https://damocles1-study.github.io/kaoyan-english/新版/演示阅读.html?tab=test#q1)。题干问的是 **first**。擦完镜头黑点确实消失了，但在那之前，已经有一个线索让人开始怀疑卡片是否真的脏了。

[![选择 A 后，页面标出正确选项 B，解释时间顺序，并提供回到第 1 段的链接与错因标签](docs/screenshots/question.png)](https://damocles1-study.github.io/kaoyan-english/新版/演示阅读.html?tab=test#q1)

第一次作答后才显示解释。点「回到第 1 段」能从做题页切回阅读页，并停在给出线索的那一段。若是漏读了时间顺序，可以给这道题标记「没定位到/定位错」。

## 两道题，两种误读

[第二题](https://damocles1-study.github.io/kaoyan-english/新版/演示阅读.html?tab=test#q2)换了一个问法。这次镜头上的污点解释了现象，能否推断每张照片里的黑点都来自镜头？选完到 [本次复盘](https://damocles1-study.github.io/kaoyan-english/新版/演示阅读.html?tab=rev#review) 看两题的原句和标签。

[![两次试答分别记录定位错误和过度推断，复盘页列出每题原句，可直接重读或再次作答](docs/screenshots/review.png)](https://damocles1-study.github.io/kaoyan-english/新版/演示阅读.html?tab=rev#review)

这次试答特意选了 A 和 D，分别记下两类失误。点「重新作答」会保留错因。图中是 Chrome 实际运行的原创演示，正文、译文、四张词卡和两道题均为本次示例编写。第一次打开时没有预填答案。

## 从五篇复盘到两种目录

最早只整理了 [2022 年的一篇完形和四篇阅读](https://github.com/Damocles1-study/kaoyan-english/commit/4033e44b0450aaaf3e591714a140c04ae1219a99)。用久了，逐题看懂解析依然回答不了「我总是在哪一步出错」。后来借鉴 408 的做法，[把标签按篇目和题号保存](https://github.com/Damocles1-study/kaoyan-english/commit/77cad7aa80d1e5036255808fc1afe53d9e0b504e)，阅读和完形使用不同的标签，年份首页的 [错因分布](https://damocles1-study.github.io/kaoyan-english/#mistakes) 汇总这些记录。

用平板读长文时，选中文字再按查词按钮，有时选区先消失，点击也跟着落空。后来[在手指按下时保留选区，延后隐藏按钮](https://github.com/Damocles1-study/kaoyan-english/commit/096e4712cfc94543404a2ac2320fff6e3c8217c3)。移动端的这个细节，比多放一个词典入口更影响阅读。

[一次词库整理](https://github.com/Damocles1-study/kaoyan-english/commit/f98dec2f913728372af8fb5ec809f29ccdb262c8)把 2007–2025 年积累的 9,233 张词卡合为 6,946 个词条。同一个词在不同篇目中可以保留不同语境。现在想完整练一套就从年份页进入，只想集中读几篇就从[新版目录](https://github.com/Damocles1-study/kaoyan-english/commit/cde7881ae7df9e2d81d978c715bbfc18a8b27ece)按题型和评级选篇。评级供个人安排复习顺序参考。

## 运行和记录

- 本项目借助 AI 持续开发。静态 HTML、CSS 和 JavaScript 无需构建。在已有源码根目录运行 `python3 -m http.server 8001 --bind 127.0.0.1`，用浏览器打开 `http://127.0.0.1:8001/`。
- 演示与正文共用[新版分区](新版/v2.js)和[错因组件](_fault_attr.js)。演示只用当前标签页的 sessionStorage，刷新可继续，独立新会话从空白开始。正式阅读的错因、学习时长和背词进度留在当前浏览器，词汇导出不能迁移其他记录。
- 部分历史页面的图文识别要求通过 HTTP 打开，首次加载组件需要联网。查外部词典会将查词内容交给对应站点。发布静态页面时请保留 [`.nojekyll`](.nojekyll)，否则下划线开头的脚本可能[无法加载](https://github.com/Damocles1-study/kaoyan-english/commit/beffa3fd2a718e24339d0b6d7bf3f488e2ac6287)。
- 浏览器回归测试需 Node.js 和 Chrome。在独立副本执行 `npm install --no-save --package-lock=false playwright`，保持上面的服务运行，再用 `node tests/reading.cjs` 检查词卡、译文、判题、错因和窄屏触摸交互。

历史试题、原卷图和第三方词典等资料归原权利人所有。演示不载入这些内容。详见[本地使用与分享说明](00_如何上传分享_请先读.md)。
