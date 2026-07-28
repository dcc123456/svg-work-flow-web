# SVG 元素参考速查表

> 本文档整理自 MDN Web Docs 的 [SVG 元素参考](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element)，收录 SVG 支持的所有 64 个元素（其中 63 个有独立参考页面，<discard> 当前 MDN 还未单独成页）。每个元素都可点击链接直达 MDN 官方参考页面，所有属性也可点击进入对应属性详解。

- **数据来源**：[MDN SVG 元素参考（中文）](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element)
- **覆盖范围**：63 个 SVG 元素，共 322 个属性条目
- **抓取时间**：2026-07-22

---

## 一、SVG 元素 A-Z 总览

> 点击元素名即可跳转到 MDN 官方参考页面查看完整说明。

| 元素 | 类别 | 作用简述 | 专有属性数 | 全局属性数 | 文档链接 |
| :--- | :--- | :--- | ---: | ---: | :--- |
| [`<a>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/a) | 容器元素、可渲染元素 | <a> SVG 元素用于创建指向其他网页、文件、同一页面中的位置、电子邮件地址或任何其他 URL 的超链接。它与 HTML 的 <a> 元素非常相似。 | 10 | 0 | [MDN](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/a) |
| [`<animate>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/animate) | 动画元素 | 动画元素放在形状元素的内部，用来定义一个元素的某个属性如何踩着时点改变。在指定持续时间里，属性从开始值变成结束值。 | 0 | 22 | [MDN](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/animate) |
| [`<animateMotion>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/animateMotion) | 动画元素 | <animateMotion> 元素定义了一个元素如何沿着运动路径进行移动。 | 5 | 0 | [MDN](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/animateMotion) |
| [`<animateTransform>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/animateTransform) | 动画元素 | animateTransform元素变动了目标元素上的一个变形属性，从而允许动画控制转换、缩放、旋转或斜切。 | 4 | 1 | [MDN](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/animateTransform) |
| [`<circle>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/circle) | 基本形状、图形元素、可渲染元素、形状元素 | SVG 元素 <circle> 是用于根据圆心坐标和半径绘制圆形的 SVG 基本形状。 | 4 | 0 | [MDN](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/circle) |
| [`<clipPath>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/clipPath) | 非渲染元素、未分类元素 | SVG 元素 <clipPath> 定义一条剪切路径，可作为其他元素的 clip-path 属性的值。 | 1 | 0 | [MDN](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/clipPath) |
| [`<defs>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/defs) | 容器元素、非渲染元素、结构元素 | SVG 允许我们定义以后需要重复使用的图形元素。建议把所有需要再次使用的引用元素定义在defs元素里面。这样做可以增加 SVG 内容的易读性和无障碍。在defs元素中定义的图形元素不会直接呈现。你可以… | 0 | 4 | [MDN](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/defs) |
| [`<desc>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/desc) | 描述性元素 | SVG 绘画中的每个容器元素或图形元素都可以提供一个desc描述性字符串，这些描述只是纯文本的。如果当前的 SVG 文档片段在视媒体中呈现，desc 元素不会呈现为图形的一部分。替代性提词既可以看到也… | 0 | 2 | [MDN](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/desc) |
| [`<ellipse>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/ellipse) | 基本形状、图形元素、可渲染元素、形状元素 | ellipse元素是一个 SVG 基本形状，用来创建一个椭圆，基于一个中心坐标以及它们的x半径和y半径。 | 4 | 4 | [MDN](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/ellipse) |
| [`<feBlend>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feBlend) | 滤镜原语元素 | <feBlend> SVG 滤镜原语根据特定的混合模式将两个对象组合在一起。这类似于图像编辑软件中混合两个图层。该模式由 mode 属性定义。 | 3 | 0 | [MDN](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feBlend) |
| [`<feColorMatrix>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feColorMatrix) | 滤镜原语元素 | 该滤镜基于转换矩阵对颜色进行变换。每一像素的颜色值 (一个表示为 [红，绿，蓝，透明度] 的矢量) 都经过矩阵乘法 (matrix multiplated) 计算出的新颜色。 | 3 | 2 | [MDN](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feColorMatrix) |
| [`<feComponentTransfer>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feComponentTransfer) | 滤镜原语元素 | <feComponentTransfer> SVG 滤镜原语对每个像素的数据进行颜色分量级别的重新映射。它允许执行亮度调整、对比度调整、颜色平衡或阈值处理等操作。 | 1 | 0 | [MDN](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feComponentTransfer) |
| [`<feComposite>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feComposite) | 滤镜原语元素 | 该滤镜执行两个输入图像的智能像素组合，在图像空间中使用以下 Porter-Duff 合成操作之一：over、in、atop、xor。另外，还可以应用一个智能组件arithmetic 操作（结果被压到 … | 7 | 2 | [MDN](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feComposite) |
| [`<feConvolveMatrix>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feConvolveMatrix) | 滤镜原语元素 | <feConvolveMatrix> SVG 滤镜原语应用矩阵卷积的滤镜效果。卷积是将输入图像中的像素与相邻像素组合以生成结果图像。通过卷积可以实现各种各样的图像操作，包括模糊、边缘检测、锐化、浮雕和… | 10 | 0 | [MDN](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feConvolveMatrix) |
| [`<feDiffuseLighting>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feDiffuseLighting) | 滤镜原语元素 | 滤镜光照一个图像，使用 alpha 通道作为隆起映射。结果图像，是一个 RGBA 不透明图像，取决于光的颜色、光的位置以及输入隆起映射的表面几何形状。 | 4 | 2 | [MDN](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feDiffuseLighting) |
| [`<feDisplacementMap>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feDisplacementMap) | 滤镜原语元素 | <feDisplacementMap> SVG 滤镜原语使用来自 in2 图像的像素值，对来自 in 的图像进行空间位移。 | 6 | 0 | [MDN](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feDisplacementMap) |
| [`<feDistantLight>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feDistantLight) | 光源元素 | 该滤镜定义了一个距离光源，可以用在灯光滤镜<feDiffuseLighting>元素或<feSpecularLighting>元素的内部。 | 2 | 0 | [MDN](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feDistantLight) |
| [`<feDropShadow>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feDropShadow) | 滤镜原语元素 | SVG <feDropShadow> 原语创建输入图像的阴影。它只能在 <filter> 元素内使用 | 3 | 0 | [MDN](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feDropShadow) |
| [`<feFlood>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feFlood) | 滤镜原语元素 | <feFlood> SVG 滤镜原语使用由 flood-color 和 flood-opacity 定义的颜色和透明度填充滤镜子区域。 | 2 | 0 | [MDN](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feFlood) |
| [`<feFuncA>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feFuncA) | 滤镜原语元素 | <feFuncA> SVG 滤镜原语为其 <feComponentTransfer> 父元素输入图形的 alpha 分量定义了传递函数。 | 0 | 0 | [MDN](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feFuncA) |
| [`<feFuncB>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feFuncB) | 滤镜原语元素 | <feFuncB> SVG 滤镜原语为其 <feComponentTransfer> 父元素输入图形的蓝色分量定义了传递函数。 | 0 | 0 | [MDN](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feFuncB) |
| [`<feFuncG>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feFuncG) | 滤镜原语元素 | <feFuncG> SVG 滤镜原语为其 <feComponentTransfer> 父元素输入图形的绿色分量定义了传递函数。 | 0 | 0 | [MDN](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feFuncG) |
| [`<feFuncR>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feFuncR) | 滤镜原语元素 | <feFuncR> SVG 滤镜原语为其 <feComponentTransfer> 父元素输入图形的红色分量定义了传递函数。 | 0 | 0 | [MDN](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feFuncR) |
| [`<feGaussianBlur>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feGaussianBlur) | 滤镜原语元素 | <feGaussianBlur> SVG 滤镜原语根据 stdDeviation 指定的值（其定义了模糊的钟形曲线）对输入图像进行模糊处理。 | 3 | 0 | [MDN](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feGaussianBlur) |
| [`<feImage>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feImage) | 滤镜原语元素 | <feImage> SVG 滤镜原语从外部来源获取图像数据，并提供像素数据作为输出（这意味着如果外部来源是 SVG 图像，那么它将被栅格化）。 | 3 | 0 | [MDN](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feImage) |
| [`<feMerge>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feMerge) | 滤镜原语元素 | <feMerge> SVG 元素允许滤镜效果并发应用，而不是依次应用。实现方式是由其他滤镜通过 result 属性存储其输出，然后在 <feMergeNode> 子元素中访问该输出。 | 1 | 0 | [MDN](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feMerge) |
| [`<feMergeNode>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feMergeNode) | 滤镜原语元素 | feMergeNode 元素拿另一个滤镜的结果，让它的父<feMerge>元素处理。 | 1 | 0 | [MDN](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feMergeNode) |
| [`<feMorphology>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feMorphology) | 滤镜原语元素 | <feMorphology> SVG 滤镜原语用于对输入图像进行腐蚀或膨胀。它的用途尤其体现在加粗或变细效果上。 | 3 | 0 | [MDN](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feMorphology) |
| [`<feOffset>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feOffset) | 滤镜原语元素 | 该输入图像作为一个整体，在属性dx和属性dy的值指定了它的偏移量。 | 3 | 2 | [MDN](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feOffset) |
| [`<fePointLight>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/fePointLight) | 光源元素 | 该元素实现了 SVGFEPointLightElement 接口。 | 3 | 0 | [MDN](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/fePointLight) |
| [`<feSpecularLighting>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feSpecularLighting) | 滤镜原语元素 | 该滤镜照亮一个源图形，使用 alpha 通道作为隆起映射。该结果图像是一个基于光色的 RGBA 图象。该光照计算遵守标准冯氏照明模式的镜面组件。结果图像依赖于光色、光的位置以及输入隆起映射的表面几何形… | 5 | 2 | [MDN](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feSpecularLighting) |
| [`<feSpotLight>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feSpotLight) | 光源元素 | feSpotLight元素是一种光源元素，用于 SVG 文件。 | 8 | 0 | [MDN](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feSpotLight) |
| [`<feTile>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feTile) | 滤镜原语元素 | <feTile> SVG 滤镜原语允许使用输入图像的重复、平铺模式来填充目标矩形。此效果类似于 <pattern> 元素的效果。 | 1 | 0 | [MDN](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feTile) |
| [`<feTurbulence>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feTurbulence) | 滤镜原语元素 | 该滤镜利用 Perlin 噪声函数创建了一个图像。它实现了人造纹理比如说云纹、大理石纹的合成。 | 5 | 0 | [MDN](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feTurbulence) |
| [`<filter>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/filter) | 滤镜元素、未分类元素 | filter元素作用是作为原子滤镜操作的容器。它不能直接呈现。可以利用目标 SVG 元素上的filter属性引用一个滤镜。 | 8 | 3 | [MDN](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/filter) |
| [`<foreignObject>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/foreignObject) | 可渲染元素、未分类元素 | SVG中的 <foreignObject> 元素允许包含来自不同的 XML 命名空间的元素。在浏览器的上下文中，很可能是 XHTML / HTML。 | 4 | 0 | [MDN](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/foreignObject) |
| [`<g>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/g) | 容器元素、可渲染元素、结构元素 | <g> SVG 元素是一个容器，用于将其他 SVG 元素进行分组。 | 0 | 0 | [MDN](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/g) |
| [`<image>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/image) | 图形元素、可渲染元素 | <image> SVG 元素用于在 SVG 文档中包含图像。它可以显示位图或其他 SVG 文件。 | 8 | 0 | [MDN](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/image) |
| [`<line>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/line) | 基本形状、图形元素、可渲染元素、形状元素 | line元素是一个 SVG 基本形状，用来创建一条连接两个点的线。 | 4 | 4 | [MDN](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/line) |
| [`<linearGradient>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/linearGradient) | 渐变元素、非渲染元素、绘制服务器元素 | linearGradient元素用来定义线性渐变，用于图形元素的填充或描边。 | 8 | 0 | [MDN](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/linearGradient) |
| [`<marker>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/marker) | 容器元素、非渲染元素 | <marker> 元素定义了在给定 <path>、<line>、<polyline> 或 <polygon> 元素上绘制箭头或者多边标记所使用的图形。 | 8 | 0 | [MDN](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/marker) |
| [`<mask>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/mask) | 容器元素、非渲染元素 | 在 SVG 中，你可以指一个透明的遮罩层和当前对象合成，形成背景。透明遮罩层可以是任何其他图形对象或者<g>元素。mask元素用于定义这样的遮罩元素。属性mask用来引用一个遮罩元素。 | 6 | 3 | [MDN](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/mask) |
| [`<metadata>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/metadata) | 描述性元素、非渲染元素 | metadata是数据的结构化数据。SVG 内容里面包含的元数据必须放在metadata元素里面。medatata的内容物必须是来自其他 XML 命名空间的元素，比如说 RDF、FOAT，等等。 | 0 | 0 | [MDN](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/metadata) |
| [`<mpath>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/mpath) | 动画元素 | <mpath> SVG 子元素用于 <animateMotion> 元素，它提供了引用外部 <path> 元素作为运动路径定义的能力。 | 1 | 0 | [MDN](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/mpath) |
| [`<path>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/path) | 图形元素、可渲染元素、形状元素 | path 元素是用来定义形状的通用元素。所有的基本形状都可以用 path 元素来创建。 | 2 | 4 | [MDN](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/path) |
| [`<pattern>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/pattern) | 容器元素、非渲染元素、绘制服务器元素 | 使用预定义的图形对一个对象进行填充或描边，就要用到pattern元素。pattern元素让预定义图形能够以固定间隔在 x 轴和 y 轴上重复（或平铺）从而覆盖要涂色的区域。先使用pattern 元素定… | 9 | 4 | [MDN](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/pattern) |
| [`<polygon>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/polygon) | 基本形状、图形元素、可渲染元素、形状元素 | SVG 元素 <polygon> 用于定义由一系列相连直线段组成的闭合图形。最后一个点会与第一个点相连形成封闭形状。 | 2 | 0 | [MDN](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/polygon) |
| [`<polyline>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/polyline) | 基本形状、图形元素、可渲染元素、形状元素 | polyline元素是 SVG 的一个基本形状，用来创建一系列直线连接多个点。典型的一个polyline是用来创建一个开放的形状，最后一点不与第一点相连。欲了解闭合形状，请看<polygon> 元素。 | 1 | 4 | [MDN](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/polyline) |
| [`<radialGradient>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/radialGradient) | 渐变元素、非渲染元素、绘制服务器元素 | <radialGradient> 用来定义径向渐变，以对图形元素进行填充或描边。 | 11 | 0 | [MDN](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/radialGradient) |
| [`<rect>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/rect) | 基本形状、图形元素、可渲染元素、形状元素 | rect元素是 SVG 的一个基本形状，用来创建矩形，基于一个角位置以及它的宽和高。它还可以用来创建圆角矩形。 | 6 | 4 | [MDN](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/rect) |
| [`<script>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/script) | 非渲染元素、未分类元素 | 一个 SVG 脚本元素等同于 HTML 中的 script 元素，因此这个位置是面向脚本的（例如，ECMAScript）。 | 2 | 1 | [MDN](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/script) |
| [`<set>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/set) | 动画元素 | <set> SVG 元素提供了一种在指定时间内设置属性值的方法。 | 1 | 0 | [MDN](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/set) |
| [`<stop>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/stop) | 渐变元素 | 一个渐变上的颜色坡度，是用stop元素定义的。stop元素可以是<linearGradient>元素或者<radialGradient>元素的子元素。 | 3 | 2 | [MDN](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/stop) |
| [`<style>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/style) | 非渲染元素、未分类元素 | style元素元素样式表直接在 SVG 内容中间嵌入。SVG 的style元素的属性与 HTML 中的相应的元素并无二致（请阅读 HTML 的 <style> 元素）。 | 3 | 0 | [MDN](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/style) |
| [`<svg>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/svg) | 容器元素、可渲染元素、结构元素 | 如果 svg 不是根元素，svg 元素可以用于在当前文档（比如说，一个 HTML 文档）内嵌套一个独立的 svg 片段。这个独立片段拥有独立的视口和坐标系统。 | 10 | 3 | [MDN](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/svg) |
| [`<switch>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/switch) | 容器元素、可渲染元素 | switch元素对它的直接子元素上的属性requiredFeatures、属性requiredExtensions 和 属性systemLanguage按照顺序进行评估，然后处理和呈现第一个评估为tr… | 1 | 4 | [MDN](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/switch) |
| [`<symbol>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/symbol) | 容器元素、非渲染元素、可渲染元素、结构元素 | symbol元素用来定义一个图形模板对象，它可以用一个<use>元素实例化。symbol元素对图形的作用是在同一文档中多次使用，添加结构和语义。结构丰富的文档可以更生动地呈现出来，类似讲演稿或盲文，从… | 2 | 3 | [MDN](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/symbol) |
| [`<text>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/text) | 图形元素、可渲染元素、文本内容元素 | text元素定义了一个由文字组成的图形。注意：我们可以将渐变、图案、剪切路径、遮罩或者滤镜应用到 text 上。 | 8 | 4 | [MDN](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/text) |
| [`<textPath>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/textPath) | 可渲染元素、文本内容元素 | 除了笔直地绘制一行文字以外，SVG 也可以根据 <path> 元素的形状来放置文字。只要在textPath元素内部放置文本，并通过其xlink:href属性值引用<path>元素，我们就可以让文字块呈… | 4 | 3 | [MDN](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/textPath) |
| [`<title>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/title) | 描述性元素、非渲染元素 | <title> SVG 元素为任意 SVG 容器元素或图形元素提供无障碍的短文本描述。 | 0 | 0 | [MDN](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/title) |
| [`<tspan>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/tspan) | 可渲染元素、文本内容元素 | <tspan> SVG 元素定义了 <text> 元素或另一个 <tspan> 元素内的子文本。它允许按需调整该子文本的样式和位置。 | 7 | 0 | [MDN](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/tspan) |
| [`<use>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/use) | 图形元素、可渲染元素、结构元素 | <use> 元素从 SVG 文档中获取节点，并将它们复制到其他地方。其效果与将这些节点深度克隆到一个不可导出的 DOM 中，然后粘贴到 use 元素所在的位置相同，这与克隆的模版元素类似。 | 6 | 0 | [MDN](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/use) |
| [`<view>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/view) | 未分类元素 | <view> SVG 元素定义了 SVG 文档的特定视图。可以通过将 <view> 元素的 id 作为 URL 的目标片段来显示特定的视图。 | 3 | 0 | [MDN](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/view) |

---

## 二、按类别分组

### 动画元素（5 个）

| 元素 | 作用 | 类别（来自 MDN） | 允许的内容 |
| :--- | :--- | :--- | :--- |
| [`<animate>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/animate) | 动画元素放在形状元素的内部，用来定义一个元素的某个属性如何踩着时点改变。在指定持续时间里，属性从开始值变成结束值。 | — | — |
| [`<animateMotion>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/animateMotion) | <animateMotion> 元素定义了一个元素如何沿着运动路径进行移动。 | 动画元素 | 任意数量、任意顺序的下列元素：描述性元素<mpath> |
| [`<animateTransform>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/animateTransform) | animateTransform元素变动了目标元素上的一个变形属性，从而允许动画控制转换、缩放、旋转或斜切。 | 动画元素 | 任意数量、任意顺序的下列元素：描述性元素 |
| [`<mpath>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/mpath) | <mpath> SVG 子元素用于 <animateMotion> 元素，它提供了引用外部 <path> 元素作为运动路径定义的能力。 | 动画元素 | 任意数量、任意顺序的下列元素：描述性元素 |
| [`<set>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/set) | <set> SVG 元素提供了一种在指定时间内设置属性值的方法。 | 动画元素 | 任意数量、任意顺序的下列元素：描述性元素 |

