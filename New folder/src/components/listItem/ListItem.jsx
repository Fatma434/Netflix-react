import React, { useRef, useState } from 'react'
import AddIcon from '@mui/icons-material/Add';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import "./listItem.scss";
import ThumbUpOutlinedIcon from '@mui/icons-material/ThumbUpOutlined';

import ThumbDownAltOutlinedIcon from '@mui/icons-material/ThumbDownAltOutlined';

export default function ListItem({index}) {
const [isHovered ,setIsHovered ] = useState(false);
const trailer =
"https://drive.google.com/file/d/1GPzabntUijatsGhRFsZBOQ9AYH41f3L6/view?usp=sharing";
  return (
    <div className='listItem' 
    style={{left:isHovered && index *225 -50   + index *2.5 }}
    onMouseEnter={()=>setIsHovered(true)}
    onMouseLeave={()=>setIsHovered(false)}
    >


      
       <img src="https://lumiere-a.akamaihd.net/v1/images/p_junglecruise_21740_v2_bb7f0ae4.jpeg"
       alt=""
       />


{isHovered &&(
<>
  <video src={trailer}  autoPlay controls/>
       <div className="itemInfo">
        <div className="icons">
          <PlayArrowIcon className='icon'/>
          <AddIcon  className='icon'/>
          < ThumbUpOutlinedIcon   className='icon'/>
<ThumbDownAltOutlinedIcon  className='icon'/>


        </div>
        <div className="temInfoTop">
          <span> 1  hour 17 mins</span>
          <span className='limit'>+14</span>
          <span>2000</span>
        </div>
        <div className="desc">
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Amet neque, 
          minus consequuntur nam cos officiis

        </div>
        <div className="genre">
          Action
        </div>
       </div> 
</>
)}
      
      
    </div>
  );
}
