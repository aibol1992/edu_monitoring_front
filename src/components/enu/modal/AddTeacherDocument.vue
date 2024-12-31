<template>
    <b-modal id="modal" :title="$t('system.newRecord')" hide-footer size="huge" @show="onModalShow">

        <b-overlay :show="overlayShow" rounded="sm">
            <b-form v-on:submit.prevent="submitForm">
                <b-form-row class="mb-3">

                    <b-col sm="auto" md="12">
                        <b-row>
                            <!-- <b-col lg="12">
                                <b-alert variant="primary" show v-if="$i18n.locale() == 'kz'">
                                    <span style="color: rgb(0, 102, 204);"><strong>Құрметті қолданушылар!</strong>
                                    </span><br>
                                    <span style="color: rgb(0, 102, 204);">KPI карта автоматты түрде анықталатындықтан,
                                        өзіңіздің қызметіңізге немеме ғылыми дәржеңізге карта сай келмесе техникалық
                                        қолдауға жүгініңіз!</span>
                                </b-alert>
                                <b-alert variant="primary" show v-if="$i18n.locale() == 'ru'">
                                    <span style="color: rgb(0, 102, 204);"><strong>Уважаемые пользователи!</strong>
                                    </span><br>
                                    <span style="color: rgb(0, 102, 204);">Так как карта KPI определяется автоматически,
                                        если карта не подходит под вашу деятельность или ученую степень, обратитесь в
                                        техподдержку!</span>
                                </b-alert>
                            </b-col> -->
                            <b-col lg="6">
                                <label for="blockId">{{ $t('enu.docCatList.chooseBlock') }}</label>
                                <select @change="docChange('block')" class="form-control-sm w-100" id="blockId"
                                    v-model="teacherForm.docDetails.blockId">

                                    <option value=0>{{ $t('comboChooseText') }}</option>
                                    <option v-for="(b, k) in blocks" :key="k" :value="b.blockId">
                                        {{ $i18n.locale() == 'kz' ? b.blockName : b.blockNameRu }}
                                    </option>
                                </select>
                            </b-col>
                            <b-col lg="6">
                                <label for="docCatId">{{ $t('enu.docList.chooseDocCat') }}</label>
                                <select @change="docChange('docCat')" v-model="teacherForm.docDetails.docCatId"
                                    id='docCatId' class="form-control-sm w-100">
                                    <option value=0>{{ $t('comboChooseText') }}</option>
                                    <option
                                        v-for="(dc, k) in docCats.filter(d => d.blockId == teacherForm.docDetails.blockId)"
                                        :key="k" :value="dc.docCatId">
                                        {{ $i18n.locale() == 'kz' ? dc.docCatName : dc.docCatNameRu }}
                                    </option>
                                </select>
                            </b-col>

                            <b-col lg="12">
                                <label id="docId">{{ $t('enu.docForm.docNamesel') }}</label>

                                <list-select v-if="lang == 'kz'"
                                    :list="docs.filter(d => d.docCatId == teacherForm.docDetails.docCatId)"
                                    :selected-item="selectedDoc" :placeholder="$t('enu.docForm.docName')"
                                    option-value="docId" option-text="docName" @select="selectDocument">
                                </list-select>

                                <list-select v-if="lang == 'ru'"
                                    :list="docs.filter(d => d.docCatId == teacherForm.docDetails.docCatId)"
                                    :selected-item="selectedDoc" :placeholder="$t('enu.docForm.docNameRu')"
                                    option-value="docId" option-text="docNameRu" @select="selectDocument">
                                </list-select>

                            </b-col>

                            <b-col lg="12" class="pt-3">
                                <b-alert variant="warning" show v-if="selectedDoc.docId > 0">
                                    <span> {{ $t('enu.teacherForm.docwarning') + ':' }}
                                        <strong>{{ $i18n.locale() == 'kz' ? selectedDoc.docWarning :
                                            selectedDoc.docWarningRu
                                        }} </strong>
                                    </span><br>
                                </b-alert>
                            </b-col>

                            <!-- <b-col sm="auto" md="12">
                                <label for="docDetail">{{ $t('enu.teacherDocForm.descriptionCategory') }}</label>
                                <b-form-textarea id="docDetail" v-model="teacherForm.docDetails.categoryDescription"
                                    :placeholder="$t('enu.teacherDocForm.descriptionCategory')"></b-form-textarea>
                            </b-col> -->


                            <b-col lg="12" class="pt-1">
                                <b-alert variant="warning" show v-if="formulaValue != null">
                                    <span> {{ $t('enu.teacherForm.yourAddedValue') + ':' }}
                                        <strong>{{ formulaValue }} </strong>
                                    </span><br>
                                </b-alert>
                            </b-col>

                            <b-col lg="12">
                                <b-row>
                                  
                                    <b-col lg="6" v-for="(p, pi) in parameters" :key="pi">
                                        <label class="w-100">{{ p.name.replace("{", "").replace("}", "") }}   <strong>Max:{{ selectedDoc.maxBall }}</strong></label>    
                                       
                                        <input required type="number" step="0.01" min="0.00" :max=selectedDoc.maxBall class="form-control" v-model=p.value>
                                            

                                    </b-col>

                                    <b-col lg="12" class="pt-3">
                                        <b-alert variant="primary" show v-if="selectedDoc.docId > 0">
                                            <span> {{ $t('enu.teacherForm.successDoc') + ':' }}
                                                <strong>{{ $i18n.locale() == 'kz' ? selectedDoc.docUrl :
                                                    selectedDoc.docUrlRu }}
                                                </strong>
                                            </span><br>
                                        </b-alert>

                                    </b-col>

                                    <b-col sm="auto" md="12">
                                        <label for="docDetail">{{ $t('enu.teacherDocForm.shortDescription') }}</label>
                                        <b-form-textarea id="docDetail" v-model="teacherForm.description"
                                            :placeholder="$t('enu.teacherDocForm.shortDescription')"></b-form-textarea>
                                    </b-col>

                                    <b-col lg="6" class="pt-4">
                                        <label for="docfile">{{ $t('enu.teacherDocForm.warning') }}</label>
                                        <b-form-file class="mt-2" size="sm" slot="file-name"
                                            v-model="teacherForm.docDetails.docFile"
                                            :state="Boolean(teacherForm.docDetails.docFile)"
                                            :placeholder="$t('enu.teacherDocForm.chooseFile')"
                                            :drop-placeholder="$t('enu.teacherDocForm.dropHere')">

                                            <template slot="file-name" slot-scope="{ names }">
                                                <b-badge variant="secondary">{{ names[0] }}</b-badge>
                                                <b-badge v-if="names.length > 1" variant="secondary" class="ml-1">
                                                    + {{ names.length - 1 }} файл
                                                </b-badge>
                                            </template>

                                        </b-form-file>

                                    </b-col>


                                    <b-col lg="12" class="pt-3">
                                        <b-alert variant="primary" show v-if="docCountInformation != null">
                                            {{ $t('enu.teacherForm.docCountInformationMsg') }}<br>
                                            <hr>
                                            <span> {{ $t('enu.teacherForm.allowedUploadSizeMsg') + ':' }}
                                                <strong>{{ docCountInformation.permittedCount }}</strong></span><br>
                                            <span> {{ $t('enu.teacherForm.uploadedSizeMsg') + ':' }}
                                                <strong>{{ docCountInformation.dbCount }}</strong></span><br>

                                        </b-alert>
                                    </b-col>
                                </b-row>
                            </b-col>

                        </b-row>
                    </b-col>
                </b-form-row>
                <!-- v-if="docCountInformation!=null && docCountInformation.permittedCount>docCountInformation.dbCount"  -->
                <b-button type="submit" variant="primary" class="mr-2">{{ $t('system.submitButtonText') }}</b-button>
                <b-button v-if="teacherForm.docDetails.blockId > 0" @click="reset" variant="danger">{{ $t('system.clear')
                }}</b-button>

            </b-form>
        </b-overlay>
    </b-modal>
    
