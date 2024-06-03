import"./home.scss"
import React from 'react'
import AcUnitIcon from '@mui/icons-material/AcUnit';
import Navbar from "../../components/Navbar/Navbar";
import Featured from "../../components/featured/Featured";
import List from "../../components/list/List";


const Home = () => {
  return (
    <div className="home">
      <Navbar/>

  

          <Featured />
          <List/>
          <List/>
          <List/>
    </div>
  )
}

export default Home
