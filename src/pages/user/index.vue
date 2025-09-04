<template>  
    <div class="user-container">
        <div class="header">
            <van-image width="100" height="100" :src="userInfo.avatar" />
            <div class="name">{{ userInfo.name }}</div>
        </div>
        <div class="order">
            <div class="top">
                <div class="top-left">
                    我的订单
                </div>
                <div class="top-right">
                    全部
                </div>
            </div>
            <div class="bottom">
                <div class="item">
                    <van-image @click="goOrder(1)" width="40" height="40" src="/public/images/od_10.png" />
                    <div class="item-text">
                        待支付
                    </div>
                </div>
                <div class="item">
                    <van-image @click="goOrder(2)" width="40" height="40" src="/public/images/od_20.png" />
                    <div class="item-text">
                        待服务
                    </div>
                </div>
                <div class="item">
                    <van-image @click="goOrder(3)" width="40" height="40" src="/public/images/od_30.png" />
                    <div class="item-text">
                        已完成
                    </div>
                </div>
                <div class="item">
                    <van-image @click="goOrder(4)" width="40" height="40" src="/public/images/od_40.png" />
                    <div class="item-text">
                        已取消
                    </div>
                </div>
            </div>
        </div>
        <div class="foot">
            <div class="foot1">
                <div class="text1">
                    <van-image width="20" height="20" src="/public/images/ic_clients.png" />
                    <div class="text1-text">服务对象管理</div>
                </div>
                <div class="text2">
                    <van-icon name="arrow" />
                </div>
            </div>
            <div class="foot2">
                <div class="text1">
                    <van-image width="20" height="20" src="/public/images/ic_share.png" />
                    <div class="text1-text">分享转发</div>
                </div>
                <div class="text2">
                    <van-icon name="arrow" />
                </div>
            </div>
        </div>
        <van-button type="danger" class="logout" @click="handleLogout">退出登录</van-button>
        <van-dialog
            v-model:show="showLogoutDialog"
            title="提示"
            show-cancel-button
            @cancel="showLogoutDialog = false"
            @confirm="logout">
            <div style="text-align: center;">确定要退出登录吗？</div>
        </van-dialog>
    </div>
</template>
<script setup>
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
const router = useRouter()

const userInfo = computed(() => {
    return JSON.parse(localStorage.getItem('h5_userInfo') || '{}')
})

const goOrder = (type) => {
    router.push(`/order?type=${type}`)
}

const showLogoutDialog = ref(false);

const handleLogout = () => {
    console.log('退出登录按钮被点击');
    showLogoutDialog.value = true;
}

const logout = () => {
    console.log('执行退出登录');
    localStorage.removeItem('h5_token')
    localStorage.removeItem('h5_userInfo')
    showLogoutDialog.value = false
    router.push('/login')
}

</script>
<style lang="less" scoped>
.user-container {
    background-color: #f0f0f0;
    height: 100vh;
    .header {
        margin: 8px;
        background-color: #fff;
        border-radius: 10px;
        display: flex;
        flex-direction: column;
        align-items: center;
        padding: 20px;
        .name {
            font-size: 16px;
            font-weight: bold;
        }
    }
    .order {
        background-color: #fff;
        padding: 10px;
        margin: 8px;
        border-radius: 10px;
        .top {
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        .bottom {
            margin-top: 10px;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
    }
    .foot {
        background-color: #fff;
        padding: 10px;
        margin: 8px;
        border-radius: 10px;
        .foot1 {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 10px;
        }
        .foot2 {
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        .text1 {
                display: flex;
                align-items: center;
                .text1-text {
                    font-size: 16px;
                    margin-left: 5px;
                }
            }
    }
    .logout {
        margin-top: 20px;
        left: 50%;
        transform: translateX(-50%);
        width: 90%;
    }

}
</style>