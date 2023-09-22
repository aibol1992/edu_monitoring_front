<template>    
    <b-col lg="12">
       <br>
        <b-col lg="12" >
            <b-row>
                <b-col lg="11">                
                   <h4> <span class="bd-content-title ">{{$t('teacherModule.assessHaedRelTech')}}</span></h4>                      
                </b-col>
                <b-col lg="1"> 
                    <b-button  @click="toTeacherDocList" variant="btn btn-outline-info" class="mr-2">{{$t('system.backbutton')}}</b-button> 
                 </b-col>
             </b-row>
             <br>
            <b-col>
                <b-row>
                     <!-- <b-col lg="3">
                    <select class="form-control-sw w-100"
                        id="roleId"
                        v-model="roleId"  
                        @change="refreshTable()">                  
                        <option value=0>{{$t('comboChooseText.roles')}}</option>
                        <option v-for="(d,k) in roles" :key="k" :value="d.roleId"> 
                        {{$i18n.locale()=='kz' ? d.roleDefination : d.roleDefinationRu}}    
                        </option>
                    </select>  
                    </b-col>           -->
                    <b-col>                     
                        <h6 class="text-right"><strong >{{$t('system.recordCountText')}}:</strong> {{totalRows}} </h6> 
                    </b-col>                      
                </b-row>
            </b-col>  
        </b-col>
        
        
        <b-row>
            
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
                   @row-selected="onSelected">
                    <!-- block ashatin icon -->

                    <template #head(blockActions)="row">
                        <span class="text-info pl-2"><b-icon icon="chevron-compact-down" font-scale="1.5"></b-icon></span>
                    </template>
                    <template v-slot:cell(blockActions)="row">
                        <b-button @click="showDocCats(row)" 
                            variant="outline-info"  size="sm" >
                           <b-icon icon="chevron-compact-down" font-scale="1.5"></b-icon>
                        </b-button>
                    </template>
                    <!-- blocktin ishindegi document categoyalari  -->
                    <template v-slot:row-details="row">
                        <b-card>
                            <b-row>
                                <b-col lg="12">
                                    <h6>{{$t('enu.teacherDocListSunDocCatListTitle')}}</h6>
                                </b-col>
                            </b-row>

                            <b-table striped :fields="docCatFields" hover
                                    table-variant="warning" :items="row.item.docCats">

                                    <template #head(docCatActions)="data">
                                        <span class="text-info pl-2"><b-icon icon="chevron-compact-down" font-scale="1.5"></b-icon></span>
                                    </template>

                                    <template v-slot:cell(docCatActions)="row">
                                        <b-button @click="showCatDocs(row)"
                                            variant="outline-info"  size="sm" >
                                            <b-icon icon="chevron-compact-down" font-scale="1.5"></b-icon>
                                        </b-button>    
                                     </template>

                                    <!-- docCatName name --> 
                                    <template #head(docCatName)="data">
                                        <span class="text-info">{{$t(data.label)}}</span>
                                    </template>
                                    <template v-slot:cell(docCatName)="row">
                                        {{$i18n.locale()=='kz' ? row.item.docCatName : row.item.docCatNameRu}}
                                    </template>
                                
                                    <!-- maximum point -->
                                    <template #head(maxPoint)="data">
                                        <span class="text-info">{{$t(data.label)}}</span>
                                    </template>
                                                                
                                    <!-- planned point -->
                                    <template #head(plannedPoint)="data">
                                        <span class="text-info">{{$t(data.label)}}</span>
                                    </template>
                                    <!-- taken point -->
                                    <template #head(takenPoint)="data">
                                        <span class="text-info">{{$t(data.label)}}</span>
                                    </template>
                                    
                                                             
                                <!-- categordin bashanda shigatin docummentter -->
                                <template v-slot:row-details="row">
                                    <b-card>
                                        <h6>{{$t('enu.documentList.title')}}</h6>
                                        <b-table striped :fields="docFields" hover
                                            table-variant="success" :items="row.item.docs">
                                            <!-- docCatName name --> 
                                            <template #head(docName)="data">
                                                <span class="text-info">{{$t(data.label)}}</span>
                                            </template>
                                            <template v-slot:cell(docName)="row">
                                                {{$i18n.locale()=='kz' ? row.item.docName : row.item.docNameRu}}
                                            </template>                                          
                                        
                                            <!-- maximum point ball -->
                                            <template #head(maxPoint)="data"> 
                                                <span class="text-info">{{$t(data.label)}}</span>
                                            </template>

                                            <template v-slot:cell(maxPoint)="row">
                                               {{row.item.docType==1 ? row.item.maxPoint : 
                                                     row.item.plannedPoint }} 
                                            </template>


                                             <!-- <template #head(maxBall)="data">
                                                <span class="text-info">{{$t(data.label)}}</span>
                                            </template> -->

                                            <!-- planned point -->
                                            <template #head(plannedPoint)="data">
                                                <span class="text-info">{{$t(data.label)}}</span>
                                            </template>
                                            <template v-slot:cell(plannedPoint)="row">
                                                {{row.item.docType==1 ? row.item.maxPoint : 
                                                     row.item.plannedPoint }} 
                                            </template>  

                                            <!-- URL and doc-->
                                            <template #head(techdescription)="data">
                                                <span class="text-info">{{$t(data.label)}}</span>
                                            </template>
                                            <template v-slot:cell(techdescription)="dow">
                                                {{row.item.techdescription}}
                                                <br>
                                                <hr v-if="row.item.fileName!='' && row.item.fileName">
                                                 <b-button variant="warning" size="sm" class="float-left" 
                                                     v-if="dow.item.fileName!='' && dow.item.fileName" @click="downloadDoc(row,dow.item.teacherDocRelId,dow.item.fileName)">
                                                     {{$t('enu.teacherDocList.downloadDocument')}}
                                                </b-button>                                                 
                                                <br>
                                            </template>
                                              <template #head(subdivision)="data">
                                                <span class="text-info">{{$t(data.label)}}</span>
                                            </template>
                                            <template v-slot:cell(subdivision)="row">
                                                {{$i18n.locale()=='kz' ? row.item.subdivisionName : row.item.subdivisionNameRu}}
                                            </template>                                                
                                           
                                            <!-- taken point -->
                                            <template #head(takenPoint)="data">
                                                <span class="text-info">{{$t(data.label)}}</span>
                                            </template>
                                            <template v-slot:cell(takenPoint)="row">
                                                <span class="text-success"><strong>{{row.item.docStatus==1 ? 
                                                    row.item.plannedPoint : '0'}}</strong></span>
                                            </template>
                                            <template #head(agreeComment)="data">
                                                <span class="text-info">{{$t(data.label)}}</span>
                                            </template>
                                            <template v-slot:cell(agreeComment)="row">
                                                {{row.item.agreeComment||row.item.desagreeComment}}
                                            </template>
                                            <template #head(docActions)="data">
                                                <span class="text-info">{{$t(data.label)}}</span>
                                            </template>
                                            <template v-slot:cell(docActions)="ac">
                                                <!-- rastau -->
                                                <b-button pill v-if="expertDecanHeadStatus==1 && ac.item.poinType==1" id=agree variant="info"  size="sm" class="mr-2" @click="changeConfirm(ac,1)">
                                                    {{$t('commissionList.agree')}}
                                                </b-button>                                                                                             
                                                
                                                <!-- bas tartu -->
                                                <b-button  pill v-if="expertDecanHeadStatus==1 && ac.item.poinType==1" variant="danger" size="sm" class="mt-2" @click="changeConfirm(ac,0)">
                                                    {{$t('commissionList.disagree')}}
                                                </b-button>                                         
                                                <b-button pill v-if="Number(ac.item.isExpert)==1 && ac.item.poinType==1"
                                                    variant="danger" size="sm" class="mr-2"  @click="showConfirmModal(ac.item.teacherDocRelId)">
                                                    {{$t('commissionList.delete')}}
                                                </b-button>  
                                                  <!-- bagalay -->                                                 
                                                <b-button pill v-if="expertDecanHeadStatus==1 && ac.item.poinType!=1" size="sm" id=addSelectBall) variant="btn btn-warning"   class="mt-2 mr-2" @click="addSelectBall(ac,1)">                                                   
                                                    {{ $t('commissionList.downGrade') }}
                                                </b-button>
                                            </template>
                                               
                                        </b-table>
                                        <b-row>
                                            <b-col lg="12" class="text-right py-2">
                                                <b-button size="sm" variant="warning" @click="row.toggleDetails">{{$t('enu.system.closeSubDocument')}}</b-button>
                                            </b-col>
                                        </b-row>
                                    </b-card>
                                </template>
                            </b-table>                         
                        </b-card>
                    </template>

                    <!-- block name -->                     
                    <template #head(blockName)="data">
                        <span class="text-info">{{$t(data.label)}}</span>
                    </template>
                    <template v-slot:cell(blockName)="row">
                        {{$i18n.locale()=='kz' ? row.item.blockName : row.item.blockNameRu}}
                    </template>
                    <template #head(lastName)="data">
                        <span class="text-info">{{$t(data.label)}}</span>
                    </template>
                     <template v-slot:cell(lastName)="row">
                        {{row.item.lastName}}
                    </template>
                    <!-- Main  -->
                    <template #head(firstName)="data">
                        <span class="text-info">{{$t(data.label)}}</span>
                    </template>
                    <template v-slot:cell(fistName)="row">
                        {{row.item.firatName}}
                    </template> 
                      <template #head(thirName)="data">
                         <span class="text-info">{{$t(data.label)}}</span>
                     </template>
                     <template v-slot:cell(thirName)="row">
                        {{row.item.thirName}}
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
                    <!-- maximum point -->
                    <template #head(maxPoint)="data">
                        <span class="text-info">{{$t(data.label)}}</span>
                    </template>
                    <!-- planned point -->
                    <template #head(plannedPoint)="data">
                        <span class="text-info">{{$t(data.label)}}</span>
                    </template>
                    <!-- taken point -->
                    <template #head(takenPoint)="data">
                        <span class="text-info">{{$t(data.label)}}</span>
                    </template>                     
                    <template #head(intervalPercent)="data">
                        <span class="text-info">{{$t(data.label)}}</span>
                    </template>
                    <template #head(sizeRewards)="data">
                        <span class="text-info">{{$t(data.label)}}</span>
                    </template>

                    <template v-slot:cell(departmentId)="{ rowSelected }">
                        <template v-if="rowSelected">
                            <span aria-hidden="true">&check;</span>
                            <span class="sr-only">Selected</span>
                        </template>
                        <template v-else>
                            <span aria-hidden="true">&nbsp;</span>
                            <span class="sr-only">Not selected</span>
                        </template>
                    </template>
                    <template v-slot:table-busy>
                        <div class="text-center text-info my-2">
                            <b-spinner class="align-middle"></b-spinner>
                            <strong>Жүктелуде...</strong>
                        </div>
                    </template>
                </b-table>
            </b-col>
          
            <b-col lg="12">
                <b-pagination
                    v-model="currentPage"
                    :total-rows="totalRows"
                    :per-page="perPage"
                    align="fill"
                    size="sm"
                    class="my-0"
                    
                ></b-pagination>
                <b-modal ref="confirm-modal" hide-footer :title="$t('system.confirmMsg')" @hide="hideModal">
                    <b-overlay :show="delOverlay" rounded="sm">
                        <!-- <div class="d-block text-center">
                            <h3>{{$t('system.confirmMsg')}}</h3>
                        </div> -->
                        <b-button class="mt-3 " size="sm" variant="outline-danger" block @click="deleteDocument">Ok</b-button>
                        <b-button class="mt-2" size="sm" variant="outline-warning" block @click="hideModal">Cancel</b-button>
                    </b-overlay>
                </b-modal>                
            </b-col>           
          <AddComment :refreshRecordTable="refreshRecordTable"/>
          <AddExpertDocument :refreshRecordTable="refreshRecordTable"/>
          <AddBallHeadForTeacher :refreshRecordTable="refreshRecordTable"/>

        </b-row>
       
        
        
    </b-col>
        
