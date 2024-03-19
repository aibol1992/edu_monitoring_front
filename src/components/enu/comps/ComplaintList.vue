<template>    
    <b-col lg="12">
        <b-row>
            <b-col lg="11">                
                <h3>
                    <span class="bd-content-title">{{$t('enu.teacherDocList.fillTitle')}}</span>
                </h3>
            </b-col>
            <b-col class="pt-2 text-rigth">                 
                    <b-button  @click="toTeacherDocList" variant="btn btn-outline-success" class="mr-2" size="sm">{{$t('system.backbutton')}}</b-button> 
            </b-col> 
        </b-row>        
        <b-col lg="12" class="mb-3" >        
            <b-button variant="success"  v-if="complaintStatus==1" class="mr-2" size="sm" v-b-modal.documentModal>{{$t('complaint.newApplication')}}</b-button>          
            <b-button variant="danger" v-if="selectedRows.length>0 && complaintStatus==1" size="sm" class="mr-2" @click="deleteRecord">{{$t('system.deleteButton')}}</b-button>
        </b-col>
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
                    @row-selected="onSelected">                    

                    <template #head(blockName)="data">
                        <span class="text-clr">{{$t(data.label)}}</span>
                    </template>
                    <template v-slot:cell(blockName)="row">
                        {{$i18n.locale()=='kz' ? row.item.blockName : row.item.blockNameRu}}
                    </template>
                    <template #head(docCatName)="data">
                        <span class="text-clr">{{$t(data.label)}}</span>
                    </template>
                    <template v-slot:cell(docCatName)="row">
                        {{ row.item.docCatName }}
                    </template>
                    <template #head(docName)="data">
                        <span class="text-clr">{{$t(data.label)}}</span>
                    </template>
                    <template v-slot:cell(docName)="row">
                        {{row.item.docName}}
                    </template>  
                    <template #head(subdivision)="data">
                        <span class="text-clr">{{$t(data.label)}}</span>
                    </template>
                    <template v-slot:cell(subdivision)="row">
                        {{$i18n.locale()=='kz' ? row.item.subdivisionName : row.item.subdivisionNameRu}}
                    </template> 
                    <template #head(docwarning)="data">
                        <span class="text-clr">{{$t(data.label)}}</span>
                    </template>
                    <template v-slot:cell(docwarning)="row">
                        {{row.item.docWarning }}
                    </template>                    
                     <template #head(docActions)="data">
                        <span class="text-clr">{{$t(data.label)}}</span>
                    </template>                   
                    <template v-slot:cell(docActions)="row">
                        <span style="max-width:300px; word-wrap:break-word; display:inline-block;">
                            <b-button variant="success" v-if="fileName!='' && row.item.fileName" size="sm" class="float-left" 
                                @click="downloadCompDoc(row.item.complaintId,row.item.fileName,row.item.userId)" 
                                v-b-tooltip="{ title: $t('enu.teacherDocList.downloadDocument')}">
                                 <b-icon icon="download"></b-icon>                              
                            </b-button>
                        </span>
                    </template> 
                    <template #head(agreeComment)="data">
                        <span class="text-clr">{{$t(data.label)}}</span>
                    </template>
                    <template v-slot:cell(agreeComment)="row">                        
                        {{row.item.desagreeComment}}
                    </template>
                    <template #head(status)="data">
                        <span class="text-clr">{{$t(data.label)}}</span>
                    </template>
                    <template v-slot:cell(status)="row" >
                        <b-alert variant="success" class="status"  show v-if="row.item.checkedUserId!=null" >{{$t('enu.teacherDocList.viewed')}}</b-alert>
                        <b-alert variant="danger" class="status"  show v-if="row.item.checkedUserId==null" >{{$t('enu.teacherDocList.notViewed')}}</b-alert>
                    </template>                     
                   
                </b-table>
            </b-col>
            <b-col lg="12">
                <b-pagination
                    v-model="currentPage"
                    :total-rows="totalRows"
                    :per-page="perPage"
                    :limit="20" 
                    align="fill"
                    size="sm"
                    class="my-0 custom-pagination"
                    
                ></b-pagination>
            </b-col>
        </b-row>
        <AddDocToComplaint :refreshRecordTable="refreshRecordTable"/>
    </b-col>    
</template>

