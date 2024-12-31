<template>
  <b-row>      
    <b-col lg="12">
      <b-row>
        <b-col lg="1" class="pt-2">                     
          <b-button  @click="toSuperviserTecherForReport" variant="btn btn-outline-primary" size="sm" class="mr-2 no-print">{{$t('system.backbutton')}}</b-button> 
        </b-col> 
        <b-col class="pt-3 text-center">
          <h5><strong >{{$i18n.locale()=='kz'? shortenBlockName(blockName):shortenBlockName(blockNameRu)}}</strong></h5> 
          <b-row>
            <b-col class="text-center">
              <h5><strong >{{ $t('enu.chart.medlePersent') }}</strong>{{averagePersent}}% </h5> 
            </b-col>   
          </b-row>
        </b-col>                     
      </b-row>                
      <b-row class="my-2">        
        <b-col lg="2">
          <select class="form-control w-100" id="chartType" v-model="chartType" @change="refreshChart()" :placeholder="$t('comboChooseText')">
            <option value=0>{{$t('enu.teacherDocList.Employe')}}</option>
            <option value=1>{{$t('enu.chart.cotegory')}}</option>
          </select> 
        </b-col> 
        <b-col>
          <h6 class="text-right"><strong >{{$t('system.recordCountText')}}:</strong> {{totalRows}} </h6> 
        </b-col>              
      </b-row> 
     
      <div v-if="isLoad==false" class="my-2">
        <div class="text-center text-primary my-2">
            <b-spinner class="align-middle"></b-spinner>
            <strong>Жүктелуде...</strong>
        </div>
      </div>
      <b-row class="my-5 ml-3">
        <b-col lg="12" >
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
import { apiDomain, getHeader,logoutMain} from "@/config/config";
import axios from 'axios';
import Vue from "vue";

export default {
  name: "ChartForCategoryDecan", 
  
  data() {
    return {
      chartWidth: 300,
      chartHeight: 100,
      departments: [],
      cathedraes: [],
      departmentId: 0,
      cathedraId: 0,
      roleId: 0,
      blockId: 58,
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
      lang: this.$i18n.locale,
      averagePersent:0,
      blockName:"",          
      blockNameRu:"",
      isLoad:false
    };
  },
  
  methods: {   
    printPage(){            
      window.print();            
    },   
    toSuperviserTecherForReport(){
      this.$router.push({name:"SuperviserDecanForReport"});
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
      this.isLoad=true
      axios
      .post(apiDomain + '/admin/enu/report/decanlistforrep', {
        perPage: 1000,
        currentPage: 1,
        filter: "",
        departmentId: 0,
        cathedraId: 0,
        roleId: 0
      }, {
        headers: getHeader()
      })
      .then(response => {          
        this.totalRows=response.data.recordCount;
        //alert("totalRows : "+response.data.recordCount);  
        this.blockName=response.data.items[0].blockName;
        this.blockNameRu=response.data.items[0].blockNameRu;       
        this.processChartData(response.data.items); 
        this.createChart();
        this.isLoad=true;   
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
        const averageTakenPoint1 = docCat.maxPoint !== 0 ? (docCat.takenPoint1Total /this.totalRows) * 100 / docCat.maxPoint : 0;
        return {
          docCatId: this.docCatId, // Using this.docCatId if it's correctly defined
          docCatName: Vue.i18n.locale() === 'kz' ? docCat.docCatName : docCat.docCatNameRu,
          averageTakenPoint1: averageTakenPoint1
        };
      });
      const sumTakenPoint1=this.result.reduce((acc, current) => acc + current.averageTakenPoint1, 0);
      //const count=this.result.length;
      this.averagePersent= (sumTakenPoint1/this.totalRows).toFixed(2);     
      
    },      

    refreshChart(){
      if(this.chartType==0){
        this.$router.push({name:"ChartDecan"});
      }
      if(this.chartType==1){
        this.$router.push({name:"ChartForCategoryDecan"});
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
    

    getRefs(refType){
      axios.post(apiDomain+'/admin/enu/ref/getdatalist',{refType:refType},{headers:getHeader()})
      .then(response=>{
          if(refType=='block'){
            this.blocks=response.data;
            //alert("response :"+JSON.stringify(this.blocks));
          }
          if(refType=='docCat'){                        
              this.docCats=response.data;
              //alert("response :"+JSON.stringify(this.docCats));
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
  
  },

  mounted() {
    this.getReportData();
    this.getRefs('block');
    this.getRefs('docCat');
    this.getRefs('docView');
  },
  
  watch: {
    lang: 'refreshChart',
  },

};
</script>
<style>
.bold-labels {
  font-weight: bold;
}
</style>
