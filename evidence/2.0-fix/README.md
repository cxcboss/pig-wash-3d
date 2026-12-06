# 猪猪冲冲澡 2.0 · 触控修订实测

[公开试玩](https://cxcboss.github.io/pig-wash-3d/?release=77942bc) · [源码提交](https://github.com/cxcboss/pig-wash-3d/commit/77942bcb20673df246b32f0f3ca2b0267885c7dc) · [实拍截图](review.jpg) · [30 秒无声录屏](wash.mp4)

## 原生指针与触摸

在未修改的 Gemini 提交 1d8946a 上，一次短按使洁净度达到 5%，原地出水十秒后再按第二指，准星消失。修订版在两种浏览器的 86 毫秒按压测试中均保持 0%。十秒长按后，云端 Chromium 的原冲水指静止、另一指转身，洁净度从 3% 到 25%；WebKit 从 3% 到 20%。手指在普通表面瞄准时向上偏移 34 CSS 像素，贴近上耳尖时准星回到接触部位。

测试覆盖双指同时落下、先拨动背景再冲、先按滑条再冲、先冲再拨滑条、第三指干扰、停止、原生取消、窗口失焦、失去捕获和再次冲洗。WebKit 额外单独抬起转身指，确认另一指继续出水。测试代码通过浏览器的输入协议发触点，读取可见进度、准星、按钮和可信原生事件。

[原版反例](chromium-touch-compat-baseline/touch.json) · [Chromium](chromium-touch/touch.json) · [WebKit](webkit-touch-compat/touch.json) · [耳缘截图](chromium-touch/ear-edge.jpg)

## 完整冲洗循环

四种动物都从 0% 开始，先搓泡、再用高压水柱和花洒，转过去洗背面，使用“找残泥”并正常出浴。下面每份记录都有单点反复冲洗、固定角度能洗到的范围、残泥提示和自动收尾的可见进度。代码按原始泥量洗净 95.5% 启动收尾，画面显示整数百分比。再洗后是当前动物的新泥斑；下一位客人切换到正确动物并归零。

[小猪](chromium-pig/play.json) · [垂露兔](webkit-rabbit-compat/play.json) · [栗子熊](chromium-bear-compat/play.json) · [水豚君](chromium-capybara-compat/play.json) · [WebKit WebGL 2 完整一局](webkit-pig/play.json)

## 模型、屏幕和性能

四张原始 2.0 离线网格均为单个闭合体。对四种姿态、四只动物、三种工具共 11,200 条水路的 32,361 段显示几何，独立反查是否穿过动物表面。超过 0.035 个场景单位容差的穿入为零。检测针对网格几何，实际画面也另行查看了耳缘、正面受力、背面和起泡处。

Chromium 和 WebKit 的控件均经 320×568、390×844、844×390、1440×900 四个视口检查，包含 DPR 1、2、3。360×640、DPR 2 环境下，各单独连续冲洗约 11 秒，云端 Chromium 软件 WebGL 平均 3.8 FPS，WebKit 软件 WebGL 7.9 FPS，WebKit 兼容绘制 15.3 FPS。该云机的高画质模式有明显掉帧；物理 iPhone 和 Android 的实际帧率、震动和触感仍待实机验证。

[水束碰撞](jet-collisions.json) · [网格拓扑](meshes.jsonl) · [Chromium 布局](chromium-layout/layout.json) · [WebKit 布局](webkit-layout/layout.json) · [持续冲洗计时](sustained.json) · [真机验收步骤](https://github.com/cxcboss/pig-wash-3d/blob/77942bcb20673df246b32f0f3ca2b0267885c7dc/qa/mobile.md)

## GitHub Pages

公网校验按 HTTPS 获取首页、脚本、样式、图标、贴图和四个动物二进制网格，逐文件与发布提交比对，并用 Chromium 逐一实际冲洗四只动物。云端浏览器通过操作系统信任库的 HTTPS 传输访问同一公网地址。

[公网资源及实际进度](public/public.json) · [公网水豚截图](public/public.jpg)
