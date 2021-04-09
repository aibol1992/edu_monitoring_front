<template>
    <b-col lg="12">
        <br>
        <b-col>
            <h4>
                <span class="bd-content-title">{{$t('enu.documentComList.title')}}</span>
            </h4>        
        </b-col> 
        <br>

        <b-col>  
           <b-form-row >

                <b-col lg="4">
                    <label for="Department">{{$t('enu.docDepartmentList.chooseBlock')}}</label>
                    <select v-model="departmentId" name="Department" id="DeparmentId"  @change="refreshTable()" class="form-control w-100">
                        
                        <option value=0>{{$t('comboChooseText')}} </option>
                        <option v-for="(d,k) in departments" :key="k" :value="d.departmentId"> 
                             {{$i18n.locale()=='kz' ? d.departmentName : d.departmentNameRu}}    
                        </option>
                    </select>

                </b-col>

                 <b-col lg="4">
                    <label for="cathedra">{{$t('enu.doccathedraList.chooseBlock')}}</label>
                    <select  v-model="cathedraId" id="cathedraId"  @change="refreshTable()"  class="form-control w-100" >
                        <option value=0>{{$t('comboChooseText')}} </option>
                        <option v-for="(c,k) in cathedraes.filter(c=>c.departmentId==departmentId)" 
                            :key="k" :value=c.cathedraId>
                            {{$i18n.locale()=='kz' ? c.cathedraName : c.cathedraNameRu}}</option>   
                    </select>
                  </b-col>

                <b-col lg="4" >
                    <label for="blockId">{{$t('enu.docCatList.chooseBlock')}}</label>
                    <select  v-model="blockId"  id="blockId"  @change="refreshTable()" class="form-control w-100" >
                        <option value=0>{{$t('comboChooseText')}} </option>
                         <option v-for="(b,k) in blocks.filter(b=>b.cathedraId==cathedraId)" 
                            :key="k" :value=b.blockId>
                            {{$i18n.locale()=='kz' ? b.blockName : b.blockNameRu}}
                        </option>
                    </select>
                </b-col>
           </b-form-row>                   
        
      </b-col>
       <b-col>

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
                                                {{Number(row.item.docType)==1 ? row.item.maxPoint : 
                                                    Number(row.item.docType)==2 ? row.item.maxBall : row.item.formula }}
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
                                                     row.item.plannedPoint 
                                                   
                                                    
                                                     }}
                                            </template>

                                            <!-- taken point -->
                                            <template #head(takenPoint)="data">
                                                <span class="text-info">{{$t(data.label)}}</span>
                                            </template>
                                            <template v-slot:cell(takenPoint)="row">
                                                <span class="text-danger">{{row.item.docStatus==1 ? 
                                                    row.item.plannedPoint : '0'}}</span>
                                            </template>
                                            
                                            <!-- docCatName name --> 
                                            <template #head(docActions)="data">
                                                <span class="text-info">{{$t(data.label)}}</span>
                                            </template>
                                            <template v-slot:cell(docActions)="row">
                                                <b-button variant="danger" size="sm" class="float-left"
                                                     @click="showConfirmModal(row.item.teacherDocRelId)">{{$t('system.deleteButton')}}</b-button>

                                                <b-button variant="info" size="sm" class="float-left" 
                                                     @click="downloadDoc(row.item.teacherDocRelId,row.item.fileName)">

                                                     {{$t('enu.teacherDocList.downloadDocument')}}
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
                    <!--  -->
                    <template #head(firstName)="data">
                        <span class="text-info">{{$t(data.label)}}</span>
                    </template>
                    <template v-slot:cell(fistName)="row">
                        {{row.item.firatName}}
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
                        <b-button class="mt-3" size="sm" variant="outline-danger" block @click="deleteDocument">Ok</b-button>
                        <b-button class="mt-2" size="sm" variant="outline-warning" block @click="hideModal">Cancel</b-button>
                    </b-overlay>
                </b-modal>
            </b-col>
           

        </b-row>
        <AddTeacherDocument :refreshRecordTable="refreshRecordTable"/>
      </b-col>
      
     </b-col>
          
