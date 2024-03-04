<template>
    <b-col lg="12">
        <b-col lg="12">
            <h5>
                <span class="bd-content-title py-3">{{ $t('enu.departmentList.title') }}</span>
            </h5>
        </b-col>
        <!-- <b-row>
            <b-col lg="7">
                <b-button size="sm" class="mr-2 btn-clr" v-b-modal.modal>
                    <b-icon icon="plus" scale="1.5"></b-icon>
                    {{ $t('system.newButton') }}
                </b-button>
                <b-button v-if="selectedRows.length == 1" size="sm" @click="updateRecord" class="mr-2 btn-clr">{{
                    $t('system.updateButton') }}</b-button>
                <b-button variant="danger" v-if="selectedRows.length > 0" size="sm" class="mr-2" @click="deleteRecord">{{
                    $t('system.deleteButton') }}</b-button>
                <b-button size="sm" @click="showUploadModal" class="mr-2 btn-clr" v-b-tooltip
                    :title="$t('enu.block.updateList')">
                    <b-icon icon="arrow-clockwise" scale="1"></b-icon>
                </b-button>
            </b-col>
            <b-col lg="5" class="text-right">
                <strong>{{ $t('system.recordCountText') }} :</strong> {{ totalRows }}
            </b-col>
        </b-row> -->

        <b-row class="pt-2">
            <b-col lg="12" class="mt-2 pt-4">
                <b-input-group size="sm" class="mb-3 ml-2">
                    <b-input-group-prepend is-text>
                        <b-icon icon="search"></b-icon>
                    </b-input-group-prepend>
                    <b-form-input v-model="filter" type="search" id="colorInput" size="sm"
                        :placeholder="$t('system.searchText')"></b-form-input>
                </b-input-group>
            </b-col>
        </b-row>


        <b-row>
            <b-col lg="12" class="pt-2">
                <b-table ref="recordTable" striped hover selectable :items="recordProvider" :fields="fields"
                    :busy.sync="isBusy" :current-page="currentPage" :per-page="perPage" :filter="filter"
                    :select-mode="'multi'" selected-variant="danger" @row-selected="onSelected">

                    <!-- block ashatin icon -->
                    <template #head(blockActions)="row">
                        <span class="text-success pl-2 "><b-icon icon="chevron-compact-down"
                                font-scale="1.5"></b-icon></span>
                    </template>
                    <template v-slot:cell(blockActions)="row">
                        <b-button @click="showDocCats(row)" variant="outline-success" size="sm">
                            <b-icon icon="chevron-compact-down" font-scale="1.5"></b-icon>
                        </b-button>
                    </template>ы

                    <!-- blocktin ishindegi document categoyalari  -->
                    <template v-slot:row-details="row">
                        <b-card>
                            <b-row>
                                <b-col lg="12">
                                    <h6>{{ $t('enu.teacherForm.departmentPositionType') }}</h6>
                                </b-col>
                            </b-row>
                            <b-table striped :fields="docCatFields" hover table-variant="success"
                                :items="row.item.positions">
                                <!-- dposition greade -->
                                <template #head(workPosition)="data">
                                    <span class="text-clr">{{ $t(data.label) }}</span>
                                </template>
                                <template v-slot:cell(workPosition)="row">
                                    {{ $i18n.locale() == 'kz' ? row.item.positionName : row.item.positionNameRu }}
                                </template>
                                <template #head(blockName)="data">
                                    <span class="text-clr">{{ $t(data.label) }}</span>
                                </template>
                                <template v-slot:cell(blockName)="row">
                                    {{ $i18n.locale() == 'kz' ? row.item.blockName : row.item.blockNameRu }}
                                </template>
                                <template #head(docActions)="data">
                                    <span class="text-clr">{{ $t(data.label) }}</span>
                                </template>

                                <template v-slot:cell(docActions)="row">
                                    <b-button pill size="sm" id=addSelectBall v-b-tooltip
                                        @click="showConfirmModal(row.item.depPosRelId)" :title="$t('system.updateButton')"
                                        variant="btn btn-success" class="mr-2">
                                        <b-icon icon="pencil-square"></b-icon>
                                    </b-button>
                                </template>

                            </b-table>
                            <b-row>
                                <b-col lg="12" class="text-right py-2">
                                    <b-button size="sm" variant="success" @click="row.toggleDetails">{{
                                        $t('enu.system.closeSubCategory') }}</b-button>
                                </b-col>
                            </b-row>

                        </b-card>
                    </template>
                    <!-- block name -->
                    <template #head(departmentName)="data">
                        <span class="text-clr">{{ $t(data.label) }}</span>
                    </template>
                    <template v-slot:cell(departmentName)="row">
                        {{ $i18n.locale() == 'kz' ? row.item.departmentName : row.item.departmentNameRu }}
                    </template>
                    <template v-slot:cell(departmentId)="{ rowSelected }">
                        <template v-if="rowSelected">
                            <span aria-hidden="true">&check;</span>
                            <span class="sr-only">Selected</span>
                        </template>
                        <template v-else>
                            <span aria-hidden="true">&nbsp;</span>
                            <span class="sr-only">Not selected</span>
                        </template>
                    </template>
                    <template v-slot:table-busy>
                        <div class="text-center text-success my-2">
                            <b-spinner class="align-middle"></b-spinner>
                            <strong>Жүктелуде...</strong>
                        </div>
                    </template>
                </b-table>

                <b-col lg="12">
                    <b-modal ref="changeGradeModal" hide-footer :title="$t('enu.docCatList.chooseBlock')" @hide="hideModal">
                        <b-overlay :show="delOverlay" rounded="sm">

                            <select class="form-control" id="userType" v-model="greadeForm.greadeId">
                                <option value=0>{{ $t('comboChooseText') }}</option>
                                <option v-for="(b, k) in blocks" :key="k" :value="b.blockId">
                                    {{ $i18n.locale() == 'kz' ? b.blockName : b.blockNameRu }}
                                </option>
                            </select>

                            <b-row></b-row>
                            <b-button class="mt-3 " size="sm" variant="outline-success" block @click="udateGreade">{{
                                $t('system.updateButton') }}</b-button>
                            <b-button class="mt-2" size="sm" variant="outline-danger" block @click="hideModal">{{
                                $t('system.cancelButtonText') }}
                            </b-button>
                        </b-overlay>
                    </b-modal>
                </b-col>
                <b-col lg="12">
                    <b-modal ref="confirm-modal" hide-footer :title="$t('system.confirmMsg')" @hide="hideModal">
                        <b-overlay :show="delOverlay" rounded="sm">
                            <div class="d-block text-center">
                                <h4>{{ $t('enu.loading.smartenu') }}</h4>
                            </div>
                            <b-button class="mt-3 " size="sm" variant="outline-success" block @click="udateStructure">{{
                                $t('commissionList.agree') }}</b-button>
                            <b-button class="mt-2" size="sm" variant="outline-danger" block @click="hideUploadModal">{{
                                $t('system.cancelButtonText') }}</b-button>
                        </b-overlay>
                    </b-modal>
                </b-col>
                <b-col lg="12">
                    <b-pagination v-model="currentPage" :total-rows="totalRows" :per-page="perPage" align="fill" size="sm"
                        class="my-0 custom-pagination"></b-pagination>
                </b-col>
            </b-col>

        </b-row>
        <AddDepartment :refreshRecordTable="refreshRecordTable" />
    </b-col>
