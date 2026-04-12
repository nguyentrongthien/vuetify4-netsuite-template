<script setup>
import {nextTick, onMounted, ref, watch} from 'vue';

const model = defineModel({
    required: true,
});

const props = defineProps({
    readonly: {
        type: Boolean,
        default: false,
    },
    label: {
        type: String,
        default: 'Select a time'
    },
    variant: {
        default: 'outlined'
    },
    density: {
        default: 'compact'
    },
    rules: {
        default: () => [],
        type: Array,
    },
    disabled: {
        type: Boolean,
        default: false,
    }
});

const dialogOpen = ref(false);
const hours = ref(1);
const minutes = ref(0);
const anteMeridiem = ref(true);
const displayValue = ref('01:00 AM');

onMounted(() => {
    parseModel();
})

function onBlur() {
    nextTick(() => {
        hours.value = hours.value < 1 ? 1 : (hours.value > 12 ? 12 : Math.floor(hours.value));
        minutes.value = minutes.value < 0 ? 0 : (minutes.value > 59 ? 59 : Math.floor(minutes.value));
    })
}

function onFocus(e) {
    e.srcElement.select();
}

function save() {
    let tempDate = new Date();
    let outputHour = anteMeridiem.value ? (hours.value === 12 ? 0 : hours.value) : (hours.value === 12 ? 12 : hours.value + 12);
    tempDate['setHours'](outputHour);
    tempDate['setMinutes'](minutes.value);
    tempDate.setTime(tempDate.getTime() - 5*60*60*1000);
    model.value = tempDate;
    dialogOpen.value = false;
}

function parseModel() {
    if (Object.prototype.toString.call(model.value) === '[object Date]') {
        let date = new Date(model.value['toISOString']());
        date.setTime(date.getTime() + 5*60*60*1000); // for some reason, NS 'time of date' field is forwarded 5 hours

        let inputHour = date['getHours']();
        let inputMinute = date['getMinutes']();
        anteMeridiem.value = inputHour < 12 || inputHour > 23;
        hours.value = inputHour > 12 ? inputHour - 12 : (inputHour === 0 ? 12 : inputHour);
        minutes.value = inputMinute;
        onBlur();
        displayValue.value = `${hours.value}`.padStart(2, '0') + ':' + `${minutes.value}`.padStart(2, '0') + ` ${anteMeridiem.value ? 'AM' : 'PM'}`;
    } else displayValue.value = '';
}

watch(model, () => { parseModel(); })
</script>

<template>
    <v-dialog v-model="dialogOpen">
        <template v-slot:activator="{ props: activatorProps }">
            <v-text-field v-bind="activatorProps" color="primary" v-model="displayValue"
                          :label="props.label" :variant="props.variant" :density="props.density" :rules="props.rules"
                          readonly></v-text-field>
        </template>

        <v-card width="200" class="v-container v-container--fluid pa-0" color="background">
            <v-row justify="center" align="center" no-gutters class="py-2">
                <v-col cols="11" class="text-primary">Select a time:</v-col>
                <v-col cols="auto">
                    <input type="number" min="1" max="12" step="1" id="hourInput" class="no-spinners time-input" size="50" v-model="hours" @blur="onBlur" @focus="onFocus">
                </v-col>
                <span class="mx-2" style="font-size: 30px">:</span>
                <v-col cols="auto">
                    <input type="number" min="0" max="59" step="1" id="minuteInput" class="no-spinners time-input" size="50" v-model="minutes" @blur="onBlur" @focus="onFocus">
                </v-col>
                <v-col cols="auto">
                    <span class="ml-3 cursor-pointer" style="font-size: 30px;" :class="{'text-red': anteMeridiem, 'text-primary': !anteMeridiem}" @click="anteMeridiem = !anteMeridiem">
                        {{ anteMeridiem ? 'AM' : 'PM' }}
                    </span>
                </v-col>
                <v-col cols="11">
                    <v-btn color="green" block @click="save">save</v-btn>
                </v-col>
            </v-row>
        </v-card>
    </v-dialog>
</template>

<style scoped>
.no-spinners {
    -moz-appearance: textfield;
}

.no-spinners::-webkit-outer-spin-button,
.no-spinners::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
}

.time-input {
    border: none;
    text-align: center;
    width: 40px;
    font-size: 30px;
}
.time-input:focus {
    border: none;
    outline: none;
}
</style>