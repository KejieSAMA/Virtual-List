<template>
  <div class="search-container">
    <div class="search-input-wrapper">
      <input
        ref="searchInput"
        v-model="searchValue"
        type="text"
        class="search-input"
        :placeholder="placeholder"
        @input="handleInput"
        @keydown.enter="handleEnter"
        @focus="handleFocus"
        @blur="handleBlur"
      />
      <div class="search-icon">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="11" cy="11" r="8"></circle>
          <path d="m21 21-4.35-4.35"></path>
        </svg>
      </div>
      <button 
        v-if="searchValue" 
        class="clear-button"
        @click="clearSearch"
        type="button"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      </button>
    </div>
    
    <div v-if="showResults && filteredItems.length > 0" class="search-results">
      <div class="results-header">
        <span>找到 {{ filteredItems.length }} 个结果</span>
      </div>
      <div class="results-list">
        <div
          v-for="item in filteredItems.slice(0, maxResults)"
          :key="item.id"
          class="result-item"
          @click="selectItem(item)"
        >
          <img :src="item.avatar" class="result-avatar" />
                     <div class="result-content">
             <div class="result-text">{{ item.text }}</div>
             <div class="result-id">ID: {{ item.id }}</div>
           </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'SearchBox',
  props: {
    // 搜索的数据源
    items: {
      type: Array,
      default: () => []
    },
    // 搜索字段
    searchField: {
      type: String,
      default: 'text'
    },
    // 占位符文本
    placeholder: {
      type: String,
      default: '搜索...'
    },
    // 防抖延迟时间（毫秒）
    debounceDelay: {
      type: Number,
      default: 300
    },
    // 最大显示结果数
    maxResults: {
      type: Number,
      default: 10
    }
  },
  data() {
    return {
      searchValue: '',
      filteredItems: [],
      showResults: false,
      debounceTimer: null
    }
  },
  methods: {
    // 处理输入事件
    handleInput() {
      this.clearDebounce()
      this.debounceTimer = setTimeout(() => {
        this.performSearch()
      }, this.debounceDelay)
    },
    
    // 处理回车键
    handleEnter() {
      this.clearDebounce()
      this.performSearch()
    },
    
    // 清除防抖定时器
    clearDebounce() {
      if (this.debounceTimer) {
        clearTimeout(this.debounceTimer)
        this.debounceTimer = null
      }
    },
    
    // 执行搜索
    performSearch() {
      if (!this.searchValue.trim()) {
        this.filteredItems = []
        this.showResults = false
        this.$emit('search', [])
        return
      }
      
      const query = this.searchValue.toLowerCase().trim()
      this.filteredItems = this.items.filter(item => {
        const fieldValue = item[this.searchField]
        if (typeof fieldValue === 'string') {
          return fieldValue.toLowerCase().includes(query)
        }
        return false
      })
      
      this.showResults = true
      this.$emit('search', this.filteredItems)
    },
    

    
    // 选择项目
    selectItem(item) {
      this.searchValue = item[this.searchField]
      this.showResults = false
      this.$emit('select', item)
      // 选择后立即执行搜索
      this.$nextTick(() => {
        this.performSearch()
      })
    },
    
    // 清除搜索
    clearSearch() {
      this.searchValue = ''
      this.filteredItems = []
      this.showResults = false
      this.$emit('search', [])
      this.$refs.searchInput.focus()
    },
    
    // 处理焦点
    handleFocus() {
      if (this.filteredItems.length > 0) {
        this.showResults = true
      }
    },
    
    // 处理失焦
    handleBlur() {
      // 延迟隐藏结果，以便点击结果项
      setTimeout(() => {
        this.showResults = false
      }, 200)
    }
  },
  
  beforeUnmount() {
    this.clearDebounce()
  }
}
</script>

<style scoped>
.search-container {
  position: relative;
  width: 100%;
}

.search-input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.search-input {
  width: 100%;
  padding: 12px 40px 12px 40px;
  border: 2px solid #e1e5e9;
  border-radius: 8px;
  font-size: 14px;
  outline: none;
  transition: border-color 0.2s ease;
}

.search-input:focus {
  border-color: #007bff;
}

.search-icon {
  position: absolute;
  left: 12px;
  color: #6c757d;
  pointer-events: none;
}

.clear-button {
  position: absolute;
  right: 8px;
  background: none;
  border: none;
  color: #6c757d;
  cursor: pointer;
  padding: 4px;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.clear-button:hover {
  background-color: #f8f9fa;
  color: #495057;
}

.search-results {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: white;
  border: 1px solid #e1e5e9;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  z-index: 1000;
  margin-top: 4px;
  max-height: 300px;
  overflow-y: auto;
}

.results-header {
  padding: 8px 12px;
  border-bottom: 1px solid #e1e5e9;
  font-size: 12px;
  color: #6c757d;
  background-color: #f8f9fa;
}

.results-list {
  max-height: 250px;
  overflow-y: auto;
}

.result-item {
  display: flex;
  align-items: center;
  padding: 8px 12px;
  cursor: pointer;
  border-bottom: 1px solid #f8f9fa;
  transition: background-color 0.2s ease;
}

.result-item:hover {
  background-color: #f8f9fa;
}

.result-item:last-child {
  border-bottom: none;
}

.result-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  margin-right: 12px;
  flex-shrink: 0;
}

.result-content {
  flex: 1;
  min-width: 0;
}

.result-text {
  font-size: 14px;
  color: #212529;
  margin-bottom: 2px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}



.result-id {
  font-size: 12px;
  color: #6c757d;
}
</style>
