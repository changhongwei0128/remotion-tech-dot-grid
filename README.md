# 炫酷科技点阵背景

一个用 Remotion 重建的 6 秒循环背景。近黑色底上每隔 36 像素铺设一个细灰点，整个点阵以 6 像素/秒匀速向下移动。播放一轮后，下一行正好接替上一行的位置。成片为 1920 × 1080、30 fps，共 180 帧，全程无文字、音频和切镜。

## 运行

使用 Node.js 24 LTS。安装依赖后启动 Remotion Studio，选择 `TechDotGrid` 合成预览。

```sh
npm ci
npm run dev
```

## 渲染

```sh
npm run render
```

输出文件为 `out/tech-dot-grid.mp4`。运行 `npm run lint` 可检查 ESLint 和 TypeScript。

[原动效片段](https://motionface.cc/?recording=9e188013-6476-4b96-affb-f0d957a16d0f)

## Finqube 财务卡片巡游

6 秒竖屏动效，720 × 1280、60 fps。镜头从卡片全景推进，依次掠过三张卡片，最后拉远。五张卡片共用 `public/ScreenShot_2026-12-03_010412_026.png`，并通过 CSS 透视和随镜头速度变化的鱼眼畸变呈现空间感。参考 [Finqube motion study](https://github.com/guangjun5952/motionface-finqube-combo)。

在 Studio 里选择 `FinqubeCardTour`，可调整标题、主色、背景色、鱼眼强度和运动模糊。运行 `npm run render:finqube` 会直接导出 `out/finqube-card-tour.mp4`。
