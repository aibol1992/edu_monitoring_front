<template>
    <b-row>
        
        <b-modal ref="selectBallModal" :title="$t('enu.comment.agreetext')"  hide-footer >                  
                        
            <b-form v-on:submit.prevent="submitForm">
                <b-form-row class="mb-3" >                  
                    <b-col lg="12">
                    <select class="form-control center mb-3"
                        id="ball"
                        v-model="selectDocForm.selectBall"
                        required 
                        size="sm"
                        style="width: 100px;"

                    >  
                        <option value=0>0</option>                                   
                        <option v-for="(b,k) in maxPoints" :key="k" :value="b.ball">{{b.ball}}</option>
                    </select>
                    </b-col>
                    <b-col lg="12" class="mb-3">                    
                        <textarea  
                            class="form-control" 
                            :placeholder="$t('enu.comment.agreetext')"  
                            id="floatingTextarea"
                            required
                            v-model="selectDocForm.agreeComment"                                                  
                        ></textarea>
                                                    
                    </b-col>                
                </b-form-row>
                <b-button type="submit" variant="primary" class="mr-2">{{$t('system.submitButtonText')}}</b-button> 
            </b-form>

        </b-modal>

        
    </b-row>
</template>

<script>
import {apiDomain,getHeader} from "@/config/config";
import axios from 'axios';
import Vue from "vue";
import {EventBus} from '@/EventBus.js';
export default {
    name : "addBallConfirm",
    props:['refreshRecordTable'],
    data(){
        return{
            selectDocForm:{
               agreeComment : "",             
               docId: 0,
               isAgree:0,
               selectBall:0
            },
            docs:[],
         
            maxPoints:[],
            maxPoint:0
        }

    },
    
    methods:{

        addBallConfirm(docId,isAgree,maxPoint){
             //  console.info(this.selectDocForm);
            this.selectDocForm.docId=docId;
            this.selectDocForm.isAgree=isAgree;  
            this.maxPoint=maxPoint;
            this.maxBallGen();
            this.$refs['selectBallModal'].show();
          
            
        },

        maxBallGen() {          
          if(this.maxPoints.length<this.maxPoint){
            var b=0;
            for (var i = 0; i < this.maxPoint; i++){                
                b++;
               this.maxPoints.push({ball:b})
            }
            //  alert(JSON.stringify(this.maxPoints));            
          }
        },
        
        clearForm(){
            this.selectDocForm={
               agreeComment : "",            
               docId: 0,
               isAgree:0,               
               userId:""              
            },
            this.maxPoint=0
        },

        submitForm(evt){
            evt.preventDefault();
           
            if(Number(this.selectDocForm.docId)>0){ // haiken kunde bir document tandalu kerer
              
                // alert(JSON.stringify(this.selectDocForm));
                axios.post(apiDomain+'/admin/enu/kpibuisness/postexpertselectball',this.selectDocForm,{headers:getHeader()})
                .then(()=>{
                
                    this.$refs['selectBallModal'].hide()
                    this.clearForm();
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
            }
            
            
        },
    
    
    },

    created(){

        var vm = this;
        EventBus.$on("addBallConfirm", (docId,isAgree,maxPoint)=>{vm.addBallConfirm(docId,isAgree,maxPoint)} );
    }
    
    
}
</script>



