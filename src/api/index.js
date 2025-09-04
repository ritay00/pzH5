import request from '@/utils/request.js'
export default {
    // 登录
    login(data) {
        return request({
            url: '/login',
            method: 'post',
            data
        })
    },
    // 首页数据获取
    getHomeData() {
        return request({
            url: '/Index/index',
            method: 'get'
        })
    },
    // 获取陪护师列表
    getCompanionList() {
        return request({
            url: '/h5/companion',
            method: 'get',
        })
    },
    // 创建订单
    createOrder(data) {
        return request({
            url: '/createOrder',
            method: 'post',
            data
        })
    },
    // 获取订单列表
    // 传入state 1全部 2待支付 3待服务 4已完成 5已取消
    orderList(params) {
        return request({
            url: '/order/list',
            method: 'get',
            params
        })
    },
    // 获取订单详情
    // 传入oid
    orderDetail(params) {
        return request({
            url: '/order/detail',
            method: 'get',
            params
        })
    }
}

