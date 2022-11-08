<template>    
    <b-col lg="12 ">
       
        <b-col lg="12 my-1">       
            <b-row>
                <!-- <b-col  >
                    <b-button @click="toDecanList"  v-if="hasRole('ROLE_DECAN')" variant="outline-info" size="sm" class="mr-2" block>
                        {{$t('enu.teacherDocList.OtherDecanList')}} 
                    </b-button> 
                </b-col>                 -->
                 <!-- <b-button @click="toYearPlan"  variant="outline-info" size="sm" class="mr-2" block>
                            toYearPlan  
                        </b-button> -->
                <b-col >
                    <b-button @click="toDepartmentEmployeeList" v-if="hasRole('ROLE_DECAN')" variant="outline-info" size="sm" class="mr-2" block>
                        {{$t('enu.teacherDocList.Employe')}}  
                    </b-button>  
                </b-col> 
                <b-col >
                    <b-button @click="toDecanAssessHeadCathedra" v-if="hasRole('ROLE_DECAN')" variant="outline-info" size="sm" class="mr-2" block>
                        {{$t('teacherModule.assessHaedCathedra')}}  
                    </b-button>  
                </b-col> 
                <b-col  >
                    <b-button @click="toDecanAssessAssistant" v-if="hasRole('ROLE_DECAN')" variant="outline-info" size="sm" class="mr-2" block>
                        {{$t('teacherModule.decanAssessAssistant')}}  
                    </b-button>  
                </b-col>                     
                <b-col>
                    <b-button @click="toComplaintListForExpert" v-if="hasRole('ROLE_DECAN') || hasRole('ROLE_HEADCATHEDRA')" variant="outline-info"  size="sm" class="mr-2" block>
                        {{$t('enu.teacherDocList.appeals')}}  
                    </b-button>  
                </b-col>
                <b-col>
                    <b-button @click="toComplaintList" variant="outline-info"  size="sm" class="mr-2" block>
                        {{$t('enu.teacherDocList.appeal')}}  
                    </b-button>  
                </b-col>
                <b-col>
                    <b-button @click="toHeadCathedraRelTeacher" variant="outline-info" v-if="hasRole('ROLE_HEADCATHEDRA')" size="sm" class="mr-2" block>
                    {{$t('enu.teacherDocList.CathedraRelTeacher')}} 
                    </b-button> 
                </b-col>               
                <!-- <b-col >
                    <b-button @click="toHeadCathedraList" variant="outline-info" v-if="hasRole('ROLE_HEADCATHEDRA')" size="sm" class="mr-2" block>
                    {{$t('enu.teacherDocList.OtherCathedra')}} 
                    </b-button> 
                </b-col> -->
                <b-col  >
                    <b-button @click="toCathedraEmployeeList" variant="outline-info" v-if="hasRole('ROLE_HEADCATHEDRA')" size="sm" class="mr-2" block>
                        {{$t('enu.teacherDocList.cathedraEmploye')}}  
                    </b-button>  
                </b-col>     
            </b-row>
        </b-col>
        <b-col lg="12 my-1" >
            <h3>
                <span class="bd-content-title" v-if="hasRole('ROLE_DECAN')">{{$t('teacherModule.decanPage')}}</span>
                <span class="bd-content-title" v-if="hasRole('ROLE_HEADCATHEDRA')">{{$t('teacherModule.headcathedra')}}</span>
                <span class="bd-content-title" v-if="hasRole('ROLE_TEACHER')">{{$t('teacherModule.teacherPage')}}</span>
                <span class="bd-content-title" v-if="hasRole('ROLE_PROFESSOR')">{{$t('teacherModule.professorPage')}}</span>
                <span class="bd-content-title" v-if="hasRole('ROLE_ASPROFESSOR')">{{$t('teacherModule.asprofessorPage')}}</span>
                <span class="bd-content-title" v-if="hasRole('ROLE_SENIORTEACHER')">{{$t('teacherModule.seniorTeacherPage')}}</span>
            </h3>
        </b-col>
        <br>
        <b-col lg="12">
            <b-row>
                <b-col lg="3" >
                    <b-button  size="sm" class="mr-2" variant="outline-info"  v-if="addDocStatus==1"  @click="addDocument">
                        <b-icon icon="plus-square" aria-hidden="true" class="mr-3"></b-icon>
                        {{$t('teacherModule.newDocument')}}
                    </b-button>
                    <b-row v-if="addDocStatus!=1">
                            <p v-if="$i18n.locale()=='kz'" class="mr-2 text-danger">{{$t('teacherModule.noAccessAddDoc')}}</p>                            
                            <p  v-if="$i18n.locale()=='ru'" class="mr-2 text-danger">{{$t('teacherModule.noAccessAddDoc')}}</p>                         
                    </b-row>

                </b-col>                  
                <b-col v-if="hasRole('ROLE_TEACHER') || hasRole('ROLE_PROFESSOR') || hasRole('ROLE_ASPROFESSOR') || hasRole('ROLE_SENIORTEACHER')">
                    <b-row>
                            <iframe  v-if="$i18n.locale()=='kz'" class="mr-2"  width="300" height="120" src="https://www.youtube.com/embed/W3B2kNwS72I" title="ППС КАЗ" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                            <iframe  v-if="$i18n.locale()=='ru'" class="mr-2" width="300" height="120" src="https://www.youtube.com/embed/_-kC_yLfauI" title="ППС РУС" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>                            
                                           
                            <iframe  v-if="$i18n.locale()=='kz'" class="mr-2"  width="300" height="120" src="https://www.youtube.com/embed/FrcWI6PDMqI" title="Каз аппеляция" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                            <iframe  v-if="$i18n.locale()=='ru'" class="mr-2" width="300" height="120" src="https://www.youtube.com/embed/eZYWya7WpYo" title="Рус аппеляция" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>                            
                    </b-row>
                </b-col>

                <b-col  v-if="hasRole('ROLE_DECAN') || hasRole('ROLE_HEADCATHEDRA')">
                    <b-row>
                            <iframe v-if="$i18n.locale()=='kz'" class="mr-2"  width="300" height="120"  src="https://www.youtube.com/embed/0KTUECXUNCw" title="Декан,Зав.Каф,Әскери" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                            <iframe  v-if="$i18n.locale()=='ru'" class="mr-2"  width="300" height="120" src="https://www.youtube.com/embed/7W0dK9HZ5bI" title="Зав Декан Военная" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>  
                            <iframe  v-if="$i18n.locale()=='kz'" class="mr-2"  width="300" height="120" src="https://www.youtube.com/embed/FrcWI6PDMqI" title="Каз аппеляция" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                            <iframe  v-if="$i18n.locale()=='ru'" class="mr-2" width="300" height="120" src="https://www.youtube.com/embed/eZYWya7WpYo" title="Рус аппеляция" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>                                                     
                    </b-row>
                </b-col>
                <!-- <b-col  v-if="hasRole('ROLE_HEADCATHEDRA')">
                    <b-row>
                            <iframe v-if="$i18n.locale()=='kz'" class="mr-2"  width="300" height="120" src="https://www.youtube.com/embed/ZSNvO1_ZC8c" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                            <iframe v-if="$i18n.locale()=='ru'" class="mr-2"  width="300" height="120" src="https://www.youtube.com/embed/bhDMvguMCLs" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>                                                                                
                    </b-row>
                </b-col> -->

                <b-col >
                    <b-row>
                        <a  href="/doc/guide.rar" target="_blank" >{{$t('kpi.tutorial')}}</a>
                    </b-row>
                    <b-row>
                        <a href="/doc/instruction.rar" target="_blank" >{{$t('kpi.instruction')}}</a>  
                    </b-row>                        
                </b-col>                
                
            </b-row>
           
            <b-row>
                <b-col>
                    <b-col  lg="12" v-if="hasRole('ROLE_DECAN')">  
                        <hr>                                                
                        <DecanTemplate :refreshRecordTable="refreshRecordTable"/>                        
                    </b-col>

                    <b-col  lg="12" v-if="hasRole('ROLE_HEADCATHEDRA')">  
                        <hr>                                             
                        <CathedraTemplate :refreshRecordTable="refreshRecordTable"/>                        
                    </b-col>  
                </b-col> 
            </b-row>            
           
        </b-col>

        <!-- <b-col lg="2" class="mb-3">
            <b-button @click="toYearPlan" variant="outline-secondary"  size="sm" class="mr-2" block>
                {{$t('enu.teacherDocList.appeal')}}  
            </b-button>  
        </b-col>     -->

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
                                <template v-slot:cell(plannedPoint)="row">
                                        <!-- {{row.item}} -->
                                    {{Math.round(row.item.plannedPoint)}}
                                </template>
                                <!-- taken point -->
                                <template #head(takenPoint)="data">
                                    <span class="text-info">{{$t(data.label)}}</span>
                                </template>
                                <template v-slot:cell(takenPoint)="row">
                                    {{Math.round(row.item.takenPoint)}}
                                </template> 
                                 <template #head(appeal2)="data">
                                    <span class="text-info">{{$t(data.label)}}</span>
                                </template>
                                                             
                                <!-- categordin bashanda shigatin docummentter -->
                                <template v-slot:row-details="row">
                                    <b-card>
                                        <h6>{{$t('enu.documentList.title')}}</h6>
                                        <b-table  striped :fields="docFields" hover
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
                                                {{row.item.docType==1 ? Math.round(row.item.maxPoint) : Math.round(row.item.plannedPoint) }}
                                            </template>                                         

                                            <template #head(subdivision)="data">
                                                <span class="text-info">{{$t(data.label)}}</span>
                                            </template>
                                            <template v-slot:cell(subdivision)="row">
                                                {{$i18n.locale()=='kz' ? row.item.subdivisionName : row.item.subdivisionNameRu}}
                                            </template>  
                                            <!-- URL and doc-->
                                            <template #head(techdescription)="data">
                                                <span class="text-info">{{$t(data.label)}}</span>
                                            </template>
                                            <template v-slot:cell(techdescription)="row">
                                               
                                                <span style="max-width:300px; word-wrap:break-word; display:inline-block;">
                                                    {{row.item.techdescription}}
                                                    <hr v-if="row.item.fileName!='' && row.item.fileName">
                                                     <b-dropdown id="dropdown-1" variant="info"  :text="$t('system.download')" class="m-md-2">                                                   
                                                    <b-dropdown-item 
                                                      variant="info" v-if="row.item.fileName!='' && row.item.fileName" size="sm" class="float-left" 
                                                        @click="downloadDoc(row.item.teacherDocRelId,row.item.fileName)"
                                                    >                                                    
                                                    <b-icon icon="download"></b-icon>
                                                    {{$t('enu.teacherDocList.downloadDocument')}}</b-dropdown-item> 
                                                    
                                                    <b-dropdown-item variant="primary"
                                                        v-if="row.item.fileNameExpert!='' && row.item.fileNameExpert"
                                                        @click="downloadDocExpert(row)"
                                                    >                                                        
                                                    <b-icon icon="download"></b-icon>
                                                    {{$t('enu.teacherDocList.downloadDocExpert')}}
                                                    </b-dropdown-item> 
                                                </b-dropdown>                                                
                                                    
                                                </span>                                               
                                            </template>
                                            <template #head(formula)="data">
                                                <span class="text-info">{{$t(data.label)}}</span>
                                            </template>
                                            
                                            <template v-slot:cell(formula)="row">
                                                {{ row.item.formulaDoc ? ( ($i18n.locale()=='kz' ? row.item.formulaDoc:row.item.formulaDocRu)+" ==>  "+row.item.formula) : "--" }}
                                            </template> 
                                            
                                                <!-- planned point -->
                                            <template #head(appeal3)="data">
                                                <span class="text-info">{{$t(data.label)}}</span>
                                            </template> 
                                            
                                            <template v-slot:cell(plannedPoint)="row">
                                                {{Math.round(row.item.docType==1 ? row.item.maxPoint : row.item.plannedPoint)}}                                              
                                            </template>
                                           
                                            <!-- taken point -->
                                            <template #head(takenPoint)="data">
                                                <span class="text-info">{{$t(data.label)}}</span>
                                            </template>
                                            <template v-slot:cell(takenPoint)="row">
                                                <strong class="text-info" >{{ row.item.operationType!=2 && row.item.operationType!=1 ? Math.round(row.item.takenPoint) : 0}}</strong>
                                            </template>
                                            <template #head(agreeComment)="data">
                                                <span class="text-info">{{$t(data.label)}}</span>
                                            </template>
                                            <template v-slot:cell(agreeComment)="row">
                                                {{row.item.agreeComment||row.item.desagreeComment}}
                                            </template>                                            
                                            <!-- docCatName name --> 
                                            <template #head(docActions)="data">
                                                <span class="text-info">{{$t(data.label)}}</span>
                                            </template>
                                            <template v-slot:cell(docActions)="row">
                                                <!-- <b-button v-if="addDocStatus==1" size="sm" class="mr-2 " variant="info" @click="updateRecord(row.item.teacherDocRelId)">
                                                    <b-icon icon="pencil-square" aria-hidden="true"></b-icon>
                                                    {{$t('system.updateButton')}}
                                                </b-button><br><br>         -->
                                                <b-button variant="danger" size="sm" class="float-left"
                                                    v-if="addDocStatus==1"                                                        
                                                    @click="showConfirmModal(row.item.teacherDocRelId)">
                                                    <b-icon icon="x-circle" aria-hidden="true"></b-icon>
                                                    {{$t('system.deleteButton')}}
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
                    <template #head(firstName)="data">
                        <span class="text-info">{{$t(data.label)}}</span>
                    </template>
                    <template v-slot:cell(fistName)="row">
                        {{row.item.firstName}}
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
                    <template v-slot:cell(plannedPoint)="row" >
                         {{Math.round(row.item.plannedPoint)}}  
                    </template>                   
                    <!-- taken point -->
                    <template #head(takenPoint)="data">
                        <span class="text-info">{{$t(data.label)}}</span>
                    </template>
                     <template v-slot:cell(takenPoint)="row">
                         {{Math.round(row.item.takenPoint)}}
                    </template>
                    <template #head(complaintList)="data">
                        <span class="text-info">{{$t(data.label)}}</span>
                    </template>
                     <template v-slot:cell(complaintList)="row">
                      <b-button class="mt-2" size="sm" variant="warning" v-b-modal.Commodal >
                          <b-icon icon="list-task" aria-hidden="true" class="mt-2" ></b-icon>
                          {{$t("enu.teacherDocList.showComplaintList")}}
                      </b-button>
                    </template> 
                    <template #head(percent)="data">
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
        </b-row>        
        <AddTeacherDocument :refreshRecordTable="refreshRecordTable"/>        
        <AfterComplainrList :refreshRecordTable="refreshRecordTable"/>        
    </b-col>
        
