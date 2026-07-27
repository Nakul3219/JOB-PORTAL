
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Login from './components/auth/login';
import Signup from './components/auth/signup';
import Home from './components/Home';
import Jobs from './components/jobs';
import Browse from './components/Browse';
import Profile from './components/profile';
import JobDescription from './components/JobDescription';
import Companies from './components/Admin/Companies';
import CompaniesCreate from './components/Admin/CompaniesCreate';
import CompanySetup from './components/Admin/CompanySetup';
import AdminJobs from './components/Admin/AdminJobs';
import PostJob from './components/Admin/PostJob';
import Applicants from './components/Admin/Applicants';
const appRouter=createBrowserRouter([
  {
    path:'/',
    element:<Home/>
  },
  {
    path:'/login',
    element:<Login/>
  },
  {
    path:'/signup',
    element:<Signup/>
  },
  {
    path:'/jobs',
    element:<Jobs/>
  },
  {
    path:'/browse',
    element:<Browse/>
  },
   {
    path:'/profile',
    element:<Profile/>
  },
  {path:'/description/:id',
    element:<JobDescription/>
  },
  {
    path:"/admin/companies",
    element:<Companies/>

  },
   {
    path:"/admin/companies/create",
    element:<CompaniesCreate/>

  },
  {
    path:"admin/companies/:id",
    element:<CompanySetup/>

  },
  {
    path:"/admin/jobs",
    element:<AdminJobs/>
  },
   {
    path:"/admin/jobs/create",
    element:<PostJob/>
  },
  {
    path:"/admin/jobs/:id/applicants",
    element:<Applicants/>
  },
])


function App() {
  return (
    <div>
      <RouterProvider router={appRouter}/>
    </div>
  );
}

export default App;




