<template>
  <div class="virtual-list-demo">
    <div class="demo-header">
      <h1>Demo</h1>
    </div>

    <div class="demo-controls">
      <div class="control-group">
        <label>数据量：</label>
        <select v-model="dataSize" @change="generateData">
          <option value="50">50条</option>
          <option value="1000">1,000条</option>
          <option value="10000">10,000条</option>
        </select>
      </div>
      
      <div class="control-group">
        <label>高度模式：</label>
        <select v-model="heightMode" @change="toggleHeightMode">
          <option value="fixed">固定高度</option>
          <option value="dynamic">动态高度</option>
        </select>
      </div>
      
      <div class="control-group">
        <label>容器高度：</label>
        <input 
          type="range" 
          v-model="containerHeight" 
          min="200" 
          max="800" 
          step="50"
        />
        <span>{{ containerHeight }}px</span>
      </div>
    </div>

    <div class="search-section">
      <SearchBox
        :items="allData"
        :debounce-delay="300"
        :max-results="20"
        placeholder="搜索用户姓名、职业或公司..."
        @search="handleSearch"
        @select="handleSelect"
      />
    </div>

    <div class="stats-section">
      <div class="stat-item">
        <span class="stat-label">总数据量：</span>
        <span class="stat-value">{{ allData.length.toLocaleString() }}</span>
      </div>
      <div class="stat-item">
        <span class="stat-label">显示数据量：</span>
        <span class="stat-value">{{ displayData.length.toLocaleString() }}</span>
      </div>
      <div class="stat-item">
        <span class="stat-label">渲染项目数：</span>
        <span class="stat-value">{{ renderedItemsCount }}</span>
      </div>
      
    </div>

    <div class="virtual-list-section">
      <h3>{{ heightMode === 'fixed' ? '固定高度模式' : '动态高度模式' }}</h3>
      
      <VirtualList
        ref="virtualList"
        :items="displayData"
        :container-height="containerHeight"
        :item-height="heightMode === 'fixed' ? 80 : 60"
        :dynamic-height="heightMode === 'dynamic'"
        :buffer-size="5"
        @scroll="handleScroll"
      >
        <template #default="{ item, index }">
          <div class="user-item" :class="{ 'dynamic-height': heightMode === 'dynamic' }">
            <div class="user-avatar">
              <img :src="item.avatar" :alt="item.fullName" />
            </div>
            <div class="user-info">
              <div class="user-name">{{ item.fullName }}</div>
              <div class="user-occupation">{{ item.occupation }}</div>
              <div class="user-company">{{ item.company }}</div>
              <div v-if="heightMode === 'dynamic' && item.description" class="user-description">
                {{ item.description }}
              </div>
            </div>
            <div class="user-meta">
              <div class="user-id">#{{ item.id }}</div>
              <div class="user-level">{{ item.level }}</div>
            </div>
          </div>
        </template>
      </VirtualList>
    </div>

    <div class="demo-footer">
             <div class="scroll-controls">
         <button @click="scrollToTop">滚动到顶部</button>
         <button @click="scrollToMiddle">滚动到中间</button>
         <button @click="scrollToBottom">滚动到底部</button>
       </div>
      

    </div>
  </div>
</template>

<script>
import VirtualList from '@/components/VirtualList.vue'
import SearchBox from '@/components/SearchBox.vue'
import { generateUsers, generateLargeDataset, generateDynamicHeightData } from '@/utils/dataGenerator.js'

export default {
  name: 'VirtualListDemo',
  components: {
    VirtualList,
    SearchBox
  },
  data() {
    return {
      dataSize: 10000,
      heightMode: 'fixed',
      containerHeight: 400,
      allData: [],
      displayData: [],
      renderedItemsCount: 0
    }
  },
  mounted() {
    this.generateData()
  },
  methods: {
    // 生成数据
    generateData() {
      const size = parseInt(this.dataSize)
      console.time('数据生成时间')
      
      if (size <= 50) {
        this.allData = generateUsers(size)
      } else if (size <= 1000) {
        this.allData = this.heightMode === 'dynamic' 
          ? generateDynamicHeightData(size)
          : generateLargeDataset(size)
      } else {
        this.allData = generateLargeDataset(size)
      }
      
      this.displayData = [...this.allData]
      console.timeEnd('数据生成时间')
      
      this.$nextTick(() => {
        this.updateRenderedItemsCount()
      })
    },
    
    // 切换高度模式
    toggleHeightMode() {
      this.generateData()
    },
    
    // 处理搜索
    handleSearch(filteredItems) {
      this.displayData = filteredItems.length > 0 ? filteredItems : this.allData
      
      this.$nextTick(() => {
        this.updateRenderedItemsCount()
      })
    },
    
    // 处理选择
    handleSelect(item) {
      console.log('选择了用户:', item)
      const index = this.displayData.findIndex(d => d.id === item.id)
      if (index !== -1) {
        this.$refs.virtualList.scrollToIndex(index)
      }
    },
    
    // 处理滚动
    handleScroll(event) {
      this.updateRenderedItemsCount()
    },
    
    // 更新渲染项目数量
    updateRenderedItemsCount() {
      if (this.$refs.virtualList) {
        const visibleCount = this.$refs.virtualList.visibleItems?.length || 0
        this.renderedItemsCount = visibleCount
      }
    },
    
    // 滚动到顶部
    scrollToTop() {
      this.$refs.virtualList.scrollToIndex(0)
    },
    
    // 滚动到中间
    scrollToMiddle() {
      const middleIndex = Math.floor(this.displayData.length / 2)
      this.$refs.virtualList.scrollToIndex(middleIndex)
    },
    
    // 滚动到底部
    scrollToBottom() {
      this.$refs.virtualList.scrollToIndex(this.displayData.length - 1)
    },
    

  }
}
</script>

