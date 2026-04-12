<script setup>
import {useMainStore} from '@/stores/main';
import {computed, ref} from 'vue';
import {useUserStore} from '@/stores/user';
import http from '@/utils/http.mjs';
import {useGlobalDialog} from '@/stores/global-dialog';
import ButtonWithConfirmationPopup from '@/components/shared/ButtonWithConfirmationPopup.vue';

const mainStore = useMainStore();
const userStore = useUserStore();
const globalDialog = useGlobalDialog();

const applyingData = ref(false);

const userRoles = [
    {title: 'Admin (3)', value: 3},
    {title: 'Data Admin (1032)', value: 1032},
    {title: 'Franchisee (1000)', value: 1000},
    {title: 'BDM', value: -1},
]

const impersonation = [
    {title: 'Tim Nguyen', value: 1732844},
    {title: 'Ankith Ravindran', value: 409635},
    {title: 'Fiona Harrison', value: 1552795},
]

async function applyData() {
    applyingData.value = true;
    await mainStore.initModules();
    applyingData.value = false;
}

async function test() {

}
</script>

<template>
    <v-fab icon="mdi-chevron-left" size="small" v-if="userStore.id === 1732844"
           @click="mainStore.dev.sidebar = !mainStore.dev.sidebar"
           style="position: fixed; right: 60px; top: 35px; z-index: 9999;"></v-fab>

    <v-navigation-drawer v-model="mainStore.dev.sidebar" temporary location="right" width="300" class="bg-background">

        <v-list density="compact" nav>
            <v-list-subheader>User</v-list-subheader>
            <v-list-item>
                <v-autocomplete density="compact" color="primary" label="User ID"
                                v-model="userStore.id"
                                :items="impersonation"
                                hide-details class="mt-2"
                                variant="outlined"></v-autocomplete>
            </v-list-item>
            <v-list-item>
                <v-autocomplete density="compact" color="primary" label="User Role"
                                v-model="userStore.role"
                                :items="userRoles"
                                hide-details class="mt-2"
                                variant="outlined"></v-autocomplete>
            </v-list-item>
            <v-divider class="mt-3"></v-divider>

            <v-list-subheader>Sections</v-list-subheader>
            <v-list-item>
                {{ mainStore.mainTab }}
            </v-list-item>
            <v-divider class="mt-3"></v-divider>

            <v-list-subheader>Buttons</v-list-subheader>
            <v-list-item>
                <ButtonWithConfirmationPopup tooltip="Test 1"
                                             message="run test function test()?"
                                             @confirmed="test()">
                    <template v-slot:activator="{ activatorProps }">
                        <v-btn v-bind="activatorProps" block color="primary" size="small" class="text-none">Test User Task</v-btn>
                    </template>
                </ButtonWithConfirmationPopup>
            </v-list-item>

        </v-list>
    </v-navigation-drawer>
</template>

<style scoped>

</style>
