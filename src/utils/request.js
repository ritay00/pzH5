import axios from "axios";
import router from '@/router';

const request = axios.create({
  baseURL: '/v3pz',
  timeout: 10000,
  headers: {
    "terminal": 'h5'
  }
});

// 添加请求拦截器
request.interceptors.request.use(function (config) {
    // 在发送请求之前做些什么
    console.log('发送请求:', config.url, config.method);
    
    // 添加token
    const token = localStorage.getItem('h5_token');
    // 白名单
    const whiteUrl = ['/login'];
    // 白名单不需要token
    if(token && !whiteUrl.includes(config.url)) {
      config.headers['h-token'] = token;
    }
    return config;
  }, function (error) {
    // 对请求错误做些什么
    console.error('请求拦截器错误:', error);
    return Promise.reject(error);
  });

// 添加响应拦截器
request.interceptors.response.use(function (response) {
    // 2xx 范围内的状态码都会触发该函数。
    // 对响应数据做点什么
    console.log('响应拦截器收到响应:', response.data);
    
    // 接口错误
    if(response.data.code === -1) {
      // 对于业务错误，应该抛出异常，让调用方处理
      return Promise.reject(new Error(response.data.msg || response.data.message));
    }
    // 登录过期
    if(response.data.code === -2){
      localStorage.removeItem('h5_token')
      localStorage.removeItem('h5_userInfo')
      router.push('/login')
    }
    return response;
  }, function (error) {
    // 超出 2xx 范围的状态码都会触发该函数。
    // 对响应错误做点什么
    console.error('响应拦截器错误:', error);
    
    if (error.response) {
      // 服务器返回了错误状态码
      return Promise.reject(new Error(`请求失败: ${error.response.status}`));
    } else if (error.request) {
      // 请求已发出但没有收到响应
      return Promise.reject(new Error('网络连接失败，请检查网络'));
    } else {
      // 其他错误
      return Promise.reject(error);
    }
  });

export default request;