<style scoped>
.virtual-list-demo {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

.demo-header {
  text-align: center;
  margin-bottom: 30px;
}

.demo-header h1 {
  color: #2c3e50;
  margin-bottom: 10px;
}

.demo-header p {
  color: #7f8c8d;
  font-size: 16px;
}

.demo-controls {
  display: flex;
  gap: 20px;
  margin-bottom: 20px;
  padding: 15px;
  background: #f8f9fa;
  border-radius: 8px;
  flex-wrap: wrap;
}

.control-group {
  display: flex;
  align-items: center;
  gap: 8px;
}

.control-group label {
  font-weight: 500;
  color: #495057;
}

.control-group select,
.control-group input[type="range"] {
  padding: 6px 12px;
  border: 1px solid #ced4da;
  border-radius: 4px;
  font-size: 14px;
}

.search-section {
  margin-bottom: 20px;
}

.stats-section {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 15px;
  margin-bottom: 20px;
}

.stat-item {
  display: flex;
  justify-content: space-between;
  padding: 12px;
  background: #e9ecef;
  border-radius: 6px;
}

.stat-label {
  font-weight: 500;
  color: #495057;
}

.stat-value {
  font-weight: bold;
  color: #007bff;
}

.virtual-list-section {
  margin-bottom: 30px;
}

.virtual-list-section h3 {
  margin-bottom: 15px;
  color: #2c3e50;
}

.user-item {
  display: flex;
  align-items: center;
  padding: 15px;
  border-bottom: 1px solid #e9ecef;
  background: white;
  transition: background-color 0.2s ease;
}

.user-item:hover {
  background: #f8f9fa;
}

.user-item.dynamic-height {
  align-items: flex-start;
  padding: 20px;
}

.user-avatar {
  margin-right: 15px;
  flex-shrink: 0;
}

.user-avatar img {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  border: 2px solid #e9ecef;
}

.user-info {
  flex: 1;
  min-width: 0;
}

.user-name {
  font-weight: 600;
  font-size: 16px;
  color: #2c3e50;
  margin-bottom: 4px;
}

.user-occupation {
  font-size: 14px;
  color: #007bff;
  margin-bottom: 2px;
}

.user-company {
  font-size: 13px;
  color: #6c757d;
  margin-bottom: 8px;
}

.user-description {
  font-size: 13px;
  color: #495057;
  line-height: 1.4;
  background: #f8f9fa;
  padding: 8px;
  border-radius: 4px;
  margin-top: 8px;
}

.user-meta {
  text-align: right;
  flex-shrink: 0;
  margin-left: 15px;
}

.user-id {
  font-size: 12px;
  color: #6c757d;
  margin-bottom: 4px;
}

.user-level {
  font-size: 12px;
  color: #28a745;
  font-weight: 500;
}

.demo-footer {
  margin-top: 30px;
}

.scroll-controls {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
  flex-wrap: wrap;
}

.scroll-controls button {
  padding: 8px 16px;
  background: #007bff;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: background-color 0.2s ease;
}

.scroll-controls button:hover {
  background: #0056b3;
}



@media (max-width: 768px) {
  .demo-controls {
    flex-direction: column;
    gap: 15px;
  }
  
  .stats-section {
    grid-template-columns: 1fr;
  }
  
  .scroll-controls {
    justify-content: center;
  }
  
  .user-item {
    flex-direction: column;
    align-items: flex-start;
    text-align: center;
  }
  
  .user-avatar {
    margin-right: 0;
    margin-bottom: 10px;
  }
  
  .user-meta {
    margin-left: 0;
    margin-top: 10px;
    text-align: center;
  }
}
</style>