### 基本形状（6 个）

| 元素 | 作用 | 类别（来自 MDN） | 允许的内容 |
| :--- | :--- | :--- | :--- |
| [`<circle>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/circle) | SVG 元素 <circle> 是用于根据圆心坐标和半径绘制圆形的 SVG 基本形状。 | 基本形状元素、图形元素、形状元素 | 任意数量、任意顺序的下列元素：动画元素描述性元素 |
| [`<ellipse>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/ellipse) | ellipse元素是一个 SVG 基本形状，用来创建一个椭圆，基于一个中心坐标以及它们的x半径和y半径。 | 基本形状元素、图形元素、形状元素 | 任意数量、任意顺序的下列元素：动画元素描述性元素 |
| [`<line>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/line) | line元素是一个 SVG 基本形状，用来创建一条连接两个点的线。 | 基本形状元素、图形元素、形状元素 | 任意数量、任意顺序的下列元素：动画元素描述性元素 |
| [`<polygon>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/polygon) | SVG 元素 <polygon> 用于定义由一系列相连直线段组成的闭合图形。最后一个点会与第一个点相连形成封闭形状。 | 基本形状元素、图形元素、形状元素 | 任意数量、任意顺序的下列元素：动画元素描述性元素 |
| [`<polyline>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/polyline) | polyline元素是 SVG 的一个基本形状，用来创建一系列直线连接多个点。典型的一个polyline是用来创建一个开放的形状，最后一点不与第一点相连。欲了解闭合形状，请看<polygon> 元素。 | 基本形状元素、图形元素、形状元素 | 任意数量、任意顺序的下列元素：动画元素描述性元素 |
| [`<rect>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/rect) | rect元素是 SVG 的一个基本形状，用来创建矩形，基于一个角位置以及它的宽和高。它还可以用来创建圆角矩形。 | 基本形状元素、图形元素、形状元素 | 任意数量、任意顺序的下列元素：动画元素描述性元素 |

### 容器元素（9 个）

| 元素 | 作用 | 类别（来自 MDN） | 允许的内容 |
| :--- | :--- | :--- | :--- |
| [`<a>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/a) | <a> SVG 元素用于创建指向其他网页、文件、同一页面中的位置、电子邮件地址或任何其他 URL 的超链接。它与 HTML 的 <a> 元素非常相似。 | 容器元素 | 任意数量、任意顺序的下列元素：动画元素描述性元素形状元素结构化元素渐变元素<a>、<clipPath>、<filter>、<foreignObject>、<image>、<marker>、<mask>、<pattern>、<script>、<style>、<switch>、<text>、<view> |
| [`<defs>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/defs) | SVG 允许我们定义以后需要重复使用的图形元素。建议把所有需要再次使用的引用元素定义在defs元素里面。这样做可以增加 SVG 内容的易读性和无障碍。在defs元素中定义的图形元素不会直接呈现。你可以在你的视口的任意地方利用 <use>元素… | 容器元素、结构元素 | 任意数量、任意顺序的下列元素：动画元素描述性元素形状元素结构化元素渐变元素<a>、<clipPath>、<filter>、<foreignObject>、<image>、<marker>、<mask>、<pattern>、<script>、<style>、<switch>、<text>、<view> |
| [`<g>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/g) | <g> SVG 元素是一个容器，用于将其他 SVG 元素进行分组。 | 容器元素、结构元素 | 任意数量、任意顺序的下列元素：动画元素描述性元素形状元素结构化元素渐变元素<a>、<clipPath>、<filter>、<foreignObject>、<image>、<marker>、<mask>、<pattern>、<script>、<style>、<switch>、<text>、<view> |
| [`<marker>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/marker) | <marker> 元素定义了在给定 <path>、<line>、<polyline> 或 <polygon> 元素上绘制箭头或者多边标记所使用的图形。 | 容器元素 | 任意数量、任意顺序的下列元素：动画元素描述性元素形状元素结构化元素渐变元素<a>、<clipPath>、<filter>、<foreignObject>、<image>、<marker>、<mask>、<pattern>、<script>、<style>、<switch>、<text>、<view> |
| [`<mask>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/mask) | 在 SVG 中，你可以指一个透明的遮罩层和当前对象合成，形成背景。透明遮罩层可以是任何其他图形对象或者<g>元素。mask元素用于定义这样的遮罩元素。属性mask用来引用一个遮罩元素。 | 容器元素 | 任意数量、任意顺序的下列元素：动画元素描述性元素形状元素结构化元素渐变元素<a>、<clipPath>、<filter>、<foreignObject>、<image>、<marker>、<mask>、<pattern>、<script>、<style>、<switch>、<text>、<view> |
| [`<pattern>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/pattern) | 使用预定义的图形对一个对象进行填充或描边，就要用到pattern元素。pattern元素让预定义图形能够以固定间隔在 x 轴和 y 轴上重复（或平铺）从而覆盖要涂色的区域。先使用pattern 元素定义图案，然后在给定的图形元素上用属性 f… | 容器元素 | 任意数量、任意顺序的下列元素：动画元素描述性元素渐变元素形状元素结构化元素<a>、<clipPath>、<filter>、<foreignObject>、<image>、<marker>、<mask>、<script>、<style>、<switch>、<text>、<view> |
| [`<svg>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/svg) | 如果 svg 不是根元素，svg 元素可以用于在当前文档（比如说，一个 HTML 文档）内嵌套一个独立的 svg 片段。这个独立片段拥有独立的视口和坐标系统。 | 容器元素、结构元素 | 任意数量、任意顺序的下列元素：动画元素描述性元素形状元素结构化元素渐变元素<a>、<clipPath>、<filter>、<foreignObject>、<image>、<marker>、<mask>、<pattern>、<script>、<style>、<switch>、<text>、<view> |
| [`<switch>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/switch) | switch元素对它的直接子元素上的属性requiredFeatures、属性requiredExtensions 和 属性systemLanguage按照顺序进行评估，然后处理和呈现第一个评估为true的子元素。其他子元素会被绕过不会被呈… | 容器元素 | 任意数量、任意顺序的下列元素：动画元素描述性元素形状元素<a>、<foreignObject>、<g>、<image>、<svg>、<switch>、<text>、<use> |
| [`<symbol>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/symbol) | symbol元素用来定义一个图形模板对象，它可以用一个<use>元素实例化。symbol元素对图形的作用是在同一文档中多次使用，添加结构和语义。结构丰富的文档可以更生动地呈现出来，类似讲演稿或盲文，从而提升了无障碍。注意，一个symbol元… | 容器元素、结构元素 | 任意数量、任意顺序的下列元素：动画元素描述性元素形状元素结构化元素渐变元素<a>、<clipPath>、<filter>、<foreignObject>、<image>、<marker>、<mask>、<pattern>、<script>、<style>、<switch>、<text>、<view> |

### 描述性元素（3 个）

| 元素 | 作用 | 类别（来自 MDN） | 允许的内容 |
| :--- | :--- | :--- | :--- |
| [`<desc>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/desc) | SVG 绘画中的每个容器元素或图形元素都可以提供一个desc描述性字符串，这些描述只是纯文本的。如果当前的 SVG 文档片段在视媒体中呈现，desc 元素不会呈现为图形的一部分。替代性提词既可以看到也可以听到，它显示了 desc 元素但是不… | 描述性元素 | 任意元素或字符数据 |
| [`<metadata>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/metadata) | metadata是数据的结构化数据。SVG 内容里面包含的元数据必须放在metadata元素里面。medatata的内容物必须是来自其他 XML 命名空间的元素，比如说 RDF、FOAT，等等。 | 描述性元素 | 任意元素或字符数据 |
| [`<title>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/title) | <title> SVG 元素为任意 SVG 容器元素或图形元素提供无障碍的短文本描述。 | 描述性元素 | 任意元素或字符数据 |

### 滤镜原语元素（22 个）

| 元素 | 作用 | 类别（来自 MDN） | 允许的内容 |
| :--- | :--- | :--- | :--- |
| [`<feBlend>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feBlend) | <feBlend> SVG 滤镜原语根据特定的混合模式将两个对象组合在一起。这类似于图像编辑软件中混合两个图层。该模式由 mode 属性定义。 | 滤镜元素 | 任意数量、任意顺序的下列元素：<animate>、<set> |
| [`<feColorMatrix>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feColorMatrix) | 该滤镜基于转换矩阵对颜色进行变换。每一像素的颜色值 (一个表示为 [红，绿，蓝，透明度] 的矢量) 都经过矩阵乘法 (matrix multiplated) 计算出的新颜色。 | 滤镜元素 | 任意数量、任意顺序的下列元素：<animate>、<set> |
| [`<feComponentTransfer>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feComponentTransfer) | <feComponentTransfer> SVG 滤镜原语对每个像素的数据进行颜色分量级别的重新映射。它允许执行亮度调整、对比度调整、颜色平衡或阈值处理等操作。 | 滤镜元素 | 任意数量、任意顺序的下列元素：<feFuncA>、<feFuncR>、<feFuncB>、<feFuncG> |
| [`<feComposite>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feComposite) | 该滤镜执行两个输入图像的智能像素组合，在图像空间中使用以下 Porter-Duff 合成操作之一：over、in、atop、xor。另外，还可以应用一个智能组件arithmetic 操作（结果被压到 [0,1] 范围内）。 | 滤镜元素 | 任意数量、任意顺序的下列元素：<animate>、<set> |
| [`<feConvolveMatrix>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feConvolveMatrix) | <feConvolveMatrix> SVG 滤镜原语应用矩阵卷积的滤镜效果。卷积是将输入图像中的像素与相邻像素组合以生成结果图像。通过卷积可以实现各种各样的图像操作，包括模糊、边缘检测、锐化、浮雕和斜角。 | 滤镜元素 | 任意数量、任意顺序的下列元素：<animate>、<set> |
| [`<feDiffuseLighting>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feDiffuseLighting) | 滤镜光照一个图像，使用 alpha 通道作为隆起映射。结果图像，是一个 RGBA 不透明图像，取决于光的颜色、光的位置以及输入隆起映射的表面几何形状。 | 滤镜元素 | 任意数量的描述性元素以及不多不少一个光源元素，顺序不限。 |
| [`<feDisplacementMap>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feDisplacementMap) | <feDisplacementMap> SVG 滤镜原语使用来自 in2 图像的像素值，对来自 in 的图像进行空间位移。 | 滤镜元素 | 任意数量、任意顺序的下列元素：<animate>、<set> |
| [`<feDropShadow>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feDropShadow) | SVG <feDropShadow> 原语创建输入图像的阴影。它只能在 <filter> 元素内使用 | 滤镜元素 | 任意数量、任意顺序的下列元素：<animate>、<script>、<set> |
| [`<feFlood>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feFlood) | <feFlood> SVG 滤镜原语使用由 flood-color 和 flood-opacity 定义的颜色和透明度填充滤镜子区域。 | 滤镜元素 | 任意数量、任意顺序的下列元素：<animate>、<set> |
| [`<feFuncA>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feFuncA) | <feFuncA> SVG 滤镜原语为其 <feComponentTransfer> 父元素输入图形的 alpha 分量定义了传递函数。 | 无 | 任意数量、任意顺序的下列元素：<animate>、<set> |
| [`<feFuncB>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feFuncB) | <feFuncB> SVG 滤镜原语为其 <feComponentTransfer> 父元素输入图形的蓝色分量定义了传递函数。 | 无 | 任意数量、任意顺序的下列元素：<animate>、<set> |
| [`<feFuncG>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feFuncG) | <feFuncG> SVG 滤镜原语为其 <feComponentTransfer> 父元素输入图形的绿色分量定义了传递函数。 | 无 | 任意数量、任意顺序的下列元素：<animate>、<set> |
| [`<feFuncR>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feFuncR) | <feFuncR> SVG 滤镜原语为其 <feComponentTransfer> 父元素输入图形的红色分量定义了传递函数。 | 无 | 任意数量、任意顺序的下列元素：<animate>、<set> |
| [`<feGaussianBlur>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feGaussianBlur) | <feGaussianBlur> SVG 滤镜原语根据 stdDeviation 指定的值（其定义了模糊的钟形曲线）对输入图像进行模糊处理。 | 滤镜元素 | 任意数量、任意顺序的下列元素：<animate>、<set> |
| [`<feImage>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feImage) | <feImage> SVG 滤镜原语从外部来源获取图像数据，并提供像素数据作为输出（这意味着如果外部来源是 SVG 图像，那么它将被栅格化）。 | 滤镜元素 | 任意数量、任意顺序的下列元素：<animate>、<animateTransform>、<set> |
| [`<feMerge>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feMerge) | <feMerge> SVG 元素允许滤镜效果并发应用，而不是依次应用。实现方式是由其他滤镜通过 result 属性存储其输出，然后在 <feMergeNode> 子元素中访问该输出。 | 滤镜元素 | 任意数量、任意顺序的下列元素：<feMergeNode> |
| [`<feMergeNode>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feMergeNode) | feMergeNode 元素拿另一个滤镜的结果，让它的父<feMerge>元素处理。 | 无 | 任意数量、任意顺序的下列元素：<animate>、<set> |
| [`<feMorphology>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feMorphology) | <feMorphology> SVG 滤镜原语用于对输入图像进行腐蚀或膨胀。它的用途尤其体现在加粗或变细效果上。 | 滤镜元素 | 任意数量、任意顺序的下列元素：<animate>、<set> |
| [`<feOffset>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feOffset) | 该输入图像作为一个整体，在属性dx和属性dy的值指定了它的偏移量。 | 滤镜元素 | 任意数量、任意顺序的下列元素：<animate>、<set> |
| [`<feSpecularLighting>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feSpecularLighting) | 该滤镜照亮一个源图形，使用 alpha 通道作为隆起映射。该结果图像是一个基于光色的 RGBA 图象。该光照计算遵守标准冯氏照明模式的镜面组件。结果图像依赖于光色、光的位置以及输入隆起映射的表面几何形状。光照计算的结果是叠加的。该滤镜假定观… | 滤镜元素 | 有且只有一个光源元素在先，任意数量的描述性元素顺序不限。 |
| [`<feTile>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feTile) | <feTile> SVG 滤镜原语允许使用输入图像的重复、平铺模式来填充目标矩形。此效果类似于 <pattern> 元素的效果。 | 滤镜元素 | 任意数量、任意顺序的下列元素：<animate>、<set> |
| [`<feTurbulence>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feTurbulence) | 该滤镜利用 Perlin 噪声函数创建了一个图像。它实现了人造纹理比如说云纹、大理石纹的合成。 | 滤镜元素 | 任意数量、任意顺序的下列元素：<animate>、<set> |

