import axios from 'axios';

const request = axios.create({
  // 后端接口的基础路径
  baseURL: 'http://localhost:8080', 
  timeout: 10000, // 10秒超时
});

// 请求拦截器：可以在这里统一加 Token
request.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers['authorization'] = token; // 对接后端 LoginInterceptor
  }
  return config;
}, error => {
  return Promise.reject(error);
});

// 响应拦截器：统一处理后端返回的 Result 对象
request.interceptors.response.use(response => {
  const res = response.data;
  if (res.success) {
    return res.data; // 直接返回 Result 中的 data 部分
  } else {
    // 可以在这里做全局错误提示
    alert(res.errorMsg || '系统错误');
    return Promise.reject(new Error(res.errorMsg || 'Error'));
  }
}, error => {
  return Promise.reject(error);
});

export default request;