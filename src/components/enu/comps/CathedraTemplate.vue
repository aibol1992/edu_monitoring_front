<template>
    <b-row>
        <b-col lg="12">
            <h5 class="text-center text-info pl-2">{{$t('enu.teacherDocList.cathedraInfo')}}</h5> 
            <table class="table-bordered"> 
                                                     
                <tr>
                    <th  style="width:10%;">{{$t('enu.teacherDocList.countProfessor')}}</th>
                    <td  style="width:10%;" class="text-center" v-for="(r,i) in cathinfos" :key="i">{{r.countProfessor}}</td>
                </tr>
                <tr>
                    <th  style="width:10%;">{{$t('enu.teacherDocList.ProfessorPercent')}}</th>
                    <td  style="width:10%;" class="text-center"  v-for="(r,i) in cathinfos" :key="i">{{r.professorPercent}}</td>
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
                </tr>

            </table> 
            <br>
            <b-col >
                <!-- <b-button variant="outline-info"  size="sm" class="float-right "  @click="updateRecord" >{{$t('system.updateButton')}}</b-button> -->
                 <b-button variant="outline-info" size="sm" class="float-right mr-2" v-b-modal.cathmodal>{{$t('system.newButton.adddata')}}</b-button>                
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
                    <label for="countLowerCathedra">{{$t('enu.teacherDocList.ProfessorPercent')}}</label>
                    <b-form-input
                        id="countLowerCathedra"
                        v-model="cathForm.professorPercent" 
                        type="text"
                        required
                        
                    ></b-form-input>
                </b-col> 
               
                <b-col sm="auto" md="12">
                    <label for="countLowerCathedra">{{$t('enu.teacherDocList.scinsePercent')}}</label>
                    <b-form-input
                        id="countLowerCathedra"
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

    props:['refreshRecordTable'],

    data(){
        return{
            cathForm:{
                refType:"cathedrainfo",
                refId:0,
                cathedraCount:"",
                countLowerCathedra:"",
                levelOfEducation:"",
                bachelor:"",
                magister:"",
                doctoral:""            
            },
            cathinfos:[]

            
        
        }
    },


    methods:{
    

        hideModal() {
            //alert("hide detected");
            this.delTeacherDocRelId=null;
            this.$refs['confirm-modal'].hide();
        },
        clearForm(){
        this.cathForm={  
            refType:"cathedrainfo",
            refId:0,                  
            countProfessor:"",
            professorPercent:"",
            scinsePercent:"",
            levelOfEducation:"",
            bachelor:"",
            magister:"",
            doctoral:""   
            }
        },

        submitForm(evt){
            evt.preventDefault();           
            

            axios.post(apiDomain+'/admin/enu/ref/cathinfo/',this.cathForm,{headers:getHeader()})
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

        getRefs(refType){
            this.isBusy = true;
            axios.get(apiDomain+'/admin/delivery/refs/'+refType,{headers:getHeader()})
            .then(response=>{
            this.isBusy = false;
            if(refType==20){
                
                this.cathinfos=response.data;
                //alert(JSON.stringify(response.data));
            }
                
                        
        })
        .catch(() => {
            //console.log(error.message)
            //alert("server dr aldaa uuslee");
        })
         
        },
    
    },
    created(){
      this.getRefs(20);
    },
}
</script>