</template>

<script>
import {apiDomain,getHeader} from "@/config/config";
import AddTeacherDocument from "@/components/enu/modal/AddTeacherDocument";
import AfterComplainrList from "@/components/enu/modal/AfterComplainrList";
import {mapState} from 'vuex';
import DecanTemplate from "@/components/enu/comps/DecanTemplate";
import CathedraTemplate from "@/components/enu/comps/CathedraTemplate";
import {EventBus} from '@/EventBus.js';
import axios from 'axios';

export default {
    name : "TeacherDocList",
   
    components:{
        AddTeacherDocument,
     
      
        DecanTemplate,
        CathedraTemplate,
        AfterComplainrList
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
                },
              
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
                // {
                //     key: 'comment',
                //     label:'enu.teacherDocList.agreesubdivision',
                // },
                {
                    key: 'techdescription',
                    label:'enu.teacherDocList.Techdescription',
                },
                {
                    key: 'formula',
                    label:'commisionList.techerRelFormula',
                },
                {
                    key: 'maxPoint',
                    label: 'enu.blockForm.maxPointWr',
                
                },               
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
                    thStyle:{"width":"170px"}  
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
                {
                    key: 'complaintList',
                    label: 'enu.teacherDocList.complaintList',
                },
                 {
                    key: 'percent',
                    label: 'enu.teacherDocList.Percent',
                },              
               
                {
                    key: 'intervalPercent',
                    label: 'enu.teacherDocList.intervalPercent',
                },
                {
                    key: 'sizeRewards',
                    label: 'enu.teacherDocList.sizeRewards',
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
            addDocStatus:0,
            expandedUsers:[],// ashilgan adamdar
            expandedCats:[], // ashilgan doc categorylar                  
           
        }
    },


    methods:{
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
        
        hasRole(roleName){
            let roleNames = this.loginedUser.roles;
            if(roleNames.length>0){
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

        changeConfirm(docRow,isExpert){  
            EventBus.$emit('postChangeConfirm',docRow.item.userId,docRow.item.blockId,docRow.item.userName,isExpert);  
        }, 
        
        getRefs(refType){          
            axios.get(apiDomain+'/admin/delivery/refs/'+refType,{headers:getHeader()})          
            .then(response=>{              
                if(refType==23){
                    this.years=response.data;
                } 
                if(refType==26){
                    const addStatus=response.data;
                    this.addDocStatus=addStatus[0].configValue;
                    EventBus.$emit('status',this.addDocStatus);
                }
                
            })
            .catch(() => {
                //console.log(error.message)
                alert("error");
            })
        },

        toDecanList(){
            this.$router.push({name:"DecanList"});
        },
        toHeadCathedraList(){
            this.$router.push({name:"HeadCathedraList"});
        },
        toHeadCathedraRelTeacher(){
            this.$router.push({name:"HeadCathedraRelTeacher"});
        },
        toDepartmentEmployeeList(){
            this.$router.push({name:"DepartmentEmployeeList"});
        },
        toCathedraEmployeeList(){
            this.$router.push({name:"CathedraEmployeeList"});
        },
        toComplaintList(){
            this.$router.push({name:"ComplaintList"});
        },
        toYearPlan(){
            this.$router.push({name:"TeacherFillDoc"});
        },
        toDecanAssessHeadCathedra(){
            this.$router.push({name:"DecanAssessHeadCathedra"});
        },
        toDecanAssessAssistant(){
            this.$router.push({name:"DecanAssessAssistant"});
        },

        toComplaintListForExpert(){
            this.$router.push({name:"ComplaintListForExpert"});
        },
       
        downloadDoc(teacherDocRelId,fileName){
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
                const url = window.URL.createObjectURL(new Blob([response.data]));
                const link = document.createElement('a');
                link.href = url;
                link.setAttribute('download', fileName);

                document.body.appendChild(link);
                link.click();
            });
        }, 
        
        downloadDocExpert(row){            
            let userId = row.item.userId;
            let teacherDocRelId=row.item.teacherDocRelId;
            let fileNameExpert=row.item.fileNameExpert;
            if(Number(teacherDocRelId)>0){                
                axios.post(apiDomain+'/admin/enu/expert/exprtdownload',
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
                    const url = window.URL.createObjectURL(new Blob([response.data]));
                    const link = document.createElement('a');
                    link.href = url;
                    link.setAttribute('download',fileNameExpert);
                    document.body.appendChild(link);
                    link.click();
                });
            }
            
        },         
        
        hideModal() {
            this.delTeacherDocRelId=null;
            this.$refs['confirm-modal'].hide();
        },

        deleteDocument() {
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

        addDocument(){            
            var eventType=0;
            EventBus.$emit('addDocument',eventType);  
        },

        updateRecord(id){                 
            axios.post(apiDomain+'/admin/enu/ref/getref',{refType:'trDocRelUpdate',refId:id},{headers:getHeader()})
            .then(response=>{
                let rData = response.data;
                EventBus.$emit('trDocRelUpdate',rData);                
            })
            .catch(error => {
                this.$bvToast.toast(error.message, {
                    title: 'қате',
                    autoHideDelay: 5000
                })
            }) 
        
        },
       
        recordProvider(ctx){           
            this.isBusy = true;
            let promise = axios.post(apiDomain+'/admin/enu/kpibuisness/currentteacherdoclist',ctx,{headers:getHeader()});        

            return promise.then((response) => {
                const result = response.data;
                this.isBusy = false;
                this.totalRows=result.recordCount;                  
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
        this.getRefs(26);      
    },

    mounted(){
        var vm = this; 
        EventBus.$on("addDocStatus",()=> vm.getRefs(26));
        
    },
    
    computed:{
    ...mapState([
            'loginedUser'
        ])
    }
    
}
</script>
