import { defineStore } from 'pinia';

const state = {
    open: false,
    title: 'Default title',
    body: 'This is a global modal that will deliver notification on global level.',
    busy: false,
    progress: -1,
    persistent: true,
    isError: false
};

const getters = {

};

const actions = {
    close() {
        this.title = '';
        this.body = '';
        this.busy = false;
        this.open = false;
        this.progress = -1;
        this.persistent = false;
        this.isError = false;
    },
    displayError(title, message) {
        this.title = title;
        this.body = message;
        this.busy = false;
        this.open = true;
        this.progress = -1;
        this.persistent = true;
        this.isError = true;
    },
    displayBusy(title, message, open = true, progress = -1) {
        this.title = title;
        this.body = message;
        this.busy = open;
        this.open = open;
        this.progress = progress;
        this.persistent = true;
        this.isError = false;
    },
    displayInfo(title, message, persistent = false) {
        this.title = title;
        this.body = message;
        this.busy = false;
        this.open = true;
        this.progress = -1;
        this.persistent = persistent;
        this.isError = false;
    },
};

export const useGlobalDialog = defineStore('global-dialog', {
    state: () => state,
    getters,
    actions,
});
