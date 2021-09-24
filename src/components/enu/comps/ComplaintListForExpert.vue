<template>    
    <b-col lg="12">
        <b-row>
        <b-col lg="11">
            <br>
            <h3>
                <span class="bd-content-title">{{$t('enu.teacherDocList.fillTitle')}}</span>
            </h3>
        </b-col>
        <b-col lg="1"> 
            <br>
                <b-button  @click="toCommissionList" variant="btn btn-outline-info" class="mr-2">{{$t('system.backbutton')}}</b-button> 
        </b-col> 
        </b-row>
        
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
                    <template #head(lastName)="data">
                        <span class="text-info">{{$t(data.label)}}</span>
                    </template>
                     <template v-slot:cell(lastName)="row">
                        {{row.item.lastName}}
                    </template>
                    <!--  -->
                    <template #head(firstName)="data">
                        <span class="text-info">{{$t(data.label)}}</span>
                    </template>
                    <template v-slot:cell(fistName)="row">
                        {{row.item.firstName}}
                    </template> 
                    <template #head(thirName)="data">
                         <span class="text-info">{{$t(data.label)}}</span>
                     </template>
                     <template v-slot:cell(thirName)="row">
                        {{row.item.thirName}}
                    </template> 
                     <template #head(departmentName)="data">
                         <span class="text-info">{{$t(data.label)}}</span>
                    </template>           
                    <template v-slot:cell(departmentName)="row">
                         {{$i18n.locale()=='kz' ? row.item.departmentName : row.item.departmentNameRu}}
                    </template>
                    <template #head(cathedraName)="data">
                        <span class="text-info">{{$t(data.label)}}</span>
                    </template>                  

                    <template #head(blockName)="data">
                        <span class="text-info">{{$t(data.label)}}</span>
                    </template>
                    <template v-slot:cell(blockName)="row">
                        {{$i18n.locale()=='kz' ? row.item.blockName : row.item.blockNameRu}}
                    </template>
                    <template #head(docCatName)="data">
                        <span class="text-info">{{$t(data.label)}}</span>
                    </template>
                    <template v-slot:cell(docCatName)="row">
                        {{ row.item.docCatName }}
                    </template>
                    <template #head(docName)="data">
                        <span class="text-info">{{$t(data.label)}}</span>
                    </template>
                    <template v-slot:cell(docName)="row">
                        {{row.item.docName}}
                    </template>                    
                  
                    <template #head(subdivision)="data">
                        <span class="text-info">{{$t(data.label)}}</span>
                    </template>
                    <template v-slot:cell(subdivision)="row">
                        {{$i18n.locale()=='kz' ? row.item.subdivisionName : row.item.subdivisionNameRu}}
                    </template> 
                    <template #head(docwarning)="data">
                        <span class="text-info">{{$t(data.label)}}</span>
                    </template>
                    <template v-slot:cell(docwarning)="row">
                        {{row.item.docWarning }}
                        <!-- {{row.item}} -->
                        <br>
                        <hr v-if="row.item.fileName!='' && row.item.fileName">
                        <b-button variant="warning" size="sm" class="float-left" 
                                v-if="row.item.fileName!='' && row.item.fileName" @click="downloadCompDoc(row.item.complaintId,row.item.fileName,row.item.userId)">
                                
                                {{$t('enu.teacherDocList.downloadDocument')}}
                        </b-button>
                            
                        <br>
                    </template>
                    <template #head(docActions)="data">
                        <span class="text-info">{{$t(data.label)}}</span>
                    </template>
                    <template v-slot:cell(docActions)="ac">
                            <b-button  block v-b-modal.modal id=agree variant="info"  size="sm" class="mr-2" @click="changeConfirm(ac,1)">
                            {{$t('commissionList.agree')}}
                        </b-button>  
                        <br>
                        <br>
                        <b-button variant="danger" size="sm" class="mr-2" @click="changeConfirm(ac,0)">
                            {{$t('commissionList.disagree')}}
                        </b-button>
                        
                        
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
        <AddDocRelComplaint :refreshRecordTable="refreshRecordTable"/>
    </b-col>    
</template>

<script>
import {apiDomain,getHeader} from "@/config/config";
import AddDocRelComplaint from "@/components/enu/modal/AddDocRelComplaint";
import CommissionList from "@/components/enu/comps/CommissionList";
import {EventBus} from '@/EventBus.js';
import axios from 'axios';
import Vue from 'vue';
export default {
    name : "ComplaintList",
    components:{
        AddDocRelComplaint,
        CommissionList
        
    },
    data(){
        return{
        
            fields: [
                {
                   key: 'lastName',
                   label: 'userList.lastName',
                },
                {
                   key: 'firstName',
                   label: 'userList.firstName',
                },
                {
                   key: 'thirName',
                   label: 'userList.thirName',
                },
                {
                 key: 'departmentName',
                 label: 'userList.departmentName',
                },
                {
                    key: 'cathedraName',
                    label: 'userList.cathedraName',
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
                    
                    
                },
                {
                    key: 'docActions',
                    label: 'enu.teacherDocList.docActions',
                }

            
            ],
            isSmall:false,
            isBusy:false,
            totalRows:0,
            currentPage:1,
            perPage: 20, 
            filter:"",
            selectedRows:[],
         


        }
    },
    methods:{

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
        onSelected(items){
            this.selectedRows=items;
        },
        downloadCompDoc(comaplaintId,fileName,userId){
            // alert(comaplaintId +" "+ fileName+" "+ userId );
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
      

        
        recordProvider(ctx){
            // alert("yes");
            this.isBusy = true;
            let promise = axios.post(apiDomain+'/admin/enu/kpi/complaintlistforcheck',ctx,{headers:getHeader()});
            return promise.then((response) => {
                const result = response.data;
                this.isBusy = false;
                this.totalRows=result.recordCount;
                //   alert(JSON.stringify(result));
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
        toCommissionList(){
            this.$router.push({name:"CommissionList"});
        }
        
    },
   
}
</script>
<style scoped>

</style>