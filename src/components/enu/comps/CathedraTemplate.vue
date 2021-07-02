<template>    
    <b-row>
        <b-col lg="12">
            <h5 class="text-center text-info pl-2">{{$t('enu.teacherDocList.cathedraInfo')}}</h5>
       
        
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
                    @row-selected="onSelected"
                  
                    class="table-bordered"
                                       
                   >  
                   <template #head(countProfessor)="data">
                        <span class="text-info">{{$t(data.label)}}</span>
                    </template>
                    <template v-slot:cell(countProfessor)="row">
                        {{row.item.countProfessor}}
                    </template>
                     <template #head(ProfessorPercent="data">
                        <span class="text-info">{{$t(data.label)}}</span>
                    </template>
                    <template v-slot:cell(ProfessorPercent)="row">
                        {{row.item.ProfessorPercent}}
                    </template>
                    <template #head(scinsePercent)="data">
                        <span class="text-info">{{$t(data.label)}}</span>
                    </template>
                    <template v-slot:cell(scinsePercent)="row">
                        {{row.item.scinsePercent}}
                    </template>
                     <template #head(levelOfEducation)="data">
                        <span class="text-info">{{$t(data.label)}}</span>
                    </template>
                    <template v-slot:cell(levelOfEducation)="row">
                        {{row.item.levelOfEducation}}
                    </template>
                     <template #head(bachelor)="data">
                        <span class="text-info">{{$t(data.label)}}</span>
                    </template>
                    <template v-slot:cell(bachelor)="row">
                        {{row.item.bachelor}}
                    </template>
                     <template #head(magister)="data">
                        <span class="text-info">{{$t(data.label)}}</span>
                    </template>
                     <template v-slot:cell(magister)="row">
                        {{row.item.magister}}
                    </template>
                     <template #head(doctoral)="data">
                        <span class="text-info">{{$t(data.label)}}</span>
                    </template>
                    <template v-slot:cell(doctoral)="row">
                        {{row.item.doctoral}}
                    </template>
                    <!-- <tr>
                    <th  style="width:10%;">{{$t('enu.teacherDocList.countProfessor')}}</th>
                    <td  style="width:10%;" class="text-center" v-for="(r,i) in cathinfos" :key="i">{{r.countProfessor}}</td>
                </tr>
                <tr>
                    <th  style="width:10%;">{{$t('enu.teacherDocList.ProfessorPercent')}}</th>
                    <td  style="width:10%;" class="text-center" v-for="(r,i) in cathinfos" :key="i">{{r.professorPercent}}</td>
                </tr>
                <tr>
                    <th style="width:10%;">{{$t('enu.teacherDocList.scinsePercent')}}</th>
                    <td style="width:10%;" class="text-center" v-for="(r,i) in cathinfos" :key="i">{{r.scinsePercent}}</td>                       
                </tr>
                <tr>
                    <th  style="width:10%;">{{$t('enu.teacherDocList.levelOfEducation')}}</th>
                    <td style="width:10%;" class="text-center" v-for="(r,i) in cathinfos" :key="i">{{r.levelOfEducation}}</td>
                </tr>
                <tr>
                    <th style="width:10%;">{{$t('enu.teacherDocList.bachelor')}}</th>
                    <td style="width:10%;" class="text-center" v-for="(r,i) in cathinfos" :key="i">{{r.bachelor}}</td>
                </tr>
                <tr>
                    <th style="width:10%;">{{$t('enu.teacherDocList.magister')}}</th>
                    <td style="width:10%;" class="text-center" v-for="(r,i) in cathinfos" :key="i">{{r.magister}}</td>
                </tr>
                <tr>
                    <th style="width:10%;">{{$t('enu.teacherDocList.doctoral')}}</th>
                    <td style="width:10%;" class="text-center" v-for="(r,i) in cathinfos" :key="i">{{r.doctoral}}</td>
                </tr> -->

  
                </b-table>
                <br>

            
                <b-button variant="danger" class="float-right mr-2" size="sm"  @click="deleteRecord">{{$t('system.deleteButton')}}</b-button>
                <b-button variant="outline-info" size="sm" class="float-right mr-2" v-b-modal.depmodal>{{$t('system.newButton.adddata')}}</b-button>
            </b-col>          
        </b-col>
        
        <b-modal id="depmodal" :title="$t('about.department.info')" hide-footer >
        <b-form v-on:submit.prevent="submitForm" >
            <b-form-row class="mb-3">
                
                <b-col sm="auto" md="12">
                    <label for="cathedraCount">{{$t('enu.teacherDocList.cathedraCount')}}</label>
                    <b-form-input
                        id="cathedraCount"
                        v-model="depForm.cathedraCount" 
                        type="text"
                        required
                        
                    ></b-form-input>
                </b-col>
                <b-col sm="auto" md="12">
                    <label for="countLowerCathedra">{{$t('enu.teacherDocList.countLowerCathedra')}}</label>
                    <b-form-input
                        id="countLowerCathedra"
                        v-model="depForm.countLowerCathedra" 
                        type="text"
                        required
                        
                    ></b-form-input>
                </b-col>               
                <b-col sm="auto" md="12">
                    <label for="levelOfEducation">{{$t('enu.teacherDocList.levelOfEducation')}}</label>
                    <b-form-input
                        id="levelOfEducation"
                        v-model="depForm.levelOfEducation"
                        type="text"
                        required
                        
                    ></b-form-input>
                </b-col>
                 <b-col sm="auto" md="12">
                    <label for="bachelor">{{$t('enu.teacherDocList.bachelor')}}</label>
                    <b-form-input
                        id="bachelor"
                        v-model="depForm.bachelor" 
                        type="text"
                        required
                       
                    ></b-form-input>
                </b-col>
                  <b-col sm="auto" md="12">
                    <label for="magister">{{$t('enu.teacherDocList.magister')}}</label>
                    <b-form-input
                        id="magister"
                        v-model="depForm.magister"
                        type="text"
                        required
                     
                    ></b-form-input>
                </b-col>
                 <b-col sm="auto" md="12">
                    <label for="doctoral">{{$t('enu.teacherDocList.doctoral')}}</label>
                    <b-form-input
                        id="doctoral"
                        v-model="depForm.doctoral"
                        type="text"
                        required
                     
                    ></b-form-input>
                </b-col>
                
            </b-form-row>

            <b-button type="submit" variant="primary" class="mr-2">{{$t('system.submitButtonText')}}</b-button>
            <b-button type="reset" variant="danger">{{$t('system.cancelButtonText')}}</b-button>
        
        </b-form>    
    </b-modal>  
        
          
    </b-row>
    
