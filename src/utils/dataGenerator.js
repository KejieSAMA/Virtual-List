// 模拟用户数据生成器

// 随机头像生成
const avatarColors = [
  '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7',
  '#DDA0DD', '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E9',
  '#F8C471', '#82E0AA', '#F1948A', '#85C1E9', '#D7BDE2'
]

// 随机名字生成
const firstNames = [
  'Alice', 'Bob', 'Charlie', 'Diana', 'Eve', 'Frank', 'Grace', 'Henry',
  'Ivy', 'Jack', 'Kate', 'Liam', 'Mia', 'Noah', 'Olivia', 'Paul',
  'Quinn', 'Ruby', 'Sam', 'Tara', 'Uma', 'Victor', 'Wendy', 'Xavier',
  'Yara', 'Zoe', 'Alex', 'Blake', 'Casey', 'Drew', 'Emery', 'Finley',
  'Gray', 'Harper', 'Indigo', 'Jordan', 'Kai', 'Luna', 'Morgan', 'Nova',
  'Ocean', 'Parker', 'Quinn', 'River', 'Sage', 'Taylor', 'Unity', 'Vale',
  'Winter', 'Xander', 'Yuki', 'Zen'
]

const lastNames = [
  'Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller',
  'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez',
  'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin',
  'Lee', 'Perez', 'Thompson', 'White', 'Harris', 'Sanchez', 'Clark',
  'Ramirez', 'Lewis', 'Robinson', 'Walker', 'Young', 'Allen', 'King',
  'Wright', 'Scott', 'Torres', 'Nguyen', 'Hill', 'Flores', 'Green',
  'Adams', 'Nelson', 'Baker', 'Hall', 'Rivera', 'Campbell', 'Mitchell',
  'Carter', 'Roberts', 'Gomez', 'Phillips', 'Evans', 'Turner', 'Diaz',
  'Parker', 'Cruz', 'Edwards', 'Collins', 'Reyes', 'Stewart', 'Morris',
  'Morales', 'Murphy', 'Cook', 'Rogers', 'Gutierrez', 'Ortiz', 'Morgan',
  'Cooper', 'Peterson', 'Bailey', 'Reed', 'Kelly', 'Howard', 'Ramos',
  'Kim', 'Cox', 'Ward', 'Richardson', 'Watson', 'Brooks', 'Chavez',
  'Wood', 'James', 'Bennett', 'Gray', 'Mendoza', 'Ruiz', 'Hughes',
  'Price', 'Alvarez', 'Castillo', 'Sanders', 'Patel', 'Myers', 'Long',
  'Ross', 'Foster', 'Jimenez', 'Powell', 'Jenkins', 'Perry', 'Russell',
  'Sullivan', 'Bell', 'Coleman', 'Butler', 'Henderson', 'Barnes', 'Gonzales'
]

// 随机职业生成
const occupations = [
  '软件工程师', '产品经理', '设计师', '数据分析师', '市场专员',
  '销售代表', '客服专员', '运营专员', '财务专员', '人力资源专员',
  '项目经理', '技术总监', 'UI设计师', 'UX设计师', '前端开发',
  '后端开发', '全栈开发', '移动开发', '测试工程师', '运维工程师',
  '架构师', '算法工程师', '机器学习工程师', '数据科学家', '业务分析师',
  '内容运营', '用户运营', '活动运营', '新媒体运营', '社群运营',
  '品牌专员', '公关专员', '法务专员', '行政专员', '采购专员',
  '物流专员', '质量专员', '安全专员', '环保专员', '研发工程师',
  '工艺工程师', '机械工程师', '电气工程师', '自动化工程师', '通信工程师',
  '网络工程师', '系统工程师', '数据库管理员', '安全工程师', '云计算工程师'
]

// 随机公司生成
const companies = [
  '腾讯科技', '阿里巴巴', '百度', '字节跳动', '美团', '滴滴出行',
  '京东', '网易', '新浪', '搜狐', '小米', '华为', 'OPPO', 'vivo',
  '联想', '戴尔', '惠普', '苹果', '微软', '谷歌', '亚马逊', 'Facebook',
  'Twitter', 'LinkedIn', 'Netflix', 'Spotify', 'Uber', 'Airbnb',
  '特斯拉', 'SpaceX', 'IBM', 'Oracle', 'SAP', 'Adobe', 'Salesforce',
  'Zoom', 'Slack', 'Notion', 'Figma', 'Canva', 'Stripe', 'Shopify',
  'Square', 'Palantir', 'Snowflake', 'Databricks', 'MongoDB', 'Elastic',
  'GitHub', 'GitLab', 'Atlassian', 'Jira', 'Confluence', 'Trello',
  'Asana', 'Monday.com', 'ClickUp', 'Airtable', 'Zapier', 'IFTTT'
]

