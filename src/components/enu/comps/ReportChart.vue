<template>
  <b-col lg="10" class="pt-5">        
    <canvas id="myChart" :width="chartWidth" :height="chartHeight"></canvas>
  </b-col>    
</template>
<script>
import Chart from 'chart.js';
import { apiDomain, getHeader } from "@/config/config";
import axios from 'axios';

export default {
  name:"ReortChart",
  data() {
    return {
        chartWidth: 200,
        chartHeight: 100,
        departments: [],
        cathedraes: [],   
    };
  },
  methods: {
    getRefs(refType) {
      return axios.get(apiDomain + '/admin/delivery/refs/' + refType, { headers: getHeader()});
    },
    createChart() {
      // Wait for both axios requests to complete
      Promise.all([this.getRefs(15), this.getRefs(21)])
        .then(responses => {
          // Extract data from responses
          this.departments = responses[0].data;        
          // Create a chart using Chart.js
          new Chart(document.getElementById('myChart'), {
            type: 'bar',
            data: {
              labels: this.departments.map(dep => dep.departmentName),
              datasets: [{
                label: 'Орындалған нәтиже',
                data: this.departments.map(dep => dep.departmentId),
                backgroundColor: '#6A0DAD',
              }],
            },
            options: {
              scales: {
                yAxes: [{
                  ticks: {
                    beginAtZero: true,
                    suggestedMax: 100,
                  },
                }],
              },
            },
          });
        })
        .catch(error => {
          /* eslint-disable no-console */
          console.error(error);
          /* eslint-enable no-console */
          //alert("Қате :",error);
        });
    },
  },

  mounted() {
    // Call the method to create the chart
    this.createChart();
  },
};
</script>
