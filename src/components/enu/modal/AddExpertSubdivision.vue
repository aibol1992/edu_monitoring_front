<template>
    <b-modal id="modalSd" :title="$t('userList.subdivisionName')" hide-footer>
        <b-form v-on:submit.prevent="submitForm">
            <b-form-row class="mb-3">

                <b-col sm="auto" md="12">
                    <label for="departmentName">{{ $t('userList.subdivisionNameKz') }}</label>
                    <b-form-input id="departmentName" v-model="subdivisionForm.refName" type="text" required
                        :placeholder="$t('userList.subdivisionNameKz')"></b-form-input>
                </b-col>
                <b-col sm="auto" md="12">
                    <label for="departmentNameRu">{{ $t('userList.subdivisionNameRu') }}</label>
                    <b-form-input id="departmentNameRu" v-model="subdivisionForm.refNameRu" type="text" required
                        :placeholder="$t('userList.subdivisionNameRu')"></b-form-input>
                </b-col>

            </b-form-row>
            <b-button type="submit" variant="primary" class="mr-2">{{ $t('system.submitButtonText') }}</b-button>
            <b-button type="reset" variant="danger">{{ $t('system.cancelButtonText') }}</b-button>
        </b-form>
    </b-modal>
</template>

<script>
import { apiDomain, getHeader } from "@/config/config";
import axios from 'axios';
import Vue from "vue";
import { EventBus } from '@/EventBus.js';

export default {
    name: "AddExpertSubdivision",
    props: ['refreshRecordTable'],
    data() {
        return {
            subdivisionForm: {
                refType: 'subdivision',
                refName: "",
                refNameRu: "",
                refId: 0
            }
        }
    },
    methods: {
        updateRecord(rData) {
            this.subdivisionForm.refType = "subdivision";
            this.subdivisionForm.refId = rData.subdivisionId;
            this.subdivisionForm.refName = rData.subdivisionName;
            this.subdivisionForm.refNameRu = rData.subdivisionNameRu;
            this.$bvModal.show('modalSd');
        },
        submitForm(evt) {
            evt.preventDefault();

            axios.post(apiDomain + '/admin/enu/ref/addref/', this.subdivisionForm, { headers: getHeader() })
                .then(() => {
                    let alertMsg = Vue.i18n.translate('system.successMsg');
                    this.$bvToast.toast(alertMsg, {
                        variant: 'success',
                        title: Vue.i18n.translate('system.successTitle'),
                        autoHideDelay: 5000
                    });
                    this.$bvModal.hide('modalSd')
                    this.departmentForm = {
                        refType: "subdivision",
                        refId: 0,
                        refName: "",
                        refNameRu: ""
                    }
                    this.refreshRecordTable();
                })
                .catch(error => {
                    this.$bvToast.toast(error.message, {
                        variant: 'danger',
                        title: Vue.i18n.translate('system.errorTitle'),
                        autoHideDelay: 5000
                    })
                }
                )
        }
    },
    created() {
        var vm = this;

        EventBus.$on("updateSubdivision", (rData) => vm.updateRecord(rData));
    }


}
</script>
<style scoped></style>