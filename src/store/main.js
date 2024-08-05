import { defineStore } from 'pinia';
import { VARS } from '@/utils/utils.mjs';

const state = {
    pageTitle: VARS.pageTitle,
};

const getters = {

};

const actions = {
    init() {

    }
};

export const useMainStore = defineStore('main', {
    state: () => state,
    getters,
    actions,
});
