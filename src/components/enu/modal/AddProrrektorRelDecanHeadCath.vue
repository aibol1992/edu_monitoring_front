<template>
    <b-row>
        <b-modal id="agreeModal" :title="$t('system.newComment')"  hide-footer  @hide="clearForm">
            
            <b-form v-on:submit.prevent="submitForm">
                <b-form-row class="mb-3" >                   
                    <b-col class="form-group" lg="4">
                    <label for="decanPoint">{{$t('teacherModule.assessHaedCathedraBall')}}</label>
                     <input  id="decanPoint" type="number" min="0"   class="form-control" v-model="commentForm.decanPoint"  required >  
                   
                    </b-col> 
                            
                    <b-col lg="12" class="mb-3">                    
                        <textarea  
                            class="form-control" 
                            :placeholder="$t('enu.comment.commentext')"  
                            id="floatingTextarea"
                            v-model="commentForm.agreeComment"
                            required                                                                                      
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
    name : "AddBalltoHeadCath",
    props:['refreshRecordTable'],
    data(){

        return{
            commentForm:{
               userId:"",
               agreeComment : "",
             //    disAgreeComment:"",
               docId: 0,
               isAgree:0,
               decanPoint:0
            },
            maxPoint:0,
            
            
        }

    },
    methods:{
      

        changeConfirm(docId,isAgree,userId,maxPoint){
            // let result =  " the teacher doc rel id =  "+docId;
            // let def = isAgree == 1 ? "rukhsat berdi " : " rukhsat bermedi";
            // let final = result + def;
            // alert(final);
            this.commentForm.docId=docId;
            this.commentForm.isAgree=isAgree;
            this.commentForm.userId=userId;
            this.maxPoint=maxPoint;
           this.$bvModal.show('agreeModal');
        },
        
        clearForm(){
            this.commentForm={
               userId:"",
               agreeComment : "",
            //    disAgreeComment:"",
               docId: 0,
               isAgree:0,
              decanPoint:0
            }
        },

        submitForm(evt){
            evt.preventDefault();
            if (this.commentForm.decanPoint > this.maxPoint) {
                const toastMessage = Vue.i18n.translate('enu.teacherDocForm.lowMaxball') +this.maxPoint;
                this.$bvToast.toast(toastMessage, {
                    variant: 'info',
                    toaster: 'b-toaster-top-center',
                    title: Vue.i18n.translate('enu.addDoc.docwarning'),
                    autoHideDelay: 5000,
                    
                });
                return;
            }

            if(Number(this.commentForm.docId)>0){ // haiken kunde bir document tandalu kerer

                axios.post(apiDomain+'/admin/enu/kpibuisness/postexperttheheadcathedra',this.commentForm,{headers:getHeader()})
                .then(()=>{
                
                    this.$bvModal.hide('agreeModal')                  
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
            }
            
            
        },
        
    
    },
    created(){
        var vm = this;
        EventBus.$on("changeDecanHeadConfirm", (docId,isAgree,userId,maxPoint)=> vm.changeConfirm(docId,isAgree,userId,maxPoint));
    },

   
    
    
}
</script>