</template>

<script>
import {apiDomain,getHeader} from "@/config/config";
import AddDepartment from "@/components/enu/modal/AddDepartment";
import {EventBus} from '@/EventBus.js';
import axios from 'axios';
import Vue from 'vue';
export default {
    name : "DecanTemplate",
    components:{
        AddDepartment
    },
    data(){
        return{
            fields: [
             
                 {
                    key: 'countProfessor',
                    label: 'enu.teacherDocList.countProfessor',
                },
                 {
                    key: 'ProfessorPercent',
                    label: 'enu.teacherDocList.ProfessorPercent',
                },
                {
                    key: 'scinsePercent',
                    label: 'enu.teacherDocList.scinsePercent',
                },

                 {
                    key: 'levelOfEducation',
                    label: 'enu.teacherDocList.levelOfEducation',
                },
                 {
                    key: 'bachelor',
                    label: 'enu.teacherDocList.bachelor',
                },
                 {
                    key: 'magister',
                    label: 'enu.teacherDocList.magister',
                },
                {
                    key: 'doctoral',
                    label: 'enu.teacherDocList.doctoral',
                },
                
            ],
            isSmall:false,
            isBusy:false,
            totalRows:0,
            currentPage: 1,
            perPage: 20, 
            filter:"",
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
            
        }
    },
    methods:{
         onSelected(items){
            this.selectedRows=items;
        },

        deleteRecord(){
            let warn = confirm(Vue.i18n.translate('system.confirmMsg'));

            if(warn){
                if(this.selectedRows.length>0){
                    let o = new Object();

                    o.selectedRows=this.selectedRows;
                    o.type='enu_about_department';
                    axios.post(apiDomain+'/admin/delivery/deleteInfo',o,{headers:getHeader()})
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

        deleteDocument() {
            // alert("do something "+this.delTeacherDocRelId);  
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


       clearForm(){
           this.depForm={  
            refType:"departmentinfo",
            refId:0,                  
            cathedraCount:"",
            countLowerCathedra:"",
            levelOfEducation:"",
            bachelor:"",
            magister:"",
            doctoral:""        
            
            }
        },
        

        refreshRecordTable(){
            this.$refs.deparmentTable.refresh();
            
        },

        submitForm(evt){
            evt.preventDefault();           
            

            axios.post(apiDomain+'/admin/enu/ref/depinfo/',this.depForm,{headers:getHeader()})
            .then(()=>{
            
                this.$bvModal.hide('depmodal')                
                this.clearForm();                
                this.refreshRecordTable();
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
            //alert("yes");
            this.isBusy = true;
            let promise = axios.post(apiDomain+'/admin/enu/kpi/departmentInfo',ctx,{headers:getHeader()});
            return promise.then((response) => {
                const result = response.data;
                this.isBusy = false;
                this.totalRows=result.recordCount;
                alert(JSON.stringify(result));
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
    }
}
</script>
<style scoped>

</style>