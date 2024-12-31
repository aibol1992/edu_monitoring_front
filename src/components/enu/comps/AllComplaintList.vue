<template>    
    <b-col lg="12">
        <b-row>
            <b-col>
                <b-row>
                    <b-col class="pt-5">                        
                        <h3>
                            <span class="bd-content-title">{{$t('enu.teacherDocList.fillTitle')}}</span>
                        </h3>                        
                    </b-col>

                    <b-col class="pt-5 text-right">
                        <div class="no-print">
                            <b-button class="text-right no-print" @click="printPage" variant="outline-primary">
                            <!-- {{$t('enu.teacherDocList.FillDocPrint')}} -->
                             <b-icon class="no-print" icon="printer" scale="1.5"></b-icon>
                            </b-button>
                        </div>                                         
                        
                    </b-col>
                </b-row>
            </b-col>
            
        </b-row>
     
        <br>
        <b-row>
            <!-- <b-col lg="3" class="form-control-sw w-100"  >
                <b-form-input                       
                    v-model="filter"
                    type="search"
                    id="colorInput"
                    size="sm"
                    :placeholder="$t('system.searchText')"
                ></b-form-input>
            </b-col> -->
                                  
            <b-col lg="3">                    
                <select class="form-control w-100"
                    id="departmentId"
                    v-model="departmentId"  
                    @change="refreshTable()"
                    :placeholder="$t('system.searchText')"
                    
                    >
                    <option value=0>{{$t('enu.docDepartmentList.chooseBlock')}}</option>

                    <option v-for="(d,k) in departments" :key="k" :value="d.departmentId"> 
                    {{$i18n.locale()=='kz' ? d.departmentName : d.departmentNameRu}}    
                    </option>
                </select>                
            </b-col>
            <b-col lg="3">
                <select 
                v-model="subdivisionId" 
                @change="refreshTable()"
                required                  
                id="subdivisionId"   
                class="form-control ">                        
                    <option value=0>{{$t('enu.addDocument.subdivision')}}</option>
                    <option v-for="(sd,k) in subdivisions" :key="k" :value="sd.subdivisionId"> 
                            {{$i18n.locale()=='kz' ? sd.subdivisionName : sd.subdivisionNameRu}}    
                    </option>
                </select>
            </b-col> 
            <b-col lg="3">                    
                <select class="form-control w-100"
                    id="show"
                    v-model="show"  
                    @change="refreshTable()"
                    :placeholder="$t('system.searchText')"                    
                    >                    
                    <option value=0>{{$t('enu.repUniver.totalDepParticipat')}}</option>
                    <option value=1>{{$t('enu.teacherDocList.viewed')}}</option>
                    <option value=2>{{$t('enu.teacherDocList.notViewed')}}</option>
                </select>                
            </b-col>
               
            <!-- <b-col lg="3">                    
                <select class="form-control-sw w-100"
                    id="cathedraId"
                    v-model="cathedraId"  
                    @change="refreshTable()"
                    :placeholder="$t('system.searchText')"
                    >
                    <option value=0>{{$t('comboChooseText.cathedra')}}</option>
                    <option v-for="(c,k) in cathedraes.filter(c=>c.departmentId==departmentId)" 
                        :key="k" :value=c.cathedraId>
                        {{$i18n.locale()=='kz' ? c.cathedraName : c.cathedraNameRu}}
                    </option> 
                        
                </select>                
            </b-col> -->
        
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
                    @change="refreshTable()"
                    :per-page="perPage"
                    :filter="filter"
                    :select-mode="'multi'"
                    
                    
                    selected-variant="danger"
                    @row-selected="onSelected">
                    <template #head(fullName)="data">
                        <span class="text-clr">{{$t(data.label)}}</span>
                    </template>
                     <template v-slot:cell(fullName)="row">
                        {{row.item.lastName+" "+row.item.firstName+" "+row.item.thirName}}
                    </template>
                 
                    
                   
                     <template #head(departmentName)="data">
                         <span class="text-clr">{{$t(data.label)}}</span>
                    </template>           
                    <template v-slot:cell(departmentName)="row">
                         {{$i18n.locale()=='kz' ? row.item.departmentName+' --> ' : row.item.departmentNameRu+' --> '}}{{$i18n.locale()=='kz' ? row.item.cathedraName : row.item.cathedraNameRu}}
                    </template>
                                  

                    <template #head(blockName)="data">
                        <span class="text-clr">{{$t(data.label)}}</span>
                    </template>
                    <template v-slot:cell(blockName)="row">
                        <span style="max-width:300px; word-wrap:break-word; display:inline-block;">{{$i18n.locale()=='kz' ? row.item.blockName : row.item.blockNameRu}}</span>
                    </template>
                    <template #head(docCatName)="data">
                        <span class="text-clr">{{$t(data.label)}}</span>
                    </template>
                    <template v-slot:cell(docCatName)="row">
                        <span style="max-width:300px; word-wrap:break-word; display:inline-block;">{{ row.item.docCatName }}</span>
                    </template>
                    <template #head(docName)="data">
                        <span class="text-clr">{{$t(data.label)}}</span>
                    </template>
                    <template v-slot:cell(docName)="row">
                        <span style="max-width:300px; word-wrap:break-word; display:inline-block;">{{row.item.docName}}</span>
                    </template>                    
                  
                    <template #head(subdivision)="data">
                        <span class="text-clr">{{$t(data.label)}}</span>
                    </template>
                    <template v-slot:cell(subdivision)="row">
                        <span style="max-width:250px; word-wrap:break-word; display:inline-block;">{{$i18n.locale()=='kz' ? row.item.subdivisionName : row.item.subdivisionNameRu}}</span>
                    </template> 
                    <template #head(docwarning)="data">
                        <span class="text-clr" >{{$t(data.label)}}</span>
                    </template>
                    <template  v-slot:cell(docwarning)="row">                         
                       <span style="max-width:300px; word-wrap:break-word; display:inline-block;">
                            {{row.item.docWarning }}
                            <hr v-if="row.item.fileName!='' && row.item.fileName">
                            <b-button variant="warning" size="sm" class="float-left" 
                                v-if="row.item.fileName!='' && row.item.fileName" @click="downloadCompDoc(row.item.complaintId,row.item.fileName,row.item.userId)">                                                            
                            <b-icon icon="download"></b-icon>
                            <!-- {{$t('enu.teacherDocList.downloadDocument')}} -->
                        </b-button>
                        <br>
                       </span>
                    </template>
                     <template #head(agreeComment)="data">
                        <span class="text-clr" >{{$t(data.label)}}</span>
                    </template>
                    <template v-slot:cell(agreeComment)="row">
                        <span style="max-width:200px; word-wrap:break-word; display:inline-block;">{{row.item.desagreeComment}}</span>
                    </template>  
                    <template #head(status)="data">
                        <span class="text-clr">{{$t(data.label)}}</span>
                    </template>
                    <template v-slot:cell(status)="row" >
                        <b-alert variant="primary" class="status"  show v-if="row.item.checkedUserId!=null" >{{$t('enu.teacherDocList.viewed')}}</b-alert>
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
     
    </b-col>    
