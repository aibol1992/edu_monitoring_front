import Vue from 'vue';
import Router from 'vue-router';
import Full from '@/containers/Full';
import Login from '@/components/Login';
import Users from '@/components/Users';
import AfterAuth from '@/components/AfterAuth';
import DocumentCategoryList from '@/components/enu/comps/DocumentCategoryList';
import TeacherDocList from '@/components/enu/comps/TeacherDocList';
import CommissionList from '@/components/enu/comps/CommissionList';
import DecanList from '@/components/enu/comps/DecanList';
import ComplaintList from "@/components/enu/comps/ComplaintList";
import ComplaintListForExpert from "@/components/enu/comps/ComplaintListForExpert"
import AllComplaintList from "@/components/enu/comps/AllComplaintList";
import HeadCathedraList from '@/components/enu/comps/HeadCathedraList';
import DepartmentEmployeeList from '@/components/enu/comps/DepartmentEmployeeList';
import CathedraEmployeeList from '@/components/enu/comps/CathedraEmployeeList';
import Home from '@/components/enu/landing/Home';
import ContactUs from '@/components/enu/landing/ContactUs';
import TeacherFillDoc from '@/components/enu/comps/TeacherFillDoc';
import AllRealTeachForAdmin from '@/components/enu/comps/AllRealTeachForAdmin';
import logTeacher from '@/components/enu/comps/logTeacher';
import DepartmentList from '@/components/enu/comps/DepartmentList';
import ProRecktorPage from '@/components/enu/comps/ProRecktorPage';
import ProRectorAssessDecan from '@/components/enu/comps/ProRectorAssessDecan';
import ProRectorAssessHeadCathedra from '@/components/enu/comps/ProRectorAssessHeadCathedra';
import DecanAssessHeadCathedra from '@/components/enu/comps/DecanAssessHeadCathedra';
import DecanAssessAssistant from '@/components/enu/comps/DecanAssessAssistant';
import HeadCathedraRelTeacher from '@/components/enu/comps/HeadCathedraRelTeacher';
import QualityCheckPage from '@/components/enu/comps/QualityCheckPage';
import SuperviserTecherForReport from '@/components/enu/comps/SuperviserTecherForReport';
import RefortUniversity from '@/components/enu/comps/reports/RefortUniversity';
import ReportForDecan from '@/components/enu/comps/reports/ReportForDecan';
import ReportForHeadCathedra from '@/components/enu/comps/reports/ReportForHeadCathedra';
import SuperviserDecanForReport from '@/components/enu/comps/SuperviserDecanForReport';
import SuperviserHeadCathedraForReport from '@/components/enu/comps/SuperviserHeadCathedraForReport';
import CountParticipant from '@/components/enu/comps/CountParticipant';
import DecanReportTemplate from '@/components/enu/comps/DecanReportTemplate';
import HeadCathReportTemplate from '@/components/enu/comps/HeadCathReportTemplate';
import ForStatia from '@/components/enu/comps/ForStatia';
// import TextEditer from '@/components/enu/comps/TextEditer';
import SuperviserNotHaveDegreTecher from '@/components/enu/comps/SuperviserNotHaveDegreTecher';
import SuperviserMilitoryForNotHaveDegre from '@/components/enu/comps/SuperviserMilitoryForNotHaveDegre';
import SuperviserMilitoryForHaveDegre from '@/components/enu/comps/SuperviserMilitoryForHaveDegre';
import SuperviserMilitoryForHead from '@/components/enu/comps/SuperviserMilitoryForHead';
import RefortUniversityTeacherNotDegree from '@/components/enu/comps/reports/RefortUniversityTeacherNotDegree';
import RefortUniversityMilitoryHaveDegree from '@/components/enu/comps/reports/RefortUniversityMilitoryHaveDegree';
import RefortUniversityMilitoryNotDegree from '@/components/enu/comps/reports/RefortUniversityMilitoryNotDegree';
import ForStatiaNotHaveDegre from '@/components/enu/comps/ForStatiaNotHaveDegre';
import ForStatiaDecan from '@/components/enu/comps/ForStatiaDecan';
import ForStatiaHeadCathedra from '@/components/enu/comps/ForStatiaHeadCathedra';
import ForStatiaMilitoryHead from '@/components/enu/comps/ForStatiaMilitoryHead';
import ForStatiaMilitoryHaveDegre from '@/components/enu/comps/ForStatiaMilitoryHaveDegre';
import ForStatiaMilitoryNotHaveDegre from '@/components/enu/comps/ForStatiaMilitoryNotHaveDegre';
import ChartDecan from '@/components/enu/comps/reports/ChartDecan';
import ChartForCategoryDecan from '@/components/enu/comps/reports/ChartForCategoryDecan';
import ChartDepartmentHeadCathedra from '@/components/enu/comps/reports/ChartDepartmentHeadCathedra';
import ChartForCategoryHead from '@/components/enu/comps/reports/ChartForCategoryHead';
import ChartDepartmentTeacherHaveDegre from '@/components/enu/comps/reports/ChartDepartmentTeacherHaveDegre';
import ChartForCategoryTeacherHaveDegre from '@/components/enu/comps/reports/ChartForCategoryTeacherHaveDegre';
import ChartDepartmenTeacherNotDegre from '@/components/enu/comps/reports/ChartDepartmenTeacherNotDegre';
import ChartForCategoryTeacherNotDegre from '@/components/enu/comps/reports/ChartForCategoryTeacherNotDegre';
import ChartForCategoryMilitoryTeacherHaveDegre from '@/components/enu/comps/reports/ChartForCategoryMilitoryTeacherHaveDegre';
import ChartForCategoryMilitoryTeacherNotDegre from '@/components/enu/comps/reports/ChartForCategoryMilitoryTeacherNotDegre';
import ChartCathedraHead from '@/components/enu/comps/reports/ChartCathedraHead';
import ChartCathedraTeacherHaveDegre from '@/components/enu/comps/reports/ChartCathedraTeacherHaveDegre';
import ChartCathedraTeacherHaveNotDegre from '@/components/enu/comps/reports/ChartCathedraTeacherHaveNotDegre';

