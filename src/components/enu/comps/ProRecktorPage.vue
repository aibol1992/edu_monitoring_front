<template>    
    <b-col lg="12">
       <br>
        <b-col lg="12" >
           <b-col lg="12" >
                
                <b-row>
                    <b-col  >
                        <b-button @click="toProRectorAssessDecan"  variant="outline-info" size="sm" class="mr-2" block>
                            {{$t('enu.ProRectorPage.AssessDecan')}}  
                        </b-button>  
                    </b-col>
                    <b-col>
                        <b-button @click="toProRectorAssessHeadCathedra"  variant="outline-info" size="sm" class="mr-2" block>
                        {{$t('enu.ProRectorPage.AssessHeadcatedra')}}  
                    </b-button> 
                    </b-col> 
                     <b-col lg="5"  >
                    <!-- <b-button @click="toComplaintListForExpert" variant="outline-info"  size="sm" class="mr-2" block>
                        {{$t('enu.teacherDocList.appeals')}}  
                    </b-button>   -->
        </b-col>
                    
                    
                </b-row>
             
            </b-col>
            <b-col lg="12" >
                <br>                
         
                <b-row>
                    <b-col  >
                         <h4>
                            <span class="bd-content-title" v-if="hasRole('ROLE_ASRECTOR')">{{$t('teacherModule.asProrectorPage')}}</span>        
                        </h4>
                    </b-col> 
                     <b-col >
                        <b-row>
                                <iframe v-if="$i18n.locale()=='kz'" class="mr-2"  width="300" height="120" src="https://www.youtube.com/embed/BE2UOQARbc8" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                                
                                <iframe v-if="$i18n.locale()=='ru'" width="300" height="120" src="https://www.youtube.com/embed/rOp7WEdTl7c" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                                
                        </b-row>
                     </b-col> 
                </b-row>                     
                <b-row> 
                    
                    <b-col lg="3" class="form-control-sw w-100"  >
                            <b-form-input                       
                                v-model="filter"
                                type="search"
                                id="colorInput"
                                size="sm"
                                :placeholder="$t('system.searchText')"
                            ></b-form-input>
                    </b-col> 
                    <b-col >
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
                        <b-button @click="row.toggleDetails" 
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
                                        <b-button @click="row.toggleDetails" 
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
                                            <template v-slot:cell(techdescription)="row">
                                                {{row.item.techdescription}}
                                                <br>
                                                <hr v-if="row.item.fileName!='' && row.item.fileName">
                                                <b-button variant="warning" size="sm" class="float-left" 
                                                     v-if="row.item.fileName!='' && row.item.fileName" @click="downloadDoc(row,row.item.fileName)">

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
                                                <span class="text-danger">{{row.item.docStatus==1 ? 
                                                    row.item.plannedPoint : '0'}}</span>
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
                          
                            <!-- <p><strong >{{$t('enu.downGradeTitle')}}</strong></p>  -->

                            <!-- <b-row>
                                                             
                                 
                                    <b-table 
                                    striped :fields="downdocfields" hover
                                    table-variant="warning" :items="row.item.downdocs"                                   
                                    >
                                      
                                        <template #head(blockName)="data">
                                            <span class="text-info">{{$t(data.label)}}</span>
                                        </template>
                                        <template v-slot:cell(blockName)="row">
                                            {{$i18n.locale()=='kz' ? row.item.downBlockName : row.item.downBlockNameRu}}
                                        </template>
                                     
                                        <template #head(docName)="data">
                                            <span class="text-info">{{$t(data.label)}}</span>
                                        </template>
                                        <template v-slot:cell(docName)="row">
                                            {{$i18n.locale()=='kz' ? row.item.downDocName : row.item.downDocNameRu }}
                                        </template> 

                                    
                                       
                                        <template #head(subdivision)="data">
                                            <span class="text-info">{{$t(data.label)}}</span>
                                        </template>
                                        <template v-slot:cell(subdivision)="row">
                                            {{$i18n.locale()=='kz' ? row.item.downSubdivisionName : row.item.downSubdivisionNameRu}}
                                        </template> 
                                         
                                       
                                        <template #head(maxPoint)="data"> 
                                            <span class="text-info">{{$t(data.label)}}</span>
                                        </template>

                                        <template v-slot:cell(maxPoint)="row">
                                            {{row.item.docType==1 ? row.item.downMaxPoint : 
                                                    row.item.plannedPoint }} 
                                        </template> 

                                         
                                        <template #head(docActions)="data">
                                                <span class="text-info">{{$t(data.label)}}</span>
                                            </template>
                                        <template v-slot:cell(docActions)="row">
                                            <b-button id=agree variant="info"  size="sm" class="mr-2" @click="changeConfirm(row,1)">{{$t('commissionList.agree')}}  </b-button>                                                                 
                                            <br>
                                            <br>
                                            <b-button variant="danger" size="sm" class="mr-2" @click="changeConfirm(row,0)">
                                                {{$t('commissionList.disagree')}}
                                            </b-button>                                                                            
                                        </template>

                                    </b-table>
                                
                                    <b-col lg="12" class="text-right py-2" >
                                         <b-button   size="sm"  variant="outline-danger"  v-b-modal.modal>{{$t('teacherModule.docDownGrade')}}</b-button>                                    
                                    </b-col>                              
                            </b-row> -->
                            <b-row>                               
                                <b-col lg="12" class="text-right py-2">                                   
                                    <b-button size="sm" variant="info" @click="row.toggleDetails">{{$t('enu.system.closeSubCategory')}}</b-button>
                                </b-col>
                            </b-row>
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
                    <!-- <template #head(intervalPercent)="data">
                        <span class="text-info">{{$t(data.label)}}</span>
                    </template>
                    <template #head(sizeRewards)="data">
                        <span class="text-info">{{$t(data.label)}}</span>
                    </template> -->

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

        </b-row>    
        
    </b-col>
        