// 生成随机颜色头像
function generateAvatar(name) {
  const color = avatarColors[Math.floor(Math.random() * avatarColors.length)]
  const initials = name.split(' ').map(n => n[0]).join('').toUpperCase()
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(initials)}&background=${color.substring(1)}&color=fff&size=100`
}

// 生成随机用户信息
function generateUserInfo(id) {
  const firstName = firstNames[Math.floor(Math.random() * firstNames.length)]
  const lastName = lastNames[Math.floor(Math.random() * lastNames.length)]
  const fullName = `${firstName} ${lastName}`
  const occupation = occupations[Math.floor(Math.random() * occupations.length)]
  const company = companies[Math.floor(Math.random() * companies.length)]
  
  return {
    id: id,
    text: `${fullName} - ${occupation} @ ${company}`,
    avatar: generateAvatar(fullName),
    firstName,
    lastName,
    fullName,
    occupation,
    company,
    email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@${company.toLowerCase().replace(/\s+/g, '')}.com`,
    phone: `+86 ${Math.floor(Math.random() * 900 + 100)} ${Math.floor(Math.random() * 9000 + 1000)} ${Math.floor(Math.random() * 9000 + 1000)}`,
    department: ['技术部', '产品部', '设计部', '运营部', '市场部', '销售部', '人事部', '财务部'][Math.floor(Math.random() * 8)],
    level: ['初级', '中级', '高级', '专家', '总监', 'VP', 'CEO'][Math.floor(Math.random() * 7)],
    joinDate: new Date(2020 + Math.floor(Math.random() * 4), Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1).toISOString().split('T')[0]
  }
}

// 生成指定数量的用户数据
export function generateUsers(count = 50) {
  const users = []
  for (let i = 1; i <= count; i++) {
    users.push(generateUserInfo(i))
  }
  return users
}

// 生成大量数据用于测试虚拟滚动
export function generateLargeDataset(count = 10000) {
  const users = []
  for (let i = 1; i <= count; i++) {
    users.push(generateUserInfo(i))
  }
  return users
}

// 生成动态高度数据（用于测试动态高度虚拟滚动）
export function generateDynamicHeightData(count = 1000) {
  const users = []
  for (let i = 1; i <= count; i++) {
    const user = generateUserInfo(i)
    // 随机添加描述文本，使高度不同
    const descriptions = [
      '这是一位经验丰富的专业人士，在行业内有着深厚的积累和丰富的项目经验。',
      '专注于技术创新和产品优化，善于解决复杂的技术难题。',
      '拥有优秀的团队协作能力和沟通技巧，能够有效推动项目进展。',
      '具备敏锐的市场洞察力和商业思维，能够准确把握用户需求和市场趋势。',
      '在多个大型项目中担任核心角色，具备丰富的项目管理经验。',
      '持续关注行业发展趋势，不断学习和提升专业技能。',
      '善于跨部门协作，能够有效整合资源，推动业务发展。',
      '具备优秀的分析能力和决策能力，能够快速识别问题并提出解决方案。',
      '在团队中发挥领导作用，能够激励团队成员，提升团队整体效能。',
      '注重细节和质量，对工作有着极高的要求和标准。'
    ]
    
    const randomDescription = descriptions[Math.floor(Math.random() * descriptions.length)]
    user.description = randomDescription
    user.text = `${user.fullName} - ${user.occupation} @ ${user.company}\n${randomDescription}`
    
    users.push(user)
  }
  return users
}

// 搜索和过滤功能
export function searchUsers(users, query, fields = ['text', 'fullName', 'occupation', 'company']) {
  if (!query.trim()) return users
  
  const searchTerm = query.toLowerCase()
  return users.filter(user => {
    return fields.some(field => {
      const value = user[field]
      return value && value.toLowerCase().includes(searchTerm)
    })
  })
}

// 按字段排序
export function sortUsers(users, field, direction = 'asc') {
  return [...users].sort((a, b) => {
    const aValue = a[field]
    const bValue = b[field]
    
    if (direction === 'asc') {
      return aValue > bValue ? 1 : -1
    } else {
      return aValue < bValue ? 1 : -1
    }
  })
}

// 分页功能
export function paginateUsers(users, page = 1, pageSize = 20) {
  const startIndex = (page - 1) * pageSize
  const endIndex = startIndex + pageSize
  
  return {
    data: users.slice(startIndex, endIndex),
    total: users.length,
    page,
    pageSize,
    totalPages: Math.ceil(users.length / pageSize)
  }
}