<script>
import {apiDomain,getHeader} from "@/config/config";
import AddDocToComplaint from "@/components/enu/modal/AddDocToComplaint";
//import {EventBus} from '@/EventBus.js';
import { mapState } from 'vuex';
import axios from 'axios';
import Vue from 'vue';
export default {
    name : "ComplaintList",
    components:{
        AddDocToComplaint
    },
    data(){
        return{
        
            fields: [
                
                {
                    key: 'blockName',
                    label: 'enu.documentCategory.blockListName',
                    
                },
                {
                    key: 'docCatName',
                    label: 'enu.teacherDocList.categoryName',
                  
                },
                {
                    key: 'docName',
                    label: 'enu.docForm.docName',
                    
                },
               
                {
                    key: 'subdivision',
                    label: 'enu.teacherDocList.agreesubdivision',                  
                },
                {
                    key: 'docwarning',
                    label: 'enu.addDoc.description',                    
                },
                {
                    key: 'docActions',
                    label: 'enu.teacherDocList.downloadDocument',
                },
                {
                    key: 'agreeComment',
                    label: 'enu.teacherDocList.agreeComment',
                },
                {
                    key: 'status',
                    label: 'enu.teacherDocList.status',
                },  

            
            ],
            isSmall:false,
            isBusy:false,
            totalRows:0,
            currentPage: 1,
            perPage: 20, 
            filter:"",
            selectedRows:[],
            complaintStatus:0,
            addComplaint: false       


        }
    },

    methods:{

        getRefs(refType){          
            axios.get(apiDomain+'/admin/delivery/refs/'+refType,{headers:getHeader()})          
            .then(response=>{             
               
                if(refType==28){
                    const compStatus=response.data;
                    this.complaintStatus=compStatus[0].configValue;
                    if(compStatus[0].configValue==0){
                        this.complaintStatus=this.addComplaint;
                    }
                }
                
            })
            .catch(() => {
                //console.log(error.message)
                //alert("kate");
            })
        },
        
       deleteRecord(){
            let warn = confirm(Vue.i18n.translate('system.confirmMsg'));
            if(warn){
                if(this.selectedRows.length>0){
                    let o = new Object();
                    let delIndexes = [];
                    this.selectedRows.forEach(r=>{
                        delIndexes.push(r.complaintId);
                    })
                    o.indexes=delIndexes;
                    o.name='enu_complaint';
                    o.unique='complaint_id';

                    axios.post(apiDomain+'/admin/enu/ref/deletecompdoc',o,{headers:getHeader()})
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

        downloadCompDoc(comaplaintId,fileName,userId){          
            
            axios.post(apiDomain+'/admin/enu/kpibuisness/downloadcompdoc',
                {
                    'complaintId':comaplaintId,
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
             
        recordProvider(ctx){
            // alert("yes");
            this.isBusy = true;
            let promise = axios.post(apiDomain+'/admin/enu/kpi/complaintlist',ctx,{headers:getHeader()});
            return promise.then((response) => {
                const result = response.data;
                this.isBusy = false;
                this.totalRows=result.recordCount;
                return(result.items)
            })
            .catch(error => {
                this.isBusy = false
                alert(error.message);
                return [];
            });
        },
        refreshRecordTable(){
            this.$refs.recordTable.refresh();
        },
        toTeacherDocList(){
            this.$router.push({name:"TeacherDocList"});
        },
        checkUser() {
            if (this.loginedUser.userId > 0) {
                let userId = this.loginedUser.userId;
                axios.post(apiDomain + '/admin/enu/ref/getStatus', {userId}, { headers: getHeader() })
                .then(response => {
                    const result = response.data;
                    this.addComplaint=result[0].addComplaint==1 ? true:false
                                     
                }).catch(error => {
                    this.$bvToast.toast(Vue.i18n.translate('system.notDefined') + error.message, {
                        title: Vue.i18n.translate('system.errorTitle'),
                        toaster: 'b-toaster-top-center',
                        autoHideDelay: 5000,
                        variant: "danger",
                    });


                });

            }
        },
        
    },
    created(){
        this.checkUser();        
        this.getRefs(28);       
    },
    computed: {
        ...mapState([
            'loginedUser'
        ])
    }
   
}
</script>

<style scoped>
.status{
        border-radius: 10px;
        padding: 0.25em 0.5rem;
        text-transform: uppercase;
        font-weight: 900;
        font-size: 11px;
        letter-spacing: .2px;
    } 
</style>