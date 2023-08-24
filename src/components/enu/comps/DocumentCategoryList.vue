<template> 
    <b-row>     
        <b-col lg="2" class="py-3">            
            <h4><span class="bd-content-title">{{$t('enu.documentModule.title')}}</span></h4>    
        </b-col>
        
        <b-col lg="2" class="py-3"> 
            <b-form  v-on:submit.prevent="submitForm">           
            <b-row>                          
                <strong><span> {{$t('enu.blockForm.academicYear')}} </span></strong>                
                <b-col lg="6">                                                     
                    <select  class="form-control mr-2" v-model="commentForm.yearId" >                          
                        <option v-for="(y,k) in years" :key="k" :value="y.yearId" variant="success">{{y.yearVal}}</option>  
                    </select>                                 
                </b-col>
                <br>
                <b-button type="submit" variant="success"  size="sm" class="mr-2 my-2"> 
                    {{$t('system.submitButtonText')}}
                </b-button>      
            </b-row> 
            </b-form>  
        </b-col> 
       
        <b-col lg="8" class="py-3">
            
            <b-row>
                <b-col lg="1" class="mr-4"> 
                    <b-button  size="sm" variant="warning" v-b-modal.textEditerModal >
                        <b-icon icon="chat-square-text" aria-hidden="true"></b-icon>
                        {{$t("system.announcement")}}
                    </b-button></b-col> 
                <br><br>
                <b-col lg="10"> 
                    <b-row>
                       
                        <b-button class="mr-2 my-2" size="sm"  @click="addDocLock" v-if="addDocStatus==true" variant="outline-info">
                            <b-icon icon="unlock" aria-hidden="true"></b-icon>
                            <span>{{$t("system.addDocStatus")}} </span>                         
                        </b-button>
                        <b-button class="mr-2 my-2" size="sm"  @click="addDocLock" v-if="addDocStatus==false" variant="outline-danger">
                            <b-icon icon="lock" aria-hidden="true"></b-icon> 
                           <span>{{$t("system.addDocStatus")}} </span>                                                 
                        </b-button>

                        <b-button class="mr-2 my-2" size="sm"  @click="expertLock" v-if="expertStatus==true" variant="outline-info">
                            <b-icon icon="unlock" aria-hidden="true"></b-icon>
                            <span>{{$t("blockList.expert")}} </span>                       
                        </b-button> 
                        <b-button class="mr-2 my-2" size="sm"  @click="expertLock" v-if="expertStatus==false" variant="outline-danger">
                            <b-icon icon="lock" aria-hidden="true"></b-icon>
                            <span>{{$t("blockList.expert")}} </span>                    
                        </b-button>

                        <b-button class="mr-2 my-2" size="sm"  @click="expertDecanHeadLock" v-if="expertDecanHeadStatus==true" variant="outline-info">
                            <b-icon icon="unlock" aria-hidden="true"></b-icon>
                            <span>{{$t("blockList.addDecanExpertHead")}} </span>                  
                        </b-button> 
                        <b-button class="mr-2 my-2" size="sm"  @click="expertDecanHeadLock" v-if="expertDecanHeadStatus==false" variant="outline-danger">
                            <b-icon icon="lock" aria-hidden="true"></b-icon>
                            <span>{{$t("blockList.addDecanExpertHead")}} </span>                  
                        </b-button>

                        <b-button class="mr-2 my-2" size="sm"  @click="complaintLock" v-if="complaintStatus==true" variant="outline-info">
                            <b-icon icon="unlock" aria-hidden="true"></b-icon>
                            <span>{{$t("blockList.addAppel")}} </span>
                        </b-button>
                        <b-button class="mr-2 my-2" size="sm"  @click="complaintLock" v-if="complaintStatus==false" variant="outline-danger">
                            <b-icon icon="lock" aria-hidden="true"></b-icon>
                            <span>{{$t("blockList.addAppel")}} </span>
                        </b-button>

                        <b-button class="mr-2 my-2" size="sm"  @click="complaintExpertLock"  v-if="compExpertStatus==true" variant="outline-info">
                            <b-icon icon="unlock" aria-hidden="true"></b-icon>
                            <span>{{$t("blockList.addAppelExpert")}} </span>
                        </b-button>
                        <b-button class="mr-2 my-2" size="sm"  @click="complaintExpertLock" v-if="compExpertStatus==false" variant="outline-danger">
                            <b-icon icon="lock" aria-hidden="true"></b-icon>
                            <span>{{$t("blockList.addAppelExpert")}} </span>
                        </b-button>
                        <b-button class="mr-2 my-2" size="sm"  @click="showGiftForSub" v-if="giftStatusForSub==true" variant="outline-info">
                            <b-icon icon="unlock"  class="mr-2" aria-hidden="true"></b-icon>
                            <span>{{$t("blockList.lockGiftForSub")}} </span>                         
                        </b-button>
                        <b-button class="mr-2 my-2" size="sm"  @click="showGiftForSub" v-if="giftStatusForSub==false" variant="outline-danger">
                            <b-icon icon="lock" aria-hidden="true" class="mr-2"></b-icon> 
                           <span>{{$t("blockList.lockGiftForSub")}} </span>                                                 
                        </b-button>

                        <b-button class="mr-2 my-2" size="sm"  @click="showGift" v-if="giftStatusShow==true" variant="outline-info">
                            <b-icon icon="cash-stack"  class="mr-2" aria-hidden="true"></b-icon>
                            <span>{{$t("blockList.addGift")}} </span>                         
                        </b-button>
                        <b-button class="mr-2 my-2" size="sm"  @click="showGift" v-if="giftStatusShow==false" variant="outline-danger">
                            <b-icon icon="cash-stack" aria-hidden="true" class="mr-2"></b-icon> 
                           <span>{{$t("blockList.addGift")}} </span>                                                 
                        </b-button>

                       
                    
                    </b-row>
                </b-col>
            </b-row> 

        </b-col> 

        <b-col lg="4">
            <b-col lg="12">
                <h5>
                    <span class="bd-content-title">{{$t('enu.documentCategory.title')}}</span>
                </h5>
            </b-col>
            <b-row class="mb-2">
                <b-col lg="3" v-if="selectedRows.length==0">  
                    <b-button variant="success" size="sm" class="mr-2" v-b-modal.modal>
                        <b-icon icon="plus" scale="1.5"></b-icon>
                        {{$t('system.newButton')}}
                    </b-button>                    
                </b-col>
                <b-col lg="5" v-if="selectedRows.length==1" >  
                    <b-button variant="success" size="sm" class="mr-2" v-b-modal.modal>
                        <b-icon icon="plus" scale="1.5"></b-icon>
                        {{$t('system.newButton')}}
                    </b-button>
                    <b-button variant="info" v-if="selectedRows.length==1" size="sm" @click="updateRecord" class="mr-2">{{$t('system.updateButton')}}</b-button>
                    <b-button variant="danger" v-if="selectedRows.length>0" size="sm" class="mr-2" @click="deleteRecord">{{$t('system.deleteButton')}}</b-button>
                </b-col>
                <b-col lg="5">                        
                    <select v-model="documentForm.blockId" id="blockId" class="form-control" size="sm" @change="refreshRecordTable()">
                        <option value="0">{{$t('enu.docCatList.chooseBlock')}}</option>
                        <option v-for="(b,k) in blocks" :key="k" :value="b.blockId">
                            {{$i18n.locale()=='kz' ? b.blockName : b.blockNameRu}}
                        </option>
                    </select>
                </b-col>
                <b-col lg="3" v-if="selectedRows.length==0">
                    <b-button variant="warning" size="sm" class="float-right" v-b-modal.blockModal>
                        <b-icon icon="plus" scale="1.5"></b-icon>
                        {{$t('enu.blockList.title')}}
                    </b-button>
                </b-col>
                <b-col lg="2" v-if="selectedRows.length==1">
                    <b-button variant="warning" size="sm" class="float-right" v-b-modal.blockModal>
                       
                        {{$t('enu.blockList.title')}}
                    </b-button>
                </b-col>
            </b-row>            
            <b-row>
                <b-col lg="8" class="mr-3">                                     
                    <b-input-group size="sm" class="mb-2">
                        <b-input-group-prepend is-text>
                        <b-icon icon="search"></b-icon>
                        </b-input-group-prepend>
                        <b-form-input
                        v-model="filter"
                        type="search"
                        id="colorInput"
                        size="sm"
                        :placeholder="$t('system.searchText')"
                        ></b-form-input>
                    </b-input-group>                        
                </b-col>
                <b-col lg="3" class="text-right">
                    <strong>{{$t('system.recordCountText')}}:</strong> {{totalRows}}  
                </b-col>
            </b-row>
            
            <b-row>
                <b-col lg="10" class="pt-2">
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
                        @row-selected="onSelected">
                        

                        <template #head(docCatName)="data">
                            <span class="text-info">{{$t(data.label)}}</span>
                        </template>
                        <template #head(docCount)="data">
                            <span class="text-info">{{$t(data.label)}}</span>
                        </template>
                        <template #head(maxPoint)="data">
                            <span class="text-info">{{$t(data.label)}}</span>
                        </template>
                        <template #head(blockName)="data">
                            <span class="text-info">{{$t(data.label)}}</span>
                        </template>
                        <template v-slot:cell(blockName)="row">
                            {{$i18n.locale()=='kz' ? row.item.blockName : row.item.blockNameRu}}
                        </template>
                        <template v-slot:cell(docCatName)="row">
                            {{$i18n.locale()=='kz' ? row.item.docCatName : row.item.docCatNameRu}}
                        </template>
                        
                        <template v-if="selectedRows.length>0" v-slot:cell(docCatId)="{ rowSelected }">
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
                            <div class="text-center text-info my-2">
                                <b-spinner class="align-middle"></b-spinner>
                                <strong>Жүктелуде...</strong>
                            </div>
                        </template>
                    </b-table>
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
        <b-col lg="8">
            <DocumentList/>
        </b-col>
            <AddDocumentCategory :refreshRecordTable="refreshRecordTable"/>    
            <DocumentBlock/> 
            <TextEditer :refreshRecordTable="refreshRecordTable"/>   
    </b-row>