### 渐变元素（3 个）

| 元素 | 作用 | 类别（来自 MDN） | 允许的内容 |
| :--- | :--- | :--- | :--- |
| [`<linearGradient>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/linearGradient) | linearGradient元素用来定义线性渐变，用于图形元素的填充或描边。 | 渐变元素 | 任意数量、任意顺序的下列元素：描述性元素<animate>、<animateTransform>、<script>、<set>、<stop>、<style> |
| [`<radialGradient>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/radialGradient) | <radialGradient> 用来定义径向渐变，以对图形元素进行填充或描边。 | 渐变元素 | 任意数量、任意顺序的下列元素：描述性元素<animate>、<animateTransform>、<script>、<set>、<stop>、<style> |
| [`<stop>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/stop) | 一个渐变上的颜色坡度，是用stop元素定义的。stop元素可以是<linearGradient>元素或者<radialGradient>元素的子元素。 | 渐变元素 | 任意数量、任意顺序的下列元素：<animate>、<script>、<set>、<style> |

### 图形元素（10 个）

| 元素 | 作用 | 类别（来自 MDN） | 允许的内容 |
| :--- | :--- | :--- | :--- |
| [`<circle>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/circle) | SVG 元素 <circle> 是用于根据圆心坐标和半径绘制圆形的 SVG 基本形状。 | 基本形状元素、图形元素、形状元素 | 任意数量、任意顺序的下列元素：动画元素描述性元素 |
| [`<ellipse>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/ellipse) | ellipse元素是一个 SVG 基本形状，用来创建一个椭圆，基于一个中心坐标以及它们的x半径和y半径。 | 基本形状元素、图形元素、形状元素 | 任意数量、任意顺序的下列元素：动画元素描述性元素 |
| [`<image>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/image) | <image> SVG 元素用于在 SVG 文档中包含图像。它可以显示位图或其他 SVG 文件。 | 图形元素、图形引用元素、可渲染元素 | 任意数量、任意顺序的下列元素：动画元素描述性元素<animate>、<animateMotion>、<animateTransform>、<script>、<set>、<style> |
| [`<line>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/line) | line元素是一个 SVG 基本形状，用来创建一条连接两个点的线。 | 基本形状元素、图形元素、形状元素 | 任意数量、任意顺序的下列元素：动画元素描述性元素 |
| [`<path>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/path) | path 元素是用来定义形状的通用元素。所有的基本形状都可以用 path 元素来创建。 | 图形元素、形状元素 | 任意数量、任意顺序的下列元素：动画元素描述性元素 |
| [`<polygon>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/polygon) | SVG 元素 <polygon> 用于定义由一系列相连直线段组成的闭合图形。最后一个点会与第一个点相连形成封闭形状。 | 基本形状元素、图形元素、形状元素 | 任意数量、任意顺序的下列元素：动画元素描述性元素 |
| [`<polyline>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/polyline) | polyline元素是 SVG 的一个基本形状，用来创建一系列直线连接多个点。典型的一个polyline是用来创建一个开放的形状，最后一点不与第一点相连。欲了解闭合形状，请看<polygon> 元素。 | 基本形状元素、图形元素、形状元素 | 任意数量、任意顺序的下列元素：动画元素描述性元素 |
| [`<rect>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/rect) | rect元素是 SVG 的一个基本形状，用来创建矩形，基于一个角位置以及它的宽和高。它还可以用来创建圆角矩形。 | 基本形状元素、图形元素、形状元素 | 任意数量、任意顺序的下列元素：动画元素描述性元素 |
| [`<text>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/text) | text元素定义了一个由文字组成的图形。注意：我们可以将渐变、图案、剪切路径、遮罩或者滤镜应用到 text 上。 | 图形元素、文本内容元素 | 字符数据和任意数量、任意顺序的下列元素：动画元素描述性元素文本内容子元素<a> |
| [`<use>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/use) | <use> 元素从 SVG 文档中获取节点，并将它们复制到其他地方。其效果与将这些节点深度克隆到一个不可导出的 DOM 中，然后粘贴到 use 元素所在的位置相同，这与克隆的模版元素类似。 | 图形元素、图形引用元素、结构元素 | 任意数量、任意顺序的下列元素：动画元素描述性元素 |

### 光源元素（3 个）

| 元素 | 作用 | 类别（来自 MDN） | 允许的内容 |
| :--- | :--- | :--- | :--- |
| [`<feDistantLight>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feDistantLight) | 该滤镜定义了一个距离光源，可以用在灯光滤镜<feDiffuseLighting>元素或<feSpecularLighting>元素的内部。 | 光源元素 | 任意数量、任意顺序的下列元素：<animate>、<set> |
| [`<fePointLight>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/fePointLight) | 该元素实现了 SVGFEPointLightElement 接口。 | 光源元素 | 任意数量、任意顺序的下列元素：<animate>、<set> |
| [`<feSpotLight>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feSpotLight) | feSpotLight元素是一种光源元素，用于 SVG 文件。 | 光源元素 | 任意数量、任意顺序的下列元素：<animate>、<set> |

### 非渲染元素（12 个）

| 元素 | 作用 | 类别（来自 MDN） | 允许的内容 |
| :--- | :--- | :--- | :--- |
| [`<clipPath>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/clipPath) | SVG 元素 <clipPath> 定义一条剪切路径，可作为其他元素的 clip-path 属性的值。 | 无 | 任意数量、任意顺序的下列元素：动画元素描述性元素形状元素<text>、<use> |
| [`<defs>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/defs) | SVG 允许我们定义以后需要重复使用的图形元素。建议把所有需要再次使用的引用元素定义在defs元素里面。这样做可以增加 SVG 内容的易读性和无障碍。在defs元素中定义的图形元素不会直接呈现。你可以在你的视口的任意地方利用 <use>元素… | 容器元素、结构元素 | 任意数量、任意顺序的下列元素：动画元素描述性元素形状元素结构化元素渐变元素<a>、<clipPath>、<filter>、<foreignObject>、<image>、<marker>、<mask>、<pattern>、<script>、<style>、<switch>、<text>、<view> |
| [`<linearGradient>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/linearGradient) | linearGradient元素用来定义线性渐变，用于图形元素的填充或描边。 | 渐变元素 | 任意数量、任意顺序的下列元素：描述性元素<animate>、<animateTransform>、<script>、<set>、<stop>、<style> |
| [`<marker>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/marker) | <marker> 元素定义了在给定 <path>、<line>、<polyline> 或 <polygon> 元素上绘制箭头或者多边标记所使用的图形。 | 容器元素 | 任意数量、任意顺序的下列元素：动画元素描述性元素形状元素结构化元素渐变元素<a>、<clipPath>、<filter>、<foreignObject>、<image>、<marker>、<mask>、<pattern>、<script>、<style>、<switch>、<text>、<view> |
| [`<mask>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/mask) | 在 SVG 中，你可以指一个透明的遮罩层和当前对象合成，形成背景。透明遮罩层可以是任何其他图形对象或者<g>元素。mask元素用于定义这样的遮罩元素。属性mask用来引用一个遮罩元素。 | 容器元素 | 任意数量、任意顺序的下列元素：动画元素描述性元素形状元素结构化元素渐变元素<a>、<clipPath>、<filter>、<foreignObject>、<image>、<marker>、<mask>、<pattern>、<script>、<style>、<switch>、<text>、<view> |
| [`<metadata>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/metadata) | metadata是数据的结构化数据。SVG 内容里面包含的元数据必须放在metadata元素里面。medatata的内容物必须是来自其他 XML 命名空间的元素，比如说 RDF、FOAT，等等。 | 描述性元素 | 任意元素或字符数据 |
| [`<pattern>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/pattern) | 使用预定义的图形对一个对象进行填充或描边，就要用到pattern元素。pattern元素让预定义图形能够以固定间隔在 x 轴和 y 轴上重复（或平铺）从而覆盖要涂色的区域。先使用pattern 元素定义图案，然后在给定的图形元素上用属性 f… | 容器元素 | 任意数量、任意顺序的下列元素：动画元素描述性元素渐变元素形状元素结构化元素<a>、<clipPath>、<filter>、<foreignObject>、<image>、<marker>、<mask>、<script>、<style>、<switch>、<text>、<view> |
| [`<radialGradient>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/radialGradient) | <radialGradient> 用来定义径向渐变，以对图形元素进行填充或描边。 | 渐变元素 | 任意数量、任意顺序的下列元素：描述性元素<animate>、<animateTransform>、<script>、<set>、<stop>、<style> |
| [`<script>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/script) | 一个 SVG 脚本元素等同于 HTML 中的 script 元素，因此这个位置是面向脚本的（例如，ECMAScript）。 | 无 | 任意元素或字符数据 |
| [`<style>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/style) | style元素元素样式表直接在 SVG 内容中间嵌入。SVG 的style元素的属性与 HTML 中的相应的元素并无二致（请阅读 HTML 的 <style> 元素）。 | 无 | 任意元素或字符数据 |
| [`<symbol>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/symbol) | symbol元素用来定义一个图形模板对象，它可以用一个<use>元素实例化。symbol元素对图形的作用是在同一文档中多次使用，添加结构和语义。结构丰富的文档可以更生动地呈现出来，类似讲演稿或盲文，从而提升了无障碍。注意，一个symbol元… | 容器元素、结构元素 | 任意数量、任意顺序的下列元素：动画元素描述性元素形状元素结构化元素渐变元素<a>、<clipPath>、<filter>、<foreignObject>、<image>、<marker>、<mask>、<pattern>、<script>、<style>、<switch>、<text>、<view> |
| [`<title>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/title) | <title> SVG 元素为任意 SVG 容器元素或图形元素提供无障碍的短文本描述。 | 描述性元素 | 任意元素或字符数据 |

### 绘制服务器元素（3 个）

