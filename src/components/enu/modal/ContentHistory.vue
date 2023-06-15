<template>
    <b-modal id="Commodal1" :title="$t('documentCotegorilist.textEditor.contentHistoryList')"  hide-footer  size="huge" >
        <b-col lg="12">        
            <b-row>          
                <b-col class="text-right">
                    <strong>{{$t('system.recordCountText')}}:</strong> {{totalRows}}  
                </b-col>
            </b-row>
            <b-row>
                <b-col lg="12" class="pt-2">
                    <b-table 
                        ref="recordTable"
                        striped hover selectable
                        :items="recordProvider" 
                        :fields="fields"
                        :busy.sync="isBusy"
                        :current-page="currentPage"
                        :per-page="perPage"
                        :filter="filter"
                        :select-mode="'multi'"
                        selected-variant="danger"
                        >

                        <template #head(content)="data">
                            <span class="text-info">{{$t(data.label)}}</span>
                        </template>
                        <template v-slot:cell(content)="row">
                            <b-alert variant="success" show v-if="row.item.isActive==1" >
                                <div v-if="$i18n.locale()=='kz'"  v-html="row.item.content"></div>  
                                <div v-if="$i18n.locale()=='ru'"  v-html="row.item.contentRu"></div>  
                            </b-alert> 
                            <b-alert variant="light" show v-if="row.item.isActive==0" >
                                <div v-if="$i18n.locale()=='kz'"  v-html="row.item.content"></div>  
                                <div v-if="$i18n.locale()=='ru'"  v-html="row.item.contentRu"></div>  
                            </b-alert>                     
                        </template>

                        <template #head(createdDate)="data"> 
                            <span class="text-info">{{$t(data.label)}}</span>
                        </template>
                        <template v-slot:cell(createdDate)="row">
                            {{timeFormat(row.item.createdDate)}}
                        </template>

                        <template #head(modiDate)="data">
                            <span class="text-info">{{$t(data.label)}}</span>
                        </template> 
                        <template v-slot:cell(modiDate)="row">
                            {{timeFormat(row.item.modiDate)}}
                        </template> 

                        <template #head(docActions)="data">
                            <span class="text-info">{{$t(data.label)}}</span>
                        </template>
                        <template v-slot:cell(docActions)="row">                       
                            <b-row>
                                <b-button pill size="sm" @click="submitForm(row.item.contentId)" v-b-tooltip="{ title: $t('commissionList.agree')}" id=agree variant="info"  class="mr-2" >
                                    <b-icon icon="check-circle"></b-icon>                                                    
                                </b-button>                             
                                <b-button pill size="sm" @click="updateRecord(row.item.contentId)" class="mr-2 "  variant="primary" v-b-tooltip :title="$t('system.updateButton')">
                                    <b-icon icon="pencil-square" aria-hidden="true"></b-icon>                                
                                </b-button><br><br>   
                                <b-button pill variant="danger" size="sm" @click="showConfirmModal(row.item.contentId)" class="float-left" v-b-tooltip :title="$t('system.deleteButton')">
                                    <b-icon icon="x-circle" aria-hidden="true"></b-icon>
                                </b-button>        
                            </b-row>
                        </template> 

                    </b-table>
                    <b-modal ref="confirm-modal" hide-footer :title="$t('system.confirmMsg')" @hide="hideModal">
                    <b-overlay :show="delOverlay" rounded="sm">
                        
                        <b-button class="mt-3 " size="sm" variant="outline-danger" block @click="deleteCont">Ok</b-button>
                        <b-button class="mt-2" size="sm" variant="outline-warning" block @click="hideModal">Cancel</b-button>
                    </b-overlay>
                </b-modal>                
                </b-col>
                <b-col lg="12">
                    <b-pagination
                        v-model="currentPage"
                        :total-rows="totalRows"
                        :per-page="perPage"
                        align="fill"
                        size="sm"
                        class="my-0"
                        
                    ></b-pagination>
                </b-col>
            </b-row>
       
        </b-col>    
       
    </b-modal>
