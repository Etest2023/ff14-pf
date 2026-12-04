<script setup>
import { computed } from 'vue';

const { data } = defineProps({
    data: {
        type: String,
        required: true,
    },
});
defineEmits(['setData']);

const areaList = ['国服', '台服'];
const selected = computed(() =>
    areaList.includes(data) ? data : areaList[0]
);
</script>

<template>
    <div class="selector-ct">
        <div class="selector-value">
            {{ selected }}
        </div>
        <div class="selector-list">
            <div
                v-for="item in areaList"
                :key="item"
                class="item"
                :class="{ selected: selected === item }"
                @click="$emit('setData', item)">
                {{ item }}
            </div>
        </div>
    </div>
</template>
<style scoped>
.selector-ct {
    position: relative;
    padding-right: 16px;

    .selector-value {
        display: flex;
        align-items: center;
    }
    .selector-list {
        padding: 4px 0;
        display: none;
        flex-direction: column;
        position: absolute;
        top: 100%;
        left: -8px;
        border-radius: 8px;
        background-color: #fff;
        box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
    }
    &:hover {
        .selector-list {
            display: flex;
        }
    }
    .item {
        padding: 4px 16px 4px 8px;
        display: flex;
        align-items: center;
        cursor: pointer;

        &.selected {
            color: var(--color-text-highlight);
        }
        &:hover {
            background-color: #ddd;
        }
    }
    img {
        width: 40px;
        height: 40px;
    }
}

@media (max-width: 1024px) {
    .selector-ct {
        width: auto;
        padding-right: 0;

        .selector-value {
            display: none;
        }
        .selector-list {
            display: flex;
            flex-direction: row;
            flex-wrap: wrap;
            gap: 8px;
            position: static;
            padding: 0;
            background-color: transparent;
            box-shadow: none;
        }
        .item {
            flex: 0 0 calc((100% - 32px) / 5);
            max-width: calc((100% - 32px) / 5);
            padding: 4px 4px;
            justify-content: center;
            border-radius: 6px;
            background-color: var(--color-background-alt);
            color: var(--color-text);
            border: 1px solid transparent;

            &.selected {
                background-color: var(--color-filter-plain-bg);
                color: var(--color-filter-plain);
                border-color: var(--color-text-highlight);
            }
            &:hover {
                background-color: var(--color-filter-plain-bg);
                color: var(--color-filter-plain);
            }
        }
        img {
            display: none;
        }
    }
}
</style>
