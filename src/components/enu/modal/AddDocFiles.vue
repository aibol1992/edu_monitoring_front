<template>
    <b-modal id="filesModal"  hide-footer size="md" @show="onModalShow"  :title="$t('enu.teacherlist.reportandplan')">

        <b-overlay :show="overlayShow" rounded="sm">
            <b-form v-on:submit.prevent="submitForm">
                <b-form-row class="mb-3">

                    <b-col sm="auto" md="12">
                        <b-row>                           
                            
                            <b-col lg="12">
                                <b-row>                                  
                                    <b-col lg="12" >

                                        
                                        <label for="docfilePlan">{{ $t('enu.teacherlist.plan') }}</label>
                                      
                                        <b-col class="text-left" v-if="files.length > 0" >
                                            <b-row v-for="file in files.filter(f => f.fileType === 1)" 
                                                :key="file.fileId">
                                                <b-col lg="10">
                                                    <button                                                     
                                                        type="button"
                                                        class="btn btn-link mr-2"
                                                        @click="downloadFile(file.fileId,file.fileName)">
                                                        <b-icon icon="file-earmark" font-scale="1"></b-icon>
                                                        {{ file.fileName }}
                                                    </button>
                                                </b-col>
                                                <b-col lg="1">
                                                    <button                                                 
                                                        type="button"
                                                        class="btn btn-link mr-2"
                                                        @click="deleteDocumentFile(file.fileId)">
                                                        <b-icon icon="trash" font-scale="1"></b-icon>
                                                        
                                                    </button>
                                                </b-col>
                                                
                                            </b-row>
                                            
                                        </b-col>
                                            
                                       
                                        
                                        <b-form-file class="mt-2" size="sm" slot="file-name"
                                            v-model="filesForm.docFilePlan"
                                            :state="Boolean(filesForm.docFilePlan)"
                                            :placeholder="$t('enu.teacherDocForm.chooseFile')"
                                            :drop-placeholder="$t('enu.teacherDocForm.dropHere')">

                                            <template slot="file-name" slot-scope="{ names }">
                                                <b-badge variant="secondary">{{ names[0] }}</b-badge>
                                                <b-badge v-if="names.length > 1" variant="secondary" class="ml-1">
                                                    + {{ names.length - 1 }} файл
                                                </b-badge>
                                            </template>

                                        </b-form-file>

                                        <label for="docfileReport" class="pt-3">{{ $t('enu.teacherlist.report') }}</label>
                                        <b-col class="text-left" v-if="files.length > 0" >
                                            <b-row v-for="file in files.filter(f => f.fileType === 2)" 
                                                :key="file.fileId">
                                                <b-col lg="10">
                                                    <button                                                     
                                                        type="button"
                                                        class="btn btn-link mr-2"
                                                        @click="downloadFile(file.fileId,file.fileName)">
                                                        <b-icon icon="file-earmark" font-scale="1"></b-icon>
                                                        {{ file.fileName }}
                                                    </button>
                                                </b-col>
                                                <b-col lg="1">
                                                    <button                                                 
                                                        type="button"
                                                        class="btn btn-link mr-2"
                                                        @click="deleteDocumentFile(file.fileId)">
                                                        <b-icon icon="trash" font-scale="1"></b-icon>
                                                        
                                                    </button>
                                                </b-col>
                                                
                                            </b-row>
                                            
                                        </b-col>
                                        <b-form-file class="mt-2" size="sm" slot="file-name"
                                            v-model="filesForm.docFileReport"
                                            :state="Boolean(filesForm.docFileReport)"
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
                                    
                                </b-row>
                            </b-col>

                        </b-row>
                    </b-col>
                </b-form-row>
               
                <b-button type="submit" variant="primary" class="mr-2">{{ $t('system.submitButtonText') }}</b-button>
                <b-button  @click="reset" variant="danger">{{ $t('system.clear')
                }}</b-button>

            </b-form>
        </b-overlay>
    </b-modal>
</template>

<script>
import { apiDomain, getHeader, getMultipartHeader, logoutMain } from "@/config/config";
import axios from 'axios';
import Vue from "vue";
import { mapState } from 'vuex';
//import { ListSelect } from 'vue-search-select';
export default {
    name: "AddDocFiles",

    props: ['refreshRecordTable'],
    components: {
        //ListSelect
    },
    data() {
        return {
            filesForm: {
                docFilePlan:[],
                docFileReport:[],                
                docFilePlanId:0,
                docFileReportId:0
                 

            },
           files:[],
           overlayShow: false,
           data1:[]
        

        }

    },

    methods: {

        deleteDocumentFile(fileId) {
            let warn = confirm(Vue.i18n.translate('system.confirmMsg'));
            if(warn){
                this.delOverlay = true;
                axios.post(apiDomain + '/admin/enu/kpibuisness/deltedocFile',
                    { 'fileId': fileId },
                    { headers: getHeader() })
                    .then(() => {
                        this.delOverlay = false;
                        this.getRefs('files');
                    })
                    .catch(error => {
                        this.delOverlay = false;
                        alert(error.message);
                    });
            }

        },

       
        downloadFile(fileId,fileName){          
            let userId = this.loginedUser.userId
            axios.post(apiDomain+'/admin/enu/kpibuisness/downloadAlldoc',
                {
                    'fileId':fileId,
                    'userId':userId
                },
                {
                  responseType: 'blob', // important
                  headers:getHeader()
                }
            )
            .then((response) => {
                //alert(JSON.stringify(response.data));
                const url = window.URL.createObjectURL(new Blob([response.data]));
                const link = document.createElement('a');
                link.href = url;
                link.setAttribute('download', fileName);

                document.body.appendChild(link);
                link.click();
            });
        },


        onModalShow() {        
            this.getRefs('files');
             
        },

        reset() {
            this.filesForm={
                docFilePlan:[],
                docFileReport:[],  
                docFilePlanId:0,
                docFileReportId:0
            }

        },


        submitForm(evt) {
            evt.preventDefault();
            
            var formData = new FormData();

            if (this.filesForm.docFilePlan.name===this.filesForm.docFileReport.name) {

               
                this.$bvToast.toast(Vue.i18n.translate('enu.teacherlist.twoFileSame'), {
                    toaster: 'b-toaster-top-center',
                    variant: 'danger',
                    title: Vue.i18n.translate('system.errorTitle'),
                    autoHideDelay: 5000,

                })
                return;
                
            }

            if (this.filesForm.docFilePlan.name) {

                let checker = this.filesForm.docFilePlan.name.split(".");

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

            if (this.filesForm.docFileReport.name) {

                let checker = this.filesForm.docFileReport.name.split(".");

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

           
            formData.append("docFilePlan", this.filesForm.docFilePlan);
            formData.append("docFileReport", this.filesForm.docFileReport);
            formData.append("docFilePlanId", this.filesForm.docFilePlanId);
            formData.append("docFileReportId", this.filesForm.docFileReportId);
            this.overlayShow = true;
            let endPointUrl =  apiDomain + '/admin/enu/kpibuisness/postplanandreport';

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
                        this.filesForm={
                            docFilePlan:[],
                            docFileReport:[],
                            docFilePlanId:0,
                            docFileReportId:0

                        }
                        this.getRefs('files');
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

                    //this.refreshRecordTable();
                    this.$bvModal.hide('filesModal')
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
                    if (refType == 'files') {
                        this.files = response.data;
                        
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
        this.getRefs('files');
    
    },
    computed: {
        lang: function () {
            return Vue.i18n.locale();
        },
        ...mapState([
            'loginedUser'
        ])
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