</template>

<script>
import { apiDomain, getHeader } from "@/config/config";
import AddDepartment from "@/components/enu/modal/AddDepartment";
import { EventBus } from '@/EventBus.js';
import axios from 'axios';
import Vue from 'vue';
export default {
    name: "Structure",
    components: {
        AddDepartment
    },
    data() {
        return {
            docCatFields: [

                {
                    key: 'workPosition',
                    label: 'enu.landing.teacherForm.workPosition',
                },
                {
                    key: 'blockName',
                    label: 'enu.documentCategory.blockListName',
                },
                {
                    key: 'docActions',
                    label: 'enu.teacherDocList.docActions',
                    thStyle: { "width": "170px" }
                }

            ],


            fields: [
                {
                    key: 'blockActions',
                    sortable: false,
                    thClass: 'no-print',
                    tdClass: 'no-print',
                },

                {
                    key: 'departmentName',
                    label: 'userList.departmentName',
                    sortable: false
                }




            ],
            isSmall: false,
            isBusy: false,
            totalRows: 0,
            currentPage: 1,
            perPage: 50,
            filter: "",
            selectedRows: [],
            isCheck: false,
            departmentId: 0,
            expandedCats: [], // ashilgan
            expandedUsers: [],// ashilgan adamdar
            blocks: 0,
            blockId: 0,
            greadeForm: {
                depPosRelId: 0,
                greadeId: 0
            }

        }
    },
    methods: {
        udateStructure() {
            this.hideModal();
            axios.post(apiDomain + '/admin/enu/kpibuisness/uploadStructure', {}, { headers: getHeader() })
            .then(response => {
                let alertMsg = Vue.i18n.translate('system.successMsg');
                if(response.data=='success'){
                    this.$bvToast.toast(alertMsg, {
                        variant:'success',                        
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

        showDocCats(row) {
            row.toggleDetails();
            // detect by userId who was expanded before refreshing 
            if (!row.detailsShowing) {// ashih turgan user degen soz 
                let inserted = false;
                this.expandedUsers.forEach((u) => {
                    if (Number(u.item.departmentId) == Number(row.item.departmentId)) {
                        inserted = true;
                    }
                })
                if (!inserted) this.expandedUsers.push(row);
            } else {
                this.expandedUsers.forEach((u, i) => {
                    if (Number(u.item.departmentId) == Number(row.item.departmentId)) {
                        this.expandedUsers.splice(i, 1)
                    }
                })
            }
        },


        showConfirmModal(depPosRelId) {
            this.greadeForm.depPosRelId = depPosRelId;
            this.$refs['changeGradeModal'].show();
        },
        hideModal() {
            this.$refs['changeGradeModal'].hide();
            this.clearGreadeForm();
        },

        showUploadModal() {
            this.$refs['confirm-modal'].show();
        },
        hideUploadModal() {
            this.$refs['confirm-modal'].hide();
        },

        clearGreadeForm() {
            this.greadeForm = {
                depPosRelId: 0,
                greadeId: 0
            }
        },

        deleteRecord() {
            let warn = confirm(Vue.i18n.translate('system.confirmMsg'));

            if (warn) {
                if (this.selectedRows.length > 0) {
                    let o = new Object();
                    o.selectedRows = this.selectedRows;
                    o.type = 'enu_department';
                    axios.post(apiDomain + '/admin/delivery/deleteref', o, { headers: getHeader() })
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

        udateGreade() {
            axios.post(apiDomain + '/admin/enu/structure/updateGrade', this.greadeForm, { headers: getHeader() })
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
                    this.hideModal();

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

        updateRecord() {
            if (this.selectedRows.length == 1) {
                let id = this.selectedRows[0].departmentId;
                if (id && id > 0) {
                    axios.post(apiDomain + '/admin/enu/ref/getref', { refType: 'department', refId: id }, { headers: getHeader() })
                        .then(response => {
                            let rData = response.data;
                            EventBus.$emit('updateDepartment', rData);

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
            let promise = axios.post(apiDomain + '/admin/enu/structure/departmentlist', ctx, { headers: getHeader() });
            return promise.then((response) => {
                const result = response.data;
                this.isBusy = false;
                this.totalRows = result.recordCount;
                result.items.forEach(su => {
                    this.expandedUsers.forEach(cu => {
                        if (Number(su.departmentId) == cu.item.departmentId) su._showDetails = true;
                    });

                });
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
        },

        getEnuRefs(refType) {
            axios.post(apiDomain + '/admin/enu/ref/getdatalist', { refType: refType }, { headers: getHeader() })
                .then(response => {
                    if (refType == 'block') {
                        this.blocks = response.data;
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
        this.getEnuRefs('block');
    }
}
</script>

<style></style>