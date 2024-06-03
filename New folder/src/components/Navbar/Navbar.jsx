


import React, { useState ,useEffect  } from 'react'
 import "./navbar.scss"
 import SearchIcon from '@mui/icons-material/Search';
 import NotificationsIcon from '@mui/icons-material/Notifications';
 import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';

 const Navbar = () => {
  

    const [isScrolled, setIsScrolled] = useState(false);
    useEffect(() => {
      window.onscroll = () => {
        setIsScrolled(window.pageYOffset === 0? false : true)
      };
      return () => (window.onscroll = null);
    }, []);

console.log(isScrolled);
 
  return (
    <div className= {isScrolled? "navbar scrolled": "navbar"}>
      <div className="container">
<div className="left">
<img  src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Netflix_2015_logo.svg/2560px-Netflix_2015_logo.svg.png"
alt=""/>
<span>HomePage</span>
<span>Series</span>
<span>Movies</span>
<span>New and Popular</span>
<span>My List </span>
</div>
<div className="right">
<SearchIcon className='icon' />
<span>KId</span>
<NotificationsIcon className='icon'/>
<img src="https://img.freepik.com/free-photo/portrait-beautiful-young-woman-with-colorful-face-make-up_23-2149580873.jpg"
alt=""/>

<div className="profile">
<ArrowDropDownIcon className='icon'/>
<div className="options">
    <span>Settings</span>
    <span>LogOut</span>
</div>
</div>


</div>

      </div>
    </div>
  )
}

export default Navbar
