<template>
    <b-row>
        <b-col lg="12">
            <b-col lg="12">
                <h5>
                    <span class="bd-content-title">{{ $t('enu.document.documents') }}</span>
                </h5>
            </b-col>
            <b-col lg="12" class="mb-3">
                <b-row>
                    <b-col lg="6">
                        <b-button size="sm" class="mr-2 btn-clr" v-b-modal.documentModal>
                            <b-icon icon="plus" scale="1.5"></b-icon>
                            {{ $t('system.newButton') }}
                        </b-button>
                        <b-button  v-if="selectedRows.length == 1" size="sm" @click="updateRecord"
                            class="mr-2 btn-clr">{{ $t('system.updateButton') }}</b-button>
                        <b-button variant="danger" v-if="selectedRows.length > 0" size="sm" class="mr-2"
                            @click="deleteRecord">{{ $t('system.deleteButton') }}</b-button>
                    </b-col>

                    <b-col lg-3>
                        <b-input-group size="sm" class="mb-2">
                            <b-input-group-prepend is-text>
                                <b-icon icon="search"></b-icon>
                            </b-input-group-prepend>
                            <b-form-input v-model="filter" type="search" id="colorInput" size="sm"
                                :placeholder="$t('system.searchText')"></b-form-input>
                        </b-input-group>
                    </b-col>
                    <b-col lg="1.5">
                        <strong>{{ $t('system.recordCountText') }}:</strong> {{ totalRows }}
                    </b-col>
                </b-row>
                <b-row>
                    <b-col lg-1>
                        <select v-model="documentForm.blockId" id="blockId" class="form-control" size="sm"
                            @change="refreshRecordTable()">
                            <option value="0">{{ $t('enu.docCatList.chooseBlock') }}</option>
                            <option v-for="(b, k) in blocks" :key="k" :value="b.blockId">
                                {{ $i18n.locale() == 'kz' ? b.blockName : b.blockNameRu }}
                            </option>
                        </select>
                    </b-col>
                    <b-col lg-1>

                        <select v-model="documentForm.docCatId" id="docCatId" class="form-control" size="sm"
                            @change="refreshRecordTable()">
                            <option value="0">{{ $t('enu.docList.chooseDocCat') }}</option>
                            <option v-for="(dc, k) in docCats.filter(d => d.blockId == documentForm.blockId)" :key="k"
                                :value="dc.docCatId">
                                {{ $i18n.locale() == 'kz' ? dc.docCatName : dc.docCatNameRu }}
                            </option>
                        </select>
                    </b-col>
                </b-row>
            </b-col>

            <b-row>
                <b-col lg="12">
                    <b-table ref="recordTable" striped hover selectable :items="recordProvider" :fields="fields"
                        :busy.sync="isBusy" :current-page="currentPage" :per-page="perPage" :filter="filter"
                        :select-mode="'multi'" selected-variant="danger" @row-selected="onSelected">

                        <template #head(blockName)="data">
                            <span class="text-clr">{{ $t(data.label) }}</span>
                        </template>
                        <template v-slot:cell(blockName)="row">
                            {{ $i18n.locale() == 'kz' ? row.item.blockName : row.item.blockNameRu }}
                        </template>
                        <template #head(docCatName)="data">
                            <span class="text-clr">{{ $t(data.label) }}</span>
                        </template>
                        <template v-slot:cell(docCatName)="row">
                            {{ $i18n.locale() == 'kz' ? row.item.docCatName : row.item.docCatNameRu }}
                        </template>
                        <template #head(docName)="data">
                            <span class="text-clr">{{ $t(data.label) }}</span>
                        </template>
                        <template v-slot:cell(docName)="row">
                            {{ $i18n.locale() == 'kz' ? row.item.docName : row.item.docNameRu }}
                        </template>
                        <template #head(maxPoint)="data">
                            <span class="text-danger">{{ $t(data.label) }}</span>
                        </template>
                        <template #head(formula)="data">
                            <span class="text-clr">{{ $t(data.label) }}</span>
                        </template>
                        <template v-slot:cell(formula)="row">
                            {{ $i18n.locale() == 'kz' ? row.item.formula : row.item.formulaRu }}
                        </template>
                        <template #head(agreeDoc)="data">
                            <span class="text-clr">{{ $t(data.label) }}</span>
                        </template>
                        <template v-slot:cell(agreeDoc)="row">
                            {{ $i18n.locale() == 'kz' ? row.item.docUrl : row.item.docUrlRu }}
                            <!-- {{$i18n.locale()=='kz' ? row.item.docFiles || row.item.docUrl : row.item.docFilesRu || row.item.docUrlRu }} -->
                        </template>
                        <template #head(subdivision)="data">
                            <span class="text-clr">{{ $t(data.label) }}</span>
                        </template>
                        <template v-slot:cell(subdivision)="row">
                            {{ $i18n.locale() == 'kz' ? row.item.subdivisionName : row.item.subdivisionNameRu }}
                        </template>
                        <template #head(docwarning)="data">
                            <span class="text-clr">{{ $t(data.label) }}</span>
                        </template>
                        <template v-slot:cell(docwarning)="row">
                            {{ $i18n.locale() == 'kz' ? row.item.docWarning : row.item.docWarningRu }}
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
                            <div class="text-center text-primary my-2">
                                <b-spinner class="align-middle"></b-spinner>
                                <strong>Жүктелуде...</strong>
                            </div>
                        </template>
                    </b-table>
                </b-col>
                <transition name="fade">
                    <div id="pagetop" class="fixed right-0 bottom-0" v-show="scY > 200" @click="toTop"
                        style="position: fixed; bottom: 20px; right: 20px;">
                        <b-button pill variant="warning">
                            <b-icon icon="arrow-up-square" font-scale="2"></b-icon>
                        </b-button>
                    </div>
                </transition>
                <b-col lg="12">
                    <b-pagination v-model="currentPage" :total-rows="totalRows" :per-page="perPage" align="fill" size="sm"
                        class="my-0 custom-pagination"></b-pagination>
                </b-col>
            </b-row>
            <AddDocument :refreshRecordTable="refreshRecordTable" />
        </b-col>
    </b-row>
