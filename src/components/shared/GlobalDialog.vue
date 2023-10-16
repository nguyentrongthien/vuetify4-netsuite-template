<script setup>
import { useGlobalDialog } from "@/store/global-dialog";

const globalDialog = useGlobalDialog();
</script>

<template>
    <v-dialog
        v-model="globalDialog.open"
        max-width="500"
        :persistent="globalDialog.persistent"
    >
        <v-card class="bg-background">
            <v-card-title :class="'text-h5' + (globalDialog.isError ? ' red--text' : '')">
                <v-icon v-show="globalDialog.isError" class="mr-2" color="red">mdi-alert-outline</v-icon>
                {{ globalDialog.title }}
            </v-card-title>


            <v-card-text v-show="globalDialog.busy" class="text-center">
                <v-progress-circular
                    :indeterminate="globalDialog.progress < 0 || globalDialog.progress > 100 || globalDialog.progress === null"
                    :model-value="globalDialog.progress"
                    color="primary"
                    size="50"
                >{{ (globalDialog.progress >= 0 && 100 >= globalDialog.progress) ? globalDialog.progress + '%' : '' }}</v-progress-circular>
            </v-card-text>

            <v-card-text :class="globalDialog.busy ? 'text-center' : ''" v-html="globalDialog.body"></v-card-text>

            <v-card-actions>
                <v-spacer></v-spacer>
                <v-btn color="green darken-1" text="" @click="globalDialog.open = false" :disabled="globalDialog.busy">
                    Okay
                </v-btn>
            </v-card-actions>
        </v-card>
    </v-dialog>
</template>

<style scoped>

</style>