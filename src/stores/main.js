import { defineStore } from 'pinia';
import { getWindowContext, VARS } from '@/utils/utils.mjs';
import { useUserStore } from '@/stores/user';

const state = {
    pageTitle: VARS.pageTitle,

    appBar: {
        extended: false,
        show: true
    },
    leftDrawer: {
        open: false,
        width: '300'
    },
    rightDrawer: {
        open: false,
        width: '300'
    },
    mainTab: 'MAIN',
    mainTabOptions: {
        MAIN: {
            icon: 'mdi-list-box-outline',
            title: 'Master View',
            value: 'MAIN',
            component: 'MainView'
        },
    },

    dev: {
        sidebar: false
    }
};

const getters = {};

const actions = {
    async init() {
        await Promise.allSettled([
            _readUrlParams(this),
            useUserStore().init(),
        ]);

        await this.initModules();

        top.document.title = VARS.pageTitle;
    },
    async initModules() {}
};

async function _readUrlParams(ctx) {
    let currentUrl = getWindowContext().location.href;
    let [, queryString] = currentUrl.split('?');

    const params = new Proxy(new URLSearchParams(`?${queryString}`), {
        get: (searchParams, prop) => searchParams.get(prop)
    });
}

export const useMainStore = defineStore('main', {
    state: () => state,
    getters,
    actions
});
