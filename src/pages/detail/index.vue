<template>
    <div class="container">
        <div class="header">
            <van-nav-bar title="订单详情" left-arrow @click-left="goBack" />
        </div>
        <statusBar :item="stateMap[detailData.trade_state]" />
        <div class="tips">
            <div class="dzf" v-if="detailData.trade_state === '待支付'">
                <div class="text1">订单待支付</div>
                <div class="text2">请在
                    <counter :second="second * 1000" />
                    <span>内完成支付</span>
                </div>
                <van-button type="success" class="submit" @click="showQrcode = true">立即支付(0.5元)</van-button>
                <!-- 支付二维码 -->
                <van-dialog v-model:show="showQrcode" :show-confirm-button="false" title="微信支付" class="qrcode-dialog">
                    <van-icon name="cross" class="close-icon" @click="closeQrcode" />
                    <van-image :src="codeImg" height="150" width="150" />
                    <div class="text3">请使用微信扫一扫支付</div>
                </van-dialog>
            </div>
            <div class="dfw" v-if="detailData.trade_state === '待服务'">
                <div class="text1">正在为您安排服务专员......</div>
                <div class="text2">
                    请保持手机畅通，稍后将有服务专员与您联系
                </div>
            </div>
            <div class="ywc" v-if="detailData.trade_state === '已完成'">
                <div class="text1">服务已完成</div>
                <div class="text2">
                    感谢您的支持，如有售后问题请联系客服
                </div>
            </div>
            <div class="yqx" v-if="detailData.trade_state === '已取消'">
                <div class="text1">订单已取消</div>
                <div class="text2">
                    期待下次为您服务，如需帮助可咨询客服
                </div>
            </div>
        </div>
        <van-cell-group class="make-info">
            <div class="header-text">预约详情</div>
            <van-cell v-for="(item, key) in makeInfo" :key="key" :title="item" :value="formatData(key)" />
        </van-cell-group>
        <van-cell-group class="make-info">
            <div class="header-text">订单详情</div>
            <van-cell v-for="(item, key) in orderInfo" :key="key" :title="item" :value="formatData(key)" />
        </van-cell-group>
    </div>

</template>
<script setup>
import { ref , getCurrentInstance, onMounted, computed} from 'vue';
import statusBar from '@/components/statusBar.vue';
import { useRoute } from 'vue-router';
import counter from '@/components/counter.vue';
import qrcode from 'qrcode';
const { proxy } = getCurrentInstance();
const route = useRoute();
const goBack = () => {
    proxy.$router.go(-1);
}
const stateMap = {
    '待支付':10,
    '待服务':20,
    '已完成':30,
    '已取消':40
}
// 预约详情
const makeInfo ={
    service_name:'预约服务',
    hospital_name:'就诊医院',
    starttime:'期望就诊时间',
    'client.name':'就诊人',
    'client.mobile':'就诊人电话',
    receiveAddress:'接送地址',
    demand:'其他需求'
}
// 订单详情
const orderInfo = {
    tel:"就诊人电话",
    order_start_time:"下单时间",
    price:'应付金额',
    out_trade_no:"订单编号"
};
// 订单数据处理
const formatData = (key) => {
  if (key.indexOf(".") === -1) {
    if (key === "order_start_time") {
      return detailData.value[key] ? formatTimestamp(detailData.value[key]) : '';
    }
    return detailData.value[key] || '';
  }
  let arr = key.split(".").reduce((o, p) => {
    return (o || {})[p];
  }, detailData.value);
  return arr || '';
}
function formatTimestamp(timestamp) {
  const date = new Date(timestamp);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0"); // 月份是从0开始的，所以需要+1
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}
const detailData = ref({});
const showQrcode = ref(false);
const codeImg = ref('');
const closeQrcode = () => {
    showQrcode.value = false;
}


// 获取订单详情
const getOrderDetail = async () => {
    const {data} = await proxy.$api.orderDetail({
        oid: route.query.oid
    })
    detailData.value = data.data;
    qrcode.toDataURL(data.data.code_url).then((url)=>{
        console.log(url,'url')
        codeImg.value=url
        showQrcode.value=true
    })
    console.log(data);
}
// 计算支付截止时间（秒）
const second = computed(() => {
    return detailData.value.order_start_time? (detailData.value.order_start_time + 2 * 60 * 60 * 1000 - new Date().getTime()) / 1000 : 0;
})

onMounted(() => {
    getOrderDetail();
})
</script>
<style lang="less" scoped>
.container{
    height: 100vh;
    background-color: #f5f5f5;
    .make-info{
        margin-top: 20px;
    }
    .header-text{
        padding-top: 10px;
        font-size: 18px;
        font-weight: bold;
        color: #000;
        margin-left: 15px;
    }
    .text1{
            font-size: 20px;
            font-weight: bold;
            color: #000;
        }
        .text2{
            font-size: 14px;
            color: #666;
        }
    .dzf {
        margin-left: 30px;
        margin-top: 20px;
        .submit{
            left: 50%;
            transform: translateX(-50%);
            width: 80%;
            margin-top: 10px;
        }
        .qrcode-dialog{
            .close-icon{
                position: absolute;
                top: 10px;
                right: 10px;
            }
            .van-image{
                margin-top: 10px;
                margin-bottom: 20px;
                left: 50%;
                transform: translateX(-50%);
            }
            .text3{
                text-align: center;
                margin-bottom: 40px;
            }
        }
    }
    .dfw{
        margin-left: 30px;
        margin-top: 20px;
    }
    .ywc{
        margin-left: 30px;
        margin-top: 20px;
    }
    .yqx{
        margin-left: 30px;
        margin-top: 20px;
    }
}
</style>