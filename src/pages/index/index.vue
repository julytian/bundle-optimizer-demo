<template>
  <view class="h-full">index</view>
  <button @click="onGo">跳转分包</button>
</template>

<script lang="ts" setup>
function onGo() {
  uni.navigateTo({
    url: '/pagesSub/bundle-optimizer/bundle-optimizer',
  })
}
</script>

<style lang="scss"></style>
