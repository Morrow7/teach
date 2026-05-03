<script setup lang="ts">
import { RouterLink } from "vue-router";
import { useCartStore } from "@/stores/cart";

const cart = useCartStore();
</script>

<template>
    <header class="app-header">
        <div class="logo">
            <RouterLink to="/">🛍️ 我的商城</RouterLink>
        </div>

        <nav class="nav-links">
            <RouterLink to="/products">商品</RouterLink>
            <RouterLink to="/cart">
                购物车
                <span v-if="cart.totalCount > 0" class="badge">{{
                    cart.totalCount
                }}</span>
            </RouterLink>
        </nav>
    </header>
</template>

<style scoped>
.app-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 24px;
    height: 64px;
    background: #fff;
    border-bottom: 1px solid #eee;
    position: sticky;
    top: 0;
    z-index: 100;
}

.logo a {
    font-size: 20px;
    font-weight: bold;
    color: #333;
    text-decoration: none;
}

.nav-links {
    display: flex;
    gap: 24px;
}

.nav-links a {
    text-decoration: none;
    color: #555;
    font-size: 15px;
    position: relative;
}

.nav-links a.router-link-active {
    color: #ff6b6b;
    font-weight: 600;
}

.badge {
    display: inline-block;
    background: #ff6b6b;
    color: #fff;
    font-size: 12px;
    padding: 0 6px;
    border-radius: 10px;
    margin-left: 4px;
}
</style>
