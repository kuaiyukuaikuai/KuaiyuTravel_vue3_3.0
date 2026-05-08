import type { UserInfo, Poi, Blog, TravelGroup } from '../types'

export const mockUsers: UserInfo[] = [
  { id: 1, nickname: '旅行达人Leo', avatar: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?w=100&h=100&fit=crop', introduce: '走遍山河，记录美好', city: '成都' },
  { id: 2, nickname: '自由行Mia', avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?w=100&h=100&fit=crop', introduce: '用镜头定格每一刻', city: '北京' },
  { id: 3, nickname: '背包客Jack', avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?w=100&h=100&fit=crop', introduce: '说走就走的旅行', city: '上海' },
]

export const mockPois: Poi[] = [
  {
    id: 1, name: '宽窄巷子', typeId: 2,
    address: '成都市青羊区长顺上街',
    longitude: 104.0565, latitude: 30.6695,
    score: 46, price: 50,
    images: 'https://images.pexels.com/photos/2846217/pexels-photo-2846217.jpeg,https://images.pexels.com/photos/1659438/pexels-photo-1659438.jpeg',
  },
  {
    id: 2, name: '锦里古街', typeId: 1,
    address: '成都市武侯区武侯祠大街',
    longitude: 104.0431, latitude: 30.6436,
    score: 44, price: 80,
    images: 'https://images.pexels.com/photos/3278215/pexels-photo-3278215.jpeg,https://images.pexels.com/photos/941861/pexels-photo-941861.jpeg',
  },
  {
    id: 3, name: '岭南文化酒店', typeId: 3,
    address: '广州市荔湾区沿江西路',
    longitude: 113.2433, latitude: 23.1077,
    score: 48, price: 380,
    images: 'https://images.pexels.com/photos/189296/pexels-photo-189296.jpeg',
  },
  {
    id: 4, name: '大熊猫基地', typeId: 2,
    address: '成都市成华区熊猫大道1375号',
    longitude: 104.0963, latitude: 30.7373,
    score: 50, price: 90,
    images: 'https://images.pexels.com/photos/3536560/pexels-photo-3536560.jpeg',
  },
  {
    id: 5, name: '西湖茶馆', typeId: 4,
    address: '杭州市西湖区北山街',
    longitude: 120.1458, latitude: 30.2568,
    score: 43, price: 120,
    images: 'https://images.pexels.com/photos/1251861/pexels-photo-1251861.jpeg',
  },
  {
    id: 6, name: '老字号火锅', typeId: 1,
    address: '重庆市渝中区解放碑步行街',
    longitude: 106.5765, latitude: 29.5631,
    score: 47, price: 95,
    images: 'https://images.pexels.com/photos/5410400/pexels-photo-5410400.jpeg',
  },
]

export const mockBlogs: Blog[] = [
  {
    id: 1, poiId: 1, userId: 1,
    title: '宽窄巷子藏着成都最地道的烟火气',
    content: '清晨六点，当第一缕阳光穿透青瓦屋檐，整条巷子还沉浸在薄雾里。路边大妈摆出热腾腾的叶儿粑，空气里弥漫着豆浆与油条的香气……',
    images: 'https://images.pexels.com/photos/2846217/pexels-photo-2846217.jpeg,https://images.pexels.com/photos/1659438/pexels-photo-1659438.jpeg,https://images.pexels.com/photos/3278215/pexels-photo-3278215.jpeg',
    liked: 1204, comments: 87, createTime: '2025-06-15T08:30:00',
  },
  {
    id: 2, poiId: 4, userId: 2,
    title: '和大熊猫面对面！成都基地一日游攻略',
    content: '早上八点开园，赶早是正确选择。熊猫们在喂食时间最活跃，圆滚滚地爬上架子抱着竹子啃，可爱到让人心都化了……',
    images: 'https://images.pexels.com/photos/3536560/pexels-photo-3536560.jpeg,https://images.pexels.com/photos/975370/pexels-photo-975370.jpeg',
    liked: 3567, comments: 212, createTime: '2025-06-18T14:00:00',
  },
  {
    id: 3, poiId: 5, userId: 3,
    title: '西湖断桥残雪，一杯龙井等春来',
    content: '坐在湖边茶馆，窗外就是断桥。三月的西湖柳烟轻笼，湖面泛着粼粼波光。一壶新摘的龙井，一碟藕粉桂花糕，时光在这里慢下来……',
    images: 'https://images.pexels.com/photos/1251861/pexels-photo-1251861.jpeg,https://images.pexels.com/photos/338515/pexels-photo-338515.jpeg,https://images.pexels.com/photos/2376403/pexels-photo-2376403.jpeg,https://images.pexels.com/photos/3225517/pexels-photo-3225517.jpeg',
    liked: 892, comments: 64, createTime: '2025-06-20T10:15:00',
  },
  {
    id: 4, poiId: 2, userId: 1,
    title: '锦里一碗钵钵鸡，辣到魂飞魄散',
    content: '锦里的小吃摊几乎每隔几步就一家，但真正让我停下脚步的是巷口那家做了三十年的钵钵鸡。红油翻滚，串串挂满竹签……',
    images: 'https://images.pexels.com/photos/5410400/pexels-photo-5410400.jpeg,https://images.pexels.com/photos/941861/pexels-photo-941861.jpeg',
    liked: 2103, comments: 145, createTime: '2025-06-22T19:00:00',
  },
  {
    id: 5, poiId: 6, userId: 2,
    title: '重庆江边火锅，夜景与麻辣同醉',
    content: '站在解放碑夜市，霓虹灯倒映在嘉陵江面。点了牛油锅底，毛肚、黄喉、鸭肠一套下去，满嘴生香，额头冒汗，幸福感爆棚……',
    images: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg,https://images.pexels.com/photos/3184183/pexels-photo-3184183.jpeg',
    liked: 1876, comments: 93, createTime: '2025-06-25T20:30:00',
  },
]

export const mockTravelGroups: TravelGroup[] = [
  {
    id: 1, creatorId: 1,
    title: '成都3日深度游，品味地道天府文化',
    destination: '成都', maxMembers: 8, currentMembers: 5,
    departTime: '2025-07-15T08:00:00', status: 1,
  },
  {
    id: 2, creatorId: 2,
    title: '西湖+乌镇4日水乡之旅',
    destination: '杭州', maxMembers: 6, currentMembers: 6,
    departTime: '2025-07-20T07:30:00', status: 2,
  },
  {
    id: 3, creatorId: 3,
    title: '重庆+武隆5日山城冒险行',
    destination: '重庆', maxMembers: 10, currentMembers: 3,
    departTime: '2025-08-01T09:00:00', status: 1,
  },
  {
    id: 4, creatorId: 1,
    title: '云南大理·丽江7日慢旅',
    destination: '大理', maxMembers: 12, currentMembers: 8,
    departTime: '2025-08-10T06:00:00', status: 1,
  },
  {
    id: 5, creatorId: 2,
    title: '张家界玻璃桥·天门山3日惊险游',
    destination: '张家界', maxMembers: 8, currentMembers: 2,
    departTime: '2025-08-18T08:00:00', status: 1,
  },
]
