import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import type { CartItem } from './cart'

export interface OrderItem extends CartItem {}

export const useOrderStore = defineStore('order', () => {
  // ========== State ==========
  const orderItems = ref<OrderItem[]>([])

  // ========== Getters ==========
  const totalCount = computed(() =>
    orderItems.value.reduce((sum, item) => sum + item.quantity, 0)
  )

  const totalPrice = computed(() =>
    orderItems.value.reduce((sum, item) => sum + item.price * item.quantity, 0)
  )

  // TODO: 运费、优惠券抵扣
  const shippingFee = computed(() => {
    // 简单逻辑：满 200 免运费，否则 10 元
    return totalPrice.value >= 200 ? 0 : 10
  })

  const finalPrice = computed(() => totalPrice.value + shippingFee.value)

  // ========== Actions ==========
  function createOrder(items: OrderItem[]) {
    orderItems.value = items.map((i) => ({ ...i }))
  }

  function clearOrder() {
    orderItems.value = []
  }

  async function pay() {
    // TODO: 调用真实支付接口
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        clearOrder()
        resolve()
      }, 1000)
    })
  }

  return {
    orderItems,
    totalCount,
    totalPrice,
    shippingFee,
    finalPrice,
    createOrder,
    clearOrder,
    pay,
  }
})
