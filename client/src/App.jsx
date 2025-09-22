import React from 'react'
import { useMatch } from 'react-router-dom'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/student/Home.jsx'
import CoursesLists from './pages/student/CoursesLists'
import CourseDetails from './pages/student/CourseDetails'
import MyEnrollments from './pages/student/MyEnrollments'
import Player from './pages/student/Player'
import Loading from './components/student/Loading'
import Educator from './pages/educator/Educator'
import Dashboard from './pages/educator/Dashboard'
import AddCourse from './pages/educator/AddCourse'
import MyCoures from './pages/educator/MyCoures'
import StudentsEnrolled from './pages/educator/StudentsEnrolled'
import NavBar from './components/student/NavBar.jsx'

const App = () => {
  const isEducatorRoute= useMatch('/educator/*')
  return (
    <div className='text-default min-h-screen bg-white'>
      {!isEducatorRoute && <NavBar />}
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/course-list' element={<CoursesLists/>} />
        <Route path='/course-list/:input' element={<CoursesLists/>} />
        <Route path='/course/:id' element={<CourseDetails/>} />
        <Route path='/my-enrollments' element={<MyEnrollments/>} />
        <Route path='/player/:courseId' element={<Player/>} />
        <Route path='/loading/:path' element={<Loading/>} />
        <Route path='/educator' element={<Educator/>}>
         <Route path='/educator' element={<Dashboard />} />
         <Route path='add-course' element={<AddCourse />} />
         <Route path='my-courses' element={<MyCoures/>} />
         <Route path='student enrolled' element={<StudentsEnrolled/>} />

        </Route>
      </Routes>
    </div>
  )
}

export default App