Vue.use(Router);
export default new Router({
   
    routes: [
        {
            path: '/login',
            name: 'Login',
            component: Login,
            children: [
                {
                    path: '/home',
                    name: 'Home',

                    component: Home
                },
                {
                    path: '/contactus',
                    name: 'ContactUs',

                    component: ContactUs
                },
            ]
        },
        {
            path: '/afterauth',
            name: 'AfterAuth',
            component: AfterAuth,
        },
        {
            path: '/',
            redirect: '/home',
            name: 'MainPage',
            component: Full,
            children: [
                {
                    path: '/users',
                    name: 'Users',
                    component: Users,
                    meta:{requiresAuth:true}
                },
                
                {
                    path: '/documentcategorylist',
                    name: 'DocumentCategoryList',
                    component: DocumentCategoryList,
                    meta:{requiresAuth:true}
                },
                {
                    path: '/teacherdoclist',
                    name: 'TeacherDocList',
                    component: TeacherDocList,
                    meta:{requiresAuth:true}
                },
                {
                    path: '/qualityCheckPage',
                    name: 'QualityCheckPage',
                    component: QualityCheckPage,
                    meta:{requiresAuth:true}
                },
                {
                    path: '/teacherfilldoc',
                    name: 'TeacherFillDoc',
                    component: TeacherFillDoc,
                    meta:{requiresAuth:true}
                },
                {
                    path: '/commissionList',
                    name: 'CommissionList',
                    component: CommissionList,
                    meta:{requiresAuth:true}
                },
                {
                    path: '/DecanList',
                    name: 'DecanList',
                    component: DecanList,
                    meta:{requiresAuth:true}
                },
                {
                    path: '/HeadCathedraList',
                    name: 'HeadCathedraList',
                    component: HeadCathedraList,
                    meta:{requiresAuth:true}
                },
                {
                    path: '/DepartmentEmployeeList',
                    name: 'DepartmentEmployeeList',
                    component: DepartmentEmployeeList,
                    meta:{requiresAuth:true}
                },
                {
                    path: '/CathedraEmployeeList',
                    name: 'CathedraEmployeeList',
                    component: CathedraEmployeeList,
                    meta:{requiresAuth:true}
                },
                {
                     path: '/ComplaintList',
                    name: 'ComplaintList',
                    component: ComplaintList,
                    meta:{requiresAuth:true}
                },
                {
                   path: '/ComplaintListForExpert',
                   name: 'ComplaintListForExpert',
                   component: ComplaintListForExpert,
                   meta:{requiresAuth:true}
               },
                {
                    path: '/AllRealTeachForAdmin',
                    name: 'AllRealTeachForAdmin',
                    component: AllRealTeachForAdmin,
                    meta:{requiresAuth:true}
                },
                {
                    path: '/logTeacher',
                    name: 'logTeacher',
                    component: logTeacher,
                    meta:{requiresAuth:true}
                },
                {
                    path: '/departmentList',
                    name: 'DepartmentList',
                    component: DepartmentList,
                    meta:{requiresAuth:true}
                },
                
                {
                    path: '/ProRecktorPage',
                    name: 'ProRecktorPage',
                    component: ProRecktorPage,
                    meta:{requiresAuth:true}
                },
             
                {
                    path: '/ProRectorAssessDecan',
                    name: 'ProRectorAssessDecan',
                    component: ProRectorAssessDecan,
                    meta:{requiresAuth:true}
                },
                {
                    path: '/ProRectorAssessHeadCathedra',
                    name: 'ProRectorAssessHeadCathedra',
                    component: ProRectorAssessHeadCathedra,
                    meta:{requiresAuth:true}
                },
                {
                    path: '/DecanAssessHeadCathedra',
                    name: 'DecanAssessHeadCathedra',
                    component: DecanAssessHeadCathedra,
                    meta:{requiresAuth:true}
                },
                {
                    path: '/DecanAssessAssistant',
                    name: 'DecanAssessAssistant',
                    component: DecanAssessAssistant,
                    meta:{requiresAuth:true}
                },
                {
                    path: '/HeadCathedraRelTeacher',
                    name: 'HeadCathedraRelTeacher',
                    component: HeadCathedraRelTeacher,
                    meta:{requiresAuth:true}
                },
                {
                    path: '/SuperviserTecherForReport',
                    name: 'SuperviserTecherForReport',
                    component: SuperviserTecherForReport,
                    meta:{requiresAuth:true}
                },
                {
                    path: '/AllComplaintList',
                    name: 'AllComplaintList',
                    component: AllComplaintList,
                    meta:{requiresAuth:true}
                },
                {
                    path: '/RefortUniversity',
                    name: 'RefortUniversity',
                    component: RefortUniversity,
                    meta:{requiresAuth:true}
                },
                {
                    path: '/ReportForDecan',
                    name: 'ReportForDecan',
                    component: ReportForDecan,
                    meta:{requiresAuth:true}
                },
                {
                    path: '/ReportForHeadCathedra',
                    name: 'ReportForHeadCathedra',
                    component: ReportForHeadCathedra,
                    meta:{requiresAuth:true}
                },
                {
                    path: '/SuperviserDecanForReport',
                    name: 'SuperviserDecanForReport',
                    component: SuperviserDecanForReport,
                    meta:{requiresAuth:true}
                },
                {
                    path: '/SuperviserHeadCathedraForReport',
                    name: 'SuperviserHeadCathedraForReport',
                    component: SuperviserHeadCathedraForReport,
                    meta:{requiresAuth:true}
                },
                {
                    path: '/CountParticipant',
                    name: 'CountParticipant',
                    component: CountParticipant,
                    meta:{requiresAuth:true}
                },
                {
                    path: '/DecanReportTemplate',
                    name: 'DecanReportTemplate',
                    component: DecanReportTemplate,
                    meta:{requiresAuth:true}

                } ,
                {
                    path: '/HeadCathReportTemplate',
                    name: 'HeadCathReportTemplate',
                    component: HeadCathReportTemplate,
                    meta:{requiresAuth:true}
                },
                {
                    path: '/SuperviserNotHaveDegreTecher',
                    name: 'SuperviserNotHaveDegreTecher',
                    component: SuperviserNotHaveDegreTecher,
                    meta:{requiresAuth:true}
                },
               
                {
                    path: '/SuperviserMilitoryForHaveDegre',
                    name: 'SuperviserMilitoryForHaveDegre',
                    component: SuperviserMilitoryForHaveDegre,
                    meta:{requiresAuth:true}
                },
                {
                    path: '/SuperviserMilitoryForNotHaveDegre',
                    name: 'SuperviserMilitoryForNotHaveDegre',
                    component: SuperviserMilitoryForNotHaveDegre,
                    meta:{requiresAuth:true}
                },
                {
                    path: '/SuperviserMilitoryForHead',
                    name: 'SuperviserMilitoryForHead',
                    component: SuperviserMilitoryForHead,
                    meta:{requiresAuth:true}
                },
                {
                    path: '/RefortUniversityTeacherNotDegree',
                    name: 'RefortUniversityTeacherNotDegree',
                    component: RefortUniversityTeacherNotDegree,
                    meta:{requiresAuth:true}
                },
                {
                    path: '/RefortUniversityMilitoryHaveDegree',
                    name: 'RefortUniversityMilitoryHaveDegree',
                    component: RefortUniversityMilitoryHaveDegree,
                    meta:{requiresAuth:true}
                },

                {
                    path: '/RefortUniversityMilitoryNotDegree',
                    name: 'RefortUniversityMilitoryNotDegree',
                    component: RefortUniversityMilitoryNotDegree,
                    meta:{requiresAuth:true}
                },
                {
                    path: '/ForStatiaNotHaveDegre',
                    name: 'ForStatiaNotHaveDegre',
                    component: ForStatiaNotHaveDegre,
                    meta:{requiresAuth:true}
                },
                {
                    path: '/ForStatia',
                    name: 'ForStatia',
                    component: ForStatia,
                    meta:{requiresAuth:true}
                },
                {
                    path: '/ForStatiaDecan',
                    name: 'ForStatiaDecan',
                    component: ForStatiaDecan,
                    meta:{requiresAuth:true}
                },
                {
                    path: '/ForStatiaHeadCathedra',
                    name: 'ForStatiaHeadCathedra',
                    component: ForStatiaHeadCathedra,
                    meta:{requiresAuth:true}
                },
                {
                    path: '/ForStatiaMilitoryHead',
                    name: 'ForStatiaMilitoryHead',
                    component: ForStatiaMilitoryHead,
                    meta:{requiresAuth:true}
                },
                {
                    path: '/ForStatiaMilitoryHaveDegre',
                    name: 'ForStatiaMilitoryHaveDegre',
                    component: ForStatiaMilitoryHaveDegre,
                    meta:{requiresAuth:true}
                },
                {
                    path: '/ForStatiaMilitoryNotHaveDegre',
                    name: 'ForStatiaMilitoryNotHaveDegre',
                    component: ForStatiaMilitoryNotHaveDegre,
                    meta:{requiresAuth:true}
                },
                {
                    path: '/ChartDecan',
                    name: 'ChartDecan',
                    component: ChartDecan,
                    meta:{requiresAuth:true}
                },
                {
                    path: '/ChartForCategoryDecan',
                    name: 'ChartForCategoryDecan',
                    component: ChartForCategoryDecan,
                    meta:{requiresAuth:true}
                },

                {
                    path: '/ChartDepartmentHeadCathedra',
                    name: 'ChartDepartmentHeadCathedra',
                    component: ChartDepartmentHeadCathedra,
                    meta:{requiresAuth:true}
                },
                {
                    path: '/ChartForCategoryHead',
                    name: 'ChartForCategoryHead',
                    component: ChartForCategoryHead,
                    meta:{requiresAuth:true}
                },
                {
                    path: '/ChartDepartmentTeacherHaveDegre',
                    name: 'ChartDepartmentTeacherHaveDegre',
                    component: ChartDepartmentTeacherHaveDegre,
                    meta:{requiresAuth:true}
                },
                {
                    path: '/ChartForCategoryTeacherHaveDegre',
                    name: 'ChartForCategoryTeacherHaveDegre',
                    component: ChartForCategoryTeacherHaveDegre,
                    meta:{requiresAuth:true}
                },
                {
                    path: '/ChartDepartmenTeacherNotDegre',
                    name: 'ChartDepartmenTeacherNotDegre',
                    component: ChartDepartmenTeacherNotDegre,
                    meta:{requiresAuth:true}
                },               
                
                {
                    path: '/ChartForCategoryTeacherNotDegre',
                    name: 'ChartForCategoryTeacherNotDegre',
                    component: ChartForCategoryTeacherNotDegre,
                    meta:{requiresAuth:true}
                },
               
                {
                    path: '/ChartForCategoryMilitoryTeacherHaveDegre',
                    name: 'ChartForCategoryMilitoryTeacherHaveDegre',
                    component: ChartForCategoryMilitoryTeacherHaveDegre,
                    meta:{requiresAuth:true}
                },
             
                {
                    path: '/ChartForCategoryMilitoryTeacherNotDegre',
                    name: 'ChartForCategoryMilitoryTeacherNotDegre',
                    component: ChartForCategoryMilitoryTeacherNotDegre,
                    meta:{requiresAuth:true}
                },
                {
                    path: '/ChartCathedraHead',
                    name: 'ChartCathedraHead',
                    component: ChartCathedraHead,
                    meta:{requiresAuth:true}
                },
                {
                    path: '/ChartCathedraTeacherHaveDegre',
                    name: 'ChartCathedraTeacherHaveDegre',
                    component: ChartCathedraTeacherHaveDegre,
                    meta:{requiresAuth:true}
                },
                {
                    path: '/ChartCathedraTeacherHaveNotDegre',
                    name: 'ChartCathedraTeacherHaveNotDegre',
                    component: ChartCathedraTeacherHaveNotDegre,
                    meta:{requiresAuth:true}
                }                    
                    
            ]
        }
    ]
})