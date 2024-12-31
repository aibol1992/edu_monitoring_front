<template>
  <b-row>    
    <b-col lg="12">      
      <b-row>
        <b-col lg="1" class="pt-2" >                     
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
        <b-col lg="3">
          <select class="form-control w-100 custom-select" id="chartType" v-model="chartType" @change="refreshChart()" :placeholder="$t('comboChooseText')">
            <option value=0>{{$t('enu.teacherDocList.Employe')}}</option>
            <option value=1>{{$t('enu.chart.cotegory')}}</option>
            <option value=3>{{$t('enu.teacherDocList.cathedraEmploye')}}</option>
          </select>
        </b-col>
        <b-col lg="3">                    
            <select class="form-control w-100"
                id="departmentId"
                v-model="departmentId"  
                @change="getReportData()"
                :placeholder="$t('system.searchText')"
                >
                <option value=0>{{$t('enu.docDepartmentList.reportListDefault')}}</option>
                <option v-for="(d,k) in departments" :key="k" :value="d.departmentId"> 
                {{$i18n.locale()=='kz' ? d.departmentName : d.departmentNameRu}}    
                </option>
            </select>                
        </b-col>
        <b-col lg="3">                    
          <select class="form-control w-100"
            id="cathedraId"
            v-model="cathedraId"  
            @change="getReportData()"
            :placeholder="$t('system.searchText')"
            >
            <option value=0>{{$t('comboChooseText.cathedra')}}</option>
            <option v-for="(c,k) in cathedraes.filter(c=>c.departmentId==departmentId)" 
                :key="k" :value=c.cathedraId>
                {{$i18n.locale()=='kz' ? c.cathedraName : c.cathedraNameRu}}
            </option>                 
          </select>                
        </b-col>
        <b-col lg="3">
          <select class="form-control w-100"
            id="roleId"
            v-model="roleId"  
            @change="getReportData()">                  
            <option value=0>{{$t('comboChooseText.roles')}}</option>
            <option v-for="(d,k) in roles" :key="k" :value="d.roleId"> 
            {{$i18n.locale()=='kz' ? d.roleDefination : d.roleDefinationRu}}    
            </option>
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
      <b-row class="my-5 ml-5">
        <b-col lg="11" >
          <canvas id="myChart" :width="chartWidth" :height="chartHeight" class="pt-2"  ></canvas>
        </b-col>
      </b-row>
      <b-col class="pt-2">                   
        <b-button class="float-right  mr-2 no-print" @click="printPage" variant="outline-success">
            <b-icon icon="printer" scale="2"></b-icon>
        </b-button>
      </b-col>
    </b-col>
    
  </b-row>
 
</template>
<script>
import Chart from 'chart.js';
import { apiDomain, getHeader,logoutMain} from "@/config/config";
import axios from 'axios';
import Vue from "vue";

export default {
  name: "ChartForCategoryHead",
 
  
  data() {
    return {
      chartWidth: 300,
      chartHeight: 100,
      departments: [],
      cathedraes: [],
      roles:[],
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
      chartType:1,
      isLoad:false,
      averagePersent:0,
      blockName:"",          
      blockNameRu:"",
            
    };
  },
  
  methods: {
    printPage(){            
      window.print();            
    },
    toSuperviserHeadCathedraForReport(){
      this.$router.push({name:"SuperviserAllReport"});
    },
    shortenBlockName(fullName) {
      const commaIndex = fullName.indexOf(" ");
      const resultString = commaIndex !== -1 ? fullName.slice(commaIndex + 1) : fullName;
      return resultString;
    }, 
    shortenDocCatName(fullName) {
      const parts = fullName.split(' ');
      const shortenedNamekz =parts.length > 0 ? parts[0] : fullName;
      const shortenedNameRu = parts.length > 1 ? parts[0] + ' ' + parts[1] : fullName;
      return Vue.i18n.locale() === 'kz' ? shortenedNamekz:shortenedNameRu;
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
        departmentId: this.departmentId,
        blockId:this.blockId,
        cathedraId: this.cathedraId,
        roleId: this.roleId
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
    
    processChartData(data) {
      const categoryData = {};
      data.forEach(item => {
      item.docCats.forEach(docCatItem => {
        const docCatId = docCatItem.docCatId;
          if (!categoryData[docCatId]) {
            categoryData[docCatId] = {
              docCatName: this.shortenDocCatName(docCatItem.docCatName),
              docCatNameRu: this.shortenDocCatName(docCatItem.docCatNameRu),
              maxPoint: docCatItem.maxPoint,
              takenPoint1Total: 0,
              count: 0
            };
          }
          categoryData[docCatId].takenPoint1Total += docCatItem.takenPoint;
          categoryData[docCatId].count++;
        });
      });

      this.result = Object.values(categoryData).map(docCat => {      
        //const denominator = docCat.count !== 0 ? docCat.count : 1; 
        const averageTakenPoint1 = docCat.maxPoint !== 0 ? (docCat.takenPoint1Total / this.totalRows) * 100 / docCat.maxPoint : 0;
        return {
          docCatId: this.docCatId, // Using this.docCatId if it's correctly defined
          docCatName: Vue.i18n.locale() === 'kz' ? docCat.docCatName : docCat.docCatNameRu,
          averageTakenPoint1: averageTakenPoint1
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
      this.result.sort((a, b) => a.docCatName.localeCompare(b.docCatName));
      const canvas = document.getElementById('myChart');
      const context = canvas.getContext('2d');
      context.clearRect(0, 0, canvas.width, canvas.height);
      const labels = this.result.map(item => item.docCatName);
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
                labelString: Vue.i18n.locale()==='kz' ? 'Санаттар':'Категорий',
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
    getRefsResponse(refType){
      axios.get(apiDomain+'/admin/delivery/refs/'+refType,{headers:getHeader()})
      .then(response=>{
      if(refType==15){
        this.departments=response.data;
          
      }
      if(refType==21){
      this.cathedraes=response.data;
          //alert(JSON.stringify(response.data));
      }
      if(refType==18){
          this.roles=response.data;
      }              
          
      })
      .catch(error => {
        this.isBusy = false
        if(error.message=="Request failed with status code 401"){                    
            alert('Жүйедегі уақыт аяақталды');                  
            logoutMain();
        }else{
            alert(error.message);
        }
        return [];
      });
    },
  
  },

  mounted() {
    this.getReportData();
    this.getRefsResponse(15);
    this.getRefsResponse(18);
    this.getRefsResponse(21);
  },
  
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
  
  .show-print, .show-print *
  {
      display: block !important;
      width:100% !important;
  }
  
  canvas#myChart {
    width: 100%;
    max-width: 250mm; /* Ширина A4-листа */
    height: auto;
    page-break-after: always; /* Разрыв страницы после диаграммы */
  }
    
}
</style>
