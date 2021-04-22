<template>
    <b-col> 
     
        <b-row>
            <b-col lg="12" class="text-center">
               <div class="d-inline-block text-justify text-wrap" style="width: 20rem;">
                     <h3>
                   <span class="bd-content-title">{{$t('enu.teacherDocList.fillTitle')}}</span>
                   </h3>
                </div>
            </b-col>
            <b-col lg="12" class="pt-2">
                
                
                <b-overlay :show="isBusy" rounded="sm">
                    <div class="table-responsive" id="printPage">
                        <table class="table table-bordered">
                            <tr>
                                <th class="align-middle text-center" rowspan="2">{{$t('enu.AppealList.blockName')}}</th>
                                <th class="align-middle text-center" rowspan="2" style="width:30%">{{$t('enu.AppealList.docName')}}</th>
                                <th class="align-middle text-center" rowspan="2">{{$t('enu.AppealList.departmentName')}}</th>
                                <th class="align-middle text-center" colspan="2" >{{$t('enu.AppealList.explanation')}}</th>
                            </tr>
                            
                            <tbody v-for="(r,i) in fDocCats" :key="i">
                                <tr>
                                    
                                    <td colspan="6">
                                        <span class="font-weight-bold">
                                            {{$i18n.locale()=='kz' 
                                                ? i+1 +'.'+r.categoryName : i+1 +'.'+r.categoryNameRu}}</span>    
                                    </td>      
                                </tr>
                                <tr v-for="(d,di) in r.dFocs" :key="di">
                                    <td>{{d.rowCounter}}</td>
                                    <td>{{$i18n.locale()=='kz' ? d.docName : d.docNameRu}}</td>
                                    <td>{{$i18n.locale()=='kz' ? d.docDescription : d.docDescriptionRu}}</td>
                                    <td>
                                        <textarea  v-model="fDocCats[i].dFocs[di].formDescription"
                                             class="form-control"></textarea>
                                       
                                    </td>
                                    <td>
                                       
                                        <datepicker format="dd-MM-yyyy"
                                            :clear-button="true"
                                            v-model="fDocCats[i].dFocs[di].beginDate"
                                        ></datepicker>
                                    </td>
                                    <td>
                                        <datepicker  format="dd-MM-yyyy"
                                            :clear-button="true"
                                            v-model="fDocCats[i].dFocs[di].endDate"
                                        ></datepicker>
                                        
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                        <div class="text-right font-weight-bold d-none show-print">
                            {{$t('enu.teacherDocList.FillDocSignature')+'______________________________________________________'}}
                        </div>
                    </div>
                    
                    
                    
                </b-overlay>
                <b-col lg="12">
                    <b-button class="float-right w-25 no-print" @click="saveYearPlan" variant="outline-info">{{$t('system.submitButtonText')}}</b-button>
                    <b-button class="float-right w-25 mr-2 no-print" @click="printPage" variant="outline-success">{{$t('enu.teacherDocList.FillDocPrint')}}</b-button>
                </b-col>
            </b-col>
        </b-row>
        
    </b-col>    
</template>

