import React from 'react'

const Dashboard = React.lazy(() => import('./views/dashboard/Dashboard'))
const ViewEmployee = React.lazy(() => import('./views/employee/ViewEmployee'))
const AddEmployee = React.lazy(() => import('./views/employee/AddEmployee'))
//const Typography = React.lazy(() => import('./views/students/StudentView'))

const routes = [
  { path: '/', exact: true, name: 'Home' },
  { path: '/dashboard', name: 'Dashboard', element: Dashboard },
  { path: '/ListEmployee', name: 'Employee', element: ViewEmployee, exact: true },
  { path: '/AddEmployee', name: 'AddEmployee', element: AddEmployee, exact: true },
]

export default routes