</template>

<script>

import {apiDomain,getHeader} from "@/config/config";
import DocumentList from "@/components/enu/comps/DocumentList";
import AddDocumentCategory from "@/components/enu/modal/AddDocumentCategory";
import TextEditer from "@/components/enu/modal/TextEditer";
import DocumentBlock from "@/components/enu/comps/DocumentBlock";
import {EventBus} from '@/EventBus.js';
import axios from 'axios';
import Vue from 'vue';
// import { BootstrapVue, BootstrapVueIcons } from 'bootstrap-vue'
export default {
    name : "DocumentCategoryList",
    
    components:{

        AddDocumentCategory,
        DocumentList,
        DocumentBlock,
        TextEditer

    },
    data(){
        return{
            fields: [
                
                {
                    key: 'docCatId',
                    label: 'ID'
                },
                {
                    key: 'blockName',

                    label: 'enu.documentCategory.blockListName',
                    
                },
                {
                    key: 'docCatName',
                    label: 'enu.docCatList.docCatName',
                    variant:'info'
                },
                {
                    key: 'docCount',
                    label: 'enu.docCatList.docCount',
                },
                {
                    key: 'maxPoint',
                    label: 'enu.docCatList.maxPoint',
                    variant:'danger'
                },
                
            ],
            isSmall:false,
            isBusy:false,
            totalRows:0,
            currentPage: 1,
            perPage: 20, 
            filter:"",
            selectedRows:[],
            activYears:[],
            commentForm:{
                yearId:0,
                isActiveYear:1
            },
            addDocStatus:false,
            expertStatus:false,
            complaintStatus:false,
            compExpertStatus:false,
            expertDecanHeadStatus:false,
            giftStatusShow:false,
            giftStatusForSub:false,
            documentForm:{
                blockId:0
            },
            docCatPersentBall:[]
           
        }
    },
    methods:{
        deleteRecord(){
            let warn = confirm(Vue.i18n.translate('system.confirmMsg'));

            if(warn){
                if(this.selectedRows.length>0){
                    let o = new Object();
                    let delIndexes = [];
                    this.selectedRows.forEach(r=>{
                        delIndexes.push(r.docCatId);
                    })
                    o.indexes=delIndexes;
                    o.name='enu_document_category';
                    o.unique='doc_cat_id';

                    axios.post(apiDomain+'/admin/enu/ref/deleterecords',o,{headers:getHeader()})
                    .then(()=>{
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
        onSelected(items){
            this.selectedRows=items;
        },
        getRefs(refType){          
            axios.get(apiDomain+'/admin/delivery/refs/'+refType,{headers:getHeader()})          
            .then(response=>{              
                if(refType==23){
                    this.years=response.data;
                    //   alert(JSON.stringify(response.data));
                } 
                if(refType==26){
                    const addStatus=response.data;
                    this.addDocStatus=addStatus[0].configValue;
                    //    alert(JSON.stringify(addStatus[0].configValue));
                }
                if(refType==27){
                    const exStatus=response.data;
                    this.expertStatus=exStatus[0].configValue;
                    //    alert(JSON.stringify(addStatus[0].configValue));
                }
                if(refType==28){
                    const compStatus=response.data;
                    this.complaintStatus=compStatus[0].configValue;
                    //    alert(JSON.stringify(addStatus[0].configValue));
                }
                if(refType==29){
                    const compExStatus=response.data;
                    this.compExpertStatus=compExStatus[0].configValue;
                        // alert(JSON.stringify(compExStatus[0].configValue));
                }
                if(refType==30){
                    const decanHeadExStatus=response.data;
                    this.expertDecanHeadStatus=decanHeadExStatus[0].configValue;
                        //  alert(JSON.stringify(compExStatus[0].configValue));
                }
                if(refType==31){
                    const giftStatus=response.data;
                    this.giftStatusShow=giftStatus[0].configValue;
                        //  alert(JSON.stringify(compExStatus[0].configValue));
                }
                if(refType==40){
                    const giftStatusSub=response.data;
                    this.giftStatusForSub=giftStatusSub[0].configValue;
                        //  alert(JSON.stringify(compExStatus[0].configValue));
                }
                //console.log(error.message)
                //alert("kate");
            })
        },

        addDocLock(evt){
            evt.preventDefault();
            axios.post(apiDomain+'/admin/enu/kpibuisness/postadddoc',{},{headers:getHeader()})
            .then(()=>{
                this.getRefs(26);
                EventBus.$emit('expertStatus');                    
            })
            .catch(error => {
                    //console.log(error.message)
                    this.$bvToast.toast(error.message, {
                        variant:'danger',
                        title: Vue.i18n.translate('system.errorTitle'),
                        autoHideDelay: 5000
                    })
                }
            )             
        },

        expertLock(evt){
            evt.preventDefault();
            axios.post(apiDomain+'/admin/enu/kpibuisness/postexpertlock',{},{headers:getHeader()})
            .then(()=>{
                this.getRefs(27);
                EventBus.$emit('addDocStatus');
                    
            })
            .catch(error => {
                    //console.log(error.message)
                    this.$bvToast.toast(error.message, {
                        variant:'danger',
                        title: Vue.i18n.translate('system.errorTitle'),
                        autoHideDelay: 5000
                    })
                }
            )  
            
        },
        expertDecanHeadLock(evt){
            evt.preventDefault();
            axios.post(apiDomain+'/admin/enu/kpibuisness/postexperDecanHeadtlock',{},{headers:getHeader()})
            .then(()=>{
                this.getRefs(30);
                EventBus.$emit('expertDecanHeadStatus');
                    
            })
            .catch(error => {
                    //console.log(error.message)
                    this.$bvToast.toast(error.message, {
                        variant:'danger',
                        title: Vue.i18n.translate('system.errorTitle'),
                        autoHideDelay: 5000
                    })
                }
            )  
            
        },
        showGift(evt){
            evt.preventDefault();
            axios.post(apiDomain+'/admin/enu/kpibuisness/postGiftLock',{},{headers:getHeader()})
            .then(()=>{
                this.getRefs(31);
                // EventBus.$emit('addDocStatus');
                    
            })
            .catch(error => {
                    //console.log(error.message)
                    this.$bvToast.toast(error.message, {
                        variant:'danger',
                        title: Vue.i18n.translate('system.errorTitle'),
                        autoHideDelay: 5000
                    })
                }
            )  
            
        },
        showGiftForSub(evt){
            evt.preventDefault();
            axios.post(apiDomain+'/admin/enu/kpibuisness/postForSubGiftLock',{},{headers:getHeader()})
            .then(()=>{
                this.getRefs(40);
                // EventBus.$emit('addDocStatus');
                    
            })
            .catch(error => {
                    //console.log(error.message)
                    this.$bvToast.toast(error.message, {
                        variant:'danger',
                        title: Vue.i18n.translate('system.errorTitle'),
                        autoHideDelay: 5000
                    })
                }
            )  
            
        },
        complaintLock(evt){
            evt.preventDefault();
            axios.post(apiDomain+'/admin/enu/kpibuisness/complaintLock',{},{headers:getHeader()})
            .then(()=>{
                 this.getRefs(28);
                // EventBus.$emit('addDocStatus');
                    
            })
            .catch(error => {
                    //console.log(error.message)
                    this.$bvToast.toast(error.message, {
                        variant:'danger',
                        title: Vue.i18n.translate('system.errorTitle'),
                        autoHideDelay: 5000
                    })
                }
            )  
            
        },
        complaintExpertLock(evt){
            evt.preventDefault();
            axios.post(apiDomain+'/admin/enu/kpibuisness/postcompexpertLock',{},{headers:getHeader()})
            .then(()=>{
                 this.getRefs(29);
                // EventBus.$emit('addDocStatus');
                    
            })
            .catch(error => {
                    //console.log(error.message)
                    this.$bvToast.toast(error.message, {
                        variant:'danger',
                        title: Vue.i18n.translate('system.errorTitle'),
                        autoHideDelay: 5000
                    })
                }
            )  
            
        },

        updateRecord(){
            this.updateRecord1();
            if(this.selectedRows.length==1){
                let id = this.selectedRows[0].docCatId;
                if(id && id>0){
                    axios.post(apiDomain+'/admin/enu/ref/getref',{refType:'documentCategory',refId:id},{headers:getHeader()})
                    .then(response=>{
                        let rData = response.data;
                        //alert(JSON.stringify(rData))
                        EventBus.$emit('documentCategory',rData);
                        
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
        //aralyk dengeylerdi kaitaradi
        updateRecord1(){
           
            if(this.selectedRows.length==1){
                let id = this.selectedRows[0].docCatId;
                if(id && id>0){
                    axios.post(apiDomain+'/admin/enu/ref/getListPersent',{refId:id},{headers:getHeader()})
                    .then(response=>{
                        let rData = response.data;
                        const rDataGen=rData.map(item => [
                                { "min": "", "value": item.persent_min.toString() },
                                { "max": "", "value": item.persent_max.toString() },
                                { "ball": "", "value": item.ball.toString() }
                            ]);
                        //alert(JSON.stringify(rDataGen))
                        EventBus.$emit('documentCategory1',rDataGen);
                        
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
       

        submitForm(evt){
            evt.preventDefault();
            axios.post(apiDomain+'/admin/enu/kpibuisness/postActiveYear',this.commentForm,{headers:getHeader()})
            .then(()=>{
                this.refreshRecordTable();
                EventBus.$emit('refreshDocList');
            })
            .catch(error => {
                    //console.log(error.message)
                    this.$bvToast.toast(error.message, {
                        variant:'danger',
                        title: Vue.i18n.translate('system.errorTitle'),
                        autoHideDelay: 5000
                    })
                }
            ) 
            
        },

        recordProvider(ctx){            
            this.isBusy = true;
            ctx.blockId=this.documentForm.blockId;
            let promise = axios.post(apiDomain+'/admin/enu/kpi/documentcatlist',ctx,{headers:getHeader()});
            return promise.then((response) => {
                const result = response.data;
                this.isBusy = false;
                this.totalRows=result.recordCount;
                //alert(JSON.stringify(result.items));
                this.commentForm.yearId=result.items[0].activYearId;
            
                return(result.items)
            })
            .catch(error => {
                this.isBusy = false
               
                if(error.message=="Cannot read properties of undefined (reading 'activYearId')"){
                    this.$bvToast.toast(Vue.i18n.translate('enu.teacherDocForm.noDocs'), {
                        variant:'danger',
                        title: Vue.i18n.translate('system.errorTitle'),
                        autoHideDelay: 5000,
                        solid: true, 
                        appendToast: true, 
                        toaster: 'b-toaster-top-center'
                        
                    })
                }else{
                    alert(error.message);
                }

                return;
            });
        },
        refreshRecordTable(){
            this.$refs.recordTable.refresh();
        },
        getRefsName(refType){
            axios.post(apiDomain+'/admin/enu/ref/getdatalist',{refType:refType},{headers:getHeader()})
                .then(response=>{
                    if(refType=='block'){
                        this.blocks=response.data;
                    }
                   
                    
                })
                .catch(() => {
                    //console.log(error.message)
                    //alert("server dr aldaa uuslee");
                }
            ) 
        },
    },
    created(){
        this.getRefs(23);
        this.getRefs(24);
        this.getRefs(26);
        this.getRefs(27);
        this.getRefs(28);
        this.getRefs(29);
        this.getRefs(30);
        this.getRefs(31);
        this.getRefs(40);
        this.getRefsName('block');
        
    }
}
</script>
<style scoped>
    .b-toaster-top-center {
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    }
</style>