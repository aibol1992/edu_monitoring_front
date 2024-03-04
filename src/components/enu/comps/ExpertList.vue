<template>
    <b-col lg="12">
        <b-col lg="12">
            <h5>
                <span class="bd-content-title">{{ $t('userList.subdivisionName') }}</span>
            </h5>
        </b-col>
        <b-col lg="12" class="mb-3">
            <b-button size="sm" class="mr-2 btn-clr" v-b-modal.modalSd>
                <b-icon icon="plus" scale="1.5"></b-icon>
                {{ $t('system.newButton') }}
            </b-button>           

        </b-col>
        <b-row>
            <b-col lg="8">
                <b-input-group size="sm" class="mb-2">
                    <b-input-group-prepend is-text>
                        <b-icon icon="search"></b-icon>
                    </b-input-group-prepend>
                    <b-form-input v-model="filter" type="search" id="colorInput" size="sm"
                        :placeholder="$t('system.searchText')"></b-form-input>
                </b-input-group>

            </b-col>
            <b-col lg="4" class="text-right">
                <strong>{{ $t('system.recordCountText') }}</strong> {{ totalRows }}
            </b-col>
        </b-row>
        <b-row>
            <b-col lg="12" class="pt-2">
                <b-table ref="recordTable" striped hover selectable :items="recordProvider" :fields="fields"
                    :busy.sync="isBusy" :current-page="currentPage" :per-page="perPage" :filter="filter"
                    :select-mode="'multi'"  @row-selected="onSelected">


                    <template #head(subdivisionName)="data">
                        <span class="text-clr">{{ $t(data.label) }}</span>
                    </template>
                    <template v-slot:cell(subdivisionName)="row">
                        {{ $i18n.locale() == 'kz' ? row.item.subdivisionName : row.item.subdivisionNameRu }}
                    </template>

                   
                    <template #head(docActions)="data">
                        <span class="text-clr">{{ $t(data.label) }}</span>
                    </template>
                    <template v-slot:cell(docActions)="row">
                        <b-row>
                            <!-- <b-button size="sm" @click="updateRecord"
                                class="mr-2 btn-clr">{{
                                    $t('system.updateButton') }}</b-button>
                            <b-button variant="danger"  size="sm" class="mr-2"
                                @click="deleteRecord">{{ $t('system.deleteButton') }}
                            </b-button>                           -->
                                
                            <b-button pill size="sm" v-b-tooltip :title="$t('system.updateButton')" variant="success"
                                class="mr-2 " @click="updateRecord(row.item.subdivisionId)">
                                <b-icon icon="pencil-square" aria-hidden="true"></b-icon>
                            </b-button>

                            <b-button pill variant="danger" size="sm" class="float-left" v-b-tooltip
                                :title="$t('system.deleteButton')"
                                @click="deleteRecord(row.item.subdivisionId)">
                                <b-icon icon="x-circle" aria-hidden="true"></b-icon>
                            </b-button>
                        </b-row>

                    </template>

                    <template v-slot:table-busy>
                        <div class="text-center text-success my-2">
                            <b-spinner class="align-middle"></b-spinner>
                            <strong>Жүктелуде...</strong>
                        </div>
                    </template>
                </b-table>
            </b-col>
            
            <b-col lg="12">
                <b-pagination v-model="currentPage" :total-rows="totalRows" :per-page="perPage" align="fill" size="sm"
                    class="my-0 custom-pagination"></b-pagination>
            </b-col>
        </b-row>
        <AddExpertSubdivision :refreshRecordTable="refreshRecordTable" />
    </b-col>
</template>

<script>
import { apiDomain, getHeader } from "@/config/config";
import AddExpertSubdivision from "@/components/enu/modal/AddExpertSubdivision";
import { EventBus } from '@/EventBus.js';
import axios from 'axios';
import Vue from 'vue';
export default {
    name: "ExpertList",
    components: {
        AddExpertSubdivision
    },
    data() {
        return {
            fields: [

                {
                    key: 'subdivisionName',
                    label: 'enu.departmentList.departmentName',
                },
                {
                    key: 'docActions',
                    label: 'enu.teacherDocList.docActions',
                   
                }
            ],
            isSmall: false,
            isBusy: false,
            totalRows: 0,
            currentPage: 1,
            perPage: 80,
            filter: "",
            selectedRows: [],
            isCheck: false,
        }
    },
    methods: {

        
        deleteRecord(id) {
            let warn = confirm(Vue.i18n.translate('system.confirmMsg'));
            //alert(this.selectedRows)
            if (warn) {               
                if (id > 0) {
                    axios.post(apiDomain + '/admin/delivery/deleteSubdivision', {id}, { headers: getHeader() })
                        .then(() => {
                            this.refreshRecordTable();

                        })
                        .catch(error => {
                            //console.log(error.message)
                            this.$bvToast.toast(error.message, {
                                title: 'қате',
                                autoHideDelay: 5000
                            })
                        })
                }
            }

            

        },

        udateStructure() {
            this.hideModal();
            axios.post(apiDomain + '/admin/enu/kpibuisness/uploadPosAndDepartment', {}, { headers: getHeader() })
                .then(response => {
                    let alertMsg = Vue.i18n.translate('system.successMsg');
                    if (response.data == 'success') {
                        this.$bvToast.toast(alertMsg, {
                            variant: 'success',
                            title: Vue.i18n.translate('system.successTitle'),
                            autoHideDelay: 5000

                        });
                    }
                    this.refreshRecordTable();

                })
                .catch(error => {

                    this.$bvToast.toast(error.message, {
                        title: 'қате',
                        autoHideDelay: 5000
                    })
                })

        },

        onSelected(items) {
            this.selectedRows = items;
        },

        updateRecord(subdivisionId) {            

            if (subdivisionId>0) {
                let id = subdivisionId;
                if (id && id > 0) {
                    axios.post(apiDomain + '/admin/enu/ref/getref', { refType: 'expertSubdivision', refId: id }, { headers: getHeader() })
                        .then(response => {
                            let rData = response.data;
                            EventBus.$emit('updateSubdivision', rData);

                        })
                        .catch(error => {

                            this.$bvToast.toast(error.message, {
                                title: 'қате',
                                autoHideDelay: 5000
                            })
                        })
                }
            }

        },

        deleteDocument() {
            //alert("do something "+this.delTeacherDocRelId);  
            this.delOverlay = true;
            axios.post(apiDomain + '/admin/enu/kpibuisness/deltedoc',
                { 'teacherDocRelId': this.delTeacherDocRelId },
                { headers: getHeader() })
                .then(() => {
                    this.delOverlay = false;
                    this.$refs.recordTable.refresh();
                    this.hideModal();
                })
                .catch(error => {
                    this.delOverlay = false;
                    alert(error.message);
                });

        },

        recordProvider(ctx) {
            //alert("yes");
            this.isBusy = true;
            let promise = axios.post(apiDomain + '/admin/enu/kpi/expertlist', ctx, { headers: getHeader() });
            return promise.then((response) => {
                const result = response.data;
                this.isBusy = false;
                this.totalRows = result.recordCount;
                return (result.items)
            })
                .catch(error => {
                    this.isBusy = false
                    alert(error.message);
                    return [];
                });
        },
        refreshRecordTable() {
            this.$refs.recordTable.refresh();
        }
    }
}
</script>

<style></style>