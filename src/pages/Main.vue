<template>
    <router-view></router-view>
    <van-tabbar v-model="active">
        <van-tabbar-item 
        v-for="item in router.options.routes[0].children" 
        :icon="item.meta.icon"
        :key="item.path"
        :url="`#/${item.path}`">
            {{ item.meta.name }}
        </van-tabbar-item>
    </van-tabbar>
</template>
<script setup>
import { ref, onMounted } from 'vue';
import { useRouter , useRoute } from 'vue-router';
const router = useRouter();
const route = useRoute();
const active = ref(0);
const getActive = () => {
    const data = router.options.routes[0]
    console.log(data,'data')
    // 匹配当前路由
    active.value = data.children.findIndex(item => '/' + item.path === route.path);
    console.log(active.value,'active.value')
}
onMounted(() => {
    getActive();
})


</script>
<style scoped >
</style>