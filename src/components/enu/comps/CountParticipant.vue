<template> 
  <b-row>
    <b-col lg="12" class="pt-2"> 
      <br>
      <b-row>

        <b-col lg="10">           
          <h3 class="text-center">{{$t("enu.repUniver.title")}}</h3>
        </b-col>

        <b-col lg="2">
          <b-button class="float-right  no-print" @click="printPage" variant="outline-success">{{$t('enu.teacherDocList.FillDocPrint')}}</b-button>
        </b-col>
      </b-row>

      <b-row>

        <table class="table-bordered mb-3" style="float: left; font-size: 16px;"  >  
          
          <tr class="text-center-row">
            <td rowspan="4"  style="max-width:60px; word-wrap:break-word;background-color:#E8FFE5">{{$t('enu.repUniver.departament')}}</td>
            <td rowspan="4"  style="max-width:80px; word-wrap:break-word; background-color:#E8FFE5">{{$t('enu.repUniver.registerSum')}}</td>
            <td colspan="2"  rowspan="3" style="max-width:80px; word-wrap:break-word; background-color:#E8FFE5">{{$t("enu.repUniver.totalAis")}}</td>
                
          </tr>

          <tbody v-for="(d,i) in propessors" :key="i">
            <tr class="text-center">
        
              <td>{{$i18n.locale()=='kz' ? d.departmentName:d.departmentNameRu}}</td>
              <td>{{d.teacherCount}}</td>
              <td></td>
            
            </tr>        
          </tbody>

        </table>
        <!-- <PropessorTemplateReport/>
        <DosentTemplateReport/> -->

      </b-row>
    </b-col>        
  </b-row>         
  
    
</template>

<script>
import PropessorTemplateReport from "@/components/enu/comps/PropessorTemplateReport";
import DosentTemplateReport from "@/components/enu/comps/DosentTemplateReport";
import {apiDomain,getHeader} from "@/config/config";
import axios from 'axios';
export default {
    name : "RefortUniversity",
    components:{
   
      PropessorTemplateReport,
      DosentTemplateReport
    },
    data(){
      return{
        propessors:[]
                
      }
    },
    methods:{

      printPage(){
        window.print();            
      },       

      recordProvider(ctx){
          
        return [];
      },

         
      
    },

    created(){    
        this.getRefs(15);
        this.getReportData();
    },
    mounted(){
        
        axios.post(apiDomain+'/admin/enu/statictics/report',{},{headers:getHeader()})
        .then((response) => {            
           this.propessors=response.data;
           alert(JSON.stringify(response.data));
        })
        .catch(error => {
            this.isBusy = false
            alert(error.message);
            return [];
        });
    }   
 
    
    
}

</script>

<style scoped>
    
    @media print
    {    
        .no-print, .no-print *
        {
            display:none !important;
        }
    }
     @media print
    {    
        .show-print, .show-print *
        {
            display: block !important;
            width:100% !important;
        }
    }
    .text-center-row>th,
      .text-center-row>td {
        text-align: center;
      }
    
   
</style>