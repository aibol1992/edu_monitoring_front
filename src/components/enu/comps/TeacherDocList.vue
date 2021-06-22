<template>    
    <b-col lg="12">
        <b-col lg="12 my-3" >
            <h4>
                <span class="bd-content-title">{{$t('teacherModule.myDocuments')}}</span>
            </h4>
        </b-col>
        <b-col lg="12">
            <b-row>
                <b-col lg="6" class="mb-3">
                    <b-button  size="sm" class="mr-2"    block v-b-modal.modal>{{$t('teacherModule.newDocument')}}</b-button>
                </b-col>
                <b-col lg="2" class="mb-3">
                <b-button @click="toComplaintList" variant="outline-info"  size="sm" class="mr-2" block>
                    {{$t('enu.teacherDocList.appeal')}}  
                </b-button>  
                </b-col>
                <b-col lg="2" class="mb-3">
                    <b-button @click="toDecans"  v-if="hasRole('DECAN')" variant="outline-info" size="sm" class="mr-2" block>
                        {{$t('enu.teacherDocList.OtherDecanList')}} 
                    </b-button> 
                </b-col>

                <b-col lg="2" class="mb-3">
                    <b-button @click="toFacultyEmployee" v-if="hasRole('DECAN')" variant="outline-info" size="sm" class="mr-2" block>
                        {{$t('enu.teacherDocList.Employe')}}  
                    </b-button>  
                </b-col>

                <b-col  v-if="hasRole('DECAN')" >                 

                    <b-form v-on:submit.prevent="submitForm">
                        <h5 class="text-center">{{$t('enu.teacherDocList.departmentInfo')}}</h5>
                        
                        <table  class="table-bordered ">
                            
                            <tr>
                                <th>{{$t('enu.teacherDocList.cathedraCount')}}</th>
                                <th>
                                    <b-input 
                                        v-model="depForm.cathedraCount" 
                                        class="form-control"> 
                                    </b-input>
                                </th>                                
                            </tr>
                            <tr>
                                <th  style="width:10%;">{{$t('enu.teacherDocList.countLowerCathedra')}}</th>
                                <th  style="width:20%;">
                                    <b-input  
                                        v-model="depForm.countLowerCathedra" 
                                        class="form-control"> 
                                    </b-input>
                                </th>
                                
                            </tr>
                                <tr>
                                <th  style="width:10%;">{{$t('enu.teacherDocList.levelOfEducation')}}</th>
                                <th  style="width:20%;">
                                    <b-input 
                                    class="form-control"
                                        v-model="depForm.levelOfEducation"
                                        > 
                                    </b-input>
                                </th>
                                
                            </tr>
                                <tr>
                                <th  style="width:10%;">{{$t('enu.teacherDocList.bachelor')}}</th>
                                <th  style="width:20%;">
                                    <b-input  
                                        class="form-control"
                                        v-model="depForm.bachelor"
                                        > 
                                    </b-input>
                                </th>
                                
                            </tr> 
                            <tr>
                                <th  style="width:10%;">{{$t('enu.teacherDocList.magister')}}</th>
                                <th  style="width:20%;">
                                    <b-input  
                                        class="form-control"
                                        v-model="depForm.magister"
                                        >
                                    </b-input>
                                </th>
                                
                            </tr>
                                <tr>
                                <th  style="width:10%;">{{$t('enu.teacherDocList.doctoral')}}</th>
                                <th  style="width:20%;">
                                    <b-input  
                                        class="form-control"
                                        v-model="depForm.doctoral"
                                        > 
                                    </b-input>
                                    </th>
                                
                            </tr>  
                            
                        </table>
                        <br>
                        <b-col >
                        <!-- <b-button variant="outline-info" size="sm" class="float-right w-25 mr-2"  block>{{$t('system.submitButtonText')}}</b-button> -->
                        <b-button type="submit" variant="outline-info" size="sm" class="float-right w-25 mr-2">{{$t('system.submitButtonText')}}</b-button>
                        </b-col>

                                    
                    </b-form>  
                </b-col>    
                
               
            </b-row>
            <b-col lg="12">
                <b-row>
                    <b-col lg="3" class="mb-3">
                        <b-button @click="toDecans" variant="outline-info" v-if="hasRole('HEADCATHEDRA')" size="sm" class="mr-2" block>
                        {{$t('enu.teacherDocList.OtherCathedra')}} 
                        </b-button> 
                    </b-col>
                    <b-col lg="3" class="mb-3">
                        <b-button @click="toFacultyEmployee" variant="outline-info" v-if="hasRole('HEADCATHEDRA')" size="sm" class="mr-2" block>
                            {{$t('enu.teacherDocList.cathedraEmploye')}}  
                        </b-button>  
                    </b-col>
                    <!-- <b-col lg="2" class="mb-3">
                        <b-button @click="toYearPlan" variant="outline-secondary"  size="sm" class="mr-2" block>
                            {{$t('enu.teacherDocList.appeal')}}  
                        </b-button>  
                    </b-col> -->
                </b-row>
                    
            </b-col> 
           
          <b-row>
            <!-- <b-col lg="2" class="text-left">
                <strong>{{$t('system.recordCountText')}}:</strong> {{totalRows}}  
            </b-col> -->
               
        </b-row>
        </b-col>
        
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

                    <!-- block ashatin icon -->

                    <template #head(blockActions)="row">
                        <span class="text-info pl-2"><b-icon icon="chevron-compact-down" font-scale="1.5"></b-icon></span>
                    </template>
                    <template v-slot:cell(blockActions)="row">
                        <b-button @click="row.toggleDetails" 
                            variant="outline-info"  size="sm" >
                           <b-icon icon="chevron-compact-down" font-scale="1.5"></b-icon>
                        </b-button>
                    </template>
                    <!-- blocktin ishindegi document categoyalari  -->
                     <template v-slot:row-details="row">
                        <b-card>
                            <b-row>
                                <b-col lg="12">
                                    <h6>{{$t('enu.teacherDocListSunDocCatListTitle')}}</h6>
                                </b-col>
                            </b-row>
                                <b-table striped :fields="docCatFields" hover
                                    table-variant="warning" :items="row.item.docCats">

                                <template #head(docCatActions)="data">
                                    <span class="text-info pl-2"><b-icon icon="chevron-compact-down" font-scale="1.5"></b-icon></span>
                                </template>
                                <template v-slot:cell(docCatActions)="row">
                                    <b-button @click="row.toggleDetails" 
                                        variant="outline-info"  size="sm" >
                                        <b-icon icon="chevron-compact-down" font-scale="1.5"></b-icon>
                                    </b-button>    
                                </template>
                                <!-- docCatName name --> 
                                <template #head(docCatName)="data">
                                    <span class="text-info">{{$t(data.label)}}</span>
                                </template>
                                <template v-slot:cell(docCatName)="row">
                                    {{$i18n.locale()=='kz' ? row.item.docCatName : row.item.docCatNameRu}}
                                </template>
                            
                                <!-- maximum point -->
                                <template #head(maxPoint)="data">
                                    <span class="text-info">{{$t(data.label)}}</span>
                                </template>
                                                             
                                <!-- planned point -->
                                <template #head(plannedPoint)="data">
                                    <span class="text-info">{{$t(data.label)}}</span>
                                </template>
                                <!-- taken point -->
                                <template #head(takenPoint)="data">
                                    <span class="text-info">{{$t(data.label)}}</span>
                                </template>
                                 <template #head(appeal2)="data">
                                    <span class="text-info">{{$t(data.label)}}</span>
                                </template>
                                                             
                                <!-- categordin bashanda shigatin docummentter -->
                                <template v-slot:row-details="row">
                                    <b-card>
                                        <h6>{{$t('enu.documentList.title')}}</h6>
                                        <b-table striped :fields="docFields" hover
                                            table-variant="success" :items="row.item.docs">
                                            <!-- docCatName name --> 
                                            <template #head(docName)="data">
                                                <span class="text-info">{{$t(data.label)}}</span>
                                            </template>
                                            <template v-slot:cell(docName)="row">
                                                {{$i18n.locale()=='kz' ? row.item.docName : row.item.docNameRu}}
                                            </template>                                          
                                        
                                            <!-- maximum point ball -->
                                            <template #head(maxPoint)="data"> 
                                                <span class="text-info">{{$t(data.label)}}</span>
                                            </template>

                                            <template v-slot:cell(maxPoint)="row">
                                                {{row.item.docType==1 ? row.item.maxPoint : 
                                                     row.item.plannedPoint }}
                                            </template>


                                             <!-- <template #head(maxBall)="data">
                                                <span class="text-info">{{$t(data.label)}}</span>
                                            </template> -->

                                            <!-- planned point -->
                                            <template #head(appeal3)="data">
                                                <span class="text-info">{{$t(data.label)}}</span>
                                            </template>
                                            <template v-slot:cell(plannedPoint)="row">
                                                {{row.item.docType==1 ? row.item.maxPoint : 
                                                     row.item.plannedPoint }} 
                                            </template>  

                                            <!-- URL and doc-->
                                            <template #head(techdescription)="data">
                                                <span class="text-info">{{$t(data.label)}}</span>
                                            </template>

                                            <template #head(subdivision)="data">
                                                <span class="text-info">{{$t(data.label)}}</span>
                                            </template>
                                            <template v-slot:cell(subdivision)="row">
                                                {{$i18n.locale()=='kz' ? row.item.subdivisionName : row.item.subdivisionNameRu}}
                                            </template>  

                                            <template v-slot:cell(techdescription)="row">
                                                {{row.item.techdescription}}
                                                <br>
                                                <hr v-if="row.item.fileName!='' && row.item.fileName">
                                                <b-button variant="info" v-if="row.item.fileName!='' && row.item.fileName" size="sm" class="float-left" 
                                                     @click="downloadDoc(row.item.teacherDocRelId,row.item.fileName)">

                                                     {{$t('enu.teacherDocList.downloadDocument')}}
                                                </b-button>
                                            </template>                                              
                                           
                                            <!-- taken point -->
                                            <template #head(takenPoint)="data">
                                                <span class="text-info">{{$t(data.label)}}</span>
                                            </template>
                                            <template v-slot:cell(takenPoint)="row">
                                                <span class="text-danger">{{row.item.docStatus==1 ? 
                                                    row.item.plannedPoint : '0'}}</span>
                                            </template>
                                            
                                            <!-- docCatName name --> 
                                            <template #head(docActions)="data">
                                                <span class="text-info">{{$t(data.label)}}</span>
                                            </template>
                                            <template v-slot:cell(docActions)="row">
                                                <b-button variant="danger" size="sm" class="float-left"
                                                     @click="showConfirmModal(row.item.teacherDocRelId)">{{$t('system.deleteButton')}}</b-button>

                                                
                                               
                                            </template>
                                        </b-table>
                                        <b-row>
                                            <b-col lg="12" class="text-right py-2">
                                                <b-button size="sm" variant="warning" @click="row.toggleDetails">{{$t('enu.system.closeSubDocument')}}</b-button>
                                            </b-col>
                                        </b-row>
                                    </b-card>
                                </template>
                            </b-table>
                            <b-row>
                                <b-col lg="12" class="text-right py-2">
                                    <b-button size="sm" variant="info" @click="row.toggleDetails">{{$t('enu.system.closeSubCategory')}}</b-button>
                                </b-col>
                            </b-row>
                        </b-card>
                    </template>
                    <!-- block name --> 
                    <template #head(blockName)="data">
                        <span class="text-info">{{$t(data.label)}}</span>
                    </template>
                    <template v-slot:cell(blockName)="row">
                        {{$i18n.locale()=='kz' ? row.item.blockName : row.item.blockNameRu}}
                    </template>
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
                     <template #head(departmentName)="data">
                         <span class="text-info">{{$t(data.label)}}</span>
                    </template>           
                    <template v-slot:cell(departmentName)="row">
                         {{$i18n.locale()=='kz' ? row.item.departmentName : row.item.departmentNameRu}}
                    </template>
                    <!-- maximum point -->
                    <template #head(maxPoint)="data">
                        <span class="text-info">{{$t(data.label)}}</span>
                    </template>
                    <!-- planned point -->
                    <template #head(plannedPoint)="data">
                        <span class="text-info">{{$t(data.label)}}</span>
                    </template>
                    <!-- taken point -->
                    <template #head(takenPoint)="data">
                        <span class="text-info">{{$t(data.label)}}</span>
                    </template>
                    <template #head(intervalPercent)="data">
                        <span class="text-info">{{$t(data.label)}}</span>
                    </template>
                    <template #head(sizeRewards)="data">
                        <span class="text-info">{{$t(data.label)}}</span>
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
                <b-modal ref="confirm-modal" hide-footer :title="$t('system.confirmMsg')" @hide="hideModal">
                    <b-overlay :show="delOverlay" rounded="sm">
                        <!-- <div class="d-block text-center">
                            <h3>{{$t('system.confirmMsg')}}</h3>
                        </div> -->
                        <b-button class="mt-3 " size="sm" variant="outline-danger" block @click="deleteDocument">Ok</b-button>
                        <b-button class="mt-2" size="sm" variant="outline-warning" block @click="hideModal">Cancel</b-button>
                    </b-overlay>
                </b-modal>
                
            </b-col>
         

        </b-row>
        <AddTeacherDocument :refreshRecordTable="refreshRecordTable"/>
        
    </b-col>
        