| 元素 | 作用 | 类别（来自 MDN） | 允许的内容 |
| :--- | :--- | :--- | :--- |
| [`<linearGradient>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/linearGradient) | linearGradient元素用来定义线性渐变，用于图形元素的填充或描边。 | 渐变元素 | 任意数量、任意顺序的下列元素：描述性元素<animate>、<animateTransform>、<script>、<set>、<stop>、<style> |
| [`<pattern>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/pattern) | 使用预定义的图形对一个对象进行填充或描边，就要用到pattern元素。pattern元素让预定义图形能够以固定间隔在 x 轴和 y 轴上重复（或平铺）从而覆盖要涂色的区域。先使用pattern 元素定义图案，然后在给定的图形元素上用属性 f… | 容器元素 | 任意数量、任意顺序的下列元素：动画元素描述性元素渐变元素形状元素结构化元素<a>、<clipPath>、<filter>、<foreignObject>、<image>、<marker>、<mask>、<script>、<style>、<switch>、<text>、<view> |
| [`<radialGradient>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/radialGradient) | <radialGradient> 用来定义径向渐变，以对图形元素进行填充或描边。 | 渐变元素 | 任意数量、任意顺序的下列元素：描述性元素<animate>、<animateTransform>、<script>、<set>、<stop>、<style> |

### 可渲染元素（18 个）

| 元素 | 作用 | 类别（来自 MDN） | 允许的内容 |
| :--- | :--- | :--- | :--- |
| [`<a>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/a) | <a> SVG 元素用于创建指向其他网页、文件、同一页面中的位置、电子邮件地址或任何其他 URL 的超链接。它与 HTML 的 <a> 元素非常相似。 | 容器元素 | 任意数量、任意顺序的下列元素：动画元素描述性元素形状元素结构化元素渐变元素<a>、<clipPath>、<filter>、<foreignObject>、<image>、<marker>、<mask>、<pattern>、<script>、<style>、<switch>、<text>、<view> |
| [`<circle>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/circle) | SVG 元素 <circle> 是用于根据圆心坐标和半径绘制圆形的 SVG 基本形状。 | 基本形状元素、图形元素、形状元素 | 任意数量、任意顺序的下列元素：动画元素描述性元素 |
| [`<ellipse>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/ellipse) | ellipse元素是一个 SVG 基本形状，用来创建一个椭圆，基于一个中心坐标以及它们的x半径和y半径。 | 基本形状元素、图形元素、形状元素 | 任意数量、任意顺序的下列元素：动画元素描述性元素 |
| [`<foreignObject>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/foreignObject) | SVG中的 <foreignObject> 元素允许包含来自不同的 XML 命名空间的元素。在浏览器的上下文中，很可能是 XHTML / HTML。 | 图形元素、可渲染元素 | 任意元素或字符数据 |
| [`<g>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/g) | <g> SVG 元素是一个容器，用于将其他 SVG 元素进行分组。 | 容器元素、结构元素 | 任意数量、任意顺序的下列元素：动画元素描述性元素形状元素结构化元素渐变元素<a>、<clipPath>、<filter>、<foreignObject>、<image>、<marker>、<mask>、<pattern>、<script>、<style>、<switch>、<text>、<view> |
| [`<image>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/image) | <image> SVG 元素用于在 SVG 文档中包含图像。它可以显示位图或其他 SVG 文件。 | 图形元素、图形引用元素、可渲染元素 | 任意数量、任意顺序的下列元素：动画元素描述性元素<animate>、<animateMotion>、<animateTransform>、<script>、<set>、<style> |
| [`<line>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/line) | line元素是一个 SVG 基本形状，用来创建一条连接两个点的线。 | 基本形状元素、图形元素、形状元素 | 任意数量、任意顺序的下列元素：动画元素描述性元素 |
| [`<path>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/path) | path 元素是用来定义形状的通用元素。所有的基本形状都可以用 path 元素来创建。 | 图形元素、形状元素 | 任意数量、任意顺序的下列元素：动画元素描述性元素 |
| [`<polygon>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/polygon) | SVG 元素 <polygon> 用于定义由一系列相连直线段组成的闭合图形。最后一个点会与第一个点相连形成封闭形状。 | 基本形状元素、图形元素、形状元素 | 任意数量、任意顺序的下列元素：动画元素描述性元素 |
| [`<polyline>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/polyline) | polyline元素是 SVG 的一个基本形状，用来创建一系列直线连接多个点。典型的一个polyline是用来创建一个开放的形状，最后一点不与第一点相连。欲了解闭合形状，请看<polygon> 元素。 | 基本形状元素、图形元素、形状元素 | 任意数量、任意顺序的下列元素：动画元素描述性元素 |
| [`<rect>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/rect) | rect元素是 SVG 的一个基本形状，用来创建矩形，基于一个角位置以及它的宽和高。它还可以用来创建圆角矩形。 | 基本形状元素、图形元素、形状元素 | 任意数量、任意顺序的下列元素：动画元素描述性元素 |
| [`<svg>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/svg) | 如果 svg 不是根元素，svg 元素可以用于在当前文档（比如说，一个 HTML 文档）内嵌套一个独立的 svg 片段。这个独立片段拥有独立的视口和坐标系统。 | 容器元素、结构元素 | 任意数量、任意顺序的下列元素：动画元素描述性元素形状元素结构化元素渐变元素<a>、<clipPath>、<filter>、<foreignObject>、<image>、<marker>、<mask>、<pattern>、<script>、<style>、<switch>、<text>、<view> |
| [`<switch>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/switch) | switch元素对它的直接子元素上的属性requiredFeatures、属性requiredExtensions 和 属性systemLanguage按照顺序进行评估，然后处理和呈现第一个评估为true的子元素。其他子元素会被绕过不会被呈… | 容器元素 | 任意数量、任意顺序的下列元素：动画元素描述性元素形状元素<a>、<foreignObject>、<g>、<image>、<svg>、<switch>、<text>、<use> |
| [`<symbol>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/symbol) | symbol元素用来定义一个图形模板对象，它可以用一个<use>元素实例化。symbol元素对图形的作用是在同一文档中多次使用，添加结构和语义。结构丰富的文档可以更生动地呈现出来，类似讲演稿或盲文，从而提升了无障碍。注意，一个symbol元… | 容器元素、结构元素 | 任意数量、任意顺序的下列元素：动画元素描述性元素形状元素结构化元素渐变元素<a>、<clipPath>、<filter>、<foreignObject>、<image>、<marker>、<mask>、<pattern>、<script>、<style>、<switch>、<text>、<view> |
| [`<text>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/text) | text元素定义了一个由文字组成的图形。注意：我们可以将渐变、图案、剪切路径、遮罩或者滤镜应用到 text 上。 | 图形元素、文本内容元素 | 字符数据和任意数量、任意顺序的下列元素：动画元素描述性元素文本内容子元素<a> |
| [`<textPath>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/textPath) | 除了笔直地绘制一行文字以外，SVG 也可以根据 <path> 元素的形状来放置文字。只要在textPath元素内部放置文本，并通过其xlink:href属性值引用<path>元素，我们就可以让文字块呈现在<path>元素给定的路径上了。 | 文本内容元素、文本内容子元素 | 字符数据和任意数量、任意顺序的下列元素：描述性元素<a>、<animate>、<set>、<tspan> |
| [`<tspan>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/tspan) | <tspan> SVG 元素定义了 <text> 元素或另一个 <tspan> 元素内的子文本。它允许按需调整该子文本的样式和位置。 | 文本内容元素、文本内容子元素 | 字符数据和任意数量、任意顺序的下列元素：描述性元素<a>、<animate>、<set>、<tspan> |
| [`<use>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/use) | <use> 元素从 SVG 文档中获取节点，并将它们复制到其他地方。其效果与将这些节点深度克隆到一个不可导出的 DOM 中，然后粘贴到 use 元素所在的位置相同，这与克隆的模版元素类似。 | 图形元素、图形引用元素、结构元素 | 任意数量、任意顺序的下列元素：动画元素描述性元素 |

### 形状元素（7 个）

| 元素 | 作用 | 类别（来自 MDN） | 允许的内容 |
| :--- | :--- | :--- | :--- |
| [`<circle>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/circle) | SVG 元素 <circle> 是用于根据圆心坐标和半径绘制圆形的 SVG 基本形状。 | 基本形状元素、图形元素、形状元素 | 任意数量、任意顺序的下列元素：动画元素描述性元素 |
| [`<ellipse>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/ellipse) | ellipse元素是一个 SVG 基本形状，用来创建一个椭圆，基于一个中心坐标以及它们的x半径和y半径。 | 基本形状元素、图形元素、形状元素 | 任意数量、任意顺序的下列元素：动画元素描述性元素 |
| [`<line>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/line) | line元素是一个 SVG 基本形状，用来创建一条连接两个点的线。 | 基本形状元素、图形元素、形状元素 | 任意数量、任意顺序的下列元素：动画元素描述性元素 |
| [`<path>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/path) | path 元素是用来定义形状的通用元素。所有的基本形状都可以用 path 元素来创建。 | 图形元素、形状元素 | 任意数量、任意顺序的下列元素：动画元素描述性元素 |
| [`<polygon>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/polygon) | SVG 元素 <polygon> 用于定义由一系列相连直线段组成的闭合图形。最后一个点会与第一个点相连形成封闭形状。 | 基本形状元素、图形元素、形状元素 | 任意数量、任意顺序的下列元素：动画元素描述性元素 |
| [`<polyline>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/polyline) | polyline元素是 SVG 的一个基本形状，用来创建一系列直线连接多个点。典型的一个polyline是用来创建一个开放的形状，最后一点不与第一点相连。欲了解闭合形状，请看<polygon> 元素。 | 基本形状元素、图形元素、形状元素 | 任意数量、任意顺序的下列元素：动画元素描述性元素 |
| [`<rect>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/rect) | rect元素是 SVG 的一个基本形状，用来创建矩形，基于一个角位置以及它的宽和高。它还可以用来创建圆角矩形。 | 基本形状元素、图形元素、形状元素 | 任意数量、任意顺序的下列元素：动画元素描述性元素 |

### 结构元素（5 个）

| 元素 | 作用 | 类别（来自 MDN） | 允许的内容 |
| :--- | :--- | :--- | :--- |
| [`<defs>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/defs) | SVG 允许我们定义以后需要重复使用的图形元素。建议把所有需要再次使用的引用元素定义在defs元素里面。这样做可以增加 SVG 内容的易读性和无障碍。在defs元素中定义的图形元素不会直接呈现。你可以在你的视口的任意地方利用 <use>元素… | 容器元素、结构元素 | 任意数量、任意顺序的下列元素：动画元素描述性元素形状元素结构化元素渐变元素<a>、<clipPath>、<filter>、<foreignObject>、<image>、<marker>、<mask>、<pattern>、<script>、<style>、<switch>、<text>、<view> |
| [`<g>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/g) | <g> SVG 元素是一个容器，用于将其他 SVG 元素进行分组。 | 容器元素、结构元素 | 任意数量、任意顺序的下列元素：动画元素描述性元素形状元素结构化元素渐变元素<a>、<clipPath>、<filter>、<foreignObject>、<image>、<marker>、<mask>、<pattern>、<script>、<style>、<switch>、<text>、<view> |
| [`<svg>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/svg) | 如果 svg 不是根元素，svg 元素可以用于在当前文档（比如说，一个 HTML 文档）内嵌套一个独立的 svg 片段。这个独立片段拥有独立的视口和坐标系统。 | 容器元素、结构元素 | 任意数量、任意顺序的下列元素：动画元素描述性元素形状元素结构化元素渐变元素<a>、<clipPath>、<filter>、<foreignObject>、<image>、<marker>、<mask>、<pattern>、<script>、<style>、<switch>、<text>、<view> |
| [`<symbol>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/symbol) | symbol元素用来定义一个图形模板对象，它可以用一个<use>元素实例化。symbol元素对图形的作用是在同一文档中多次使用，添加结构和语义。结构丰富的文档可以更生动地呈现出来，类似讲演稿或盲文，从而提升了无障碍。注意，一个symbol元… | 容器元素、结构元素 | 任意数量、任意顺序的下列元素：动画元素描述性元素形状元素结构化元素渐变元素<a>、<clipPath>、<filter>、<foreignObject>、<image>、<marker>、<mask>、<pattern>、<script>、<style>、<switch>、<text>、<view> |
| [`<use>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/use) | <use> 元素从 SVG 文档中获取节点，并将它们复制到其他地方。其效果与将这些节点深度克隆到一个不可导出的 DOM 中，然后粘贴到 use 元素所在的位置相同，这与克隆的模版元素类似。 | 图形元素、图形引用元素、结构元素 | 任意数量、任意顺序的下列元素：动画元素描述性元素 |

### 文本内容元素（3 个）

| 元素 | 作用 | 类别（来自 MDN） | 允许的内容 |
| :--- | :--- | :--- | :--- |
| [`<text>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/text) | text元素定义了一个由文字组成的图形。注意：我们可以将渐变、图案、剪切路径、遮罩或者滤镜应用到 text 上。 | 图形元素、文本内容元素 | 字符数据和任意数量、任意顺序的下列元素：动画元素描述性元素文本内容子元素<a> |
| [`<textPath>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/textPath) | 除了笔直地绘制一行文字以外，SVG 也可以根据 <path> 元素的形状来放置文字。只要在textPath元素内部放置文本，并通过其xlink:href属性值引用<path>元素，我们就可以让文字块呈现在<path>元素给定的路径上了。 | 文本内容元素、文本内容子元素 | 字符数据和任意数量、任意顺序的下列元素：描述性元素<a>、<animate>、<set>、<tspan> |
| [`<tspan>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/tspan) | <tspan> SVG 元素定义了 <text> 元素或另一个 <tspan> 元素内的子文本。它允许按需调整该子文本的样式和位置。 | 文本内容元素、文本内容子元素 | 字符数据和任意数量、任意顺序的下列元素：描述性元素<a>、<animate>、<set>、<tspan> |

### 未分类元素（6 个）

| 元素 | 作用 | 类别（来自 MDN） | 允许的内容 |
| :--- | :--- | :--- | :--- |
| [`<clipPath>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/clipPath) | SVG 元素 <clipPath> 定义一条剪切路径，可作为其他元素的 clip-path 属性的值。 | 无 | 任意数量、任意顺序的下列元素：动画元素描述性元素形状元素<text>、<use> |
| [`<filter>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/filter) | filter元素作用是作为原子滤镜操作的容器。它不能直接呈现。可以利用目标 SVG 元素上的filter属性引用一个滤镜。 | 无 | 任意数量、任意顺序的下列元素：描述性元素滤镜元素<animate>、<set> |
| [`<foreignObject>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/foreignObject) | SVG中的 <foreignObject> 元素允许包含来自不同的 XML 命名空间的元素。在浏览器的上下文中，很可能是 XHTML / HTML。 | 图形元素、可渲染元素 | 任意元素或字符数据 |
| [`<script>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/script) | 一个 SVG 脚本元素等同于 HTML 中的 script 元素，因此这个位置是面向脚本的（例如，ECMAScript）。 | 无 | 任意元素或字符数据 |
| [`<style>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/style) | style元素元素样式表直接在 SVG 内容中间嵌入。SVG 的style元素的属性与 HTML 中的相应的元素并无二致（请阅读 HTML 的 <style> 元素）。 | 无 | 任意元素或字符数据 |
| [`<view>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/view) | <view> SVG 元素定义了 SVG 文档的特定视图。可以通过将 <view> 元素的 id 作为 URL 的目标片段来显示特定的视图。 | 无 | 任意数量、任意顺序的下列元素：描述性元素 |

---

## 三、元素详细属性参考

> 每个元素下列出所有专有属性（含动画属性）和该元素继承的全局属性。属性名是超链接，点击可查看 MDN 上的属性详解。属性来源标记说明：
> - **元素专有**：仅本元素使用的属性
> - **全局属性**：所有 SVG 元素共享的通用属性
> - **动画属性**：用于 SMIL 动画的属性（来自 animate 等动画元素）

### [`<a>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/a)

**作用**：<a> SVG 元素用于创建指向其他网页、文件、同一页面中的位置、电子邮件地址或任何其他 URL 的超链接。它与 HTML 的 <a> 元素非常相似。

- **类别**：容器元素
- **允许的内容**：任意数量、任意顺序的下列元素：动画元素描述性元素形状元素结构化元素渐变元素<a>、<clipPath>、<filter>、<foreignObject>、<image>、<marker>、<mask>、<pattern>、<script>、<style>、<switch>、<text>、<view>

**属性列表**：

| 属性 | 来源 | 描述 / 作用 | 值类型 | 默认值 | 可动画 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `download` | 元素专有 | 指示浏览器下载 URL，而不是导航到该地址，从而提示用户将其保存为本地文件。值类型：<string>；默认值：无；动画性：否 | <string> | 无 | 否 |
| `href` | 元素专有 | 超链接所指向的 URL 或 URL 片段。值类型：<URL>；默认值：无；动画性：是 | <URL> | 无 | 是 |
| `hreflang` | 元素专有 | 超链接所指向的 URL 或 URL 片段的人类语言。值类型：<string>；默认值：无；动画性：否 | <string> | 无 | 否 |
| `interestfor` | 元素专有 | 将 <a> 元素定义为关注触发器。其值为目标元素的 id，当触发器元素获得或失去关注时（例如通过悬停/取消悬停或聚焦/取消聚焦），该目标元素将受到某种影响（通常表现为显示或隐藏）。更多细节和示例请参阅使用关注触发器。值类型：<string>；默认值：无；动画性：否 | <string> | 无 | 否 |
| `ping` | 元素专有 | 以空格分隔的 URL 列表；跟随超链接时，浏览器会在后台向这些 URL 发送正文为 PING 的 POST 请求。通常用于跟踪。若需功能相同且支持更广泛的特性，请参见 Navigator.sendBeacon()。值类型：<list-of-URLs>；默认值：无；动画性：否 | <list-of-URLs> | 无 | 否 |
| `referrerpolicy` | 元素专有 | 获取 URL 时要发送哪个 referrer。值类型：no-referrer \| no-referrer-when-downgrade \| same-origin \| origin \| strict-origin \| origin-when-cross-origin \| strict-origin-when-cross-origin \| unsafe-url；默认值：无；动画性：否 | no-referrer \| no-referrer-when-downgrade \| same-origin \| origin \| strict-origin \| origin-when-cross-origin \| strict-origin-when-cross-origin \| unsafe-url | 无 | 否 |
| `rel` | 元素专有 | 目标对象与链接对象之间的关系。值类型：<list-of-Link-Types>；默认值：无；动画性：否 | <list-of-Link-Types> | 无 | 否 |
| `target` | 元素专有 | 在何处显示所链接的 URL。值类型：_self \| _parent \| _top \| _blank \| <XML-Name>；默认值：_self；动画性：是 | _self \| _parent \| _top \| _blank \| <XML-Name> | _self | 是 |
| `type` | 元素专有 | 所链接 URL 的 MIME 类型。值类型：<string>；默认值：无；动画性：否 | <string> | 无 | 否 |
| `xlink:href` | 元素专有 | 超链接所指向的 URL 或 URL 片段。为兼容旧版浏览器，可能仍需要此属性。值类型：<URL>；默认值：无；动画性：是 | <URL> | 无 | 是 |

**完整文档**：[`<a>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/a)  → [https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/a](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/a)

---

### [`<animate>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/animate)

**作用**：动画元素放在形状元素的内部，用来定义一个元素的某个属性如何踩着时点改变。在指定持续时间里，属性从开始值变成结束值。

**属性列表**：

| 属性 | 来源 | 描述 / 作用 | 值类型 | 默认值 | 可动画 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| [`begin`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/begin) | 动画属性 | 属于动画属性的【动画时间属性】分组 | — | — | — |
| [`dur`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/dur) | 动画属性 | 属于动画属性的【动画时间属性】分组 | — | — | — |
| [`end`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/end) | 动画属性 | 属于动画属性的【动画时间属性】分组 | — | — | — |
| [`min`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/min) | 动画属性 | 属于动画属性的【动画时间属性】分组 | — | — | — |
| [`max`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/max) | 动画属性 | 属于动画属性的【动画时间属性】分组 | — | — | — |
| [`restart`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/restart) | 动画属性 | 属于动画属性的【动画时间属性】分组 | — | — | — |
| [`repeatCount`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/repeatCount) | 动画属性 | 属于动画属性的【动画时间属性】分组 | — | — | — |
| [`repeatDur`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/repeatDur) | 动画属性 | 属于动画属性的【动画时间属性】分组 | — | — | — |
| [`fill`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/fill) | 动画属性 | 属于动画属性的【动画时间属性】分组 | — | — | — |
| [`calcMode`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/calcMode) | 动画属性 | 属于动画属性的【动画取值属性】分组 | — | — | — |
| [`values`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/values) | 动画属性 | 属于动画属性的【动画取值属性】分组 | — | — | — |
| [`keyTimes`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/keyTimes) | 动画属性 | 属于动画属性的【动画取值属性】分组 | — | — | — |
| [`keySplines`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/keySplines) | 动画属性 | 属于动画属性的【动画取值属性】分组 | — | — | — |
| [`from`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/from) | 动画属性 | 属于动画属性的【动画取值属性】分组 | — | — | — |
| [`to`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/to) | 动画属性 | 属于动画属性的【动画取值属性】分组 | — | — | — |
| [`by`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/by) | 动画属性 | 属于动画属性的【动画取值属性】分组 | — | — | — |
| [`attributeName`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/attributeName) | 动画属性 | 属于动画属性的【其他动画属性】分组 | — | — | — |
| [`additive`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/additive) | 动画属性 | 属于动画属性的【其他动画属性】分组 | — | — | — |
| [`accumulate`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/accumulate) | 动画属性 | 属于动画属性的【其他动画属性】分组 | — | — | — |
| [`onbegin`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/onbegin) | 动画属性 | 属于动画属性的【动画事件属性】分组 | — | — | — |
| [`onend`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/onend) | 动画属性 | 属于动画属性的【动画事件属性】分组 | — | — | — |
| [`onrepeat`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/onrepeat) | 动画属性 | 属于动画属性的【动画事件属性】分组 | — | — | — |

