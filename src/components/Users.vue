<template>
  <b-row>
    <b-col lg="12">
      <h3>
        <span class="bd-content-title">{{$t('enu.userList.mainTitle')}}</span>
      </h3>
    </b-col>
    <b-col lg="4" class="mt-3">
      <DepartmentList/>  
    </b-col>
    <b-col lg="8" class="mt-3">
      <b-row>
        <b-col lg="12">
          <h5>
              <span class="bd-content-title">{{$t('userPage.userList')}}</span>
          </h5>
        </b-col>
        <b-col lg="12">
          <b-row> 
            <b-col lg="6">
              <!-- <b-button @click="recordUser()">record Data</b-button> -->
              <b-button variant="success" size="sm" class="mr-2" v-b-modal.userModal>
                <b-icon icon="plus" scale="1.5"></b-icon>
                {{$t('system.newButton')}}</b-button>
              <b-button variant="info" v-if="selectedRows.length==1" size="sm" @click="updateRecord" class="mr-2">{{$t('system.updateButton')}}</b-button>
              <b-button variant="danger" v-if="selectedRows.length>0" size="sm" class="mr-2" @click="deleteRecord">{{$t('system.deleteButton')}}</b-button> 
            </b-col>
            <b-col lg="4">               
              <b-input-group size="sm" class="mb-2">
                <b-input-group-prepend is-text>
                <b-icon icon="search"></b-icon>
                </b-input-group-prepend>
              <b-form-input
                v-model="filter"
                type="search"                  
                id="filterInput"
                :placeholder="$t('system.searchText')"
                class="float-right"
              ></b-form-input>
              </b-input-group>
            </b-col>
            
            <b-col lg="2" class="text-right">
              <strong>{{$t('system.recordCountText')}}:</strong> {{totalRows}}  
            </b-col>
          </b-row>

        </b-col>         
        
        <b-col lg="12">
          <b-row class="pb-3">
            <b-col lg="6">
              <select class="form-control w-100"
                  id="departmentId"
                  v-model="departmentId"  
                  @change="refreshTable()"
                  size="sm"
                >
                <option value=0>{{$t('comboChooseText')}}</option>

                <option v-for="(d,k) in departments" :key="k" :value="d.departmentId"> 
                {{$i18n.locale()=='kz' ? d.departmentName : d.departmentNameRu}}    
                </option>
              </select>

              
            </b-col>
            <b-col lg="6">
              <select class="form-control w-100"
                    id="roleId"
                    v-model="roleId"  
                    @change="refreshTable()"
                >
                  <option value=0>{{$t('comboChooseText')}}</option>

                  <option v-for="(d,k) in roles" :key="k" :value="d.roleId"> 
                    {{$i18n.locale()=='kz' ? d.roleDefination : d.roleDefinationRu}}    
                  </option>
                </select>  
            </b-col>
            
          </b-row>
        </b-col>
        <b-table 
          ref="userTable"
          striped hover selectable
          :items="userProvider" 
          :fields="fields"
          :busy.sync="isBusy"
          :current-page="currentPage"
          :per-page="perPage"          
          :filter="filter"
          :select-mode="selectMode"          
          selected-variant="danger"        
          @row-selected="onUserSelected"
          >

          <template v-if="selectedRows.length==1" v-slot:cell(userId)="{ rowSelected }">
            <template v-if="rowSelected">
              <span aria-hidden="true">&check;</span>
              <span class="sr-only">Selected</span>
            </template>
            <template v-else>
              <span aria-hidden="true">&nbsp;</span>
              <span class="sr-only">Not selected</span>
            </template>
          </template>
          
          <template #head(fullName)="data">
            <span class="text-info">{{$t(data.label)}}</span>
          </template>
          <template v-slot:cell(fullName)="row">
            <span style="max-width:600px; word-wrap:break-word; display:inline-block;">{{row.item.lastName+" "}}{{ row.item.firstName+" "}}{{ row.item.thirName}}</span>
          </template> 
          <!-- <template #head(firstName)="data">
            <span class="text-info">{{$t(data.label)}}</span>
          </template>
          <template #head(thirName)="data">
            <span class="text-info">{{$t(data.label)}}</span>
          </template> -->
          <template #head(userEmail)="data">
            <span class="text-info">{{$t(data.label)}}</span>
          </template>
          <template v-slot:cell(userEmail)="row">
              {{row.item.userName}}
          </template> 
          <template #head(phoneNumber)="data">
            <span class="text-info">{{$t(data.label)}}</span>
          </template>
          <template #head(roleName)="data">
            <span class="text-info">{{$t(data.label)}}</span>
          </template>
          <template v-slot:cell(roleName)="row">
              {{$i18n.locale()=='kz' ? row.item.roleName :row.item.roleNameRu}}
          </template> 
          <template #head(subdivisionName)="data">
            <span class="text-info">{{$t(data.label)}}</span>
          </template>
          <template v-slot:cell(subdivisionName)="row">
              {{$i18n.locale()=='kz' ? row.item.subdivisionName :row.item.subdivisionNameRu}}
          </template>      
          <template #head(departmentName)="data">
            <span class="text-info">{{$t(data.label)}}</span>
          </template>           
          <template v-slot:cell(departmentName)="row">
              {{$i18n.locale()=='kz' ? row.item.departmentName : row.item.departmentNameRu}}
          </template>
          <template #head(cathedraName)="data">
            <span class="text-info">{{$t(data.label)}}</span>
          </template>
          <template v-slot:cell(cathedraName)="row">
              {{$i18n.locale()=='kz' ? row.item.cathedraName : row.item.cathedraNameRu}}
          </template> 
          <template #head(academicDegree)="data">
            <span class="text-info">{{$t(data.label)}}</span>
          </template>
          <template v-slot:cell(academicDegree)="row">
              {{row.item.academicDegree===1 ? $t('system.have'):$t('system.no') }}
          </template>                
          <template v-slot:table-busy>
            <div class="text-center text-info my-2">
              <b-spinner class="align-middle"></b-spinner>
              <strong>Жүктелуде...</strong>
            </div>
          </template>
        </b-table>
        <b-pagination
            v-model="currentPage"
            :total-rows="totalRows"
            :per-page="perPage"
            align="fill"
            size="sm"
            class="my-0"            
        ></b-pagination>

        <b-modal id="userModal" :title="$t('userList.userModal')" @hidden="resetUserForm" @show="onModalShown" hide-footer size="xl">
            <b-form v-on:submit.prevent="submitUser">
              <b-form-row class="mb-3">
                      <b-col sm="auto" md="12">
                        <label  for="userRoleName">{{$t('userList.role')}}</label>
                        <select 
                          class="form-control"
                          id="userRoleName"
                          v-model="userForm.userRoleId"                            
                          >
                          <option value=0>{{$t('comboChooseText')}}</option>
                          <option v-for="(d,k) in roles" :key="k" :value="d.roleId"> 
                          {{$i18n.locale()=='kz' ? d.roleDefination : d.roleDefinationRu}}    
                            </option>
                        </select>                            
                              
                      </b-col>

                      <b-col sm="auto" md="12">
                      <!-- <b-col sm="auto" md="12" show v-if="userForm.userRoleId==8 || userForm.userRoleId==18 || userForm.userRoleId==14 || userForm.userRoleId==15 || userForm.userRoleId==20"> -->
                        <label for="subdivision">{{$t('enu.addDocument.subdivision')}}</label>                    
                        <select 
                          v-model="userForm.subdivisionId" id="subdivisionId" class="form-control ">                                                                               
                              <option value=0>{{$t('comboChooseText')}}</option>
                              <option v-for="(sd,k) in subdivisions" :key="k" :value="sd.subdivisionId"> 
                                  {{$i18n.locale()=='kz' ? sd.subdivisionName : sd.subdivisionNameRu}}    
                              </option>
                        </select>

                      </b-col>
                      <b-col sm="auto" md="12">                                                   
                        <label for="userType">{{$t('userList.userFormTypeText')}}</label>
                          <select class="form-control"
                              id="userType"
                              v-model="userForm.departmentId"  
                          >
                            <option value=0>{{$t('comboChooseText')}}</option>

                            <option v-for="(d,k) in departments" :key="k" :value="d.departmentId"> 
                              {{$i18n.locale()=='kz' ? d.departmentName : d.departmentNameRu}}    
                            </option>
                          </select>
                      </b-col>
                      <b-col sm="auto" md="12">
                          <label for="cathedra">{{$t('enu.doccathedraList.chooseBlock')}}</label>

                          <select  v-model="userForm.cathedraId" id="cathedraId"  class="form-control" >
                              <option value=0>{{$t('comboChooseText')}} </option>
                              <option v-for="(c,k) in cathedraes.filter(c=>c.departmentId==userForm.departmentId)" 
                              :key="k" :value=c.cathedraId>
                              {{$i18n.locale()=='kz' ? c.cathedraName : c.cathedraNameRu}}</option>   
                          </select>

                      </b-col>
                      
                      <b-col sm="auto" md="12">
                        <label for="isDegree">{{$t('enu.doccathedraList.acDegree')}}</label>
                        <b-form-checkbox
                            id="isDegree"
                            v-model="userForm.isDegree1"
                        ></b-form-checkbox>    
                      </b-col>

                      <b-col sm="auto" md="12">
                          <label for="lastName">{{$t('userList.lastName')}}</label>
                          <b-form-input
                              id="lastName"
                              v-model="userForm.lastName"
                              required
                              :placeholder="$t('userList.lastName')"
                          ></b-form-input>
                      </b-col>
                      <b-col sm="auto" md="12">
                          <label  for="firstName">{{$t('userList.firstName')}}</label>
                          <b-form-input
                              id="firstName"
                              v-model="userForm.firstName"
                              required
                              :placeholder="$t('userList.firstName')"
                          ></b-form-input>
                      </b-col>
                      <b-col sm="auto" md="12">
                          <label  for="thirName">{{$t('userList.thirName')}}</label>
                          <b-form-input
                              id="thirName"
                              v-model="userForm.thirName"
                              
                              :placeholder="$t('userList.thirName')"
                          ></b-form-input>
                      </b-col>
                      <b-col sm="auto" md="12">
                          <label  >{{$t('enu.landing.teacherForm.regNumber')}}</label>
                          <input
                              class="form-control"                               
                              v-model="userForm.userEmail"
                              type="Text"
                              required
                              :placeholder="$t('enu.landing.teacherForm.regNumber')"
                          />
                      </b-col>
                      <b-col sm="auto" md="12">
                          <label  for="userPhone">{{$t('userList.phoneNumber')}}</label>
                          <b-form-input
                              id="userPhone"
                              v-model="userForm.userPhone"
                              type="Text"
                              required
                              :placeholder="$t('userList.phoneNumber')"
                          ></b-form-input>
                      </b-col>
                      <b-col sm="auto" md="12">
                          <label  for="userPassword">{{$t('userList.userForm.password')}}</label>
                          <b-form-input
                              id="userPassword"
                              v-model="userForm.userPassword"
                              type="password"
                              required
                              :placeholder="$t('userList.userForm.password')"
                          ></b-form-input>
                      </b-col>

                  <!-- <b-col sm="auto" md="12">
                    <label  for="userRoleName">{{$t('userList.role')}}</label>
                    <select 
                    class="form-control"
                      id="userRoleName"
                      v-model="userForm.userRoleId"  
                      
                      >
                      <option value=0>{{$t('comboChooseText')}}</option>

                      <option v-for="(d,k) in roles" :key="k" :value="d.roleId"> 
                      {{$i18n.locale()=='kz' ? d.roleDefination : d.roleDefinationRu}}    
                        </option>
                    </select>                            
                      
                  </b-col>

                  <b-col sm="auto" md="12" show v-if="userForm.userRoleId==8 || userForm.userRoleId==15">
