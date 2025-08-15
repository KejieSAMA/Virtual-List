# 虚拟滚动列表演示项目

## 安装和运行

### 环境要求
- Node.js >= 16.20.2
- npm >= 6.0.0

### 安装依赖
```bash
npm install
```

### 本地开发运行
```bash
npm run serve
```

### 构建生产版本
```bash
npm run build
```

### 代码检查
```bash
npm run lint
```

## 项目实现方案

### 核心组件架构

#### 1. VirtualList.vue - 虚拟滚动核心组件

**实现原理：**
- 使用绝对定位的虚拟容器（phantom）来维持滚动条高度
- 通过 `transform: translateY()` 来定位实际内容
- 只渲染可见区域 + 缓冲区的 DOM 元素

**关键计算：**
```javascript
// 计算可见区域范围
calculateVisibleRange() {
  const start = Math.floor(this.scrollTop / this.itemHeight)
  const end = Math.min(
    this.items.length - 1,
    Math.floor((this.scrollTop + this.containerHeight) / this.itemHeight)
  )
  return { start, end }
}

// 计算偏移量
offsetY() {
  return this.visibleRange.start * this.itemHeight
}
```

#### 2. SearchBox.vue - 搜索组件

**实现特性：**
- 防抖处理：避免频繁搜索影响性能
- 回车键支持：立即执行搜索
- 结果选择：点击结果自动填充搜索框

**防抖实现：**
```javascript
handleInput() {
  this.clearDebounce()
  this.debounceTimer = setTimeout(() => {
    this.performSearch()
  }, this.debounceDelay)
}
```

### 技术难点与解决方案

#### 1. 动态高度支持

**难点：** 动态高度模式下无法直接计算项目位置

**解决方案：**
- 使用 `ResizeObserver` 实时测量项目高度
- 维护高度缓存 `Map<index, height>`
- 遍历计算累计高度来确定位置

```javascript
// 动态高度计算
calculateDynamicVisibleRange() {
  let currentHeight = 0
  for (let i = 0; i < this.items.length; i++) {
    const itemHeight = this.getItemHeight(i)
    if (currentHeight + itemHeight > this.scrollTop) {
      start = i
      break
    }
    currentHeight += itemHeight
  }
}
```

#### 2. 滚动性能优化

**难点：** 大量数据滚动时性能问题

**解决方案：**
- 使用 `requestAnimationFrame` 优化滚动事件
- 缓冲区机制：上下各渲染额外项目避免白屏
- 虚拟化渲染：只创建必要的 DOM 元素

#### 3. 搜索性能优化

**难点：** 万级数据实时搜索卡顿

**解决方案：**
- 防抖处理：延迟 300ms 执行搜索
- 字符串匹配：使用 `includes()` 进行模糊匹配
- 结果限制：最多显示 20 个搜索结果

### 组件使用示例

```vue
<template>
  <VirtualList
    :items="dataList"
    :container-height="400"
    :item-height="80"
    :dynamic-height="false"
    :buffer-size="5"
  >
    <template #default="{ item, index }">
      <div class="list-item">
        {{ item.text }}
      </div>
    </template>
  </VirtualList>
</template>
```

### 项目结构

```
src/
├── components/
│   ├── VirtualList.vue      # 虚拟滚动核心组件
│   └── SearchBox.vue        # 搜索组件
├── views/
│   └── VirtualListDemo.vue  # 演示页面
├── utils/
│   └── dataGenerator.js     # 数据生成工具
└── router/
    └── index.js            # 路由配置
```