</template>

<script>
import {apiDomain,getHeader} from "@/config/config";
import axios from 'axios';
import {mapState} from 'vuex';
import {EventBus} from '@/EventBus.js';
import Vue from 'vue';
export default {
    name : "ContentHistory",
    components:{        
        
    },
    data(){
        return{
        
            fields: [
               
                {
                    key: 'content',
                    label: 'documentCotegorilist.textEditor.content',
                },
                
                {
                    key: 'createdDate',
                    label:'enu.blockForm.createdDate',
                },                

                {
                    key: 'modiDate',
                    label:'enu.teacherDocList.modiDate',
                },

                {
                    key: 'docActions',
                    label: 'enu.teacherDocList.docActions',
                    thStyle:{"width":"170px"}  
                }                             
                            
            ],
            isSmall:false,
            isBusy:false,
            totalRows:0,
            currentPage:1,
            perPage: 20, 
            filter:"",
            selectedRows:[],
            contentForm:{
                contentId:0
            }

        }
    },
    methods:{                
        
        recordProvider(ctx){
            this.isBusy = true;
            let promise = axios.post(apiDomain+'/admin/enu/kpi/getcontentList',ctx,{headers:getHeader()});
            return promise.then((response) => {
                const result = response.data;
                this.isBusy = false;
                this.totalRows=result.recordCount;
                //alert(JSON.stringify(result));
                return(result.items)
            })
            .catch(error => {
                this.isBusy = false
                alert(error.message);
                return [];
            });
        },

        updateRecord(id){                 
            axios.post(apiDomain+'/admin/enu/ref/getref',{refType:'contentUpdate',refId:id},{headers:getHeader()})
            .then(response=>{
                let rData = response.data;
                //alert(JSON.stringify(rData))
                EventBus.$emit('toContentUpdate',rData); 
                this.$bvModal.hide('Commodal1')                 
            })
            .catch(error => {
                this.$bvToast.toast(error.message, {
                    title: 'қате',
                    autoHideDelay: 5000
                })
            }) 
        
        },
        
        refreshRecordTable(){
            this.$refs.recordTable.refresh();
        },

        timeFormat(dateUse){
            const dateString = dateUse;
            const date = new Date(dateString);
            const year = date.getFullYear();
            const month = String(date.getMonth() + 1).padStart(2, '0');
            const day = String(date.getDate()).padStart(2, '0');
            const hours = String(date.getHours()).padStart(2, '0');
            const minutes = String(date.getMinutes()).padStart(2, '0');
            const seconds = String(date.getSeconds()).padStart(2, '0');
            const formattedDate = `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
            return formattedDate;
        },

        submitForm(contId){
            this.contentForm.contentId=contId;
            axios.post(apiDomain+'/admin/enu/kpibuisness/postActiveContent',this.contentForm,{headers:getHeader()})
            .then(()=>{
                this.refreshRecordTable();                
            })
            .catch(error => {
                    this.$bvToast.toast(error.message, {
                        variant:'danger',
                        title: Vue.i18n.translate('system.errorTitle'),
                        autoHideDelay: 5000
                    })
                }
            ) 
            
        },

        deleteCont(){           
            axios.post(apiDomain+'/admin/enu/kpibuisness/deleteContent',this.contentForm,{headers:getHeader()})
            .then(()=>{
                this.refreshRecordTable();
                this.hideModal()
            })
            .catch(error => {                                      
                    this.$bvToast.toast(error.message, {
                        variant:'danger',
                        title: Vue.i18n.translate('system.errorTitle'),
                        autoHideDelay: 5000
                    })
                }
            ) 
            
        },

        hideModal() {           
            this.$refs['confirm-modal'].hide();
        },
        showConfirmModal(contId){
            this.contentForm.contentId=contId;
            this.$refs['confirm-modal'].show();          
        },
        
    },

    computed:{
    ...mapState([
            'loginedUser'
        ])
    }, 
    
}
</script>
<style scoped>
    .small-text {
        font-size: 3px;
        
    }
</style>