</template>

<script>
import {apiDomain,getHeader,logoutMain} from "@/config/config";

import {EventBus} from '@/EventBus.js';
import axios from 'axios';
import {mapState} from 'vuex';
import Vue from 'vue';

export default {
    name : "AllComplaintList",
    components:{
      
        
    },
    
    data(){
        return{
        
            fields: [
                {
                   key: 'fullName',
                   label: 'userPage.fullName',
                },
                
                {
                 key: 'departmentName',
                 label: 'userList.departmentName',
                },
                               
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
                    thStyle:{"overflow-wrap":"anywhere"}
                   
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
            currentPage:1,
            perPage: 100,             
            filter:"",
            selectedRows:[],
            departments:[],
            departmentId:0,
            show:0,
            subdivisionId:0
        }
    },
    methods:{
        printPage(){
            window.print();
        },
      
        onSelected(items){
            this.selectedRows=items;
        },
        postConfirm(docRow,isExpert){ 
            //alert(JSON.stringify(docRow));   
            EventBus.$emit('postTechConfirm',docRow.item.userId,docRow.item.blockId,docRow.item.userName,isExpert);  
        },         
          
        changeConfirm(docRow){
            EventBus.$emit('changeTeacherConfirm',docRow.item.complaintId);
        },
        
        hasRole(roleName){
            let roleNames = this.loginedUser.roles;
            if(roleNames.length>0){
                //alert(JSON.stringify(roleNames));
                for(let r=0;r<roleNames.length;r++){
                    if(roleNames[r].roleName===roleName){
                        return true;
                    }
                }
            }
            else{
                return false;
            }
        
        },       

        deleteRecord(){
            let warn = confirm(Vue.i18n.translate('system.confirmMsg'));

            if(warn){
                if(this.selectedRows.length>0){
                    let o = new Object();

                    o.selectedRows=this.selectedRows;
                    o.type='enu_complaint';
                    axios.post(apiDomain+'/admin/delivery/deleteref',o,{headers:getHeader()})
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
       
        downloadCompDoc(comaplaintId,fileName,userId){
            //   alert(comaplaintId +" "+ fileName+" "+ userId );
            //  let userId = row.item.userId;
            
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

        refreshTable(){
            this.$refs.recordTable.refresh();
        },

        getRefs(refType){
            axios.get(apiDomain+'/admin/delivery/refs/'+refType,{headers:getHeader()})
            .then(response=>{
                if(refType==3){
                    this.userRoles=this.userRoles.concat(response.data);
                }
                if(refType==15){
                    this.departments=response.data;
                    // alert(JSON.stringify(response.data));
                }
                if(refType==21){
                    this.cathedraes=response.data;
                //    alert(JSON.stringify(response.data));
                }
                if(refType==18){
                    this.roles=response.data;
                }
                        
                            
            })
            .catch((error) => {
                if(error.message=="Request failed with status code 401"){                    
                    this.$bvToast.toast(Vue.i18n.translate('system.inTime')+"!!!",{
                    title: Vue.i18n.translate('system.errorTitle'),
                    toaster: 'b-toaster-top-center',
                    autoHideDelay: 5000,
                    variant:"danger",
                    })
                    setTimeout(logoutMain,3000);      
                }else{
                    this.$bvToast.toast(error.message,{
                    title: Vue.i18n.translate('system.errorTitle'),
                    toaster: 'b-toaster-top-center',
                    autoHideDelay: 5000,
                    variant:"danger",
                    })
                }
                return [];
            }
        ) 
        },
        getRefsDoc(refType){
            axios.post(apiDomain+'/admin/enu/ref/getdatalist',{refType:refType},{headers:getHeader()})
                .then(response=>{
                    if(refType=='block'){
                        this.blocks=response.data;
                    }
                    if(refType=='docCat'){
                       // alert(JSON.stringify(response.data));
                        this.docCats=response.data;
                    }
                    if(refType=='docForComplaint'){
                        //alert(JSON.stringify(response.data));
                        this.docs=response.data;                        
                    }
                    if(refType=='subdivision'){
                        //alert(JSON.stringify(response.data));
                        this.subdivisions=response.data;
                    }
                })
                .catch(() => {
                    //console.log(error.message)
                    //alert("server dr aldaa uuslee");
                }
            ) 
        },
        
        recordProvider(ctx){
            this.isBusy = true;
            ctx.departmentId=this.departmentId;
            ctx.subdivisionId=this.subdivisionId;
            ctx.show=this.show;            
            let promise = axios.post(apiDomain+'/admin/enu/kpi/complaintlistforsuperviser',ctx,{headers:getHeader()});
            return promise.then((response) => {
                const result = response.data;
                this.isBusy = false;
                this.totalRows=result.recordCount;
                   //alert(JSON.stringify(result));
                return(result.items)
            })
            .catch(error => {
                this.isBusy = false;
                if(error.message=="Request failed with status code 401"){                    
                    this.$bvToast.toast(Vue.i18n.translate('system.inTime')+"!!!",{
                    title: Vue.i18n.translate('system.errorTitle'),
                    toaster: 'b-toaster-top-center',
                    autoHideDelay: 5000,
                    variant:"danger",
                    })
                    setTimeout(logoutMain,3000);      
                }else{
                    this.$bvToast.toast(error.message,{
                    title: Vue.i18n.translate('system.errorTitle'),
                    toaster: 'b-toaster-top-center',
                    autoHideDelay: 5000,
                    variant:"danger",
                    })
                }
                return [];
            });
        },
        refreshRecordTable(){
            this.$refs.recordTable.refresh();
        },
        toCommissionList(){
            this.$router.push({name:"CommissionList"});
        },
        toTeacherDocList(){
            this.$router.push({name:"TeacherDocList"});
        }
        
    },
    created(){
        // this.downGradeCat(ctx);
        this.getRefs(17);        
        this.getRefs(3);
        this.getRefs(15);
        this.getRefs(18);
        this.getRefs(21);       
        this.getRefsDoc("subdivision");
       

    },
    
    computed:{
    ...mapState([
            'loginedUser'
        ])
    } 
   
}
</script>
<style scoped>
    .extra-width {
        max-width: 300px;
        background: yellow;
    }

    .truncate {
        width: 250px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    }
    @media print
    {    
        .no-print, .no-print *
        {
            display: none !important;
        }
    }
    @media print
    {    
        .show-print, .show-print *
        {
            display: show !important;
            width:100% !important;
        }
    }
    .status{
        border-radius: 10px;
        padding: 0.25em 0.5rem;
        text-transform: uppercase;
        font-weight: 900;
        font-size: 11px;
        letter-spacing: .2px;
    } 
</style>