</template>

<script>

import {apiDomain,getHeader} from "@/config/config";
import AddExpertDocument from "@/components/enu/modal/AddExpertDocument";
import ComplaintList from "@/components/enu/comps/ComplaintList";
import {mapState} from 'vuex';
import axios from 'axios';
export default {
    name : "ProRecktorPage",

    components:{
        AddExpertDocument,      
        ComplaintList,      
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
           
               
                {
                    key: 'takenPoint',
                    label: 'enu.teacherDocList.takenPoint',
                },                
               
                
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
            cathedraId:0,
            roleId:0,
            blockId:0,
            docTypeIndex:0,
            downdocs:[]
            
           
        }
    },

    methods:{      
        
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
       
        downloadDoc(row){
            
            let teacherDocRelId = row.item.teacherDocRelId;
            let userId = row.item.userId;
            let fileName = row.item.fileName;

            //  alert(teacherDocRelId + " "+userId);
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
                    //alert(JSON.stringify(response.data));
                    const url = window.URL.createObjectURL(new Blob([response.data]));
                    const link = document.createElement('a');
                    link.href = url;
                    link.setAttribute('download', fileName);

                    document.body.appendChild(link);
                    link.click();
                });
            }
            
        },
       
        hideModal() {
            //alert("hide detected");
            this.delTeacherDocRelId=null;
            this.$refs['confirm-modal'].hide();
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
            
              if(refType==15){
                  this.departments=response.data;
                  // alert(JSON.stringify(response.data));
              }
              if(refType==21){
                this.cathedraes=response.data;
            //    alert(JSON.stringify(response.data));
              }
              if(refType==18){
                  this.roles=response.data;
              }
              if(refType==17){
                // alert(JSON.stringify(response.data));
                  this.isBusy = false;
                  this.downdoc=response.data;
                  return(result.items)
              }                           
                           
          })
          .catch(() => {
              //console.log(error.message)
              //alert("server dr aldaa uuslee");
          }
        ) 
        },
        toProRectorAssessDecan(){
            this.$router.push({name:"ProRectorAssessDecan"});
        },
        toProRectorAssessHeadCathedra(){
            this.$router.push({name:"ProRectorAssessHeadCathedra"});
        },
       
        recordProvider(ctx){
            
                                   
            this.isBusy = true;
            ctx.departmentId=this.departmentId;
            ctx.cathedraId=this.cathedraId;
            ctx.roleId=this.roleId;
            let promise = axios.post(apiDomain+'/admin/enu/expert/teacherdoclist',ctx,{headers:getHeader()});        

            return promise.then((response) => {
                const result = response.data;
                this.isBusy = false;
                this.totalRows=result.recordCount;
                  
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
    // this.downGradeCat(ctx);
    this.getRefs(17);
    this.getRefs(21);        
    this.getRefs(3);
    this.getRefs(15);
    this.getRefs(18);      
         
       
    },
   
    computed:{
    ...mapState([
            'loginedUser'
        ])
    } 
}
</script>
