<script setup>
import {onMounted, watch} from "vue";
import GlobalDialog from "@/components/shared/GlobalDialog.vue";
import MainView from "@/views/Main.vue";
import { useMainStore } from "@/stores/main";
import DevSideBar from '@/views/dev/components/DevSideBar.vue';
import NavigationMenu from '@/views/layout/NavigationMenu.vue';
import {VARS} from '@/utils/utils.mjs';

const mainStore = useMainStore();

onMounted(() => {
    mainStore.init();
})

watch(() => mainStore.mainTab, (val) => {
    mainStore.pageTitle = mainStore.mainTabOptions[val].title;
})
</script>

<template>
    <v-app>
        <DevSideBar />

        <v-app-bar color="primary" density="compact" v-if="mainStore.appBar.show">

            <NavigationMenu />
            <span class="mr-4 ml-1">{{ mainStore.pageTitle }}</span>

            <v-divider vertical></v-divider>

            <div class="d-flex justify-start flex-grow-1" id="appBarLeftSlot"></div>

            <v-btn v-if="false" icon="mdi-menu" variant="plain"
                   @click="() => {mainStore.rightDrawer.open = !mainStore.rightDrawer.open;}"></v-btn>

            <div class="d-flex justify-end flex-grow-1" id="appBarRightSlot"></div>
        </v-app-bar>

        <v-navigation-drawer v-model="mainStore.leftDrawer.open" permanent persistent id="leftDrawerContainer" location="left" color="background"
                             :width="mainStore.leftDrawer.width">
            <div id="leftDrawerContents"></div>
        </v-navigation-drawer>

        <v-navigation-drawer v-model="mainStore.rightDrawer.open" permanent persistent id="rightDrawerContainer" location="right" color="background"
                             :width="mainStore.rightDrawer.width">
            <div id="rightDrawerContents"></div>
        </v-navigation-drawer>

        <v-main class="fill-height bg-background">
            <MainView />
        </v-main>
    </v-app>

    <GlobalDialog />
</template>

<style lang="scss">
.layout-panels .v-expansion-panel-text__wrapper {
    padding: 0;
}

.v-list-item {
    min-height: 40px !important;
}
.v-list-item-title {
    font-size: .85rem !important;
    font-weight: 500;
}
.cell-text-size-11px {
    font-size: 11px !important;
}
.v-data-table__th {
    font-size: 0.775rem !important;
}

.v-table.v-table--fixed-header>.v-table__wrapper>table>thead>tr>th {
    background: rgb(var(--v-theme-background)) !important;
}
.v-table.v-table--fixed-header>.v-table__wrapper>table>thead>tr {
    box-shadow: 0 3px 10px #00000038;
}

// Scrollbar
*::-webkit-scrollbar {
    background: transparent;
    width: 8px;
    border: 1px solid #a5b4a5;
    border-radius: 10px;
}

*::-webkit-scrollbar:hover {
    background: linear-gradient(0deg, #b8c7b7 5%, #cfe0ce 50%, #b9c9b9 95%);
    /*background: linear-gradient(90deg, black, #3c3c3c);*/
    width: 8px;
}

*::-webkit-scrollbar-thumb {
    border-radius: 5px;
    background: radial-gradient(#095c7b 5%, #ffffff00 40%);
}

*::-webkit-scrollbar-thumb:hover {
    background: radial-gradient(white 5%, #095c7b 80%);
    border: 1px solid #c4c4c4;
}

*::-webkit-scrollbar-thumb:active {
    background-color: #484e51;
}

*::-webkit-scrollbar-corner {
    background-color: #181a1b;
}



// AG Grid
.ag-grid-search-input-rounded-border {
    border: 1px solid;
    border-radius: 5px;
}
.ag-left-pinned-col {
    box-shadow: #095c7b42 0 0 7px inset;
    //border-right: 2px solid #00314469 !important;
}
.ag-right-pinned-col {
    background-color: #095c7b;
    //box-shadow: #095c7b42 0 0 7px inset;
    //border-left: 2px solid #00314469 !important;
}

.ag-custom-filter {
    padding: 8px 8px 0;
}

.ag-custom-filter > * {
    margin-bottom: 8px;
    display: inline-block;
}

.ag-custom-filter > input[type="text"] {
    font-size: .9em;
    width: calc(100%);
    padding: 3px;
    border-radius: 5px;
    border: 1px solid var(--ag-accent-color);
    box-sizing: border-box;
}
.ag-custom-filter > input[type="text"]:focus {
    border-color: var(--ag-accent-color);
    outline: none;
}

.ag-custom-filter > div:first-child {
    font-weight: bold;
}

.ag-custom-filter-scroll-container {
    width: 100%;
}

.ag-custom-filter-scroll-container > * {
    display: block;
    margin: 5px;
}
</style>
