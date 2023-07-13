<template>
    <b-modal id="feedbackModal" :title="$t('enu.users.feedback')"  hide-footer size="xl" @hidden="onClear">
      <b-alert variant="primary" show v-if="$i18n.locale()=='kz'" >
          <span style="color: rgb(0, 102, 204);"><strong>Құрметті пайдаланушылар!</strong> </span><br>
          <span style="color: rgb(0, 102, 204);">Бұл жерде KPI ААЖ бойынша өзіңіздің туындаған сұрақтыңызыды, мәселені, ескерту мен ұсынысыңызды жеткізе аласыздар. </span>
          <span style="color: rgb(0, 102, 204);"><br>Сұрақ қою үшін аты-жөніңізді, телефон номерін, e-mail көрсетіңіз, сосын сұрақтыңыз бағытталған бөлімді таңдап, сұрақтың мәнін баяндап беріңіз. Модератор тексергеннен кейін сұрақ тіркеледі, жауап Сіз көрсеткен электронды поштаға жолданады, немесе көрсетілген телефон номері бойынша Сізбен жауапты тұлға хабарласады. </span><br>
          <strong style="color: rgb(0, 102, 204);">Сұрақты жолдамас бұрын көрсетілген мәліметтердің дұрыстығын тағы бір тексеріп шығуды сұраймыз.</strong>
      </b-alert>
      <b-alert variant="primary" show v-if="$i18n.locale()=='ru'" >
          <span style="color: rgb(0, 102, 204);"><strong>Уважаемые пользователи!</strong> </span><br>
          <span style="color: rgb(0, 102, 204);"> Здесь вы можете оставить свои вопросы, проблемы, предупреждения и предложения по АИС KPI .</span>
          <span style="color: rgb(0, 102, 204);"><br>Чтобы задать вопрос, укажите свое имя, номер телефона, e-mail, затем выберите раздел, к которому адресован ваш вопрос, и объясните смысл вопроса. После проверки модератором вопрос будет зарегистрирован, ответ будет отправлен на указанный вами e-mail, либо ответственное лицо свяжется с вами по указанному номеру телефона.</span><br>
          <strong style="color: rgb(0, 102, 204);">Перед отправкой вопроса, пожалуйста, еще раз проверьте правильность указанной информации.</strong>
      </b-alert>  
      <div>
        <b-form @submit="onSubmit">
          <b-form-group id="input-group-1" :label="$t('userPage.fullName')" label-for="input-1">
            <b-form-input
              id="input-1"
              v-model="form.fullName"
              :placeholder="$t('userPage.fullName')"
              required
            ></b-form-input>
          </b-form-group>
          
          <b-form-group id="input-group-2" :label="$t('userList.email')" label-for="input-2">
            <b-form-input
              id="input-2"
              v-model="form.email"
              type="text"
              :placeholder="$t('userList.email')"
              required 
            ></b-form-input>
          </b-form-group>

          <b-form-group id="input-group-3" :label="$t('userList.phoneNumber')" label-for="input-3">
            <b-form-input
              id="input-3"
              v-model="form.phoneNumber"
              type="Text"
              :placeholder="$t('userList.phoneNumber')"
              required
            ></b-form-input>
          </b-form-group>
          
    
          <b-form-group id="input-group-4" :label="$t('enu.teacherForm.missingDepartmentMsg')" label-for="input-4">            
            <b-form-select
              id="input-4"
              v-model="form.subdivisionId"
              required                      
            >          
            <template #first>
              <b-form-select-option :value="null" disabled>{{$t('comboChooseText')}}</b-form-select-option>
              <option v-for="(sd,k) in subdivisions" :key="k" :value="sd.subdivisionId"> 
              {{$i18n.locale()=='kz' ? sd.subdivisionName : sd.subdivisionNameRu}}    
            </option>         
            </template>         
            </b-form-select>
          </b-form-group>

          <b-form-textarea
            id="textarea"
            v-model="form.description"
            :placeholder="$t('system.newComment')"
            rows="3"
            max-rows="6"
            required
          ></b-form-textarea>
          <div class="pt-2">
            <b-button type="submit" variant="primary" class="mr-2" >{{ $t('system.send') }}</b-button>
            <b-button  class="float-right" size="sm" variant="warning" v-b-modal.FeedbackHistoryList v-b-tooltip="{ title: $t('enu.teacherDocList.feedBackHis')}">
              <b-icon icon="list-task" aria-hidden="true"  ></b-icon>            
            </b-button>             
          </div> 
          <FeedbackHistory :refreshRecordTable="refreshRecordTable"/> 
  
        </b-form>
        
      </div>
    </b-modal>
  </template>
  
  <script>
    import {apiDomain,getHeader} from "@/config/config";
    import axios from 'axios';
    import Vue from 'vue';
    import FeedbackHistory from "@/components/enu/modal/FeedbackHistory";

    export default {
      components:{
        FeedbackHistory
      },
      data() {
        return {
          form: {
            fullName:'',
            email:'',
            phoneNumber:'',
            subdivisionId: 0,
            description:''            
          },
          show: true,
          subdivisions:[]          
        }
      },
      methods: {
        onSubmit(evt) {
          evt.preventDefault();   
          if(this.form.fullName==""){
            this.$bvToast.toast(Vue.i18n.translate('enu.teacherDocForm.fillAllError'), {
              variant:'danger',
              title: Vue.i18n.translate('system.errorTitle'),
              autoHideDelay: 5000
            })    
            return ;    
          }
          
          axios.post(apiDomain+'/admin/enu/kpibuisness/postfeedmsg',this.form,{headers:getHeader()})
          .then((response)=>{
            let alertMsg = Vue.i18n.translate('system.successMsg');
            let r=response.data;
            if(r=='success'){
              this.$bvToast.toast(alertMsg, {
                variant:'success',
                title: Vue.i18n.translate('system.successTitle'),
                autoHideDelay: 5000
              });
            }
            else{         
              let errorMsg =  null;    
              if(r=='error'){
                errorMsg=Vue.i18n.translate('enu.error.unKnownError');
              } 
              this.$bvToast.toast(errorMsg, {
                variant:'danger',
                title: Vue.i18n.translate('system.errorTitle'),
                autoHideDelay: 5000
              })
            }
            this.hideModal();               
            this.onClear();
          }) 
          
        },       

        hideModal() {
          this.$bvModal.hide('feedbackModal');
          this.onClear();           
        },

        onClear(){
          this.form = {
            fullName:'',
            email: '',
            phoneNumber: '',
            subdivisionId: 0,
            description:'' 
          }
        },

        getRefs(refType){
            axios.post(apiDomain+'/admin/enu/ref/getdatalist',{refType:refType},{headers:getHeader()})
                .then(response=>{                  
                  if(refType=='subdivision'){
                      this.subdivisions=response.data;
                  }
                })
                .catch(() => {
                    //console.log(error.message)
                    alert("server error");
                }
            ) 
        }
      },
      created(){
        this.getRefs('subdivision');        
      }
    }
  </script>