academicDegree
                    <label for="subdivision">{{$t('enu.addDocument.subdivision')}}</label>                    
                    <select 
                      v-model="userForm.subdivisionId" id="subdivisionId" class="form-control ">                                                                               
                          <option value=0>{{$t('comboChooseText')}}</option>
                          <option v-for="(sd,k) in subdivisions" :key="k" :value="sd.subdivisionId"> 
                              {{$i18n.locale()=='kz' ? sd.subdivisionName : sd.subdivisionNameRu}}    
                          </option>
                    </select>

                  </b-col>                           -->

                  <!-- <b-col sm="auto" md="12">
                    <label  for="userRoleId">{{$t('userList.role')}}</label>
                    <b-form-select
                        id="userRoleId"
                        v-model="userForm.userRoleId"
                        :options="userRoles"
                        required
                        :placeholder="$t('userList.role')"
                    ></b-form-select>
                  </b-col> -->

                  <!-- <b-col sm="auto" md="12" class="pt-2" v-if="parseInt(userForm.userRoleId)==12">
                    <b>{{$t('userList.userForm.chooseCatText')}}</b>
                    <b-form-checkbox
                      v-model="allSelected"
                      @change="toggleAll"
                      :indeterminate="indeterminate"                        
                    >
                    <span class="text-info">{{ allSelected ? $t('system.unSelectAll') : $t('system.selectAll')}}</span>
                    </b-form-checkbox> 

                    <b-row class="pl-3" v-for="(dc,k) in docCats" :key="k">
                        <b-col lg="12" >
                          <input
                            :id="'dc'+k" type="checkbox"
                            :value="parseInt(dc.docCatId)" 
                            @input="docCatChange(dc.docCatId,userForm.userId)"
                            @change="changeAllSelected"
                            v-model="userForm.docCats"
                          />
                          <label :for="'dc'+k">{{dc.docCatName}}</label> 
                        </b-col>
                    </b-row>
                  </b-col> -->
                  </b-form-row>
                  <b-button type="submit" variant="primary" class="mr-2">{{$t('system.submitButtonText')}}</b-button>
                  <b-button type="reset" variant="danger">{{$t('system.cancelButtonText')}}</b-button>
              </b-form>    
          </b-modal>
      </b-row>
    </b-col>
  </b-row>
