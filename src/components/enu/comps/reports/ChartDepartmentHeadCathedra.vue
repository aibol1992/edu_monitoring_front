<template>
  <b-row>    
    <b-col lg="12"> 
      <b-row>
        <b-col lg="1" class="pt-3" >                     
         <b-button  @click="toSuperviserHeadCathedraForReport" variant="btn btn-outline-primary" size="sm" class="mr-2 no-print">{{$t('system.backbutton')}}</b-button> 
        </b-col>
        <b-col class="pt-3 text-center">
          <h5><strong >{{$i18n.locale()=='kz'? shortenBlockName(blockName):shortenBlockName(blockNameRu)}}</strong></h5> 
          <!-- <b-row>
            <b-col class="text-center">
              <h5><strong >{{ $t('enu.chart.medlePersent') }}</strong>{{averagePersent}}% </h5> 
            </b-col>   
          </b-row> -->
        </b-col>                    
      </b-row>       
      <b-row class="my-2">
        <b-col lg="2" class="text-center">
          <select  class="form-control w-100 "  id="chartType" v-model="chartType" @change="refreshChart()" :placeholder="$t('comboChooseText')">
            <option value=0>{{$t('enu.teacherDocList.Employe')}}</option>
            <option value=1>{{$t('enu.chart.cotegory')}}</option>
            <option value=3>{{$t('enu.teacherDocList.cathedraEmploye')}}</option>
          </select> 
        </b-col> 
        <b-col>
          <h6 class="text-right"><strong >{{$t('system.recordCountText')}}:</strong> {{totalRows}} </h6> 
        </b-col>              
      </b-row> 
     
      <div v-if="isLoad!=false" class="my-2">
        <div class="text-center text-primary my-2">
            <b-spinner class="align-middle"></b-spinner>
            <strong>Жүктелуде...</strong>
        </div>
      </div>
        
      <b-row class="my-5 ml-3">
        <b-col lg="11" >
          <canvas id="myChart" :width="chartWidth" :height="chartHeight" class="pt-2"  ></canvas>
        </b-col>
      </b-row>
      <b-col class="pt-2">                   
        <b-button class="float-right  mr-2 no-print" @click="printPage" variant="outline-success">
            <!-- {{$t('enu.teacherDocList.FillDocPrint')}} -->
              <b-icon icon="printer" scale="2"></b-icon>
        </b-button>
      </b-col>
    </b-col>
    
  </b-row>
 
</template>
<script>
import Chart from 'chart.js';
import { apiDomain, getHeader,logoutMain } from "@/config/config";
import axios from 'axios';
import {EventBus} from '@/EventBus.js';
import Vue from "vue";

