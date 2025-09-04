<template>
    <div class="container">
        <div class="header">
            我的订单
        </div>
        <van-tabs @click-tab="clickTab" v-model:active="active">
            <van-tab title="全部" name="" />
            <van-tab title="待支付" name="1" />
            <van-tab title="待服务" name="2" />
            <van-tab title="已完成" name="3" />
            <van-tab title="已取消" name="4" />
        </van-tabs>
        <van-row @click="goDetail(item)" v-for="item in orderList" :key="item.id">
            <van-col span="5">
                <van-image width="50" height="50" radius="5" :src="getImageUrl(item.serviceImg)" fit="cover"
                    :error-src="getHospitalDefaultImage()" @error="(e) => handleImageError(e, item.serviceImg)"
                    @load="(e) => console.log('图片加载成功:', e)" />
            </van-col>
            <van-col span="14">
                <div class="text1">{{item.service_name}}</div>
                <div class="text2">
                    <div>{{ item.hospital_name }}</div>
                    <div>预约时间：{{ item.starttime }}</div>
                </div>
            </van-col>
            <van-col span="5">
                <div class="text2" 
                :style="{color:colorMap[item.trade_state]}">{{item.trade_state}}</div>
                <counter :second="item.timer" v-if="item.trade_state=='待支付'" />
            </van-col>
        </van-row>
    </div>
</template>
<script setup>
import { ref , getCurrentInstance, onMounted} from 'vue';
import counter from '@/components/counter.vue';
const { proxy } = getCurrentInstance();
const active = ref('');
const orderList = ref([]);
const colorMap = {
    '待支付':'#ffa200',
    '待服务':'#1da6fd',
    '已完成':'#21c521'
}
const getOrderList = async (state) => {
    const {data} =await proxy.$api.orderList({
        state: state
    })
    console.log(data);
    orderList.value = data.data;
    orderList.value.forEach(item => {
        item.timer = item.order_start_time+7200000-Date.now()
    })
}
const clickTab = (item) => {
    active.value = item.name;
    getOrderList(item.name);
}
const goDetail = (item) => {
    proxy.$router.push({
        path: '/detail',
        query: {
            oid: item.out_trade_no
        }
    })
}
const getImageUrl = (url) => {
    if (!url) return getHospitalDefaultImage();
    
    console.log('原始图片URL:', url);
    
    // 如果是问题IP地址，直接使用医院默认图片
    if (url.includes('159.75.169.224')) {
        console.warn('检测到问题服务器，使用医院默认图片:', url);
        return getHospitalDefaultImage();
    }
    
    // 如果是HTTP链接，保持HTTP
    if (url.startsWith('http://')) {
        console.log('保持HTTP链接:', url);
        return url;
    }
    
    // 如果是HTTPS链接，转换为HTTP（针对问题IP）
    if (url.startsWith('https://') && url.includes('159.75.169.224')) {
        console.warn('检测到HTTPS问题服务器，使用医院默认图片:', url);
        return getHospitalDefaultImage();
    }
    
    // 如果是相对路径，添加基础URL
    if (url.startsWith('/')) {
        return `https://v3pz.itndedu.com${url}`;
    }
    
    return url;
}

const getHospitalDefaultImage = () => {
    // 使用医院外观图片作为默认图片
    return '/images/生成医院外观图片.png';  // 医院外观图片
}

const handleImageError = (error, originalUrl) => {
    console.warn('图片加载失败:', originalUrl, error);
    
    // 如果是问题IP地址的图片，记录日志
    if (originalUrl && originalUrl.includes('159.75.169.224')) {
        console.warn('问题服务器图片加载失败，已使用默认图片');
    }
}
onMounted(() => {
    getOrderList();
})
</script>
<style lang="less" scoped>
.container {
    background-color: #f0f0f0;
    height: 100vh;
  }
  .header {
    background-color: #fff;
    line-height: 40px;
    text-align: center;
  }
  .van-row {
    background-color: #fff;
    padding: 10px;
    margin: 5px;
    border-radius: 5px;
    .text1 {
      font-size: 16px;
      line-height: 25px;
      font-weight: bold;
    }
    .text2 {
      font-size: 14px;
      line-height: 20px;
      color: #999999;
    }
  }
  .bottom-text {
    line-height: 50px;
    text-align: center;
    color: #999999;
  }
</style>