</template>

<script>

import {apiDomain,getHeader} from "@/config/config";
import AddExpertDocument from "@/components/enu/modal/AddExpertDocument";
import AddComment from "@/components/enu/modal/AddComment";
import AddBallHeadForTeacher from "@/components/enu/modal/AddBallHeadForTeacher";
import {mapState} from 'vuex';
import {EventBus} from '@/EventBus.js';
import axios from 'axios';
//import Vue from 'vue';
export default {
    name : "HeadCathedraRelTeacher",

    components:{
        AddExpertDocument,
        AddComment,
        AddBallHeadForTeacher
    },
    data(){
        return{
           
            docCatFields:[
                {
                    key: 'docCatActions',
                    label: 'enu.teacherDocList.categoryName',
                },

                {
                    key: 'docCatName',
                    label: 'enu.teacherDocList.categoryName',
                },
                {
                    key: 'maxPoint',
                    label: 'enu.blockForm.maxPoint',
                },
                {
                    key: 'plannedPoint',
                    label: 'enu.teacherDocList.plannedPoint',
                },
               
                {
                    key: 'takenPoint',
                    label: 'enu.teacherDocList.takenPoint',
                }
            ],
            docFields:[
                {
                    key: 'docName',
                    label: 'enu.docForm.docName',
                    
                },
                {
                    key: 'subdivision',
                    label:'enu.teacherDocList.agreesubdivision',
                },
                {
                    key: 'techdescription',
                    label:'enu.teacherDocList.Techdescription',
                },
                {
                    key: 'maxPoint',
                    label: 'enu.blockForm.maxPointWr',
                
                },
               
                // {
                //     key: 'plannedPoint',
                //     label: 'enu.teacherDocList.plannedPoint2',
                // },
               
                {
                    key: 'takenPoint',
                    label: 'enu.teacherDocList.takenPoint',
                }, 
                {
                    key: 'agreeComment',
                    label: 'enu.teacherDocList.agreeComment',
                },  
                 {
                    key: 'docActions',
                    label: 'enu.teacherDocList.docActions',
                }               
                
                
            ],
           
            fields: [
                {
                    key: 'blockActions',
                    
                },
                {
                   key: 'lastName',
                   label: 'userList.lastName',
                },
                {
                   key: 'firstName',
                    label: 'userList.firstName',
                },
                {
                   key: 'thirName',
                   label: 'userList.thirName',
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
                    key: 'blockName',
                    label: 'enu.documentCategory.blockListName',
                },
             
                {
                    key: 'maxPoint',
                    label: 'enu.blockForm.maxPoint',
                },
                
                {
                    key: 'plannedPoint',
                    label: 'enu.teacherDocList.plannedPoint',
                },
               
                {
                    key: 'takenPoint',
                    label: 'enu.teacherDocList.takenPoint',
                },
                
                // {
                //     key: 'intervalPercent',
                //     label: 'enu.teacherDocList.intervalPercent',
                // },
                // {
                //     key: 'sizeRewards',
                //     label: 'enu.teacherDocList.sizeRewards',
                // }
                
                
            ],

          
            isSmall:false,
            isBusy:false,
            totalRows:0,
            currentPage: 1,
            perPage: 20, 
            filter:"",
            selectedRows:[],
            delTeacherDocRelId :null,
            delOverlay:false,
            departments:[],
            departmentId:0,
            roleId:0,
            blockId:0,
            docTypeIndex:0,
            downdocs:[],
            expandedUsers:[],// ashilgan adamdar
            expandedCats:[], // ashilgan doc categorylar
            expertDecanHeadStatus:false
        }
    },

    methods:{
        addSelectBall(docRow,isAgree){ 
           // alert(JSON.stringify(docRow.item.maxPoint,isAgree));
            EventBus.$emit('addBallHeadTeacher',Number(docRow.item.teacherDocRelId),isAgree,docRow.item.maxPoint,docRow.item.downBall,docRow.item.userId,docRow.item.docId);
        },
        showDocCats(row){
            row.toggleDetails();
          // detect by userId who was expanded before refreshing 
            if(!row.detailsShowing){// ashih turgan user degen soz 
                let inserted=false;
                this.expandedUsers.forEach((u)=>{
                    if (Number(u.item.userId)==Number(row.item.userId)){
                        inserted=true;
                    }
                })
                if(!inserted) this.expandedUsers.push(row);
            }else{
                this.expandedUsers.forEach((u,i)=>{
                    if (Number(u.item.userId)==Number(row.item.userId)){
                        this.expandedUsers.splice(i,1)
                    }
                })
            }
        },

        showCatDocs(catRow){            
            catRow.toggleDetails();           
            if(!catRow.detailsShowing){ // ashih turgan category degen soz
                let inserted=false;
                this.expandedCats.forEach((c)=>{
                    if(Number(catRow.item.catId)==Number(c.item.catId)){
                        inserted=true;
                    }
                });
                if (!inserted) this.expandedCats.push(catRow);
            }else{
                this.expandedCats.forEach((c,ci)=>{
                    if(Number(catRow.item.catId)==Number(c.item.catId)){
                        this.expandedCats.splice(ci,1);
                    }
                });
            }
        },

        changeConfirm(docRow,isAgree){
            EventBus.$emit('changeTeacherConfirm',docRow.item.teacherDocRelId,isAgree);
        },
        downloadDoc(row,teacherDocRelId,fileName){
            let userId = row.item.userId;
            //alert(teacherDocRelId + " "+userId+ " "+fileName );
            if(Number(teacherDocRelId)>0 && Number(userId)>0){
                
                axios.post(apiDomain+'/admin/enu/expert/admindownload',
                    {
                        'teacherDocRelId':teacherDocRelId,
                        'userId':userId
                    },
                    {
                    responseType: 'blob', // important
                    headers:getHeader()
                    }
                )
                .then((response) => {
                    // alert(JSON.stringify(response.data));
                    const url = window.URL.createObjectURL(new Blob([response.data]));
                    const link = document.createElement('a');
                    link.href = url;
                    link.setAttribute('download', fileName);

                    document.body.appendChild(link);
                    link.click();
                });
            }
            
        },
               
        hasRole(roleName){
            let roleNames = this.loginedUser.roles;
            if(roleNames.length>0){
                //alert(JSON.stringify(roleNames));
                for(let r=0;r<roleNames.length;r++){
                    if(roleNames[r].roleName===roleName){
                        return true;
                    }
                }
            }
            else{
                return false;
            }
        
        },
                  
        hideModal() {
            //alert("hide detected");
            this.delTeacherDocRelId=null;
            this.$refs['confirm-modal'].hide();
        },
        deleteDocument() {
            //alert("do something "+this.delTeacherDocRelId);  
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
        showConfirmModal(teacherDocRelId){
            this.$refs['confirm-modal'].show();
            this.delTeacherDocRelId=teacherDocRelId;
            
       
        },
        onSelected(items){
            this.selectedRows=items;
          
            
        },
        refreshTable(){
        this.$refs.recordTable.refresh();
         },
        getRefs(refType){
            axios.get(apiDomain+'/admin/delivery/refs/'+refType,{headers:getHeader()})
          .then(response=>{
              if(refType==3){
                  this.userRoles=this.userRoles.concat(response.data);
              }
              if(refType==15){
                  this.departments=response.data;
                  // alert(JSON.stringify(response.data));
              }
              if(refType==18){
                  this.roles=response.data;
              }
              if(refType==17){
                // alert(JSON.stringify(response.data));
                this.isBusy = false;
                this.downdoc=response.data;
              } 
              if(refType==30){                
                const decanHeadExStatus=response.data;
                this.expertDecanHeadStatus=decanHeadExStatus[0].configValue;
            }                                         
                           
          })
          .catch(() => {
              //console.log(error.message)
              //alert("server dr aldaa uuslee");
          }
        ) 
        },
        toProRectorPage(){
            this.$router.push({name:"ProRecktorPage"});
        },
        toTeacherDocList(){
            this.$router.push({name:"TeacherDocList"});
        },
      

        recordProvider(ctx){
            
            this.isBusy = true;
            ctx.departmentId=this.departmentId;
         
            ctx.roleId=this.roleId;                      
          
            let promise = axios.post(apiDomain+'/admin/enu/expertCathedra/cathreldoclist',ctx,{headers:getHeader()});        

            return promise.then((response) => {


                
                const result = response.data;
                this.isBusy = false;
                this.totalRows=result.recordCount;
                result.items.forEach(su => {
                    this.expandedUsers.forEach(cu=>{
                        if(Number(su.userId)==cu.item.userId) su._showDetails=true;      
                    });
                    su.docCats.forEach(sc=>{
                        this.expandedCats.forEach(cc=>{
                            if(Number(sc.docCatId)==Number(cc.item.docCatId)
                             && cc.item.userId==Number(su.userId)){sc._showDetails=true;} 
                        })
                        
                    })
                });
                  
                //  alert(JSON.stringify(result));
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
        
        },

       

    },

    created(){
        this.getRefs(17);        
        this.getRefs(3);
        this.getRefs(15);
        this.getRefs(18);
        this.getRefs(30);  
         
    },

    computed:{
    ...mapState([
            'loginedUser'
        ])
    } 
}
</script>
