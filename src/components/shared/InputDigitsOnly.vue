<script setup>
import {defineModel, computed} from "vue";
const model = defineModel({
    required: true,
});

const internalModel = computed({
    get() {
        return model.value;
    },
    set(val) {
        model.value = val.replace(/\D/gi, '');
    }
})

const props = defineProps({
    readonly: {
        type: Boolean,
        default: false,
    },
    label: {
        type: String,
    },
    prefix: {
        type: String,
    },
    rules: {
        type: Array,
    },
    variant: {
        type: String,
    },
    color: {
        type: String,
    },
    density: {
        type: String,
    },
    disabled: {
        type: Boolean,
        default: false,
    },
    phoneNumber: {
        type: String,
        default: '',
    }
})

function dialPhoneNumber() {
    window.top['NLDial'](props.phoneNumber);
}
</script>

<template>
    <v-text-field v-bind="props" v-model="internalModel">
        <template v-slot:append v-if="!!phoneNumber">
            <v-tooltip :text="`Call number ${phoneNumber}`" location="top">
                <template v-slot:activator="{ props: tooltipActivator }">
                    <a @click="dialPhoneNumber()" style="pointer-events: auto; cursor: pointer" v-bind="tooltipActivator">
                        <v-icon :disabled="false" color="primary">mdi-phone</v-icon>
                    </a>
                </template>
            </v-tooltip>
        </template>
    </v-text-field>
</template>

<style scoped>

</style>