<template>

    <b-modal id="blockModal" :title="$t('system.newRecord')" hide-footer size="lg">
        <b-row>
            <b-col lg="12">
                <b-form v-on:submit.prevent="submitForm">
                    <b-form-row class="mb-3">
                        <b-col sm="auto" md="12">
                            <label for="academicYear">{{$t('enu.blockForm.academicYear')}}</label>
                           
                            <select class="form-control"  v-model="blockForm.yearId">
                                <option value=0>{{$t('enu.blockForm.academicYear')}}</option>
                                <option v-for="(y,k) in years" :key="k" :value="y.yearId">{{y.yearVal}}</option>  
                            </select>
                        </b-col>

                        <b-col sm="auto" md="12">
                            <label>{{$t('enu.block.blockType')}}</label>
                            <select name="blockType"  v-model="blockForm.blockType" required id="blockType" class="form-control">
                                <option value="0">{{$t('enu.block.blockType')}}</option>
                                <option value="1">Декан</option>
                                <option value="2">Завкафедра</option>
                                <option value="3">ППС</option>
                            </select>
                        </b-col>
                        <b-col sm="auto" md="12">
                        <label>{{$t('enu.block.blockView')}}</label>
                            <b-form-checkbox-group
                                v-model="blockForm.selected"
                                :options="roles"
                                class="mb-3"
                                value-field="roleId"
                                text-field="roleDefination"
                                disabled-field="notEnabled"
                            >                        
                            </b-form-checkbox-group>
                        </b-col>
                        <!-- <b-col lg="12">
                            <label>{{$t('enu.block.role')}}</label>
                            <select class="form-control" id="roleId"  v-model="blockForm.roleId">                  
                                <option value=0>{{$t('enu.block.role')}}</option>
                                <option v-for="(d,k) in roles" :key="k" :value="d.roleId"> 
                                {{$i18n.locale()=='kz' ? d.roleDefination : d.roleDefinationRu}}    
                                </option>
                            </select>  
                        </b-col> -->
                        <b-col lg="12">
                            <label>{{$t('enu.block.CathedraType')}}</label>
                            <select class="form-control" id="CathedraType"  v-model="blockForm.cathedraType">                  
                                <option value=0>{{$t('enu.block.CathedraType')}}</option>
                                <option value="1">{{$t('enu.block.leaverYes')}}</option>
                                <option value="2">{{$t('enu.block.leaverNo')}}</option>                                
                            </select>  
                        </b-col>            
                        <b-col sm="auto" md="12">
                            <label for="blockName">{{$t('enu.blockForm.blockName')}}</label>
                            <b-form-input
                                id="blockName"
                                v-model="blockForm.blockName"
                                type="text"
                                required
                                :placeholder="$t('enu.blockForm.blockName')"
                            ></b-form-input>
                        </b-col>
                        <b-col sm="auto" md="12">
                            <label for="blockNameRu">{{$t('enu.blockForm.blockNameRu')}}</label>
                            <b-form-input
                                id="blockNameRu"
                                v-model="blockForm.blockNameRu"
                                type="text"
                                required
                                :placeholder="$t('enu.blockForm.blockNameRu')"
                            ></b-form-input>
                        </b-col>
                        <b-col sm="auto" md="12">
                            <label for="maxValue">{{$t('enu.blockForm.maxPoint')}}</label>
                            <b-form-input
                                id="maxValue"
                                v-model="blockForm.maxValue"
                                type="number"
                                step="any" 
                                required
                                :placeholder="$t('enu.blockForm.maxPoint')"
                            ></b-form-input>
                        </b-col>
                    </b-form-row>
                    <b-button type="submit" size="sm" variant="primary" class="mr-2">{{$t('system.submitButtonText')}}</b-button>
                    <b-button type="reset" size="sm" variant="danger">{{$t('system.cancelButtonText')}}</b-button>
                </b-form> 
            </b-col>
            <BlockList ref="blockList" :clearForm="clearForm"/>
        </b-row>       
    </b-modal>
</template>
<script>
    import {apiDomain,getHeader} from "@/config/config";
    import axios from 'axios';
    import Vue from "vue";
    import {EventBus} from '@/EventBus.js';
    import BlockList from '@/components/enu/comps/BlockList'
    export default {
        name : "DocumentBlock",
        components:{
            BlockList
        },

        data(){
            return{
                blockForm:{
                    blockId:0,
                    blockName:'',
                    blockNameRu:"",
                    maxValue:0,
                    blockType:0,
                    yearId:0,
                    roleId:0,
                    cathedraType:0,
                    selected: [],            
                    
                },
                years:[],
                roles:[],
                
            }
        },
        methods:{
           
            updateRecord(rData){
                //alert(JSON.stringify(rData));
                this.blockForm.blockId=rData.blockId;
                this.blockForm.blockName=rData.blockName;
                this.blockForm.blockNameRu=rData.blockNameRu;
                this.blockForm.maxValue=rData.maxPoint;
                this.blockForm.blockType=rData.blockType;
                this.blockForm.yearId=rData.yearId;
                this.blockForm.roleId=rData.roleId;
                this.blockForm.cathedraType=rData.cathedraType;
            },
            updateRecordblock(rbData){
                 this.blockForm.selected=rbData;
                // alert(this.blockForm.selected);
            },

            
            getRefs(refType){          
                axios.get(apiDomain+'/admin/delivery/refs/'+refType,{headers:getHeader()})          
                .then(response=>{              
                    if(refType==23){
                        this.years=response.data;
                        //   alert(JSON.stringify(response.data));
                    } 
                    if(refType==18){
                        this.roles=response.data;
                        // alert(JSON.stringify(response.data));
                    }
                         
                })
                .catch(() => {
                    //console.log(error.message)
                    //alert("kate");
                })
            },
            
            submitForm(evt){
                evt.preventDefault();
            
                axios.post(apiDomain+'/admin/enu/kpi/addblock/',this.blockForm,{headers:getHeader()})
                .then(()=>{
                    let alertMsg = Vue.i18n.translate('system.successMsg');
                    this.$bvToast.toast(alertMsg, {
                        variant:'success',
                        title: Vue.i18n.translate('system.successTitle'),
                        autoHideDelay: 5000
                    });  
                    this.$bvModal.hide('modal')
                    this.clearForm();
                    this.$refs.blockList.refreshRecordTable();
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
            clearForm(){
                this.blockForm={
                    blockId:0,
                    blockName:'',
                    blockNameRu:"",
                    maxValue:0,
                    blockType:0,
                    yearId:0,
                    cathedraType:0
                }
            }
            

        },
        created(){
            this.getRefs(23);
            this.getRefs(18);
            this.getRefs(30);
            var vm = this;
            EventBus.$on("updateBlock", (rData)=> vm.updateRecord(rData));
            EventBus.$on("updateBlockRoles", (rbData)=> vm.updateRecordblock(rbData));
        }
        
       
    }
</script>