export default {
  name: "ChartDepartmentHeadCathedra",
  data() {
    return {
      chartWidth: 300,
      chartHeight: 100,
      departments: [],
      cathedraes: [],
      departmentId: 0,
      cathedraId: 0,
      roleId: 0,
      blockId: 0,
      docCatId:0,
      isBusy: false,
      totalRows: 0,
      currentPage: 1,
      perPage: 1000,
      filter: "",
      result: [],
      blocks:[],
      docCats:[],
      chartType:0,
      blockRole:"",
      isLoad:false,
      averagePersent:0,
      blockName:"",          
      blockNameRu:""          
      
    };
  },
  
  methods: {
    toSuperviserHeadCathedraForReport(){
      this.$router.push({name:"SuperviserAllReport"});
    }, 
    printPage(){            
      window.print();            
    },

    shortenBlockName(fullName) {
      const commaIndex = fullName.indexOf(" ");
      const resultString = commaIndex !== -1 ? fullName.slice(commaIndex + 1) : fullName;
      return resultString;
    }, 
    
    getReportData() {
      this.isLoad=true;    
      if (this.myChart) {
        this.myChart.destroy();
      }
      axios
      .post(apiDomain + '/admin/enu/report/decanlistforrep', {
        perPage: 1000,
        currentPage: 1,
        filter: "",
        departmentId: 0,
        blockId:this.blockId,
        cathedraId: 0,
        roleId: 0
      }, {
        headers: getHeader()
      })
      .then(response => {          
        this.totalRows=response.data.recordCount; 
        this.blockName=response.data.items[0].blockName;
        this.blockNameRu=response.data.items[0].blockNameRu;       
        this.processChartData(response.data.items); 
        this.createChart();
        this.isLoad=false;
      })
      .catch(error => {
        this.isLoad = true;
        if(error.message=="Request failed with status code 401"){                    
            alert('Жүйедегі уақыт аяақталды');                  
            logoutMain();
        }else{
            alert(error.message);
        }
        return [];
      });
    },
    
    processChartData(data) {      
      const departmentData = {};
      data.forEach(item => {
      const departmentId = item.departmentId;
      if (!departmentData[departmentId]) {
        departmentData[departmentId] = {
          departmentName: item.departmentName, 
          departmentNameRu: item.departmentNameRu,
          maxPoint:item.maxPoint,
          takenPoint1Total: 0,
          count: 0
        };
      }
        departmentData[departmentId].takenPoint1Total += item.takenPoint;
        departmentData[departmentId].count++;
      });
      
      this.result = Object.values(departmentData).map(department => {
        return {
          departmentId: this.departmentId,
          departmentName: Vue.i18n.locale()==='kz' ? department.departmentName:department.departmentNameRu,
          averageTakenPoint1: (department.takenPoint1Total / department.count)*100/department.maxPoint
        };
      });
      const sumTakenPoint1=this.result.reduce((acc, current) => acc + current.averageTakenPoint1, 0);
      const count=this.result.length;
      this.averagePersent=(sumTakenPoint1/count).toFixed(2);
    },

    refreshChart(){
      if(this.chartType==0){
        this.$router.push({name:"ChartDepartmentHeadCathedra"});
      }
      if(this.chartType==1){
        this.$router.push({name:"ChartForCategoryHead"});
      }
      if(this.chartType==3){
        this.$router.push({name:"ChartCathedraHead"});
      }
    },

    createChart() {
    const canvas = document.getElementById('myChart');
    const context = canvas.getContext('2d');
    context.clearRect(0, 0, canvas.width, canvas.height);

    const labels = this.result.map(item => item.departmentName);
    const data = this.result.map(item => item.averageTakenPoint1);

    const ctx = document.getElementById('myChart').getContext('2d');
    this.myChart = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: labels,
        datasets: [{
          label: 'Орындалған нәтиже',
          data: data,
          backgroundColor: 'rgba(75, 192, 192, 0.4)',
          borderColor: 'rgba(75, 192, 192, 1)',
          borderWidth: 1
        }]
      },
      options: {
        scales: {
          xAxes: [{
            scaleLabel: {
              display: true,
              labelString: Vue.i18n.locale()==='kz' ? 'Факультеттер':'Факультеты',
              fontColor: 'black',
              fontSize: 16,
              fontStyle: 'bold'
            },
            ticks: {
              autoSkip: false,
              fontColor: 'black',
              fontSize: 16
            }
          }],
          yAxes: [{
            scaleLabel: {
              display: true,
              labelString: Vue.i18n.locale()==='kz' ? 'Орындалуы %':'Выполнение %', 
              fontColor: 'black',
              fontSize: 16,
              fontStyle: 'bold'             
            },
            ticks: {
              beginAtZero: true,
              suggestedMax: 100,
              fontColor: 'black',
              fontSize: 16
            },
          }],
        },
        animation: {
          onComplete: () => {
            this.addValuesAboveBars();
          }
        }
      },
    });
  },

  addValuesAboveBars() {
    const context = document.getElementById('myChart').getContext('2d');
    const dataset = this.myChart.data.datasets[0];

    this.myChart.data.labels.forEach((label, index) => {
      const data = dataset.data[index].toFixed(2) + '%';
      const bar = this.myChart.getDatasetMeta(0).data[index];
      context.fillStyle = 'black';
      context.font = '16px Arial';
      context.fillText(data, bar._model.x, bar._model.y - 5);
    });
  },
    

    getRefs(refType){

      axios.post(apiDomain+'/admin/enu/ref/getdatalist',{refType:refType},{headers:getHeader()})
      .then(response=>{
          if(refType=='block'){
            this.blocks=response.data;
            //alert("response :"+this.blocks);
          }
          if(refType=='docCat'){                        
              this.docCats=response.data;
          }
          if(refType=='docView'){
              this.docs=response.data;                        
          }
          
      })
      .catch(error => {
        this.isLoad = false
        if(error.message=="Request failed with status code 401"){                    
            alert('Жүйедегі уақыт аяақталды');                  
            logoutMain();
        }else{
            alert(error.message);
        }
        return [];
      });
    },
    reloadBlockId(blockId){
      this.blockId=blockId;
    }  
  },

  mounted() {
    this.getReportData();
    this.getRefs('block');
    this.getRefs('docCat');
    this.getRefs('docView');
  },
  created(){
      var vm = this;  
      EventBus.$on("backrefresh", (blockId) => vm.reloadBlockId(blockId)); 
      EventBus.$on("pushRoleToChartDepartment", (blockRole)=>{vm.changeBlockRole(blockRole)} );
  }
  
  

};
</script>
<style>
.bold-labels {
  font-weight: bold;
} 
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

</style>
