import request from './request';

// 调用后端 AI 对话接口
export function chatWithAi(message) {
  return request({
    url: '/ai/chat', // 对应你后端的 @PostMapping("/chat")
    method: 'post',
    params: { message }
  });
}

// 调用 AI 路线规划接口
export function createTravelPlan(planData) {
  return request({
    url: '/ai/plan', // 对应你后端的 @PostMapping("/plan")
    method: 'post',
    data: planData
  });
}