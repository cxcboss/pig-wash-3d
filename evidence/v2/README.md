# 猪猪冲冲澡 · 水流与双手操作实测

[打开本次部署](https://cxcboss.github.io/pig-wash-3d/?release=c25a08e) · [对应提交](https://github.com/cxcboss/pig-wash-3d/commit/c25a08eb5b6a8812ed0d4b7431d76de501efc8f4)

[触控录屏，约 18 秒，无声](hands.mp4) · [六格实拍](overview.jpg) · [池面受水](chromium/pool-impact.png) · [停水后的涟漪](chromium/pool-ripples.png)

## 用鼠标完成三次洗澡

测试通过浏览器鼠标、转身道具和画面上的残泥提示完成。进度来自界面的玻璃瓶。定点读数对比同一位置连续冲洗两次，正面读数在翻身前取得。

| 动物 | 对空冲 | 定点两次 | 仅冲正面 | 收尾使用放大镜次数 | 完成后再玩 |
| --- | --- | --- | --- | --- | --- |
| 小猪 | 0% | 10% → 10% | 33% | 2 | 100% → 0% |
| 垂露兔 | 0% | 11% → 11% | 37% | 1 | 100% → 0% |
| 栗子熊 | 0% | 10% → 10% | 35% | 2 | 100% → 0% |

## 手机比例与双手

Chromium 143 通过 WebGL 2 绘制。WebKit 26.5 使用游戏的兼容绘制模式。两个浏览器都收到了原生触控协议产生的可信指针事件。按住冲水再用另一指转身，或先按住转身道具再冲水，都能保持喷流。双指同时落下只转身。冲池面时洁净度保持不变。

[Chromium 双手记录](chromium/hand-play.json) · [WebKit 双手记录](webkit/hand-play.json) · [WebKit 完整一局](webkit/webkit-play.json) · [五种尺寸的控件边界](chromium/layout.json)

## 水路与公网页面

在三只动物的 12 个姿态中独立复查了 6,000 条显示水路，未发现超出 0.035 个场景单位容差的穿入。三种模型的三角网格均为单一闭合体。此碰撞抽检针对网格几何，细小的着色器形变和极端设备表现仍有实机验证空间。

公网首页返回 200，实际冲水有进度，两种新动物都在公网切换、轻拍和冲洗成功。15 个部署资源与本地发布包逐字节一致。运行环境是云端 Linux，尚未在实体 iPhone 或 Android 手机上验证触感和帧率。

[水路线段](jet-collisions.json) · [模型拓扑](mesh.jsonl) · [公网试玩记录](public-pages.json) · [公网换动物记录](public-guests.json) · [资源校验](pages-assets.json)