**完整文档**：[`<animate>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/animate)  → [https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/animate](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/animate)

---

### [`<animateMotion>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/animateMotion)

**作用**：<animateMotion> 元素定义了一个元素如何沿着运动路径进行移动。

- **类别**：动画元素
- **允许的内容**：任意数量、任意顺序的下列元素：描述性元素<mpath>

**属性列表**：

| 属性 | 来源 | 描述 / 作用 | 值类型 | 默认值 | 可动画 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| [`calcMode`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/calcMode) | 元素专有 | — | — | — | — |
| [`path`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/path) | 元素专有 | — | — | — | — |
| [`keyPoints`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/keyPoints) | 元素专有 | — | — | — | — |
| [`rotate`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/rotate) | 元素专有 | — | — | — | — |
| [`origin`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/origin) | 元素专有 | — | — | — | — |

**完整文档**：[`<animateMotion>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/animateMotion)  → [https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/animateMotion](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/animateMotion)

---

### [`<animateTransform>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/animateTransform)

**作用**：animateTransform元素变动了目标元素上的一个变形属性，从而允许动画控制转换、缩放、旋转或斜切。

- **类别**：动画元素
- **允许的内容**：任意数量、任意顺序的下列元素：描述性元素

**属性列表**：

| 属性 | 来源 | 描述 / 作用 | 值类型 | 默认值 | 可动画 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| [`externalResourcesRequired`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/externalResourcesRequired) | 全局属性 | — | — | — | — |
| [`by`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/by) | 元素专有 | — | — | — | — |
| [`from`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/from) | 元素专有 | — | — | — | — |
| [`to`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/to) | 元素专有 | — | — | — | — |
| [`type`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/type) | 元素专有 | — | — | — | — |

**完整文档**：[`<animateTransform>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/animateTransform)  → [https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/animateTransform](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/animateTransform)

---

### [`<circle>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/circle)

**作用**：SVG 元素 <circle> 是用于根据圆心坐标和半径绘制圆形的 SVG 基本形状。

- **类别**：基本形状元素、图形元素、形状元素
- **允许的内容**：任意数量、任意顺序的下列元素：动画元素描述性元素

**属性列表**：

| 属性 | 来源 | 描述 / 作用 | 值类型 | 默认值 | 可动画 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `cx` | 元素专有 | 圆心的 x 轴坐标。值类型：<length> \| <percentage>；默认值：0；动画性：是 | <length> \| <percentage> | 0 | 是 |
| `cy` | 元素专有 | 圆心的 y 轴坐标。值类型：<length> \| <percentage>；默认值：0；动画性：是 | <length> \| <percentage> | 0 | 是 |
| `r` | 元素专有 | 圆的半径。若值小于或等于 0，则圆形不会被渲染。值类型：<length> \| <percentage>；默认值：0；动画性：是 | <length> \| <percentage> | 0 | 是 |
| `pathLength` | 元素专有 | 圆周的总长度，单位为用户单位。值类型：<number>；默认值：无；动画性：是 | <number> | 无 | 是 |

**完整文档**：[`<circle>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/circle)  → [https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/circle](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/circle)

---

### [`<clipPath>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/clipPath)

**作用**：SVG 元素 <clipPath> 定义一条剪切路径，可作为其他元素的 clip-path 属性的值。

- **类别**：无
- **允许的内容**：任意数量、任意顺序的下列元素：动画元素描述性元素形状元素<text>、<use>

**属性列表**：

| 属性 | 来源 | 描述 / 作用 | 值类型 | 默认值 | 可动画 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `clipPathUnits` | 元素专有 | 为 <clipPath> 元素的内容定义坐标系。 Value type: userSpaceOnUse\|objectBoundingBox ; Default value: userSpaceOnUse; Animatable: yes | — | — | — |

**完整文档**：[`<clipPath>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/clipPath)  → [https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/clipPath](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/clipPath)

---

### [`<defs>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/defs)

**作用**：SVG 允许我们定义以后需要重复使用的图形元素。建议把所有需要再次使用的引用元素定义在defs元素里面。这样做可以增加 SVG 内容的易读性和无障碍。在defs元素中定义的图形元素不会直接呈现。你可以在你的视口的任意地方利用 <use>元素呈现这些元素。

- **类别**：容器元素、结构元素
- **允许的内容**：任意数量、任意顺序的下列元素：动画元素描述性元素形状元素结构化元素渐变元素<a>、<clipPath>、<filter>、<foreignObject>、<image>、<marker>、<mask>、<pattern>、<script>、<style>、<switch>、<text>、<view>

**属性列表**：

| 属性 | 来源 | 描述 / 作用 | 值类型 | 默认值 | 可动画 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| [`class`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/class) | 全局属性 | — | — | — | — |
| [`style`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/style) | 全局属性 | — | — | — | — |
| [`externalResourcesRequired`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/externalResourcesRequired) | 全局属性 | — | — | — | — |
| [`transform`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/transform) | 全局属性 | — | — | — | — |

**完整文档**：[`<defs>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/defs)  → [https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/defs](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/defs)

---

### [`<desc>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/desc)

**作用**：SVG 绘画中的每个容器元素或图形元素都可以提供一个desc描述性字符串，这些描述只是纯文本的。如果当前的 SVG 文档片段在视媒体中呈现，desc 元素不会呈现为图形的一部分。替代性提词既可以看到也可以听到，它显示了 desc 元素但是不会显示路径元素或者别的图形元素。desc元素提升了 SVG 文档的无障碍。

- **类别**：描述性元素
- **允许的内容**：任意元素或字符数据

**属性列表**：

| 属性 | 来源 | 描述 / 作用 | 值类型 | 默认值 | 可动画 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| [`class`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/class) | 全局属性 | — | — | — | — |
| [`style`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/style) | 全局属性 | — | — | — | — |

**完整文档**：[`<desc>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/desc)  → [https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/desc](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/desc)

---

### [`<ellipse>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/ellipse)

**作用**：ellipse元素是一个 SVG 基本形状，用来创建一个椭圆，基于一个中心坐标以及它们的x半径和y半径。

- **类别**：基本形状元素、图形元素、形状元素
- **允许的内容**：任意数量、任意顺序的下列元素：动画元素描述性元素

**属性列表**：

| 属性 | 来源 | 描述 / 作用 | 值类型 | 默认值 | 可动画 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| [`class`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/class) | 全局属性 | — | — | — | — |
| [`style`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/style) | 全局属性 | — | — | — | — |
| [`externalResourcesRequired`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/externalResourcesRequired) | 全局属性 | — | — | — | — |
| [`transform`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/transform) | 全局属性 | — | — | — | — |
| [`cx`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/cx) | 元素专有 | — | — | — | — |
| [`cy`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/cy) | 元素专有 | — | — | — | — |
| [`rx`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/rx) | 元素专有 | — | — | — | — |
| [`ry`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/ry) | 元素专有 | — | — | — | — |

**完整文档**：[`<ellipse>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/ellipse)  → [https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/ellipse](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/ellipse)

---

### [`<feBlend>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feBlend)

**作用**：<feBlend> SVG 滤镜原语根据特定的混合模式将两个对象组合在一起。这类似于图像编辑软件中混合两个图层。该模式由 mode 属性定义。

- **类别**：滤镜元素
- **允许的内容**：任意数量、任意顺序的下列元素：<animate>、<set>

**属性列表**：

| 属性 | 来源 | 描述 / 作用 | 值类型 | 默认值 | 可动画 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| [`in`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/in) | 元素专有 | — | — | — | — |
| [`in2`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/in2) | 元素专有 | — | — | — | — |
| [`mode`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/mode) | 元素专有 | — | — | — | — |

**完整文档**：[`<feBlend>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feBlend)  → [https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feBlend](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feBlend)

---

### [`<feColorMatrix>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feColorMatrix)

**作用**：该滤镜基于转换矩阵对颜色进行变换。每一像素的颜色值 (一个表示为 [红，绿，蓝，透明度] 的矢量) 都经过矩阵乘法 (matrix multiplated) 计算出的新颜色。

- **类别**：滤镜元素
- **允许的内容**：任意数量、任意顺序的下列元素：<animate>、<set>

**属性列表**：

| 属性 | 来源 | 描述 / 作用 | 值类型 | 默认值 | 可动画 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| [`class`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/class) | 全局属性 | — | — | — | — |
| [`style`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/style) | 全局属性 | — | — | — | — |
| [`in`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/in) | 元素专有 | — | — | — | — |
| [`type`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/type) | 元素专有 | — | — | — | — |
| [`values`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/values) | 元素专有 | — | — | — | — |

**完整文档**：[`<feColorMatrix>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feColorMatrix)  → [https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feColorMatrix](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feColorMatrix)

---

### [`<feComponentTransfer>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feComponentTransfer)

**作用**：<feComponentTransfer> SVG 滤镜原语对每个像素的数据进行颜色分量级别的重新映射。它允许执行亮度调整、对比度调整、颜色平衡或阈值处理等操作。

- **类别**：滤镜元素
- **允许的内容**：任意数量、任意顺序的下列元素：<feFuncA>、<feFuncR>、<feFuncB>、<feFuncG>

**属性列表**：

| 属性 | 来源 | 描述 / 作用 | 值类型 | 默认值 | 可动画 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| [`in`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/in) | 元素专有 | — | — | — | — |

**完整文档**：[`<feComponentTransfer>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feComponentTransfer)  → [https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feComponentTransfer](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feComponentTransfer)

---

### [`<feComposite>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feComposite)

**作用**：该滤镜执行两个输入图像的智能像素组合，在图像空间中使用以下 Porter-Duff 合成操作之一：over、in、atop、xor。另外，还可以应用一个智能组件arithmetic 操作（结果被压到 [0,1] 范围内）。

- **类别**：滤镜元素
- **允许的内容**：任意数量、任意顺序的下列元素：<animate>、<set>

**属性列表**：

| 属性 | 来源 | 描述 / 作用 | 值类型 | 默认值 | 可动画 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| [`class`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/class) | 全局属性 | — | — | — | — |
| [`style`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/style) | 全局属性 | — | — | — | — |
| [`in`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/in) | 元素专有 | — | — | — | — |
| [`in2`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/in2) | 元素专有 | — | — | — | — |
| [`operator`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/operator) | 元素专有 | — | — | — | — |
| [`k1`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/k1) | 元素专有 | — | — | — | — |
| [`k2`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/k2) | 元素专有 | — | — | — | — |
| [`k3`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/k3) | 元素专有 | — | — | — | — |
| [`k4`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/k4) | 元素专有 | — | — | — | — |

**完整文档**：[`<feComposite>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feComposite)  → [https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feComposite](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feComposite)

---

### [`<feConvolveMatrix>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feConvolveMatrix)

**作用**：<feConvolveMatrix> SVG 滤镜原语应用矩阵卷积的滤镜效果。卷积是将输入图像中的像素与相邻像素组合以生成结果图像。通过卷积可以实现各种各样的图像操作，包括模糊、边缘检测、锐化、浮雕和斜角。

- **类别**：滤镜元素
- **允许的内容**：任意数量、任意顺序的下列元素：<animate>、<set>

**属性列表**：

| 属性 | 来源 | 描述 / 作用 | 值类型 | 默认值 | 可动画 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| [`in`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/in) | 元素专有 | — | — | — | — |
| [`order`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/order) | 元素专有 | — | — | — | — |
| [`kernelMatrix`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/kernelMatrix) | 元素专有 | — | — | — | — |
| [`divisor`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/divisor) | 元素专有 | — | — | — | — |
| [`bias`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/bias) | 元素专有 | — | — | — | — |
| [`targetX`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/targetX) | 元素专有 | — | — | — | — |
| [`targetY`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/targetY) | 元素专有 | — | — | — | — |
| [`edgeMode`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/edgeMode) | 元素专有 | — | — | — | — |
| [`kernelUnitLength`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/kernelUnitLength) | 元素专有 | — | — | — | — |
| [`preserveAlpha`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/preserveAlpha) | 元素专有 | — | — | — | — |

**完整文档**：[`<feConvolveMatrix>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feConvolveMatrix)  → [https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feConvolveMatrix](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feConvolveMatrix)

---

### [`<feDiffuseLighting>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feDiffuseLighting)

**作用**：滤镜光照一个图像，使用 alpha 通道作为隆起映射。结果图像，是一个 RGBA 不透明图像，取决于光的颜色、光的位置以及输入隆起映射的表面几何形状。

- **类别**：滤镜元素
- **允许的内容**：任意数量的描述性元素以及不多不少一个光源元素，顺序不限。

**属性列表**：

| 属性 | 来源 | 描述 / 作用 | 值类型 | 默认值 | 可动画 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| [`class`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/class) | 全局属性 | — | — | — | — |
| [`style`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/style) | 全局属性 | — | — | — | — |
| [`in`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/in) | 元素专有 | — | — | — | — |
| [`surfaceScale`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/surfaceScale) | 元素专有 | — | — | — | — |
| [`diffuseConstant`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/diffuseConstant) | 元素专有 | — | — | — | — |
| [`kernelUnitLength`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/kernelUnitLength) | 元素专有 | — | — | — | — |

**完整文档**：[`<feDiffuseLighting>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feDiffuseLighting)  → [https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feDiffuseLighting](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feDiffuseLighting)

---

### [`<feDisplacementMap>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feDisplacementMap)

**作用**：<feDisplacementMap> SVG 滤镜原语使用来自 in2 图像的像素值，对来自 in 的图像进行空间位移。

- **类别**：滤镜元素
- **允许的内容**：任意数量、任意顺序的下列元素：<animate>、<set>

**属性列表**：

