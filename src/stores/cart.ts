import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

export interface CartItem {
  id: number
  name: string
  price: number
  quantity: number
  selected: boolean
}

export const useCartStore = defineStore('cart', () => {
  // ========== State ==========
  const items = ref<CartItem[]>([])

  // ========== Getters ==========
  const totalCount = computed(() =>
    items.value.reduce((sum, item) => sum + item.quantity, 0)
  )

  const totalPrice = computed(() =>
    items.value.reduce((sum, item) => sum + item.price * item.quantity, 0)
  )

  const selectedItems = computed(() =>
    items.value.filter((item) => item.selected)
  )

  const selectedTotalCount = computed(() =>
    selectedItems.value.reduce((sum, item) => sum + item.quantity, 0)
  )

  const selectedTotalPrice = computed(() =>
    selectedItems.value.reduce((sum, item) => sum + item.price * item.quantity, 0)
  )

  const isAllSelected = computed(() => {
    if (items.value.length === 0) return false
    return items.value.every((item) => item.selected)
  })

  // ========== Actions ==========
  function addItem(product: { id: number; name: string; price: number }) {
    // TODO: 加入购物车（若已存在则数量 +1）
    const existing = items.value.find((i) => i.id === product.id)
    if (existing) {
      existing.quantity++
    } else {
      items.value.push({ ...product, quantity: 1, selected: true })
    }
  }

  function removeItem(id: number) {
    // TODO: 删除商品
    items.value = items.value.filter((i) => i.id !== id)
  }

  function updateQuantity(id: number, quantity: number) {
    // TODO: 修改数量（注意 quantity <= 0 时删除）
    const item = items.value.find((i) => i.id === id)
    if (!item) return
    if (quantity <= 0) {
      removeItem(id)
    } else {
      item.quantity = quantity
    }
  }

  function toggleSelect(id: number) {
    const item = items.value.find((i) => i.id === id)
    if (item) item.selected = !item.selected
  }

  function toggleSelectAll() {
    const all = isAllSelected.value
    items.value.forEach((item) => (item.selected = !all))
  }

  function clearCart() {
    items.value = []
  }

  return {
    items,
    totalCount,
    totalPrice,
    selectedItems,
    selectedTotalCount,
    selectedTotalPrice,
    isAllSelected,
    addItem,
    removeItem,
    updateQuantity,
    toggleSelect,
    toggleSelectAll,
    clearCart,
  }
})
