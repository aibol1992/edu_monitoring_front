<template>    
    <b-row>
        <b-col lg="12">
            <h5 class="text-center text-info pl-2">{{$t('enu.teacherDocList.cathedraInfo')}}</h5>
       
        
            <b-col lg="12" class="pt-2">
                <b-table 
                 ref="recTable"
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
                     <template #head(ProfessorPercent)="data">
                        <span class="text-info">{{$t(data.label)}}</span>
                    </template>
                    <template v-slot:cell(ProfessorPercent)="row">
                        {{row.item.professorPercent}}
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
                   
  
                </b-table>
                <br>

            
                <b-button v-if="hasRole('ROLE_HEADCATHEDRA')" variant="danger" class="float-right mr-2" size="sm"  @click="deleteRecord">{{$t('system.deleteButton')}}</b-button>
                <b-button v-if="hasRole('ROLE_HEADCATHEDRA')" variant="outline-info" size="sm" class="float-right mr-2" v-b-modal.cathmodal>{{$t('system.newButton.adddata')}}</b-button>              
            </b-col>          
        </b-col>
        
        <b-modal id="cathmodal" :title="$t('about.department.info')" hide-footer >
        <b-form v-on:submit.prevent="submitForm">
            <b-form-row class="mb-3">
                
                 <b-col sm="auto" md="12">
                    <label for="cathedraCount">{{$t('enu.teacherDocList.countProfessor')}}</label>
                    <b-form-input
                        id="cathedraCount"
                        v-model="cathForm.countProfessor" 
                        type="text"
                        required
                        
                    ></b-form-input>
                </b-col>
                <b-col sm="auto" md="12">
                    <label for="professorPercent">{{$t('enu.teacherDocList.ProfessorPercent')}}</label>
                    <b-form-input
                        id="professorPercent"
                        v-model="cathForm.professorPercent" 
                        type="text"
                        required
                        
                    ></b-form-input>
                </b-col> 
               
                <b-col sm="auto" md="12">
                    <label for="scinsePercent">{{$t('enu.teacherDocList.scinsePercent')}}</label>
                    <b-form-input
                        id="scinsePercent"
                        v-model="cathForm.scinsePercent" 
                        type="text"
                        required
                        
                    ></b-form-input>
                </b-col>                             
                <b-col sm="auto" md="12">
                    <label for="levelOfEducation">{{$t('enu.teacherDocList.levelOfEducation')}}</label>
                    <b-form-input
                        id="levelOfEducation"
                        v-model="cathForm.levelOfEducation"
                        type="text"
                        required
                        
                    ></b-form-input>
                </b-col>
                 <b-col sm="auto" md="12">
                    <label for="bachelor">{{$t('enu.teacherDocList.bachelor')}}</label>
                    <b-form-input
                        id="bachelor"
                        v-model="cathForm.bachelor" 
                        type="text"
                        required
                       
                    ></b-form-input>
                </b-col>
                  <b-col sm="auto" md="12">
                    <label for="magister">{{$t('enu.teacherDocList.magister')}}</label>
                    <b-form-input
                        id="magister"
                        v-model="cathForm.magister"
                        type="text"
                        required
                     
                    ></b-form-input>
                </b-col>
                 <b-col sm="auto" md="12">
                    <label for="doctoral">{{$t('enu.teacherDocList.doctoral')}}</label>
                    <b-form-input
                        id="doctoral"
                        v-model="cathForm.doctoral"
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
import axios from 'axios';
import Vue from "vue";
export default {
    name : "CathedraTemplate",  

   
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
             cathForm:{
                refType:"departmentinfo",
            refId:0,
            cathedraCount:"",
            countLowerCathedra:"",
            scinsePercent:"",
            levelOfEducation:"",                  
            countProfessor:"",
            professorPercent:"", 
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

        hideModal() {
            //alert("hide detected");
            this.delTeacherDocRelId=null;
            this.$refs['confirm-modal'].hide();
        },
        clearForm(){
        this.cathForm={  
            refType:"departmentinfo",
            refId:0,
            cathedraCount:"",
            countLowerCathedra:"",
            scinsePercent:"",
            levelOfEducation:"",                  
            countProfessor:"",
            professorPercent:"", 
            bachelor:"",
            magister:"",
            doctoral:""   
            }
        },
         refreshRecordTable(){
            this.$refs.recTable.refresh();
        },

        submitForm(evt){
            evt.preventDefault();           
            

            axios.post(apiDomain+'/admin/enu/ref/depinfo/',this.cathForm,{headers:getHeader()})
            .then(()=>{
            
                this.$bvModal.hide('cathmodal')                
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
                // alert(JSON.stringify(result));
                return(result.items)
            })
            .catch(error => {
                this.isBusy = false
                alert(error.message);
                return [];
            });
        },
       
    }
}
</script>
<style scoped>

</style>