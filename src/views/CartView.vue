<script setup lang="ts">
import { useCartStore } from "@/stores/cart";
import { useOrderStore } from "@/stores/order";
import { RouterLink, useRouter } from "vue-router";

const cart = useCartStore();
const order = useOrderStore();
const router = useRouter();

function checkout() {
    if (cart.selectedTotalCount === 0) {
        alert("请先选择要结算的商品");
        return;
    }
    // 把选中的商品复制到订单 store，并从购物车移除
    order.createOrder(cart.selectedItems);
    cart.selectedItems.forEach((item) => cart.removeItem(item.id));
    router.push("/order-confirm");
}
</script>

<template>
    <div class="cart-page">
        <h1>购物车</h1>

        <div v-if="cart.items.length === 0" class="empty">
            <p>购物车是空的，快去选购吧～</p>
            <RouterLink to="/products">去逛逛</RouterLink>
        </div>

        <div v-else class="cart-body">
            <!-- 表头 -->
            <div class="cart-header">
                <label class="checkbox-wrap">
                    <input
                        type="checkbox"
                        :checked="cart.isAllSelected"
                        @change="cart.toggleSelectAll"
                    />
                    <span>全选</span>
                </label>
                <span class="col-info">商品信息</span>
                <span class="col-price">单价</span>
                <span class="col-qty">数量</span>
                <span class="col-sub">小计</span>
                <span class="col-action">操作</span>
            </div>

            <!-- 商品列表 -->
            <ul class="cart-list">
                <li v-for="item in cart.items" :key="item.id" class="cart-item">
                    <input
                        type="checkbox"
                        class="item-check"
                        :checked="item.selected"
                        @change="cart.toggleSelect(item.id)"
                    />

                    <div class="item-info">
                        <div class="item-thumb">
                            <!-- TODO: 商品缩略图 -->
                        </div>
                        <span class="item-name">{{ item.name }}</span>
                    </div>

                    <span class="item-price">¥{{ item.price }}</span>

                    <div class="item-qty">
                        <button
                            @click="
                                cart.updateQuantity(item.id, item.quantity - 1)
                            "
                        >
                            -
                        </button>
                        <span>{{ item.quantity }}</span>
                        <button
                            @click="
                                cart.updateQuantity(item.id, item.quantity + 1)
                            "
                        >
                            +
                        </button>
                    </div>

                    <span class="item-sub"
                        >¥{{ item.price * item.quantity }}</span
                    >

                    <button class="btn-del" @click="cart.removeItem(item.id)">
                        删除
                    </button>
                </li>
            </ul>

            <!-- 结算栏 -->
            <div class="checkout-bar">
                <label class="checkbox-wrap">
                    <input
                        type="checkbox"
                        :checked="cart.isAllSelected"
                        @change="cart.toggleSelectAll"
                    />
                    <span>全选</span>
                </label>

                <div class="checkout-info">
                    已选 <strong>{{ cart.selectedTotalCount }}</strong> 件，
                    合计：<strong class="price"
                        >¥{{ cart.selectedTotalPrice }}</strong
                    >
                </div>

                <button class="btn-pay" @click="checkout">去结算</button>
            </div>
        </div>
    </div>
</template>

<style scoped>
.cart-page {
    padding: 24px;
    max-width: 960px;
    margin: 0 auto;
}

.empty {
    text-align: center;
    padding: 80px 0;
    color: #999;
}

.empty a {
    display: inline-block;
    margin-top: 16px;
    color: #ff6b6b;
    text-decoration: none;
}

/* 表头 */
.cart-header {
    display: grid;
    grid-template-columns: 40px 2fr 100px 120px 100px 80px;
    align-items: center;
    padding: 12px 16px;
    background: #fff;
    border-bottom: 1px solid #eee;
    color: #888;
    font-size: 14px;
}

/* 列表 */
.cart-list {
    list-style: none;
    padding: 0;
    margin: 0;
}

.cart-item {
    display: grid;
    grid-template-columns: 40px 2fr 100px 120px 100px 80px;
    align-items: center;
    padding: 16px;
    background: #fff;
    border-bottom: 1px solid #f0f0f0;
}

.item-info {
    display: flex;
    align-items: center;
    gap: 12px;
}

.item-thumb {
    width: 60px;
    height: 60px;
    background: #f5f5f5;
    border-radius: 6px;
    flex-shrink: 0;
}

.item-name {
    font-size: 14px;
    color: #333;
}

.item-price,
.item-sub {
    font-size: 14px;
    color: #333;
}

.item-sub {
    color: #ff6b6b;
    font-weight: bold;
}

.item-qty {
    display: flex;
    align-items: center;
    gap: 8px;
}

.item-qty button {
    width: 28px;
    height: 28px;
    border: 1px solid #ddd;
    background: #fff;
    border-radius: 4px;
    cursor: pointer;
}

.item-qty span {
    display: inline-block;
    width: 32px;
    text-align: center;
    font-size: 14px;
}

.btn-del {
    background: none;
    border: none;
    color: #999;
    cursor: pointer;
    font-size: 13px;
}

.btn-del:hover {
    color: #ff6b6b;
}

/* 结算栏 */
.checkout-bar {
    margin-top: 16px;
    padding: 16px;
    background: #fff;
    border: 1px solid #eee;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.checkbox-wrap {
    display: flex;
    align-items: center;
    gap: 6px;
    cursor: pointer;
    font-size: 14px;
    color: #555;
}

.checkout-info {
    font-size: 14px;
    color: #555;
}

.checkout-info strong {
    color: #ff6b6b;
}

.checkout-info .price {
    font-size: 20px;
}

.btn-pay {
    padding: 10px 32px;
    background: #ff6b6b;
    color: #fff;
    border: none;
    border-radius: 6px;
    font-size: 16px;
    cursor: pointer;
}

.btn-pay:hover {
    background: #ff5252;
}

.btn-pay:disabled {
    background: #ccc;
    cursor: not-allowed;
}
</style>
