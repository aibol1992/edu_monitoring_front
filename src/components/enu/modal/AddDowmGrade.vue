<template>
    <b-row>
        
        <b-modal ref="downModal" :title=" addDownDocForm.downBall==1 ? $t('enu.comment.downgrade'):$t('enu.comment.agreetext')"  hide-footer >                  
                        
            <b-form v-on:submit.prevent="submitForm">           
                <b-form-row class="mb-3" >                  
                    <b-col lg="12">
                        <select class="form-control center mb-3"
                            id="ball"
                            v-model="addDownDocForm.selectBall"
                            required 
                            size="sm"
                            style="width: 100px;"
                            >  
                            <option value=0>0</option>                                   
                            <option v-for="(b,k) in maxPoints" :key="k" :value="b.ball">{{addDownDocForm.downBall==1 ? -b.ball:b.ball}}</option>
                        </select>
                    </b-col>
                    <b-col lg="12" class="mb-3">                    
                        <textarea  
                            class="form-control" 
                            :placeholder="$t('enu.comment.agreetext')"  
                            id="floatingTextarea"
                            required
                            v-model="addDownDocForm.agreeComment"                                                  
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
    name : "AddDownGrade",
    props:['refreshRecordTable'],
    data(){
        return{
            addDownDocForm:{
               agreeComment : "",             
               docId: 0,
               isAgree:0,
               userId:"",
               selectBall:0,
               teacherDocRelId:0,
               downBall:0
            },
            docs:[],
            parameters: [],
            maxPoints:[],
            maxPoint:0
        }

    },
    
    methods:{
        addDowmConfirm(docId,isAgree,userId,maxPoint,teacherDocRelId,downBall){
            //   alert(maxPoint);
            // console.info(this.addDownDocForm);          
            this.addDownDocForm.docId=docId;
            this.addDownDocForm.isAgree=isAgree;          
            this.addDownDocForm.userId=userId;
            this.addDownDocForm.teacherDocRelId=teacherDocRelId;
            this.addDownDocForm.downBall=downBall;   
            this.maxPoint=maxPoint;
            this.maxBallGen();
            this.$refs['downModal'].show();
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
            this.addDownDocForm={
               agreeComment : "",            
               docId: 0,
               isAgree:0,
               selectBall:0,
               userId:"",
               teacherDocRelId:0              
            }
            this.docs=[],
            this.parameters=[],
            this.maxPoints=[],
            this.maxPoint=0
        },
       
        submitForm(evt){
            evt.preventDefault();
           
            if(Number(this.addDownDocForm.docId)>0){ // haiken kunde bir document tandalu kerer
                
                axios.post(apiDomain+'/admin/enu/kpibuisness/postexpertdowngrade',this.addDownDocForm,{headers:getHeader()})
                .then(()=>{
                
                    this.$refs['downModal'].hide()
                    this.clearForm();
                    this.refreshRecordTable();
                })
                .catch(error => {
                                                           
                    this.$bvToast.toast(error.message, {
                        variant:'danger',
                        title: Vue.i18n.translate('system.errorTitle'),
                        autoHideDelay: 5000
                    })
                    
                }) 
            }
            
            
        },
        getParametersOfFormula(formula) {
            // alert(formula);
            this.parameters = [];
            let pattern = /\{(.*?)\}/g
            let matches  = formula.matchAll(pattern);
            let arr = Array.from(matches, m => m[0]);
            arr.forEach(element => 
                this.parameters.push({ name : element, value : 0})  
            );
            this.parameters.forEach(param => 
                formula = formula.replace(param.name,param.value)     
            );
        }
        
    
    },
    created(){

        var vm = this;
        EventBus.$on("addDowmConfirm", (docId,isAgree,formula,userId,maxPoint,teacherDocRelId,downBall)=>{vm.addDowmConfirm(docId,isAgree,formula,userId,maxPoint,teacherDocRelId,downBall)} );
    }
    
    
}
</script>