| 属性 | 来源 | 描述 / 作用 | 值类型 | 默认值 | 可动画 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| [`in`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/in) | 元素专有 | — | — | — | — |
| [`in2`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/in2) | 元素专有 | — | — | — | — |
| [`scale`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/scale) | 元素专有 | — | — | — | — |
| [`xChannelSelector`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/xChannelSelector) | 元素专有 | — | — | — | — |
| [`yChannelSelector`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/yChannelSelector) | 元素专有 | — | — | — | — |
| [`x`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute#滤镜原语属性) | 元素专有 | — | — | — | — |

**完整文档**：[`<feDisplacementMap>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feDisplacementMap)  → [https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feDisplacementMap](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feDisplacementMap)

---

### [`<feDistantLight>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feDistantLight)

**作用**：该滤镜定义了一个距离光源，可以用在灯光滤镜<feDiffuseLighting>元素或<feSpecularLighting>元素的内部。

- **类别**：光源元素
- **允许的内容**：任意数量、任意顺序的下列元素：<animate>、<set>

**属性列表**：

| 属性 | 来源 | 描述 / 作用 | 值类型 | 默认值 | 可动画 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| [`azimuth`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/azimuth) | 元素专有 | — | — | — | — |
| [`elevation`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/elevation) | 元素专有 | — | — | — | — |

**完整文档**：[`<feDistantLight>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feDistantLight)  → [https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feDistantLight](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feDistantLight)

---

### [`<feDropShadow>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feDropShadow)

**作用**：SVG <feDropShadow> 原语创建输入图像的阴影。它只能在 <filter> 元素内使用

- **类别**：滤镜元素
- **允许的内容**：任意数量、任意顺序的下列元素：<animate>、<script>、<set>

**属性列表**：

| 属性 | 来源 | 描述 / 作用 | 值类型 | 默认值 | 可动画 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `dx` | 元素专有 | 此属性定义了投影的 x 轴偏移量。值类型：<number>；默认值：2；可用于动画：是 | <number> | 2 | — |
| `dy` | 元素专有 | 此属性定义了投影的 y 轴偏移量。值类型：<number>；默认值：2；可用于动画：是 | <number> | 2 | — |
| `stdDeviation` | 元素专有 | 此属性定义了投影的模糊操作的标准差。值类型：<number>；默认值：2；可用于动画：是 | <number> | 2 | — |

**完整文档**：[`<feDropShadow>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feDropShadow)  → [https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feDropShadow](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feDropShadow)

---

### [`<feFlood>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feFlood)

**作用**：<feFlood> SVG 滤镜原语使用由 flood-color 和 flood-opacity 定义的颜色和透明度填充滤镜子区域。

- **类别**：滤镜元素
- **允许的内容**：任意数量、任意顺序的下列元素：<animate>、<set>

**属性列表**：

| 属性 | 来源 | 描述 / 作用 | 值类型 | 默认值 | 可动画 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| [`flood-color`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/flood-color) | 元素专有 | — | — | — | — |
| [`flood-opacity`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/flood-opacity) | 元素专有 | — | — | — | — |

**完整文档**：[`<feFlood>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feFlood)  → [https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feFlood](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feFlood)

---

### [`<feFuncA>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feFuncA)

**作用**：<feFuncA> SVG 滤镜原语为其 <feComponentTransfer> 父元素输入图形的 alpha 分量定义了传递函数。

- **类别**：无
- **允许的内容**：任意数量、任意顺序的下列元素：<animate>、<set>

**属性**：无专有属性，仅继承 SVG 全局属性。详见 [SVG 属性参考](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute)。

**完整文档**：[`<feFuncA>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feFuncA)  → [https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feFuncA](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feFuncA)

---

### [`<feFuncB>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feFuncB)

**作用**：<feFuncB> SVG 滤镜原语为其 <feComponentTransfer> 父元素输入图形的蓝色分量定义了传递函数。

- **类别**：无
- **允许的内容**：任意数量、任意顺序的下列元素：<animate>、<set>

**属性**：无专有属性，仅继承 SVG 全局属性。详见 [SVG 属性参考](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute)。

**完整文档**：[`<feFuncB>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feFuncB)  → [https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feFuncB](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feFuncB)

---

### [`<feFuncG>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feFuncG)

**作用**：<feFuncG> SVG 滤镜原语为其 <feComponentTransfer> 父元素输入图形的绿色分量定义了传递函数。

- **类别**：无
- **允许的内容**：任意数量、任意顺序的下列元素：<animate>、<set>

**属性**：无专有属性，仅继承 SVG 全局属性。详见 [SVG 属性参考](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute)。

**完整文档**：[`<feFuncG>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feFuncG)  → [https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feFuncG](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feFuncG)

---

### [`<feFuncR>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feFuncR)

**作用**：<feFuncR> SVG 滤镜原语为其 <feComponentTransfer> 父元素输入图形的红色分量定义了传递函数。

- **类别**：无
- **允许的内容**：任意数量、任意顺序的下列元素：<animate>、<set>

**属性**：无专有属性，仅继承 SVG 全局属性。详见 [SVG 属性参考](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute)。

**完整文档**：[`<feFuncR>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feFuncR)  → [https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feFuncR](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feFuncR)

---

### [`<feGaussianBlur>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feGaussianBlur)

**作用**：<feGaussianBlur> SVG 滤镜原语根据 stdDeviation 指定的值（其定义了模糊的钟形曲线）对输入图像进行模糊处理。

- **类别**：滤镜元素
- **允许的内容**：任意数量、任意顺序的下列元素：<animate>、<set>

**属性列表**：

| 属性 | 来源 | 描述 / 作用 | 值类型 | 默认值 | 可动画 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| [`in`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/in) | 元素专有 | — | — | — | — |
| [`stdDeviation`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/stdDeviation) | 元素专有 | — | — | — | — |
| [`edgeMode`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/edgeMode) | 元素专有 | — | — | — | — |

**完整文档**：[`<feGaussianBlur>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feGaussianBlur)  → [https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feGaussianBlur](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feGaussianBlur)

---

### [`<feImage>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feImage)

**作用**：<feImage> SVG 滤镜原语从外部来源获取图像数据，并提供像素数据作为输出（这意味着如果外部来源是 SVG 图像，那么它将被栅格化）。

- **类别**：滤镜元素
- **允许的内容**：任意数量、任意顺序的下列元素：<animate>、<animateTransform>、<set>

**属性列表**：

| 属性 | 来源 | 描述 / 作用 | 值类型 | 默认值 | 可动画 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| [`crossorigin`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/crossorigin) | 元素专有 | — | — | — | — |
| [`preserveAspectRatio`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/preserveAspectRatio) | 元素专有 | — | — | — | — |
| [`xlink:href`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/xlink:href) | 元素专有 | — | — | — | — |

**完整文档**：[`<feImage>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feImage)  → [https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feImage](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feImage)

---

### [`<feMerge>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feMerge)

**作用**：<feMerge> SVG 元素允许滤镜效果并发应用，而不是依次应用。实现方式是由其他滤镜通过 result 属性存储其输出，然后在 <feMergeNode> 子元素中访问该输出。

- **类别**：滤镜元素
- **允许的内容**：任意数量、任意顺序的下列元素：<feMergeNode>

**属性列表**：

| 属性 | 来源 | 描述 / 作用 | 值类型 | 默认值 | 可动画 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| [`x`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute#滤镜原语属性) | 元素专有 | — | — | — | — |

**完整文档**：[`<feMerge>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feMerge)  → [https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feMerge](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feMerge)

---

### [`<feMergeNode>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feMergeNode)

**作用**：feMergeNode 元素拿另一个滤镜的结果，让它的父<feMerge>元素处理。

- **类别**：无
- **允许的内容**：任意数量、任意顺序的下列元素：<animate>、<set>

**属性列表**：

| 属性 | 来源 | 描述 / 作用 | 值类型 | 默认值 | 可动画 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| [`in`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/in) | 元素专有 | — | — | — | — |

**完整文档**：[`<feMergeNode>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feMergeNode)  → [https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feMergeNode](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feMergeNode)

---

### [`<feMorphology>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feMorphology)

**作用**：<feMorphology> SVG 滤镜原语用于对输入图像进行腐蚀或膨胀。它的用途尤其体现在加粗或变细效果上。

- **类别**：滤镜元素
- **允许的内容**：任意数量、任意顺序的下列元素：<animate>、<set>

**属性列表**：

| 属性 | 来源 | 描述 / 作用 | 值类型 | 默认值 | 可动画 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| [`in`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/in) | 元素专有 | — | — | — | — |
| [`operator`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/operator) | 元素专有 | — | — | — | — |
| [`radius`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/radius) | 元素专有 | — | — | — | — |

**完整文档**：[`<feMorphology>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feMorphology)  → [https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feMorphology](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feMorphology)

---

### [`<feOffset>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feOffset)

**作用**：该输入图像作为一个整体，在属性dx和属性dy的值指定了它的偏移量。

- **类别**：滤镜元素
- **允许的内容**：任意数量、任意顺序的下列元素：<animate>、<set>

**属性列表**：

| 属性 | 来源 | 描述 / 作用 | 值类型 | 默认值 | 可动画 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| [`class`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/class) | 全局属性 | — | — | — | — |
| [`style`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/style) | 全局属性 | — | — | — | — |
| [`in`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/in) | 元素专有 | — | — | — | — |
| [`dx`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/dx) | 元素专有 | — | — | — | — |
| [`dy`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/dy) | 元素专有 | — | — | — | — |

**完整文档**：[`<feOffset>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feOffset)  → [https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feOffset](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feOffset)

---

### [`<fePointLight>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/fePointLight)

**作用**：该元素实现了 SVGFEPointLightElement 接口。

- **类别**：光源元素
- **允许的内容**：任意数量、任意顺序的下列元素：<animate>、<set>

**属性列表**：

| 属性 | 来源 | 描述 / 作用 | 值类型 | 默认值 | 可动画 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| [`x`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/x) | 元素专有 | — | — | — | — |
| [`y`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/y) | 元素专有 | — | — | — | — |
| [`z`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/z) | 元素专有 | — | — | — | — |

**完整文档**：[`<fePointLight>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/fePointLight)  → [https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/fePointLight](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/fePointLight)

---

### [`<feSpecularLighting>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feSpecularLighting)

**作用**：该滤镜照亮一个源图形，使用 alpha 通道作为隆起映射。该结果图像是一个基于光色的 RGBA 图象。该光照计算遵守标准冯氏照明模式的镜面组件。结果图像依赖于光色、光的位置以及输入隆起映射的表面几何形状。光照计算的结果是叠加的。该滤镜假定观察者在 X 方向无穷远处。

- **类别**：滤镜元素
- **允许的内容**：有且只有一个光源元素在先，任意数量的描述性元素顺序不限。

**属性列表**：

| 属性 | 来源 | 描述 / 作用 | 值类型 | 默认值 | 可动画 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| [`class`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/class) | 全局属性 | — | — | — | — |
| [`style`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/style) | 全局属性 | — | — | — | — |
| [`in`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/in) | 元素专有 | — | — | — | — |
| [`surfaceScale`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/surfaceScale) | 元素专有 | — | — | — | — |
| [`specularConstant`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/specularConstant) | 元素专有 | — | — | — | — |
| [`specularExponent`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/specularExponent) | 元素专有 | — | — | — | — |
| [`kernelUnitLength`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/kernelUnitLength) | 元素专有 | — | — | — | — |

**完整文档**：[`<feSpecularLighting>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feSpecularLighting)  → [https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feSpecularLighting](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feSpecularLighting)

---

### [`<feSpotLight>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feSpotLight)

**作用**：feSpotLight元素是一种光源元素，用于 SVG 文件。

- **类别**：光源元素
- **允许的内容**：任意数量、任意顺序的下列元素：<animate>、<set>

**属性列表**：

| 属性 | 来源 | 描述 / 作用 | 值类型 | 默认值 | 可动画 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| [`x`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/x) | 元素专有 | — | — | — | — |
| [`y`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/y) | 元素专有 | — | — | — | — |
| [`z`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/z) | 元素专有 | — | — | — | — |
| [`pointsAtX`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/pointsAtX) | 元素专有 | — | — | — | — |
| [`pointsAtY`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/pointsAtY) | 元素专有 | — | — | — | — |
| [`pointsAtZ`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/pointsAtZ) | 元素专有 | — | — | — | — |
| [`specularExponent`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/specularExponent) | 元素专有 | — | — | — | — |
| [`limitingConeAngle`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/limitingConeAngle) | 元素专有 | — | — | — | — |

**完整文档**：[`<feSpotLight>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feSpotLight)  → [https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feSpotLight](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feSpotLight)

---

### [`<feTile>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feTile)

**作用**：<feTile> SVG 滤镜原语允许使用输入图像的重复、平铺模式来填充目标矩形。此效果类似于 <pattern> 元素的效果。

- **类别**：滤镜元素
- **允许的内容**：任意数量、任意顺序的下列元素：<animate>、<set>

**属性列表**：

| 属性 | 来源 | 描述 / 作用 | 值类型 | 默认值 | 可动画 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| [`in`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/in) | 元素专有 | — | — | — | — |

**完整文档**：[`<feTile>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feTile)  → [https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feTile](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feTile)

---

### [`<feTurbulence>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feTurbulence)

**作用**：该滤镜利用 Perlin 噪声函数创建了一个图像。它实现了人造纹理比如说云纹、大理石纹的合成。

- **类别**：滤镜元素
- **允许的内容**：任意数量、任意顺序的下列元素：<animate>、<set>

**属性列表**：

| 属性 | 来源 | 描述 / 作用 | 值类型 | 默认值 | 可动画 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| [`baseFrequency`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/baseFrequency) | 元素专有 | — | — | — | — |
| [`numOctaves`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/numOctaves) | 元素专有 | — | — | — | — |
| [`seed`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/seed) | 元素专有 | — | — | — | — |
| [`stitchTiles`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/stitchTiles) | 元素专有 | — | — | — | — |
| [`type`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/type) | 元素专有 | — | — | — | — |

**完整文档**：[`<feTurbulence>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feTurbulence)  → [https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feTurbulence](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/feTurbulence)

---

### [`<filter>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/filter)

**作用**：filter元素作用是作为原子滤镜操作的容器。它不能直接呈现。可以利用目标 SVG 元素上的filter属性引用一个滤镜。

- **类别**：无
- **允许的内容**：任意数量、任意顺序的下列元素：描述性元素滤镜元素<animate>、<set>

**属性列表**：

| 属性 | 来源 | 描述 / 作用 | 值类型 | 默认值 | 可动画 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| [`class`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/class) | 全局属性 | — | — | — | — |
| [`style`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/style) | 全局属性 | — | — | — | — |
| [`externalResourcesRequired`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/externalResourcesRequired) | 全局属性 | — | — | — | — |
| [`x`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/x) | 元素专有 | — | — | — | — |
| [`y`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/y) | 元素专有 | — | — | — | — |
| [`width`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/width) | 元素专有 | — | — | — | — |
| [`height`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/height) | 元素专有 | — | — | — | — |
| [`filterRes`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/filterRes) | 元素专有 | — | — | — | — |
| [`filterUnits`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/filterUnits) | 元素专有 | — | — | — | — |
| [`primitiveUnits`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/primitiveUnits) | 元素专有 | — | — | — | — |
| [`xlink:href`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/xlink:href) | 元素专有 | — | — | — | — |

**完整文档**：[`<filter>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/filter)  → [https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/filter](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/filter)

---

### [`<foreignObject>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/foreignObject)

**作用**：SVG中的 <foreignObject> 元素允许包含来自不同的 XML 命名空间的元素。在浏览器的上下文中，很可能是 XHTML / HTML。

- **类别**：图形元素、可渲染元素
- **允许的内容**：任意元素或字符数据

**属性列表**：

| 属性 | 来源 | 描述 / 作用 | 值类型 | 默认值 | 可动画 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `height` | 元素专有 | 设置 foreignObject 的高度。 值得类型：<length>\|<percentage> ; 默认值: auto; 是否可设置动画: yes | — | auto | — |
| `width` | 元素专有 | 设置 foreignObject 的宽度。 值得类型：<length>\|<percentage> ; 默认值: auto; 是否可设置动画: yes | — | auto | — |
| `x` | 元素专有 | 设置 foreignObject 的 x 坐标。 值得类型：<length>\|<percentage> ; 默认值: 0; 是否可设置动画: yes | — | 0 | — |
| `y` | 元素专有 | 设置 foreignObject 的 y 坐标。 值得类型：<length>\|<percentage> ; 默认值: 0; 是否可设置动画: yes | — | 0 | — |

**完整文档**：[`<foreignObject>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/foreignObject)  → [https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/foreignObject](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/foreignObject)

---

### [`<g>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/g)

**作用**：<g> SVG 元素是一个容器，用于将其他 SVG 元素进行分组。

- **类别**：容器元素、结构元素
- **允许的内容**：任意数量、任意顺序的下列元素：动画元素描述性元素形状元素结构化元素渐变元素<a>、<clipPath>、<filter>、<foreignObject>、<image>、<marker>、<mask>、<pattern>、<script>、<style>、<switch>、<text>、<view>

**属性**：无专有属性，仅继承 SVG 全局属性。详见 [SVG 属性参考](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute)。

**完整文档**：[`<g>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/g)  → [https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/g](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/g)

---

### [`<image>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/image)

**作用**：<image> SVG 元素用于在 SVG 文档中包含图像。它可以显示位图或其他 SVG 文件。

- **类别**：图形元素、图形引用元素、可渲染元素
- **允许的内容**：任意数量、任意顺序的下列元素：动画元素描述性元素<animate>、<animateMotion>、<animateTransform>、<script>、<set>、<style>

**属性列表**：

| 属性 | 来源 | 描述 / 作用 | 值类型 | 默认值 | 可动画 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| [`x`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/x) | 元素专有 | — | — | — | — |
| [`y`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/y) | 元素专有 | — | — | — | — |
| [`width`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/width) | 元素专有 | — | — | — | — |
| [`height`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/height) | 元素专有 | — | — | — | — |
| [`href`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/href) | 元素专有 | — | — | — | — |
| [`preserveAspectRatio`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/preserveAspectRatio) | 元素专有 | — | — | — | — |
| [`crossorigin`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/crossorigin) | 元素专有 | — | — | — | — |
| [`decoding`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/decoding) | 元素专有 | — | — | — | — |

**完整文档**：[`<image>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/image)  → [https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/image](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/image)

---

### [`<line>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/line)

**作用**：line元素是一个 SVG 基本形状，用来创建一条连接两个点的线。

- **类别**：基本形状元素、图形元素、形状元素
- **允许的内容**：任意数量、任意顺序的下列元素：动画元素描述性元素

**属性列表**：

| 属性 | 来源 | 描述 / 作用 | 值类型 | 默认值 | 可动画 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| [`class`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/class) | 全局属性 | — | — | — | — |
| [`style`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/style) | 全局属性 | — | — | — | — |
| [`externalResourcesRequired`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/externalResourcesRequired) | 全局属性 | — | — | — | — |
| [`transform`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/transform) | 全局属性 | — | — | — | — |
| [`x1`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/x1) | 元素专有 | — | — | — | — |
| [`x2`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/x2) | 元素专有 | — | — | — | — |
| [`y1`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/y1) | 元素专有 | — | — | — | — |
| [`y2`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/y2) | 元素专有 | — | — | — | — |

**完整文档**：[`<line>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/line)  → [https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/line](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/line)

---

### [`<linearGradient>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/linearGradient)

**作用**：linearGradient元素用来定义线性渐变，用于图形元素的填充或描边。

- **类别**：渐变元素
- **允许的内容**：任意数量、任意顺序的下列元素：描述性元素<animate>、<animateTransform>、<script>、<set>、<stop>、<style>

**属性列表**：

| 属性 | 来源 | 描述 / 作用 | 值类型 | 默认值 | 可动画 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| [`gradientUnits`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/gradientUnits) | 元素专有 | — | — | — | — |
| [`gradientTransform`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/gradientTransform) | 元素专有 | — | — | — | — |
| [`x1`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/x1) | 元素专有 | — | — | — | — |
| [`y1`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/y1) | 元素专有 | — | — | — | — |
| [`x2`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/x2) | 元素专有 | — | — | — | — |
| [`y2`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/y2) | 元素专有 | — | — | — | — |
| [`spreadMethod`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/spreadMethod) | 元素专有 | — | — | — | — |
| [`xlink:href`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/xlink:href) | 元素专有 | — | — | — | — |

**完整文档**：[`<linearGradient>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/linearGradient)  → [https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/linearGradient](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/linearGradient)

---

### [`<marker>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/marker)

**作用**：<marker> 元素定义了在给定 <path>、<line>、<polyline> 或 <polygon> 元素上绘制箭头或者多边标记所使用的图形。

- **类别**：容器元素
- **允许的内容**：任意数量、任意顺序的下列元素：动画元素描述性元素形状元素结构化元素渐变元素<a>、<clipPath>、<filter>、<foreignObject>、<image>、<marker>、<mask>、<pattern>、<script>、<style>、<switch>、<text>、<view>

**属性列表**：

| 属性 | 来源 | 描述 / 作用 | 值类型 | 默认值 | 可动画 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `markerHeight` | 元素专有 | 该属性定义了 marker 视口的高度。值的类型：<length>；默认值：3；动画性：有 | — | 3 | 有 |
| `markerUnits` | 元素专有 | 该属性为 markerWidth、markerHeight 和 <marker> 的内容定义了坐标系。值的类型：userSpaceOnUse\|strokeWidth ；默认值：strokeWidth；动画性：有 | — | strokeWidth | 有 |
| `markerWidth` | 元素专有 | 该属性定义了 marker 视图的宽度。值的类型：<length> ；默认值：3；动画性：有 | — | 3 | 有 |
| `orient` | 元素专有 | 该属性定义了 marker 相对于它所附着到形状的方向。值的类型：auto\|auto-start-reverse\|<angle> ；默认值：0；动画性：有 | — | 0 | 有 |
| `preserveAspectRatio` | 元素专有 | 该属性定义了 svg 片段在嵌入具有不同宽高比例的容器中应该如何变形。值的类型：(none\| xMinYMin\| xMidYMin\| xMaxYMin\| xMinYMid\| xMidYMid\| xMaxYMid\| xMinYMax\| xMidYMax\| xMaxYMax) (meet\|slice)? ；默认值：xMidYMid meet；动画性：有 | — | xMidYMid meet | 有 |
| `refX` | 元素专有 | 该属性定义了标记参考点的 x 的坐标。 值的类型：left\|center\|right\|<coordinate> ；默认值：0；动画性：有 | — | 0 | 有 |
| `refY` | 元素专有 | 该属性定义了标记参考点的 y 的坐标。 值的类型：top\|center\|bottom\|<coordinate> ；默认值：0；动画性：有 | — | 0 | 有 |
| `viewBox` | 元素专有 | 该属性定义了当前 SVG 片段的 SVG 视口边界。 值的类型：<list-of-numbers> ；默认值：none；动画性：有 | — | none | 有 |

**完整文档**：[`<marker>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/marker)  → [https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/marker](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/marker)

---

### [`<mask>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/mask)

**作用**：在 SVG 中，你可以指一个透明的遮罩层和当前对象合成，形成背景。透明遮罩层可以是任何其他图形对象或者<g>元素。mask元素用于定义这样的遮罩元素。属性mask用来引用一个遮罩元素。

- **类别**：容器元素
- **允许的内容**：任意数量、任意顺序的下列元素：动画元素描述性元素形状元素结构化元素渐变元素<a>、<clipPath>、<filter>、<foreignObject>、<image>、<marker>、<mask>、<pattern>、<script>、<style>、<switch>、<text>、<view>

**属性列表**：

| 属性 | 来源 | 描述 / 作用 | 值类型 | 默认值 | 可动画 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| [`class`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/class) | 全局属性 | — | — | — | — |
| [`style`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/style) | 全局属性 | — | — | — | — |
| [`externalResourcesRequired`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/externalResourcesRequired) | 全局属性 | — | — | — | — |
| [`maskUnits`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/maskUnits) | 元素专有 | — | — | — | — |
| [`maskContentUnits`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/maskContentUnits) | 元素专有 | — | — | — | — |
| [`x`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/x) | 元素专有 | — | — | — | — |
| [`y`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/y) | 元素专有 | — | — | — | — |
| [`width`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/width) | 元素专有 | — | — | — | — |
| [`height`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/height) | 元素专有 | — | — | — | — |

**完整文档**：[`<mask>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/mask)  → [https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/mask](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/mask)

---

### [`<metadata>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/metadata)

**作用**：metadata是数据的结构化数据。SVG 内容里面包含的元数据必须放在metadata元素里面。medatata的内容物必须是来自其他 XML 命名空间的元素，比如说 RDF、FOAT，等等。

- **类别**：描述性元素
- **允许的内容**：任意元素或字符数据

**属性**：无专有属性，仅继承 SVG 全局属性。详见 [SVG 属性参考](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute)。

**完整文档**：[`<metadata>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/metadata)  → [https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/metadata](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/metadata)

---

### [`<mpath>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/mpath)

**作用**：<mpath> SVG 子元素用于 <animateMotion> 元素，它提供了引用外部 <path> 元素作为运动路径定义的能力。

- **类别**：动画元素
- **允许的内容**：任意数量、任意顺序的下列元素：描述性元素

**属性列表**：

| 属性 | 来源 | 描述 / 作用 | 值类型 | 默认值 | 可动画 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| [`xlink:href`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/xlink:href) | 元素专有 | — | — | — | — |

**完整文档**：[`<mpath>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/mpath)  → [https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/mpath](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/mpath)

---

### [`<path>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/path)

**作用**：path 元素是用来定义形状的通用元素。所有的基本形状都可以用 path 元素来创建。

- **类别**：图形元素、形状元素
- **允许的内容**：任意数量、任意顺序的下列元素：动画元素描述性元素

**属性列表**：

| 属性 | 来源 | 描述 / 作用 | 值类型 | 默认值 | 可动画 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| [`class`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/class) | 全局属性 | — | — | — | — |
| [`style`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/style) | 全局属性 | — | — | — | — |
| [`externalResourcesRequired`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/externalResourcesRequired) | 全局属性 | — | — | — | — |
| [`transform`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/transform) | 全局属性 | — | — | — | — |
| [`d`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/d) | 元素专有 | — | — | — | — |
| [`pathLength`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/pathLength) | 元素专有 | — | — | — | — |

**完整文档**：[`<path>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/path)  → [https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/path](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/path)

---

### [`<pattern>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/pattern)

**作用**：使用预定义的图形对一个对象进行填充或描边，就要用到pattern元素。pattern元素让预定义图形能够以固定间隔在 x 轴和 y 轴上重复（或平铺）从而覆盖要涂色的区域。先使用pattern 元素定义图案，然后在给定的图形元素上用属性 fill 或属性 stroke 引用用来填充或描边的图案。

- **类别**：容器元素
- **允许的内容**：任意数量、任意顺序的下列元素：动画元素描述性元素渐变元素形状元素结构化元素<a>、<clipPath>、<filter>、<foreignObject>、<image>、<marker>、<mask>、<script>、<style>、<switch>、<text>、<view>

**属性列表**：

| 属性 | 来源 | 描述 / 作用 | 值类型 | 默认值 | 可动画 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| [`class`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/class) | 全局属性 | — | — | — | — |
| [`style`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/style) | 全局属性 | — | — | — | — |
| [`externalResourcesRequired`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/externalResourcesRequired) | 全局属性 | — | — | — | — |
| [`viewBox`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/viewBox) | 全局属性 | — | — | — | — |
| [`patternUnits`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/patternUnits) | 元素专有 | — | — | — | — |
| [`patternContentUnits`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/patternContentUnits) | 元素专有 | — | — | — | — |
| [`patternTransform`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/patternTransform) | 元素专有 | — | — | — | — |
| [`x`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/x) | 元素专有 | — | — | — | — |
| [`y`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/y) | 元素专有 | — | — | — | — |
| [`width`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/width) | 元素专有 | — | — | — | — |
| [`height`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/height) | 元素专有 | — | — | — | — |
| [`xlink:href`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/xlink:href) | 元素专有 | — | — | — | — |
| [`preserveAspectRatio`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/preserveAspectRatio) | 元素专有 | — | — | — | — |

**完整文档**：[`<pattern>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/pattern)  → [https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/pattern](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/pattern)

---

### [`<polygon>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/polygon)

**作用**：SVG 元素 <polygon> 用于定义由一系列相连直线段组成的闭合图形。最后一个点会与第一个点相连形成封闭形状。

- **类别**：基本形状元素、图形元素、形状元素
- **允许的内容**：任意数量、任意顺序的下列元素：动画元素描述性元素

**属性列表**：

| 属性 | 来源 | 描述 / 作用 | 值类型 | 默认值 | 可动画 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `points` | 元素专有 | 此属性定义绘制多边形所需的点列表（由 x,y 绝对坐标对组成）。 值类型：<number>+；默认值：""；动画性：是 | <number>+ | "" | 是 |
| `pathLength` | 元素专有 | 此属性用于指定路径的总长度，单位为用户单位。 值类型：<number>；默认值：无；动画性：是 | <number> | 无 | 是 |

**完整文档**：[`<polygon>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/polygon)  → [https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/polygon](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/polygon)

---

### [`<polyline>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/polyline)

**作用**：polyline元素是 SVG 的一个基本形状，用来创建一系列直线连接多个点。典型的一个polyline是用来创建一个开放的形状，最后一点不与第一点相连。欲了解闭合形状，请看<polygon> 元素。

- **类别**：基本形状元素、图形元素、形状元素
- **允许的内容**：任意数量、任意顺序的下列元素：动画元素描述性元素

**属性列表**：

| 属性 | 来源 | 描述 / 作用 | 值类型 | 默认值 | 可动画 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| [`class`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/class) | 全局属性 | — | — | — | — |
| [`style`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/style) | 全局属性 | — | — | — | — |
| [`externalResourcesRequired`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/externalResourcesRequired) | 全局属性 | — | — | — | — |
| [`transform`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/transform) | 全局属性 | — | — | — | — |
| [`points`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/points) | 元素专有 | — | — | — | — |

**完整文档**：[`<polyline>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/polyline)  → [https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/polyline](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/polyline)

---

### [`<radialGradient>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/radialGradient)

**作用**：<radialGradient> 用来定义径向渐变，以对图形元素进行填充或描边。

- **类别**：渐变元素
- **允许的内容**：任意数量、任意顺序的下列元素：描述性元素<animate>、<animateTransform>、<script>、<set>、<stop>、<style>

**属性列表**：

| 属性 | 来源 | 描述 / 作用 | 值类型 | 默认值 | 可动画 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `cx` | 元素专有 | 这个属性定义了径向渐变的终点圆的 X 坐标。值类型：<length>；默认值：50%；动画性：有 | <length> | 50% | 有 |
| `cy` | 元素专有 | 这个属性定义了径向渐变的终点圆的 Y 坐标。值类型：<length>；默认值：50%；动画性：有 | <length> | 50% | 有 |
| `fr` | 元素专有 | 这个属性定义了径向梯度的起点圆的半径。渐变的绘制将使 0% <stop> 被映射到起始圆的周长。值类型：<length>；默认值：0%；动画性：有 | <length> | 0% | 有 |
| `fx` | 元素专有 | 这个属性定义了径向渐变的起点圆的 X 坐标。值类型：<length>；默认值：与 cx 相同；动画性：有 | <length> | 与 cx 相同 | 有 |
| `fy` | 元素专有 | 这个属性定义了径向渐变的起点圆的 Y 坐标。值类型：<length>；默认值：与 cy 相同；动画性：有 | <length> | 与 cy 相同 | 有 |
| `gradientUnits` | 元素专有 | 这个属性定义了 cx、cy、r、fx、fy、fr 属性的坐标系统；值类型：userSpaceOnUse｜objectBoundingBox；默认值：objectBoundingBox；动画性：有 | userSpaceOnUse｜objectBoundingBox | objectBoundingBox | 有 |
| `gradientTransform` | 元素专有 | 这个属性为梯度坐标系提供了额外的变换。值类型：<transform-list> ；默认值：identity transform；动画性：有 | <transform-list> | identity transform | 有 |
| `href` | 元素专有 | 这个属性定义了对另一个将被用作模板 <radialGradient> 元素的引用。值类型：<URL>；默认值：none；动画性：有 | <URL> | none | 有 |
| `r` | 元素专有 | 这个属性定义了径向渐变的终点圆的半径。梯度的绘制将使 100% 的<stop> 被映射到终点圆的周长。值类型：<length>；默认值：50%；动画性：有 | <length> | 50% | 有 |
| `spreadMethod` | 元素专有 | 这个属性表明，如果渐变在包含渐变的形状的边界内开始或结束，它将如何表现。值类型：pad\|reflect\|repeat；默认值：pad；动画性：有 | pad\|reflect\|repeat | pad | 有 |
| `xlink:href` | 元素专有 | 对另一个将被用作模板的 <radialGradient> 元素的 <IRI> 引用。值类型：<IRI>；默认值：none；动画性：有 | <IRI> | none | 有 |

**完整文档**：[`<radialGradient>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/radialGradient)  → [https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/radialGradient](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/radialGradient)

---

### [`<rect>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/rect)

**作用**：rect元素是 SVG 的一个基本形状，用来创建矩形，基于一个角位置以及它的宽和高。它还可以用来创建圆角矩形。

- **类别**：基本形状元素、图形元素、形状元素
- **允许的内容**：任意数量、任意顺序的下列元素：动画元素描述性元素

**属性列表**：

| 属性 | 来源 | 描述 / 作用 | 值类型 | 默认值 | 可动画 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| [`class`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/class) | 全局属性 | — | — | — | — |
| [`style`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/style) | 全局属性 | — | — | — | — |
| [`externalResourcesRequired`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/externalResourcesRequired) | 全局属性 | — | — | — | — |
| [`transform`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/transform) | 全局属性 | — | — | — | — |
| [`x`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/x) | 元素专有 | — | — | — | — |
| [`y`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/y) | 元素专有 | — | — | — | — |
| [`width`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/width) | 元素专有 | — | — | — | — |
| [`height`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/height) | 元素专有 | — | — | — | — |
| [`rx`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/rx) | 元素专有 | — | — | — | — |
| [`ry`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/ry) | 元素专有 | — | — | — | — |

**完整文档**：[`<rect>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/rect)  → [https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/rect](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/rect)

---

### [`<script>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/script)

**作用**：一个 SVG 脚本元素等同于 HTML 中的 script 元素，因此这个位置是面向脚本的（例如，ECMAScript）。

- **类别**：无
- **允许的内容**：任意元素或字符数据

**属性列表**：

| 属性 | 来源 | 描述 / 作用 | 值类型 | 默认值 | 可动画 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| [`externalResourcesRequired`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/externalResourcesRequired) | 全局属性 | — | — | — | — |
| [`type`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/type) | 元素专有 | — | — | — | — |
| [`xlink:href`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/xlink:href) | 元素专有 | — | — | — | — |

**完整文档**：[`<script>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/script)  → [https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/script](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/script)

---

### [`<set>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/set)

**作用**：<set> SVG 元素提供了一种在指定时间内设置属性值的方法。

- **类别**：动画元素
- **允许的内容**：任意数量、任意顺序的下列元素：描述性元素

**属性列表**：

| 属性 | 来源 | 描述 / 作用 | 值类型 | 默认值 | 可动画 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `to` | 元素专有 | 此属性定义了在动画持续时间内应用于目标属性的值。该值必须符合目标属性的要求。值类型：<anything>；默认值：无；动画性：否 | <anything> | 无 | 否 |

**完整文档**：[`<set>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/set)  → [https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/set](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/set)

---

### [`<stop>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/stop)

**作用**：一个渐变上的颜色坡度，是用stop元素定义的。stop元素可以是<linearGradient>元素或者<radialGradient>元素的子元素。

- **类别**：渐变元素
- **允许的内容**：任意数量、任意顺序的下列元素：<animate>、<script>、<set>、<style>

**属性列表**：

| 属性 | 来源 | 描述 / 作用 | 值类型 | 默认值 | 可动画 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| [`class`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/class) | 全局属性 | — | — | — | — |
| [`style`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/style) | 全局属性 | — | — | — | — |
| [`offset`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/offset) | 元素专有 | — | — | — | — |
| [`stop-color`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/stop-color) | 元素专有 | — | — | — | — |
| [`stop-opacity`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/stop-opacity) | 元素专有 | — | — | — | — |

**完整文档**：[`<stop>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/stop)  → [https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/stop](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/stop)

---

### [`<style>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/style)

**作用**：style元素元素样式表直接在 SVG 内容中间嵌入。SVG 的style元素的属性与 HTML 中的相应的元素并无二致（请阅读 HTML 的 <style> 元素）。

- **类别**：无
- **允许的内容**：任意元素或字符数据

**属性列表**：

| 属性 | 来源 | 描述 / 作用 | 值类型 | 默认值 | 可动画 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| [`type`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/type) | 元素专有 | — | — | — | — |
| [`media`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/media) | 元素专有 | — | — | — | — |
| [`title`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/title) | 元素专有 | — | — | — | — |

**完整文档**：[`<style>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/style)  → [https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/style](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/style)

---

### [`<svg>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/svg)

**作用**：如果 svg 不是根元素，svg 元素可以用于在当前文档（比如说，一个 HTML 文档）内嵌套一个独立的 svg 片段。这个独立片段拥有独立的视口和坐标系统。

- **类别**：容器元素、结构元素
- **允许的内容**：任意数量、任意顺序的下列元素：动画元素描述性元素形状元素结构化元素渐变元素<a>、<clipPath>、<filter>、<foreignObject>、<image>、<marker>、<mask>、<pattern>、<script>、<style>、<switch>、<text>、<view>

**属性列表**：

| 属性 | 来源 | 描述 / 作用 | 值类型 | 默认值 | 可动画 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| [`class`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/class) | 全局属性 | — | — | — | — |
| [`style`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/style) | 全局属性 | — | — | — | — |
| [`externalResourcesRequired`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/externalResourcesRequired) | 全局属性 | — | — | — | — |
| [`version`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/version) | 元素专有 | — | — | — | — |
| [`baseProfile`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/baseProfile) | 元素专有 | — | — | — | — |
| [`x`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/x) | 元素专有 | — | — | — | — |
| [`y`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/y) | 元素专有 | — | — | — | — |
| [`width`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/width) | 元素专有 | — | — | — | — |
| [`height`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/height) | 元素专有 | — | — | — | — |
| [`preserveAspectRatio`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/preserveAspectRatio) | 元素专有 | — | — | — | — |
| [`contentScriptType`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/contentScriptType) | 元素专有 | — | — | — | — |
| [`contentStyleType`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/contentStyleType) | 元素专有 | — | — | — | — |
| [`viewBox`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/viewBox) | 元素专有 | — | — | — | — |

**完整文档**：[`<svg>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/svg)  → [https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/svg](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/svg)

---

### [`<switch>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/switch)

**作用**：switch元素对它的直接子元素上的属性requiredFeatures、属性requiredExtensions 和 属性systemLanguage按照顺序进行评估，然后处理和呈现第一个评估为true的子元素。其他子元素会被绕过不会被呈现。如果某个子元素是容器元素比如说是一个<g>元素，那么整个子树会被处理呈现或者全部绕过不呈现。

- **类别**：容器元素
- **允许的内容**：任意数量、任意顺序的下列元素：动画元素描述性元素形状元素<a>、<foreignObject>、<g>、<image>、<svg>、<switch>、<text>、<use>

**属性列表**：

| 属性 | 来源 | 描述 / 作用 | 值类型 | 默认值 | 可动画 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| [`class`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/class) | 全局属性 | — | — | — | — |
| [`style`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/style) | 全局属性 | — | — | — | — |
| [`externalResourcesRequired`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/externalResourcesRequired) | 全局属性 | — | — | — | — |
| [`transform`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/transform) | 全局属性 | — | — | — | — |
| [`allowReorder`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/allowReorder) | 元素专有 | — | — | — | — |

**完整文档**：[`<switch>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/switch)  → [https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/switch](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/switch)

---

### [`<symbol>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/symbol)

**作用**：symbol元素用来定义一个图形模板对象，它可以用一个<use>元素实例化。symbol元素对图形的作用是在同一文档中多次使用，添加结构和语义。结构丰富的文档可以更生动地呈现出来，类似讲演稿或盲文，从而提升了无障碍。注意，一个symbol元素本身是不呈现的。只有symbol元素的实例（亦即，一个引用了symbol的 <use>元素）才能呈现。

- **类别**：容器元素、结构元素
- **允许的内容**：任意数量、任意顺序的下列元素：动画元素描述性元素形状元素结构化元素渐变元素<a>、<clipPath>、<filter>、<foreignObject>、<image>、<marker>、<mask>、<pattern>、<script>、<style>、<switch>、<text>、<view>

**属性列表**：

| 属性 | 来源 | 描述 / 作用 | 值类型 | 默认值 | 可动画 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| [`class`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/class) | 全局属性 | — | — | — | — |
| [`style`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/style) | 全局属性 | — | — | — | — |
| [`externalResourcesRequired`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/externalResourcesRequired) | 全局属性 | — | — | — | — |
| [`preserveAspectRatio`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/preserveAspectRatio) | 元素专有 | — | — | — | — |
| [`viewBox`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/viewBox) | 元素专有 | — | — | — | — |

**完整文档**：[`<symbol>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/symbol)  → [https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/symbol](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/symbol)

---

### [`<text>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/text)

**作用**：text元素定义了一个由文字组成的图形。注意：我们可以将渐变、图案、剪切路径、遮罩或者滤镜应用到 text 上。

- **类别**：图形元素、文本内容元素
- **允许的内容**：字符数据和任意数量、任意顺序的下列元素：动画元素描述性元素文本内容子元素<a>

**属性列表**：

| 属性 | 来源 | 描述 / 作用 | 值类型 | 默认值 | 可动画 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| [`class`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/class) | 全局属性 | — | — | — | — |
| [`style`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/style) | 全局属性 | — | — | — | — |
| [`externalResourcesRequired`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/externalResourcesRequired) | 全局属性 | — | — | — | — |
| [`transform`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/transform) | 全局属性 | — | — | — | — |
| [`x`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/x) | 元素专有 | — | — | — | — |
| [`y`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/y) | 元素专有 | — | — | — | — |
| [`dx`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/dx) | 元素专有 | — | — | — | — |
| [`dy`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/dy) | 元素专有 | — | — | — | — |
| [`text-anchor`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/text-anchor) | 元素专有 | — | — | — | — |
| [`rotate`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/rotate) | 元素专有 | — | — | — | — |
| [`textLength`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/textLength) | 元素专有 | — | — | — | — |
| [`lengthAdjust`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/lengthAdjust) | 元素专有 | — | — | — | — |

**完整文档**：[`<text>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/text)  → [https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/text](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/text)

---

### [`<textPath>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/textPath)

**作用**：除了笔直地绘制一行文字以外，SVG 也可以根据 <path> 元素的形状来放置文字。只要在textPath元素内部放置文本，并通过其xlink:href属性值引用<path>元素，我们就可以让文字块呈现在<path>元素给定的路径上了。

- **类别**：文本内容元素、文本内容子元素
- **允许的内容**：字符数据和任意数量、任意顺序的下列元素：描述性元素<a>、<animate>、<set>、<tspan>

**属性列表**：

| 属性 | 来源 | 描述 / 作用 | 值类型 | 默认值 | 可动画 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| [`class`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/class) | 全局属性 | — | — | — | — |
| [`style`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/style) | 全局属性 | — | — | — | — |
| [`externalResourcesRequired`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/externalResourcesRequired) | 全局属性 | — | — | — | — |
| [`startOffset`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/startOffset) | 元素专有 | — | — | — | — |
| [`method`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/method) | 元素专有 | — | — | — | — |
| [`spacing`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/spacing) | 元素专有 | — | — | — | — |
| [`xlink:href`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/xlink:href) | 元素专有 | — | — | — | — |

**完整文档**：[`<textPath>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/textPath)  → [https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/textPath](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/textPath)

---

### [`<title>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/title)

**作用**：<title> SVG 元素为任意 SVG 容器元素或图形元素提供无障碍的短文本描述。

- **类别**：描述性元素
- **允许的内容**：任意元素或字符数据

**属性**：无专有属性，仅继承 SVG 全局属性。详见 [SVG 属性参考](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute)。

**完整文档**：[`<title>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/title)  → [https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/title](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/title)

---

### [`<tspan>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/tspan)

**作用**：<tspan> SVG 元素定义了 <text> 元素或另一个 <tspan> 元素内的子文本。它允许按需调整该子文本的样式和位置。

- **类别**：文本内容元素、文本内容子元素
- **允许的内容**：字符数据和任意数量、任意顺序的下列元素：描述性元素<a>、<animate>、<set>、<tspan>

**属性列表**：

| 属性 | 来源 | 描述 / 作用 | 值类型 | 默认值 | 可动画 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `x` | 元素专有 | 文本基线起点的 x 坐标；若提供的是值列表，则为每个字形各自的 x 坐标。值类型：（<length> \| <percentage>）的列表；默认值：0；动画性：是 | （<length> \| <percentage>）的列表 | 0 | 是 |
| `y` | 元素专有 | 文本基线起点的 y 坐标；若提供的是值列表，则为每个字形各自的 y 坐标。值类型：（<length> \| <percentage>）的列表；默认值：0；动画性：是 | （<length> \| <percentage>）的列表 | 0 | 是 |
| `dx` | 元素专有 | 相对于前一个文本元素水平偏移文本位置；若提供的是值列表，则为每个字形各自偏移。值类型：（<length> \| <percentage>）的列表；默认值：无；动画性：是 | （<length> \| <percentage>）的列表 | 无 | 是 |
| `dy` | 元素专有 | 相对于前一个文本元素垂直偏移文本位置；若提供的是值列表，则为每个字形各自偏移。值类型：（<length> \| <percentage>）的列表；默认值：无；动画性：是 | （<length> \| <percentage>）的列表 | 无 | 是 |
| `rotate` | 元素专有 | 旋转每个字形的方向。可以单独旋转各个字形。值类型：<list-of-number>；默认值：无；动画性：是 | <list-of-number> | 无 | 是 |
| `lengthAdjust` | 元素专有 | 文本如何拉伸或压缩，以适配 textLength 属性所定义的宽度。值类型：spacing \| spacingAndGlyphs；默认值：spacing；动画性：是 | spacing \| spacingAndGlyphs | spacing | 是 |
| `textLength` | 元素专有 | 文本应缩放以适应的宽度。值类型：<length> \| <percentage>；默认值：无；动画性：是 | <length> \| <percentage> | 无 | 是 |

**完整文档**：[`<tspan>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/tspan)  → [https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/tspan](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/tspan)

---

### [`<use>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/use)

**作用**：<use> 元素从 SVG 文档中获取节点，并将它们复制到其他地方。其效果与将这些节点深度克隆到一个不可导出的 DOM 中，然后粘贴到 use 元素所在的位置相同，这与克隆的模版元素类似。

- **类别**：图形元素、图形引用元素、结构元素
- **允许的内容**：任意数量、任意顺序的下列元素：动画元素描述性元素

**属性列表**：

| 属性 | 来源 | 描述 / 作用 | 值类型 | 默认值 | 可动画 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `href` | 元素专有 | 需要被复制的元素或片段的 URL。有关常见陷阱的详细信息，请参阅使用说明。 值类型：<URL>；默认值：无；动画性：是 | <URL> | 无 | 是 |
| `xlink:href` | 元素专有 | 需要被复制的元素或片段的 <IRI> 引用。如果同时存在 href 和 xlink:href ，则使用 href 所给的值。 值类型：<IRI>；默认值：无；动画性：是 | <IRI> | 无 | 是 |
| `x` | 元素专有 | 应用于 <use> 元素的额外最终偏移变换的 x 坐标。 值类型：<coordinate>；默认值：0；动画性：是 | <coordinate> | 0 | 是 |
| `y` | 元素专有 | 应用于 <use> 元素的额外最终偏移变换的 y 坐标。 值类型：<coordinate>；默认值：0；动画性：是 | <coordinate> | 0 | 是 |
| `width` | 元素专有 | use 元素的宽度。 值类型：<length>；默认值：0；动画性：是 | <length> | 0 | 是 |
| `height` | 元素专有 | use 元素的高度。 值类型：<length>；默认值：0；动画性：是 | <length> | 0 | 是 |

**完整文档**：[`<use>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/use)  → [https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/use](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/use)

---

### [`<view>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/view)

**作用**：<view> SVG 元素定义了 SVG 文档的特定视图。可以通过将 <view> 元素的 id 作为 URL 的目标片段来显示特定的视图。

- **类别**：无
- **允许的内容**：任意数量、任意顺序的下列元素：描述性元素

**属性列表**：

| 属性 | 来源 | 描述 / 作用 | 值类型 | 默认值 | 可动画 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `preserveAspectRatio` | 元素专有 | 该属性定义了当 SVG 片段嵌入到具有不同纵横比的容器中时应如何变形。值类型：(none\|xMinYMin\|xMidYMin\|xMaxYMin\|xMinYMid\|xMidYMid\|xMaxYMid\|xMinYMax\|xMidYMax\|xMaxYMax) (meet\|slice)?；默认值：xMidYMid meet；动画性：是 | (none\|xMinYMin\|xMidYMin\|xMaxYMin\|xMinYMid\|xMidYMid\|xMaxYMid\|xMinYMax\|xMidYMax\|xMaxYMax) (meet\|slice)? | xMidYMid meet | 是 |
| `viewBox` | 元素专有 | 该属性定义了模式片段的 SVG 视口边界。值类型：<list-of-numbers>；默认值：无；动画性：是 | <list-of-numbers> | 无 | 是 |
| `zoomAndPan` | 元素专有 | 此属性指定 SVG 文档是否可以被放大和平移。值类型：disable \| magnify；默认值：magnify；动画性：否 | disable \| magnify | magnify | 否 |

**完整文档**：[`<view>`](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/view)  → [https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/view](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/view)

---