</template>

<script>
import {apiDomain,getHeader} from "@/config/config";
import AddTeacherDocument from "@/components/enu/modal/AddTeacherDocument";

import ComplaintList from "@/components/enu/comps/ComplaintList";
import {mapState} from 'vuex';
import {TeacherFillDoc} from "@/components/enu/comps/TeacherFillDoc";

//import {EventBus} from '@/EventBus.js';
import axios from 'axios';
//import Vue from 'vue';
export default {
    name : "TeacherDocList",

    components:{
        AddTeacherDocument,
        ComplaintList,
        TeacherFillDoc
    },
    data(){
        return{
           
            docCatFields:[
                {
                    key: 'docCatActions',
                    label: 'enu.teacherDocList.categoryName',
                },

                {
                    key: 'docCatName',
                    label: 'enu.teacherDocList.categoryName',
                },
                {
                    key: 'maxPoint',
                    label: 'enu.blockForm.maxPoint',
                },
                {
                    key: 'plannedPoint',
                    label: 'enu.teacherDocList.plannedPoint',
                },
               
                {
                    key: 'takenPoint',
                    label: 'enu.teacherDocList.takenPoint',
                },
                {
                    key: 'appeal2',
                    label: 'enu.teacherDocList.appeal',
                }
            ],
            docFields:[
                {
                    key: 'docName',
                    label: 'enu.docForm.docName',
                    
                },
                {
                    key: 'subdivision',
                    label:'enu.teacherDocList.agreesubdivision',
                },
                // {
                //     key: 'comment',
                //     label:'enu.teacherDocList.agreesubdivision',
                // },
                {
                    key: 'techdescription',
                    label:'enu.teacherDocList.Techdescription',
                },
                {
                    key: 'maxPoint',
                    label: 'enu.blockForm.maxPointWr',
                
                },
               
               
               
                {
                    key: 'takenPoint',
                    label: 'enu.teacherDocList.takenPoint',
                }, 
                {
                    key: 'appeal3',
                    label: 'enu.teacherDocList.appeal',
                },               
                {
                    key: 'docActions',
                    label: 'enu.teacherDocList.docActions',
                }
                
            ],
            fields: [
                {
                    key: 'blockActions',
                    
                },
                {
                   key: 'lastName',
                   label: 'userList.lastName',
                },
                {
                   key: 'firstName',
                    label: 'userList.firstName',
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
                    key: 'maxPoint',
                    label: 'enu.blockForm.maxPoint',
                },
                
                {
                    key: 'plannedPoint',
                    label: 'enu.teacherDocList.plannedPoint',
                },
               
                {
                    key: 'takenPoint',
                    label: 'enu.teacherDocList.takenPoint',
                },
                {
                    key: 'intervalPercent',
                    label: 'enu.teacherDocList.intervalPercent',
                },
                {
                    key: 'sizeRewards',
                    label: 'enu.teacherDocList.sizeRewards',
                }
                
                
            ],
            isSmall:false,
            isBusy:false,
            totalRows:0,
            currentPage: 1,
            perPage: 20, 
            filter:"",
            selectedRows:[],
            delTeacherDocRelId :null,
            delOverlay:false,
            depForm:{
                refType:"departmentinfo",
                refId:0,
               cathedraCount:"",
               countLowerCathedra:"",
               levelOfEducation:"",
               bachelor:"",
               magister:"",
               doctoral:""              
              
            },
            defInfos:[]
           
        }
    },


    methods:{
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
        toDecans(){
            this.$router.push({name:"CommissionList"});
        },
        toFacultyEmployee(){
            this.$router.push({name:"CommissionList"});
        },
        toComplaintList(){
            this.$router.push({name:"ComplaintList"});
        },
        toYearPlan(){
            this.$router.push({name:"TeacherFillDoc"});
        },
       
        downloadDoc(teacherDocRelId,fileName){
            //alert("here ");
            axios.post(apiDomain+'/admin/enu/kpibuisness/downloaddoc',
                {
                    'teacherDocRelId':teacherDocRelId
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
       
        hideModal() {
            //alert("hide detected");
            this.delTeacherDocRelId=null;
            this.$refs['confirm-modal'].hide();
        },
        deleteDocument() {
            //alert("do something "+this.delTeacherDocRelId);  
            this.delOverlay=true;
            axios.post(apiDomain+'/admin/enu/kpibuisness/deltedoc',
            {'teacherDocRelId':this.delTeacherDocRelId},
            {headers:getHeader()})
            .then(()=>{
                this.delOverlay=false;
                this.$refs.recordTable.refresh(); 
                this.hideModal();   
            })
            .catch(error => {
                this.delOverlay=false;
                alert(error.message);
            });
            
        },
        showConfirmModal(teacherDocRelId){
            this.$refs['confirm-modal'].show();
            this.delTeacherDocRelId=teacherDocRelId;
            
        },
        onSelected(items){
            this.selectedRows=items;
        },

       getRefs(refType){
            axios.get(apiDomain+'/admin/delivery/refs/'+refType,{headers:getHeader()})
          .then(response=>{
              if(refType==19){
                  this.defInfos=this.response.data;
                   alert(JSON.stringify(response.data));
              }
              if(refType==15){
                  this.departments=response.data;
                 alert(JSON.stringify(response.data));
              }
             
                           
          })
          .catch(() => {
              //console.log(error.message)
              //alert("server dr aldaa uuslee");
          }
        ) 
        },
       
        submitForm(evt){
            evt.preventDefault();
           
            axios.post(apiDomain+'/admin/enu/ref/depinfo/',this.depForm,{headers:getHeader()})
            .then(()=>{
               
                let alertMsg = Vue.i18n.translate('system.successMsg');
                this.depForm={  
                    refType:"departmentinfo",
                    refId:0,                  
                    cathedraCount:"",
                    countLowerCathedra:"",
                    levelOfEducation:"",
                    bachelor:"",
                    magister:"",
                    doctoral:""        
              
                },
                this.$bvToast.toast(alertMsg, {
                    variant:localVariant,
                    title: Vue.i18n.translate('system.successTitle'),
                    autoHideDelay: 5000
                })
                  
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
            let promise = axios.post(apiDomain+'/admin/enu/kpibuisness/currentteacherdoclist',ctx,{headers:getHeader()});        

            return promise.then((response) => {
                const result = response.data;
                this.isBusy = false;
                this.totalRows=result.recordCount;
                  
                // alert(JSON.stringify(result));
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
        
        }
    },

    created(){
        this.getRefs(15);
         
       let promise = axios.post(apiDomain+'/admin/enu/kpi/doclist',ctx,{headers:getHeader()});
            return promise.then((response) => {
                const result = response.data;
                this.isBusy = false;
                this.totalRows=result.recordCount;
                //alert(JSON.stringify(result.items));
                return(result.items)
            })
            .catch(error => {
                this.isBusy = false
                alert(error.message);
                return [];
            });

    },

    computed:{
    ...mapState([
            'loginedUser'
        ])
    } 
}
</script>
