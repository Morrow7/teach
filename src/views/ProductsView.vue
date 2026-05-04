<script setup lang="ts">
import { ref, computed } from "vue";
import { useCartStore } from "@/stores/cart";

const cart = useCartStore();

const products = ref([
    {
        id: 1,
        name: "无线键盘",
        price: 99,
        category: "数码",
        image: "https://picsum.photos/seed/keyboard/300/200",
    },
    {
        id: 2,
        name: "无线鼠标",
        price: 59,
        category: "数码",
        image: "https://picsum.photos/seed/mouse/300/200",
    },
    {
        id: 3,
        name: "显示器",
        price: 899,
        category: "数码",
        image: "https://picsum.photos/seed/monitor/300/200",
    },
    {
        id: 4,
        name: "电脑包",
        price: 159,
        category: "配件",
        image: "https://picsum.photos/seed/bag/300/200",
    },
    {
        id: 5,
        name: "台灯",
        price: 79,
        category: "家居",
        image: "https://picsum.photos/seed/lamp/300/200",
    },
]);

const keyword = ref("");

const filteredProducts = computed(() => {
    if (!keyword.value.trim()) return products.value;
    const k = keyword.value.toLowerCase();
    return products.value.filter(
        (p) =>
            p.name.toLowerCase().includes(k) ||
            p.category.toLowerCase().includes(k),
    );
});

function addToCart(product: { id: number; name: string; price: number }) {
    cart.addItem(product);
}
</script>

<template>
    <div class="products-page">
        <div class="filter-bar">
            <input
                v-model="keyword"
                type="text"
                placeholder="搜索商品名称或分类..."
            />
        </div>

        <p v-if="filteredProducts.length === 0" class="no-result">
            没有找到相关商品
        </p>

        <div class="grid">
            <div v-for="item in filteredProducts" :key="item.id" class="card">
                <div class="thumb">
                    <img :src="item.image" :alt="item.name" />
                </div>
                <span class="tag">{{ item.category }}</span>
                <h3 class="name">{{ item.name }}</h3>
                <p class="price">¥{{ item.price }}</p>
                <button class="btn" @click="addToCart(item)">加入购物车</button>
            </div>
        </div>
    </div>
</template>

<style scoped>
.products-page {
    padding: 24px;
}

.filter-bar {
    margin-bottom: 24px;
}

.filter-bar input {
    padding: 8px 12px;
    border: 1px solid #ddd;
    border-radius: 6px;
    width: 260px;
    outline: none;
}

.filter-bar input:focus {
    border-color: #ff6b6b;
}

.no-result {
    text-align: center;
    color: #999;
    padding: 40px 0;
}

.grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
    gap: 20px;
}

.card {
    border: 1px solid #eee;
    border-radius: 8px;
    padding: 16px;
    background: #fff;
    transition: box-shadow 0.2s;
}

.card:hover {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
}

.thumb {
    width: 100%;
    height: 160px;
    background: #f5f5f5;
    border-radius: 6px;
    margin-bottom: 12px;
    overflow: hidden;
}

.thumb img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
}

.tag {
    display: inline-block;
    font-size: 12px;
    color: #666;
    background: #f0f0f0;
    padding: 2px 8px;
    border-radius: 4px;
    margin-bottom: 6px;
}

.name {
    font-size: 15px;
    color: #333;
    margin-bottom: 8px;
}

.price {
    font-size: 18px;
    color: #ff6b6b;
    font-weight: bold;
    margin-bottom: 12px;
}

.btn {
    width: 100%;
    padding: 8px 0;
    border: none;
    background: #ff6b6b;
    color: #fff;
    border-radius: 6px;
    cursor: pointer;
}

.btn:hover {
    background: #ff5252;
}

.pagination {
    margin-top: 32px;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 16px;
}
</style>
