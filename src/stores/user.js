import { defineStore } from 'pinia';
import http from '@/utils/http.mjs';

const state = {
    id: 1732844,
    role: null,
    email: '',

    salesRep: {
        id: -1,
        name: 'Test Account Manager',
    }
};

const getters = {
    isAdmin : state => [3, 1032].includes(state.role),
    isFranchisee : state => state.role === 1000,
    notAdminOrFranchisee : state => ![3, 1000, 1032].includes(state.role),
    isMe : state => state.id === 1732844,
};

const actions = {
    async init() {
        if (!top.location.href.includes("app.netsuite")) {
            this.id = 1732844;
            this.role = 1032;
            return;
        }

        let {role, id, email, salesRep} = await http.get('getCurrentUserDetails');

        this.role = parseInt(`${role}`);
        this.id = parseInt(`${id}`);
        this.email = email || '';
        this.salesRep.id = salesRep.id ? parseInt(salesRep.id) : null;
        this.salesRep.name = salesRep.name || null;
    },
};


export const useUserStore = defineStore('user', {
    state: () => state,
    getters,
    actions,
});
