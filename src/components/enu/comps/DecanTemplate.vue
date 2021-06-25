<template>
    <b-row>
        <b-col lg="12">
            <h5 class="text-center text-info pl-2">{{$t('enu.teacherDocList.departmentInfo')}}</h5> 
            
            <table  ref="recordTable" class="table-bordered"   striped hover selectable
                    :items="recordProvider" 
                    :fields="fields"
                    :busy.sync="isBusy"
                    :current-page="currentPage"                   
                    :per-page="perPage"
                    :filter="filter"
                    :select-mode="'multi'"            
                    selected-variant="danger">                                                      
                <tr>
                    <th style="width:10%;">{{$t('enu.teacherDocList.cathedraCount')}}</th>
                    <td style="width:10%;" v-for="(r,i) in deps" :key="i" class="text-center" > {{r.cathedraCount}}</td>                                                                
                </tr>
                <tr>
                    <th style="width:10%;">{{$t('enu.teacherDocList.countLowerCathedra')}}</th>
                    <td style="width:10%;" class="text-center" v-for="(r,i) in deps" :key="i">{{r.countLowerCathedra}}</td>                       
                </tr>
                <tr>    
                    <th style="width:10%;" >{{$t('enu.teacherDocList.levelOfEducation')}}</th>
                    <td style="width:10%;" class="text-center" v-for="(r,i) in deps" :key="i">{{r.levelOfEducation}}</td>
                </tr>
                <tr>
                    <th style="width:10%;">{{$t('enu.teacherDocList.bachelor')}}</th>
                    <td style="width:10%;" class="text-center" v-for="(r,i) in deps" :key="i">{{r.bachelor}}</td>
                </tr>                
                <tr>
                    <th style="width:10%;">{{$t('enu.teacherDocList.magister')}}</th>
                    <td style="width:10%;" class="text-center" v-for="(r,i) in deps" :key="i">{{r.magister}}</td>
                </tr>
                <tr>
                    <th style="width:10%;">{{$t('enu.teacherDocList.doctoral')}}</th>
                    <td style="width:10%;" class="text-center" v-for="(r,i) in deps" :key="i" >{{r.doctoral }}</td>
                </tr>
                
            </table> 
            <br>
            <b-col >
                <!-- <b-button variant="outline-info" size="sm" class="float-right "  @click="updateRecord" >{{$t('system.updateButton')}}</b-button> -->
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
import axios from 'axios';
export default {
    name : "DecanTemplate",


    data(){

        return{        
            deps :[],
            isBusy:true,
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
         hideModal() {
            //alert("hide detected");
            this.delTeacherDocRelId=null;
            this.$refs['confirm-modal'].hide();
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

        getRefs(refType){
            this.isBusy = true;
            axios.get(apiDomain+'/admin/delivery/refs/'+refType,{headers:getHeader()})
          .then(response=>{
              this.isBusy = false;
              if(refType==19){
                 
                  this.deps=response.data;
                  //alert(JSON.stringify(response.data));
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
      this.getRefs(19);
    },
   
     
}   

</script>