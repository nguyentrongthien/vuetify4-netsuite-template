<script setup>
import { useMainStore } from '@/stores/main';
// import MainView from '@/views/main-view/Main.vue';

const mainStore = useMainStore();

const components = {
    // MainView,
};
</script>

<template>
    <v-fade-transition
        v-for="(tab, tabKey) in mainStore.mainTabOptions"
        :key="tabKey"
        leave-absolute
        hide-on-leave
        mode="out-in"
    >
        <component
            v-show="mainStore.mainTab === tab.value"
            :is="components[tab.component]"
        ></component>
    </v-fade-transition>
</template>

<style scoped></style>
