<template>
    <b-col> 
     
        <b-row>
            <b-col lg="12" class="text-center">
                <div class="d-inline-block  text-center " >
                    <h3>
                        <span >{{$t('enu.teacherDocList.fillTitle')}}</span>
                    </h3>
                </div>
            </b-col>
            <b-col lg="12" class="pt-2">
                   
                <div>
                    <table class="table table-bordered">
                        <tr>
                            <th class="align-middle text-center" >{{$t('enu.ComplaintList.blockName')}}</th>
                            <th class="align-middle text-center" >{{$t('enu.ComplaintList.docName')}}</th>
                            <th class="align-middle text-center" >{{$t('enu.ComplaintList.departmentName')}}</th>
                            <th class="align-middle text-center" >{{$t('enu.ComplaintList.explanation')}}</th>
                        </tr>
                            
                    </table>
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

                     <b-col lg="12">
                    <b-button class="float-right w-25 " variant="outline-info">{{$t('system.submitButtonText')}}</b-button>
                    <b-button class="float-right w-25 mr-2 " variant="outline-success">{{$t('enu.teacherDocList.AddRow')}}</b-button>
                </b-col>
                </div>
               
            </b-col>
        </b-row>
        
    </b-col>    
</template>

<script>

    export default {
       
        name : "ComplaintList",
        data(){
            return{
               
            }
        },
        
      
    }

    
</script>