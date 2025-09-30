import { createTheme, MantineProvider } from '@mantine/core'
import './App.css'
import '@mantine/core/styles.css';
import HomePage from './Pages/HomePage';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import FindJobs from './components/FindJobs';
import AboutUs from './components/AboutUs';
import UploadJob from './components/UploadJob';
import FindTalent from './components/FindTalent';
import '@mantine/core/styles.css';
// ‼️ import carousel styles after core package styles
import '@mantine/carousel/styles.css';

function App() {

  const theme = createTheme({
  colors: {
    brightSun: [
      '#fffbeb', // 50
      '#fff3c6', // 100
      '#ffe588', // 200
      '#ffd149', // 300
      '#ffbd20', // 400
      '#f99b07', // 500
      '#dd7302', // 600
      '#b75006', // 700
      '#943c0c', // 800
      '#7a330d', // 900
      '#461902'  // 950
    ],
    mineShaft: [
      '#f6f6f6', // 50
      '#e7e7e7', // 100
      '#d1d1d1', // 200
      '#b0b0b0', // 300
      '#888888', // 400
      '#6d6d6d', // 500
      '#5d5d5d', // 600
      '#4f4f4f', // 700
      '#454545', // 800
      '#3d3d3d', // 900
      '#2d2d2d'  // 950
    ]
  }
});


  return (
    <MantineProvider theme={theme}>
       <BrowserRouter>
       <Routes>
          <Route path='/' element={<HomePage />} >
             <Route path="find-jobs" element={<FindJobs />} />
             <Route path="find-talent" element={<FindTalent />} />
             <Route path="upload-job" element={<UploadJob />} />
             <Route path="about" element={<AboutUs />} />
          </Route>
       </Routes>
       </BrowserRouter>
    </MantineProvider>
  )
}

export default App