</template>

<script>
import { apiDomain, getHeader, getMultipartHeader, logoutMain } from "@/config/config";
import axios from 'axios';
import Vue from "vue";
import { EventBus } from '@/EventBus.js';
import { ListSelect } from 'vue-search-select';
export default {
    name: "DecanList",

    props: ['refreshRecordTable'],
    components: {
        ListSelect
    },
    data() {
        return {
            teacherForm: {
                relId: 0,
                description: "",
                descriptionRu: "",
                docDetails: {
                    blockId: 0,
                    docCatId: 0,
                    docId: 0,
                    teamCount: 1,
                    maxBall: 0,
                    formula: "",
                    formulaRu: "",
                    docUrl: "",
                    docUrlRu: "",
                    docFiles: "",
                    docFilesRu: "",
                    docFile: [],
                    docWarning: "",
                    docWarningRu: "",
                    teacherDocRelId: 0,
                    categoryDescription: ""
                }

            },
            update: 0,
            blocks: [],
            docCats: [],
            docs: [],
            docCountInformation: null,
            overlayShow: false,
            selectedDoc: {},
            formulaValue: "",
            parameters: [],

        }

    },

    methods: {

        getTwoOfDoc(docName) {
            try {
                let mainArr = docName;
                return mainArr;
            }
            catch (err) {
                alert(err.Message)
                return "nodocs";
            }
        },

        eventVar(eventType) {
            this.update = eventType;
            this.$bvModal.show('modal');
            this.reset();
        },

        onModalShow(rData) {
            this.$bvModal.show('modal')
            this.update = 1;
            this.teacherForm.docDetails.teacherDocRelId = rData.teacherDocRelId;
            this.teacherForm.docDetails.blockId = rData.blockId;
            this.teacherForm.docDetails.docCatId = rData.docCatId;
            this.teacherForm.docDetails.categoryDescription = rData.categoryDescription;
            this.formulaValue = rData.formulaValue;
            this.teacherForm.description = rData.description;
            this.selectedDoc = this.docs.filter(d => d.docId == rData.docId)[0];
            this.teacherForm.docDetails.docFile = [];
            if (rData.docType == 3) {
                if (Vue.i18n.locale() == 'kz') {
                    this.getParametersOfFormula(rData.formula);
                }
                else {
                    this.getParametersOfFormula(rData.formulaRu);
                }
            }

        },

        reset() {
            this.teacherForm = {
                relId: 0,
                description: "",
                descriptionRu: "",
                docDetails: {
                    blockId: 0,
                    docCatId: 0,
                    docId: 0,
                    teamCount: 1,
                    maxBall: 0,
                    formula: "",
                    formulaRu: "",
                    docUrl: "",
                    docUrlRu: "",
                    docFiles: "",
                    docFilesRu: "",
                    docFile: [],
                    docWarning: "",
                    docWarningRu: "",
                    teacherDocRelId: 0,
                    categoryDescription: ""
                }

            },
                this.selectedDoc = {},
                this.parameters = []


        },

        selectDocument(selectedItem) {

            let selectDocs = this.getTwoOfDoc(selectedItem.docId);
            if (selectDocs != "nodocs") {
                axios.post(apiDomain + '/admin/enu/kpibuisness/checkdocument', { "selectDocs": selectDocs, "eventType": this.update }, { headers: getHeader() })
                    .then(res => {
                        if (res.data == "no") {
                            this.selectedDoc = selectedItem;
                            if (selectedItem.docType == 3) {
                                if (Vue.i18n.locale() == 'kz') {
                                    this.getParametersOfFormula(selectedItem.formula);
                                }
                                else {
                                    this.getParametersOfFormula(selectedItem.formulaRu);
                                }
                            }
                            else {
                                this.parameters = [];
                            }
                            this.selectedDoc.formula = selectedItem.formula;
                            this.selectedDoc.formulaRu = selectedItem.formulaRu;
                            this.selectedDoc.docType = selectedItem.docType;
                        }
                        if (res.data == "yes") {
                            this.$bvToast.toast(Vue.i18n.translate('enu.teacherDocForm.fileRepeatError'),
                                {
                                    variant: 'danger',
                                    position: 'center',
                                    title: Vue.i18n.translate('system.errorTitle'),
                                    autoHideDelay: 4000
                                })
                            return;
                        }

                    })
                    .catch(err => {
                        alert("server error " + JSON.stringify(err));
                    })
            }
            else {
                alert("something went wrong");
            }

        },

        getParametersOfFormula(formula) {
            this.parameters = [];
            let pattern = /\{(.*?)\}/g
            let matches = formula.matchAll(pattern);
            let arr = Array.from(matches, m => m[0]);
            arr.forEach(element =>
                this.parameters.push({ name: element, value: 0 })
            );

            this.parameters.forEach(param =>
                formula = formula.replace(param.name, param.value)
            );

        },

        getDocCountInformation(docCatId) {
            if (docCatId > 0) {
                axios.post(apiDomain + '/admin/enu/kpibuisness/getdocumentcountformation', { docCatId: docCatId },
                    { headers: getHeader() })
                    .then(response => {
                        this.docCountInformation = response.data;
                    })
                    .catch(() => {
                        alert("System error");
                    }
                    )
            }

        },

        docChange(type) {
            if (type == 'block') {
                if (parseInt(this.teacherForm.docDetails.blockId) == 0) {
                    this.teacherForm.docDetails.docCatId = 0;
                    this.selectedDoc = {

                    };
                }
            }
            if (type == 'docCat') {

                if (parseInt(this.teacherForm.docDetails.docCatId) == 0) {
                    this.selectedDoc = {};
                }
                else {
                    this.getDocCountInformation(parseInt(this.teacherForm.docDetails.docCatId));
                    this.selectedDoc = {};
                }
            }
        },

        submitForm(evt) {
            evt.preventDefault();
            if (!this.selectedDoc.docId || parseInt(this.selectedDoc.docId) == 0) {
                this.$bvToast.toast(Vue.i18n.translate('enu.teacherDocForm.fillAllError'), {
                    variant: 'danger',
                    title: Vue.i18n.translate('system.errorTitle'),
                    autoHideDelay: 5000
                })
                return;
            }
            this.teacherForm.docDetails.docId = this.selectedDoc.docId;
            if (parseInt(this.teacherForm.docDetails.blockId) == 0
                || parseInt(this.teacherForm.docDetails.docCatId) == 0
                || parseInt(this.teacherForm.docDetails.docId) == 0
            ) {
                this.$bvToast.toast(Vue.i18n.translate('enu.teacherDocForm.fillAllError'), {
                    variant: 'danger',
                    title: Vue.i18n.translate('system.errorTitle'),
                    autoHideDelay: 5000
                })
                return;
            }

            var formData = new FormData();

            if (this.teacherForm.docDetails.docFile.name) {

                let checker = this.teacherForm.docDetails.docFile.name.split(".");

                if (checker.length != 2) {
                    this.$bvToast.toast(Vue.i18n.translate('wrongFile'), {
                        toaster: 'b-toaster-top-center',
                        variant: 'danger',
                        title: Vue.i18n.translate('system.errorTitle'),
                        autoHideDelay: 5000,

                    })
                    return;
                }
            }

            this.teacherForm.docDetails.docType = this.selectedDoc.docType;
            if (this.selectedDoc.docType == 3) {
                if (Vue.i18n.locale() == 'kz')
                    this.teacherForm.docDetails.formula = this.selectedDoc.formula;
                if (Vue.i18n.locale() == 'ru')
                    this.teacherForm.docDetails.formula = this.selectedDoc.formulaRu;

                this.parameters.forEach(parameter => {
                    this.teacherForm.docDetails.formula = this.teacherForm.docDetails.formula.replace(parameter.name, parameter.value);

                });
            }

            formData.append("docFile", this.teacherForm.docDetails.docFile);
            formData.append("docDetails", JSON.stringify(this.teacherForm));
            this.overlayShow = true;
            let endPointUrl = this.teacherForm.docDetails.docFile.name ? apiDomain + '/admin/enu/kpibuisness/postteacherdocument' :
                apiDomain + '/admin/enu/kpibuisness/postteacherdocumentnofile';

            axios.post(endPointUrl, formData, { headers: getMultipartHeader() })
                .then((response) => {
                    let alertMsg = Vue.i18n.translate('system.successMsg');
                    let r = response.data;
                    if (r.operationResult == 'success') {
                        this.$bvToast.toast(alertMsg, {
                            variant: 'success',
                            title: Vue.i18n.translate('system.successTitle'),
                            autoHideDelay: 5000
                        });
                        this.teacherForm = {
                            relId: 0,
                            description: "",
                            descriptionRu: "",
                            docDetails: {
                                blockId: 0,
                                docCatId: 0,
                                docId: 0,
                                docFile: [],
                                teamCount: 1,
                                maxBall: 0,
                                docUrl: "",
                                docUrlRu: "",
                                docFiles: "",
                                docFilesRu: "",
                                docWarning: "",
                                docWarningRu: "",
                                teacherDocRelId: 0,
                                categoryDescription: ""

                            }
                        },
                            this.docCountInformation = null;
                        this.selectedDoc = {};
                        this.overlayShow = false;
                    }
                    else {
                        let errorType = response.errorType;
                        let errorMsg = null;
                        if (errorType == 'maxFileSize') {
                            errorMsg = Vue.i18n.translate('enu.teacherForm.networkOrFileError');
                        }
                        if (errorType == 'noExtension') {
                            errorMsg = Vue.i18n.translate('enu.teacherForm.incorrectFileError');
                        }
                        if (errorType == 'catFull') {
                            errorMsg = Vue.i18n.translate('enu.teacherDocForm.rowWarnMsg');
                        }

                        this.$bvToast.toast(errorMsg, {
                            variant: 'danger',
                            title: Vue.i18n.translate('system.errorTitle'),
                            autoHideDelay: 5000
                        })
                    }

                    this.refreshRecordTable();
                    this.$bvModal.hide('modal')
                })
                .catch(() => {
                    this.overlayShow = false;
                    this.$bvToast.toast(Vue.i18n.translate('enu.teacherForm.networkOrFileError'), {
                        variant: 'danger',
                        title: Vue.i18n.translate('system.errorTitle'),
                        autoHideDelay: 5000
                    })
                }
                )
        },

        getRefs(refType) {

            axios.post(apiDomain + '/admin/enu/ref/getdatalist', { refType: refType }, { headers: getHeader() })
                .then(response => {
                    if (refType == 'blockTeacher') {
                        this.blocks = response.data;
                    }
                    if (refType == 'docCat') {
                        this.docCats = response.data;
                    }
                    if (refType == 'docView') {
                        this.docs = response.data;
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
        this.getRefs('blockTeacher');
        this.getRefs('docCat');
        this.getRefs('docView');
        var vm = this;
        EventBus.$on("trDocRelUpdate", (rData) => vm.onModalShow(rData));
        EventBus.$on("addDocument", (eventType) => vm.eventVar(eventType));
    },
    computed: {
        lang: function () {
            return Vue.i18n.locale();
        }
    }


}
</script>

<style>
@media (min-width: 992px) {
    .modal .modal-huge {
        max-width: 90% !important;
        width: 95% !important;
    }
}

.custom-file-input:lang(en)~.custom-file-label::after {
    content: 'Файл';
}

select {
    max-width: 100%;
    white-space: normal;
    /* For Firefox: */
    text-overflow: ellipsis;
}
</style>