</template>

<script>
import axios from 'axios';
import {apiDomain,getHeader} from "../config/config";
import DepartmentList from "@/components/enu/comps/DepartmentList";
import Vue from 'vue'
export default {

  name: 'Users',
  components:{
    DepartmentList
  },
  data(){
    return {
      
      fields: [
          {
            key: 'userId',
            label: 'ID'
          },
          {
            key: 'fullName',
            label: 'userPage.fullName',
          },
          // {
          //   key: 'firstName',
          //   label: 'userList.firstName',
          // },
          // {
          //   key: 'thirName',
          //   label: 'userList.thirName',
          // },
          {
            key: 'userEmail',
            label: 'enu.landing.teacherForm.regNumber',
          },
          {
            key: 'phoneNumber',
            label: 'userList.phoneNumber',
          },
          {
            key: 'departmentName',
            label: 'userList.departmentName',
          },
          {
            key: 'cathedraName',
            label: 'userList.cathedraName',
          },
          {
            key: 'roleName',
            label:'userList.role',
          },
          {
            key: 'subdivisionName',
            label:'userList.subdivisionName',
          },
          {
            key: 'academicDegree',
            label:'userList.academicDegree',
          }
      ],
      isBusy:false,
      totalRows:0,
      currentPage: 1,
      perPage: 20,
      tableVariant:'light',
      filter:"",
      selectMode:'multi',
      selectedRows:[],

      //begining of the form submission
      userForm:{
        userId:0,       
        lastName:"",
        firstName:"",
        thirName:"",
        userEmail:"",
        userPhone:"",
        userPassword:"",
        userType:0,
        loanLimit:0,
        cathedraId:0,
        departmentId:0,
        subdivisionName:"",
        subdivisionNameRu:"",
        subdivisionId:0,       
        docCats:[],
        isDegree1:false,
        isDegree:false
        
      },

      subdivisions:[],
      departments:[],
      cathedraes:[],
      roles:[],
      cathedraId:0,
      departmentId:0,
      roleId:0,
      subdivisionId:0,
      docCats:[],
      allSelected:false,
      indeterminate:false,

    }
  },
  methods:{
  
    toggleAll(){
      if(this.allSelected){
        
        this.userForm.docCats=[];
      }
      else{
        this.docCats.forEach(d=>{
          if(this.userForm.docCats.filter(o=>parseInt(o)==parseInt(d)).length==0){
            this.userForm.docCats.push(d.docCatId);   
          }       
       });
      }
    },
    
    deleteRecord(){
      let warn = confirm("Сіз сенімдісіз бе ?");
      if(warn){
        if(this.selectedRows.length>0){
          axios.post(apiDomain+'/admin/deleterecord/',this.selectedRows,{headers:getHeader()})
          .then(()=>{
            this.$refs.userTable.refresh();  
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
    // recordUser(){       
    //     axios.post(apiDomain+'/login/enu/landing/getupuser',{headers:getHeader()})
    //     .then(response=>{
    //         this.departments=response.data;
    //         // alert (JSON.stringify(response.data));
    //     })
    //     .catch(error => {
    //         //console.log(error.message)
    //         this.$bvToast.toast(error.message, {
    //             title: 'қате',
    //             autoHideDelay: 5000
    //         })
    //     }) 
    // },

    updateRecord(){
      if(this.selectedRows.length==1){
        let userId = this.selectedRows[0].userId;
        if(userId>0){
          axios.get(apiDomain+'/admin/getuser/'+userId,{headers:getHeader()})
          .then(response=>{
            //alert(JSON.stringify(response.data));            
            this.userForm=response.data;
            this.userForm.isDegree1=response.data.isDegree;            
            this.$bvModal.show('userModal')    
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

    resetUserForm(){
      this.userForm={
        userId:0,
        lastName:"",
        firstName:"",
        thirName:"",
        userEmail:"",
        userPhone:"",
        userPassword:"",
        userRoleId:0,
        userType:0,
        loanLimit:0,
        departmentId:0,
        cathedraId:0,
        subdivisionId:0,
        isDegree1:false,
        isDegree:false
      }
    },

    refreshTable(){
      this.$refs.userTable.refresh();
    },

    submitUser(evt){
      
        evt.preventDefault();
        if(!this.userForm.docCats){
          this.userForm.docCats=[];
        }
        if(this.userForm.isDegree1){
          this.userForm.isDegree=true;
        }else{
          this.userForm.isDegree=false;
        }
        axios.post(apiDomain+'/admin/core/postuser/',this.userForm,{headers:getHeader()})
          .then(response=>{
            let localVariant = "info";
            let alertMsg = Vue.i18n.translate('system.successMsg');
            if(response.data==='dublicated'){
              alertMsg=Vue.i18n.translate('system.dublicationMsg');
              localVariant="danger";
            }
            else{
              this.$bvModal.hide('userModal')
              
              this.$refs.userTable.refresh()
            }
            this.resetUserForm();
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

    onUserSelected(items){
      
      this.selectedRows=items;
    },
    userProvider(ctx){
      //alert("yes");
      this.isBusy = false
      ctx.departmentId=this.departmentId;
      ctx.roleId=this.roleId;
      //alert(JSON.stringify(departmentId));
      let promise = axios.post(apiDomain+'/admin/delivery/userlist',ctx,{headers:getHeader()});
      return promise.then((response) => {
        const result = response.data;
        this.isBusy = false
        this.totalRows=result.recordCount;
         //alert(JSON.stringify(result));
        return(result.items)
      }).catch(() => {
        this.isBusy = false
        return []
      })
    },
    
    getRefs(refType){
       axios.get(apiDomain+'/admin/delivery/refs/'+refType,{headers:getHeader()})
          .then(response=>{
            if(refType==3){
                this.userRoles=this.userRoles.concat(response.data);
            }
            if(refType==15){
                this.departments=response.data;
                
            }
            if(refType==16){
                this.roles=response.data;
              // alert(JSON.stringify(response.data));
            }             
              
          })
          .catch(() => {
              //console.log(error.message)
              //alert("server dr aldaa uuslee");
          }
      ) 
    },
    
    getEnuRefs(refType){
        axios.post(apiDomain+'/admin/enu/ref/getdatalist',{refType:refType},{headers:getHeader()})
            .then(response=>{
              
              if(refType=='cathedra'){    
                this.cathedraes=response.data; 
                // alert(JSON.stringify(this.cathedraes));                             
              } 
              if(refType=='subdivision'){
                //alert(JSON.stringify(response.data));
                this.subdivisions=response.data;
              }
            })
            .catch(() => {
                //console.log(error.message)
                //alert("server dr aldaa uuslee");
            }
        ) 
    },
    onModalShown(){
      this.getRefs(15);     
      this.getEnuRefs("cathedra");
      this.getEnuRefs('subdivision');
    },
    
  },
  created(){    
    this.getRefs(3);
    this.getRefs(15);
    this.getRefs(16);    
  }

}
</script>