</template>
 

       
<script>
import {apiDomain,getHeader} from "@/config/config";
import TeacherDocList from "@/components/enu/comps/TeacherDocList";
import AddTeacherDocument from "@/components/enu/modal/AddTeacherDocument";
import axios from 'axios';



export default {
    name: 'Commission',
    name : "TeacherDocList",
   
    components:{
        AddTeacherDocument,
        TeacherDocList
    },
    data(){
        return {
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
                    key: 'maxPoint',
                    label: 'enu.blockForm.maxPointWr',
                
                },
               
                {
                    key: 'plannedPoint',
                    label: 'enu.teacherDocList.plannedPoint',
                },
               
                {
                    key: 'takenPoint',
                    label: 'enu.teacherDocList.takenPoint',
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
                }
                
                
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
    
            departmentId : 0,
            blockId:0,
            cathedraId :0,


            departments:[],
            blocks:[],
            cathedraes:[],
             
          
        }
    },
    methods:{
          
        getRefs(param){    
            
            axios.post(apiDomain+'/admin/enu/ref/getdatalist',{"refType":param},{headers:getHeader()})
                .then(response=>{
                    if(param=='blockExpert'){    
                      //  alert(JSON.stringify(response.data));
                        this.blocks=response.data;    
                    } 
                    if(param=='cathedra'){   
                        
                        this.cathedraes=response.data;    
                        //alert(JSON.stringify(this.cathedraes));
                    } 
                   
                })
                .catch((error) => {
                    //console.log(error.message)
                    alert("server dr aldaa uuslee "+error);
                }
            ) 
        },
        docChange(type){
            if(type=='block'){
                if(parseInt(this.teacherForm.docDetails.blockId)==0){
                    this.teacherForm.docDetails.docCatId=0;
                    this.selectedDoc={

                    };
                }
            }
            if(type=='docCat'){
                
                if(parseInt(this.teacherForm.docDetails.docCatId)==0){
                    this.selectedDoc={};
                }
                else{
                    this.getDocCountInformation(parseInt(this.teacherForm.docDetails.docCatId));
                    this.selectedDoc={};
                }
            }
        },
         refreshTable(){
            this.$refs.recordTable.refresh();
        },
         getRef(refType){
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
              }
              
             
              
          })
          .catch(() => {
              //console.log(error.message)
              //alert("server dr aldaa uuslee");
          }
      ) 
    },
      
        toFillDoc(){
            this.$router.push({name:"TeacherFillDoc"});
        },
       
        downloadDoc(teacherDocRelId,fileName){
            //alert("here ");
            axios.post(apiDomain+'/admin/enu/kpibuisness/downloaddoc',
                {
                    'teacherDocRelId':teacherDocRelId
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
        
        recordProvider(ctx){
           
            this.isBusy = true;
            let promise = axios.post(apiDomain+'/admin/enu/kpibuisness/currentteacherdoclist',ctx,{headers:getHeader()});
        

            return promise.then((response) => {
                const result = response.data;
                this.isBusy = false;
                this.totalRows=result.recordCount;
                  
                // alert(JSON.stringify(result));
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
        getEnuRefs(refType){
        axios.post(apiDomain+'/admin/enu/ref/getdatalist',{refType:refType},{headers:getHeader()})
            .then(response=>{
                if(refType=='docCat'){
                    alert(JSON.stringify(response.data));
                    this.docCats=response.data;
                    this.docCats.forEach(d=>d.relId=0);
                }
                if(refType=='cathedra'){    
                 this.cathedraes=response.data; 
                // alert(JSON.stringify(this.cathedraes)); 
             
              } 
         
            })
            .catch(() => {
                //console.log(error.message)
                //alert("server dr aldaa uuslee");
            }
        ) 
       }

    },
    
    
    
    created(){
         
        this.getRefs("blockExpert"),
        this.getRefs("cathedra")
        axios.post(apiDomain+'/login/enu/landing/getrefs',{refType:'department'},{headers:getHeader()})
        .then(response=>{
            this.departments=response.data;
        })
        .catch(error => {
            //console.log(error.message)
            this.$bvToast.toast(error.message, {
                title: 'Қате',
                autoHideDelay: 5000
            })  
        }) 

    },
    
    
}
</script>
 