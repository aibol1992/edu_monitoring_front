<template>
    <b-row>
        <b-modal id="agreeModal" :title="$t('system.newComment')"  hide-footer >
            
            <b-form v-on:submit.prevent="submitForm">
                
                <b-form-row class="mb-3" >
                    <b-col class="form-group" lg="4">
                    <label for="decanPoint">{{$t('teacherModule.assessHaedCathedraBall')}}</label>
                     <input required id="decanPoint" type="number" min="0" max="100" class="form-control" v-model="commentForm.decanPoint" >  
                    <!-- <select
                          
                        id="decanPoint"
                        v-model="commentForm.decanPoint" 
                        class="form-control" 
                        type="range" min="0" 
                        >
                        <option>0</option>
                        <option>1</option>
                        <option>2</option>
                        <option>3</option>
                        <option>4</option>
                        <option>5</option>
                        <option>6</option>
                        <option>7</option>
                        <option>8</option>
                        <option>9</option>
                        <option>10</option>
                        <option>11</option>
                        <option>12</option>
                        <option>13</option>
                        <option>14</option>
                        <option>15</option>
                        <option>16</option>
                        <option>17</option>
                        <option>18</option>
                        <option>19</option>
                        <option>20</option> 
                        <option>21</option>
                        <option>22</option>
                        <option>23</option>
                        <option>24</option>
                        <option>25</option>
                        <option>26</option>
                        <option>27</option>
                        <option>28</option>
                        <option>29</option>
                        <option>30</option>                                                
                    </select> -->
                    </b-col> 
                            
                    <b-col lg="12" class="mb-3">                    
                        <textarea  
                            class="form-control" 
                            :placeholder="$t('enu.comment.commentext')"  
                            id="floatingTextarea"
                            v-model="commentForm.agreeComment"                                                  
                        ></textarea>
                                                    
                    </b-col>                
                </b-form-row>

                <b-button type="submit" variant="primary" class="mr-2">{{$t('system.submitButtonText')}}</b-button>
                    
            </b-form>

        </b-modal>

        <!-- <b-modal id="desagreeModal" :title="$t('system.newComment')" hide-footer >
            <b-form v-on:submit.prevent="submitForm">
                <b-form-row class="mb-3">
                            
                    <b-col lg="12" class="mb-4">                    
                        <textarea 
                            class="form-control" 
                            :placeholder="$t('enu.comment.desagreetext')" 
                            id="floatingTextarea"
                            v-model="commentForm.disAgreeComment"
                        ></textarea>                    
                    </b-col>                
                </b-form-row>

                <b-button type="submit" variant="primary" class="mr-2">{{$t('system.submitButtonText')}}</b-button>
                        
            </b-form>    
        </b-modal> -->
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
            }
            
        }

    },
    methods:{
        changeConfirm(docId,isAgree,userId){
            // let result =  " the teacher doc rel id =  "+docId;
            // let def = isAgree == 1 ? "rukhsat berdi " : " rukhsat bermedi";
            // let final = result + def;
           // alert(final);
            this.commentForm.docId=docId;
            this.commentForm.isAgree=isAgree;
            this.commentForm.userId=userId;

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
        EventBus.$on("changeTeacherConfirm", (docId,isAgree,userId)=> vm.changeConfirm(docId,isAgree,userId));
    }
    
    
}
</script>



