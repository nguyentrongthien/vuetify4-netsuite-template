<script setup>
import {ref, defineModel, computed, watch, defineEmits} from "vue";
const model = defineModel({
    required: true,
});
const emit = defineEmits(['dateChanged']);
const props = defineProps({
    readonly: {
        type: Boolean,
        default: false,
    },
    title: {
        type: String,
        default: 'Select a date'
    },
    disabled: {
        type: Boolean,
        default: false,
    },
    multiple: {
        default: false,
    }
})
const dialogOpen = ref(false);
const selectedDate = ref([]);

const dateFormat = new Intl.DateTimeFormat('en-AU', {
    dateStyle: 'long',
    timeZone: 'Australia/Sydney',
});

function update() {
    dialogOpen.value = false;

    model.value = selectedDate.value.map(date => new Date(date));

    emit('dateChanged', selectedDate.value);
}

function clearInput() {
    model.value = '';
    selectedDate.value = null;
}

watch(dialogOpen, (val) => {
    if (val) selectedDate.value = model.value || null;
})

const displayDate = computed(() => {
    if (Array.isArray(model.value) && model.value.length > 1)
        return `${dateFormat.format(model.value[0])} - ${dateFormat.format(model.value[model.value.length - 1])}`;

    if (Array.isArray(model.value) && model.value.length === 1)
        return `${dateFormat.format(model.value[0])}`;

    if (model.value) return dateFormat.format(model.value);

    return '';
})
</script>

<template>
    <v-menu width="unset" v-model="dialogOpen" :close-on-content-click="false" eager>
        <template v-slot:activator="{ props: activatorProps }">
            <slot name="activator" :activatorProps="props.disabled ? null : activatorProps" :displayDate="displayDate" :readonly="props.readonly" :clearInput="clearInput"></slot>
        </template>

        <template v-slot:default="{ isActive }">
            <v-date-picker v-model="selectedDate" class="bg-background" color="primary" :hide-title="!title"
                           :title="title" :multiple="multiple" show-adjacent-months>
                <template v-slot:actions>
                    <v-btn @click="dialogOpen = false">cancel</v-btn>
                    <v-btn variant="elevated" color="green" @click="update">apply change</v-btn>
                </template>
            </v-date-picker>
        </template>
    </v-menu>
</template>

<style scoped>

</style>