</template>

<script>
import { apiDomain, getHeader, logoutMain } from "@/config/config";
import AddDocument from "@/components/enu/modal/AddDocument";
import { EventBus } from '@/EventBus.js';
import axios from 'axios';
import Vue from 'vue';
export default {
    name: "DocumentList",
    components: {
        AddDocument
    },
    data() {
        return {

            fields: [
                {
                    key: 'docId',
                    label: 'ID'
                },
                {
                    key: 'blockName',
                    label: 'enu.documentCategory.blockListName',
                    variant: 'info'
                },
                {
                    key: 'docCatName',
                    label: 'enu.docCatList.docCatName'
                },
                {
                    key: 'docName',
                    label: 'enu.docList.docName',
                    variant: 'info'
                },
                // {
                //     key: 'maxPoint',

                //     label: 'enu.blockForm.maxPoint',
                //     variant: 'danger'
                // },

                // {
                //     key: 'formula',
                //     label: 'enu.addDoc.formulaType',
                //     variant: 'info'

                // },
                // {
                //     key: 'agreeDoc',
                //     label: 'enu.addDoc.agreeDoc',
                //     variant: 'info'

                // },
                {
                    key: 'subdivision',
                    label: 'enu.addDoc.subdivision',
                    variant: 'info'

                },
                {
                    key: 'docwarning',
                    label: 'enu.addDoc.docwarning',
                    variant: 'info'

                }


            ],
            isSmall: false,
            isBusy: false,
            totalRows: 0,
            currentPage: 1,
            perPage: 20,
            filter: "",
            selectedRows: [],
            formula: [],
            blocks: [],
            docCats: [],
            documentForm: {
                blockId: 0,
                docCatId: 0
            },
            scTimer: 0,
            scY: 0,
        }
    },
    methods: {
        handleScroll: function () {
            if (this.scTimer) return;
            this.scTimer = setTimeout(() => {
                this.scY = window.scrollY;
                clearTimeout(this.scTimer);
                this.scTimer = 0;
            }, 100);
        },
        toTop: function () {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        },

        topFunction() {
            document.body.scrollTop = 0;
            document.documentElement.scrollTop = 0;
        },
        deleteRecord() {
            let warn = confirm(Vue.i18n.translate('system.confirmMsg'));
            if (warn) {
                if (this.selectedRows.length > 0) {
                    let o = new Object();
                    let delIndexes = [];
                    this.selectedRows.forEach(r => {
                        delIndexes.push(r.docId);
                    })
                    o.indexes = delIndexes;
                    o.name = 'enu_document';
                    o.unique = 'doc_id';

                    axios.post(apiDomain + '/admin/enu/ref/deleterecords', o, { headers: getHeader() })
                        .then(() => {
                            this.refreshRecordTable();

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
        onSelected(items) {
            this.selectedRows = items;
        },

        updateRecord() {
            if (this.selectedRows.length == 1) {
                let id = this.selectedRows[0].docId;
                if (id && id > 0) {
                    axios.post(apiDomain + '/admin/enu/ref/getref', { refType: 'document', refId: id }, { headers: getHeader() })
                        .then(response => {
                            let rData = response.data;
                            EventBus.$emit('updateDocument', rData);
                        })
                        .catch(error => {
                            this.isBusy = false
                            if (error.message == "Request failed with status code 401") {
                                this.$bvToast.toast(Vue.i18n.translate('system.inTime') + "!!!", {
                                    title: Vue.i18n.translate('system.errorTitle'),
                                    toaster: 'b-toaster-top-center',
                                    autoHideDelay: 5000,
                                    variant: "danger",
                                })
                                setTimeout(logoutMain, 3000);
                            } else {
                                this.$bvToast.toast(error.message, {
                                    title: Vue.i18n.translate('system.errorTitle'),
                                    toaster: 'b-toaster-top-center',
                                    autoHideDelay: 5000,
                                    variant: "danger",
                                })
                            }
                            return [];
                        });
                }
            }

        },

        recordProvider(ctx) {
            this.isBusy = true;
            ctx.blockId = this.documentForm.blockId;
            ctx.docCatId = this.documentForm.docCatId;

            let promise = axios.post(apiDomain + '/admin/enu/kpi/doclist', ctx, { headers: getHeader() });
            return promise.then((response) => {
                const result = response.data;
                this.isBusy = false;
                this.totalRows = result.recordCount;
                return (result.items)
            }).catch(error => {
                this.isBusy = false
                if (error.message == "Request failed with status code 401") {
                    this.$bvToast.toast(Vue.i18n.translate('system.inTime') + "!!!", {
                        title: Vue.i18n.translate('system.errorTitle'),
                        toaster: 'b-toaster-top-center',
                        autoHideDelay: 5000,
                        variant: "danger",
                    })
                    setTimeout(logoutMain, 3000);
                } else {
                    this.$bvToast.toast(error.message, {
                        title: Vue.i18n.translate('system.errorTitle'),
                        toaster: 'b-toaster-top-center',
                        autoHideDelay: 5000,
                        variant: "danger",
                    })
                }
                return [];
            });
        },
        refreshRecordTable() {
            this.$refs.recordTable.refresh();
        },
        getRefs(refType) {
            axios.post(apiDomain + '/admin/enu/ref/getdatalist', { refType: refType }, { headers: getHeader() })
                .then(response => {
                    if (refType == 'block') {
                        this.blocks = response.data;
                    }
                    if (refType == 'docCatForAdmin') {
                        this.docCats = response.data;
                    }

                })
                .catch(error => {
                    this.isLoad = false
                    if (error.message == "Request failed with status code 401") {
                        this.$bvToast.toast(Vue.i18n.translate('system.inTime') + "!!!", {
                            title: Vue.i18n.translate('system.errorTitle'),
                            toaster: 'b-toaster-top-center',
                            autoHideDelay: 5000,
                            variant: "danger",
                        })
                        setTimeout(logoutMain, 3000);
                    } else {
                        this.$bvToast.toast(error.message, {
                            title: Vue.i18n.translate('system.errorTitle'),
                            toaster: 'b-toaster-top-center',
                            autoHideDelay: 5000,
                            variant: "danger",
                        })
                    }
                    return [];
                });
        },

    },
    mounted() {
        var vm = this;
        EventBus.$on("refreshDocList", () => vm.refreshRecordTable());
        this.getRefs('block');
        this.getRefs('docCatForAdmin');
        window.addEventListener('scroll', this.handleScroll);

    }

}
</script>
<style scoped>
body {
    font-family: Arial, Helvetica, sans-serif;
    font-size: 20px;
}
</style>