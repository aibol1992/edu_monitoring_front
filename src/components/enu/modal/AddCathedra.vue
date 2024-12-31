<template>
    <b-modal id="modal-cath" :title="$t('userList.cathedraName')" hide-footer v-bind:style="{ 'top': '0', 'left': '0' }">
        <b-form v-on:submit.prevent="submitForm">
            <b-form-row class="mb-3">

                <b-col sm="auto" md="12">
                    <label for="cathedraName">{{ $t('userList.cathedraName1') }}</label>
                    <b-form-input id="cathedraName" v-model="cathedraForm.refName" type="text" required
                        :placeholder="$t('userList.cathedraName1')"></b-form-input>
                </b-col>
                <b-col sm="auto" md="12">
                    <label for="cathedraNameRu">{{ $t('userList.cathedraNameRu1') }}</label>
                    <b-form-input id="cathedraNameRu" v-model="cathedraForm.refNameRu" type="text" required
                        :placeholder="$t('userList.cathedraNameRu1')"></b-form-input>
                </b-col>
                
                <b-col sm="auto" md="12">
                <label for="userType">{{ $t('userList.userFormTypeText') }}</label>
                <select class="form-control" id="userType" v-model="cathedraForm.departmentId">
                  <option value=0>{{ $t('comboChooseText') }}</option>

                  <option v-for="(d, k) in departments" :key="k" :value="d.departmentId">
                    {{ $i18n.locale() == 'kz' ? d.departmentName : d.departmentNameRu }}
                  </option>
                </select>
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
    name: "AddCathedra",
    props: ['refreshRecordTable'],
    data() {
        return {
            cathedraForm: {
                refType: 'cathedra',
                refName: "",
                refNameRu: "",
                parentId:0,
                refId: 0,
                departmentId:0
            },
            departments:[]
        }
    },
    methods: {
        updateRecord(rData) {
            this.cathedraForm.refType = "cathedra";
            this.cathedraForm.refId = rData.cathedraId;
            this.cathedraForm.refName = rData.cathedraName;
            this.cathedraForm.refNameRu = rData.cathedraNameRu;
            this.cathedraForm.departmentId = rData.departmentId;
            this.$bvModal.show('modal-cath');
        },
        submitForm(evt) {
            evt.preventDefault();

            axios.post(apiDomain + '/admin/enu/ref/addrefcath/', this.cathedraForm, { headers: getHeader() })
                .then(() => {
                    let alertMsg = Vue.i18n.translate('system.successMsg');
                    this.$bvToast.toast(alertMsg, {
                        variant: 'success',
                        title: Vue.i18n.translate('system.successTitle'),
                        autoHideDelay: 5000
                    });
                    this.$bvModal.hide('modal-cath')
                    this.cathedraForm = {
                        refType: "cathedra",
                        refId: 0,
                        refName: "",
                        refNameRu: "",
                        departmentId:0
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
        },
        getRefs(refType) {
            axios.get(apiDomain + '/admin/delivery/refs/' + refType, { headers: getHeader() })
                .then(response => {
                    
                    if (refType == 15) {
                        this.departments = response.data;
                    }
                    
                })
                .catch(error => {
                    this.$bvToast.toast(error.message, {
                        title: 'қате',
                        autoHideDelay: 5000
                    })
                }
                )
        },
    },
    created() {
        var vm = this;
        EventBus.$on("updateCathedra", (rData) => vm.updateRecord(rData));
        this.getRefs(15);
    }


}
</script>
<style scoped></style>