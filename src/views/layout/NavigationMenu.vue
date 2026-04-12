<script setup>
import { useMainStore } from "@/stores/main";

const mainStore = useMainStore();
</script>

<template>
    <v-menu min-width="100" location="bottom start" location-strategy="connected" open-on-hover>
        <template v-slot:activator="{ props: activatorProps }">
            <v-btn size="small"
                   v-bind="activatorProps" icon="mdi-menu">
            </v-btn>
        </template>

        <v-list density="compact" class="pa-0">
            <v-divider></v-divider>
            <v-list-subheader>Navigation Menu</v-list-subheader>

            <v-list-item class="active" v-for="option in mainStore.mainTabOptions"
                         :active="mainStore.mainTab === option.value" :append-icon="option.icon"
                         :key="option.value" @click="mainStore.mainTab = option.value">
                {{ option.title }}
            </v-list-item>

            <v-divider></v-divider>
            <v-list-subheader>Miscellaneous</v-list-subheader>

            <v-list-item class="" append-icon="mdi-bookmark-outline">
                Add Shortcut
            </v-list-item>
        </v-list>
    </v-menu>
</template>

<style scoped>

</style>
