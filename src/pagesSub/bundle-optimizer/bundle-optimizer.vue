<template>
  <view class="bundle-optimizer">bundle-optimizer</view>
  <UniEchart :option="option"></UniEchart>
</template>

<script lang="ts" setup>
import UniEchart from '../components/uni-echart/index.vue'

const option = {
  xAxis: {
    type: 'category',
    data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  },
  yAxis: {
    type: 'value',
  },
  series: [
    {
      data: [150, 230, 224, 218, 135, 147, 260],
      type: 'line',
    },
  ],
}
</script>

<style lang="scss"></style>
