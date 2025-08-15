<template>
  <div 
    ref="container" 
    class="virtual-list-container"
    :style="{ height: containerHeight + 'px' }"
    @scroll="handleScroll"
  >
    <div 
      class="virtual-list-phantom"
      :style="{ height: totalHeight + 'px' }"
    ></div>
    <div 
      class="virtual-list-content"
      :style="{ transform: `translateY(${offsetY}px)` }"
    >
      <div
        v-for="item in visibleItems"
        :key="item.id"
        :ref="el => setItemRef(el, item.id)"
        class="virtual-list-item"
        :style="getItemStyle(item)"
      >
        <slot :item="item" :index="item.originalIndex">
          <div class="default-item">
            <img :src="item.avatar" class="avatar" />
            <span class="text">{{ item.text }}</span>
          </div>
        </slot>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'VirtualList',
  props: {
    // 数据列表
    items: {
      type: Array,
      default: () => []
    },
    // 容器高度
    containerHeight: {
      type: Number,
      default: 400
    },
    // 固定高度模式下的项目高度
    itemHeight: {
      type: Number,
      default: 60
    },
    // 缓冲区大小（上下各渲染多少个项目）
    bufferSize: {
      type: Number,
      default: 5
    },
    // 是否启用动态高度
    dynamicHeight: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      scrollTop: 0,
      itemHeights: new Map(), // 动态高度缓存
      itemPositions: new Map(), // 项目位置缓存
      resizeObserver: null
    }
  },
  computed: {
    // 计算总高度
    totalHeight() {
      if (this.dynamicHeight) {
        return this.calculateTotalHeight()
      }
      return this.items.length * this.itemHeight
    },
    
    // 计算可见区域的起始和结束索引
    visibleRange() {
      const { start, end } = this.calculateVisibleRange()
      const bufferStart = Math.max(0, start - this.bufferSize)
      const bufferEnd = Math.min(this.items.length - 1, end + this.bufferSize)
      
      return {
        start: bufferStart,
        end: bufferEnd
      }
    },
    
    // 可见项目列表
    visibleItems() {
      const { start, end } = this.visibleRange
      return this.items.slice(start, end + 1).map((item, index) => ({
        ...item,
        originalIndex: start + index
      }))
    },
    
    // 偏移量
    offsetY() {
      if (this.dynamicHeight) {
        return this.calculateOffsetY()
      }
      return this.visibleRange.start * this.itemHeight
    }
  },
  
  mounted() {
    if (this.dynamicHeight) {
      this.initResizeObserver()
    }
  },
  
  beforeUnmount() {
    if (this.resizeObserver) {
      this.resizeObserver.disconnect()
    }
  },
  
  methods: {
    // 处理滚动事件
    handleScroll(event) {
      this.scrollTop = event.target.scrollTop
    },
    
    // 计算可见区域范围
    calculateVisibleRange() {
      if (this.dynamicHeight) {
        return this.calculateDynamicVisibleRange()
      }
      
      const start = Math.floor(this.scrollTop / this.itemHeight)
      const end = Math.min(
        this.items.length - 1,
        Math.floor((this.scrollTop + this.containerHeight) / this.itemHeight)
      )
      
      return { start, end }
    },
    
    // 计算动态高度可见区域
    calculateDynamicVisibleRange() {
      let start = 0
      let end = 0
      let currentHeight = 0
      
      // 找到起始位置
      for (let i = 0; i < this.items.length; i++) {
        const itemHeight = this.getItemHeight(i)
        if (currentHeight + itemHeight > this.scrollTop) {
          start = i
          break
        }
        currentHeight += itemHeight
      }
      
      // 找到结束位置
      currentHeight = 0
      for (let i = 0; i < this.items.length; i++) {
        const itemHeight = this.getItemHeight(i)
        currentHeight += itemHeight
        if (currentHeight > this.scrollTop + this.containerHeight) {
          end = i
          break
        }
      }
      
      return { start, end }
    },
    
    // 计算总高度（动态模式）
    calculateTotalHeight() {
      let total = 0
      for (let i = 0; i < this.items.length; i++) {
        total += this.getItemHeight(i)
      }
      return total
    },
    
    // 计算偏移量（动态模式）
    calculateOffsetY() {
      let offset = 0
      for (let i = 0; i < this.visibleRange.start; i++) {
        offset += this.getItemHeight(i)
      }
      return offset
    },
    
    // 获取项目高度
    getItemHeight(index) {
      if (this.dynamicHeight) {
        return this.itemHeights.get(index) || this.itemHeight
      }
      return this.itemHeight
    },
    
    // 设置项目样式
    getItemStyle(item) {
      if (this.dynamicHeight) {
        return {}
      }
      return {
        height: this.itemHeight + 'px'
      }
    },
    
    // 设置项目引用
    setItemRef(el, id) {
      if (el && this.dynamicHeight) {
        this.$nextTick(() => {
          this.measureItemHeight(el, id)
        })
      }
    },
    
    // 测量项目高度
    measureItemHeight(el, id) {
      if (el) {
        const height = el.offsetHeight
        const index = this.items.findIndex(item => item.id === id)
        if (index !== -1 && height > 0) {
          this.itemHeights.set(index, height)
        }
      }
    },
    
    // 初始化 ResizeObserver
    initResizeObserver() {
      if (window.ResizeObserver) {
        this.resizeObserver = new ResizeObserver(entries => {
          entries.forEach(entry => {
            const index = this.getIndexFromElement(entry.target)
            if (index !== -1) {
              this.itemHeights.set(index, entry.contentRect.height)
            }
          })
        })
      }
    },
    
    // 从元素获取索引
    getIndexFromElement(element) {
      const itemId = element.getAttribute('data-item-id')
      if (itemId) {
        return this.items.findIndex(item => item.id.toString() === itemId)
      }
      return -1
    },
    
    // 滚动到指定索引
    scrollToIndex(index) {
      if (index < 0 || index >= this.items.length) return
      
      let offset = 0
      if (this.dynamicHeight) {
        for (let i = 0; i < index; i++) {
          offset += this.getItemHeight(i)
        }
      } else {
        offset = index * this.itemHeight
      }
      
      this.$refs.container.scrollTop = offset
    }
  }
}
</script>

<style scoped>
.virtual-list-container {
  position: relative;
  overflow-y: auto;
  overflow-x: hidden;
}

.virtual-list-phantom {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: -1;
}

.virtual-list-content {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
}

.virtual-list-item {
  width: 100%;
  box-sizing: border-box;
}

.default-item {
  display: flex;
  align-items: center;
  padding: 10px;
  border-bottom: 1px solid #eee;
}

.avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  margin-right: 10px;
}

.text {
  flex: 1;
  font-size: 14px;
}
</style>
