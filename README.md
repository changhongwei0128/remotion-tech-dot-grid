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
