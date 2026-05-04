<script setup lang="ts">
import { useOrderStore } from "@/stores/order";
import { useRouter } from "vue-router";

const order = useOrderStore();
const router = useRouter();

async function handlePay() {
    if (order.orderItems.length === 0) {
        alert("订单已失效，请重新结算");
        router.push("/cart");
        return;
    }
    const ok = confirm(`确认支付 ¥${order.finalPrice} 吗？`);
    if (!ok) return;
    await order.pay();
    alert("支付成功！");
    router.push("/");
}
</script>

<template>
    <div class="order-page">
        <h1>确认订单</h1>

        <div v-if="order.orderItems.length === 0" class="empty">
            <p>没有待结算的商品</p>
            <RouterLink to="/cart">返回购物车</RouterLink>
        </div>

        <div v-else class="order-body">
            <section class="section">
                <h2>收货地址</h2>
                <div class="address-card">
                    <p>susu 18908161234</p>
                    <p>翻斗花园101号</p>
                </div>
            </section>

            <section class="section">
                <h2>商品清单</h2>
                <ul class="item-list">
                    <li
                        v-for="item in order.orderItems"
                        :key="item.id"
                        class="item"
                    >
                        <div class="item-info">
                            <p class="name">{{ item.name }}</p>
                            <p class="meta">
                                单价 ¥{{ item.price }} × {{ item.quantity }}
                            </p>
                        </div>
                        <div class="item-sub">
                            ¥{{ item.price * item.quantity }}
                        </div>
                    </li>
                </ul>
            </section>

            <section class="section">
                <h2>优惠券</h2>
                <p class="placeholder">暂无可用优惠券</p>
            </section>

            <section class="section">
                <h2>价格明细</h2>
                <div class="bill">
                    <div class="row">
                        <span>商品总价</span>
                        <span>¥{{ order.totalPrice }}</span>
                    </div>
                    <div class="row">
                        <span>运费</span>
                        <span>{{
                            order.shippingFee === 0
                                ? "免运费"
                                : "¥" + order.shippingFee
                        }}</span>
                    </div>
                    <div class="row total">
                        <span>实付款</span>
                        <span>¥{{ order.finalPrice }}</span>
                    </div>
                </div>
            </section>

            <div class="submit-bar">
                <span class="final">
                    实付：<strong>¥{{ order.finalPrice }}</strong>
                </span>
                <button class="btn-submit" @click="handlePay">立即支付</button>
            </div>
        </div>
    </div>
</template>

<style scoped>
.order-page {
    padding: 24px;
    max-width: 720px;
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
    color: deepskyblue;
    text-decoration: none;
}

.section {
    background: #fff;
    border-radius: 8px;
    padding: 20px;
    margin-bottom: 16px;
    border: 1px solid #eee;
}

.section h2 {
    font-size: 16px;
    margin-bottom: 16px;
    color: #333;
}

.address-card {
    padding: 16px;
    background: #f8f9fa;
    border-radius: 6px;
    font-size: 14px;
    color: #555;
    line-height: 1.8;
}

.item-list {
    list-style: none;
    padding: 0;
    margin: 0;
}

.item {
    display: flex;
    align-items: center;
    gap: 16px;
    padding: 12px 0;
    border-bottom: 1px solid #f5f5f5;
}

.item:last-child {
    border-bottom: none;
}

.item-thumb {
    width: 60px;
    height: 60px;
    background: #f5f5f5;
    border-radius: 6px;
    flex-shrink: 0;
}

.item-info {
    flex: 1;
}

.name {
    font-size: 14px;
    color: #333;
    margin-bottom: 4px;
}

.meta {
    font-size: 13px;
    color: #999;
}

.item-sub {
    font-size: 14px;
    color: deepskyblue;
    font-weight: bold;
}

.placeholder {
    font-size: 14px;
    color: #999;
}

.bill .row {
    display: flex;
    justify-content: space-between;
    padding: 8px 0;
    font-size: 14px;
    color: #555;
}

.bill .row.total {
    border-top: 1px solid #eee;
    margin-top: 8px;
    padding-top: 16px;
    font-size: 16px;
    font-weight: bold;
    color: #333;
}

.bill .row.total span:last-child {
    color: deepskyblue;
    font-size: 20px;
}

.submit-bar {
    position: sticky;
    bottom: 0;
    background: #fff;
    border-top: 1px solid #eee;
    padding: 16px 24px;
    margin: 0 -24px -24px;
    display: flex;
    justify-content: flex-end;
    align-items: center;
    gap: 20px;
}

.final {
    font-size: 14px;
    color: #555;
}

.final strong {
    color: deepskyblue;
    font-size: 22px;
}

.btn-submit {
    padding: 12px 40px;
    background: deepskyblue;
    color: #fff;
    border: none;
    border-radius: 6px;
    font-size: 16px;
    cursor: pointer;
}

.btn-submit:hover {
    background: deepskyblue;
}
</style>
