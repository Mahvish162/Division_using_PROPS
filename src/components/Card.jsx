import React from 'react'
import { Bookmark } from 'lucide-react'

const Card = (props) => {
    console.log(props.company)
    return (
        
        <>      
            <div className="child">

                <div id="top">
                    <img src={props.logo} alt="" />
                    <button>Save  <span>{<Bookmark />}</span></button>
                </div>
                <div id="center">
                    <div id="center-1">
                        <h2>{props.company}</h2>
                        <h4>{props.datePosted}</h4>
                    </div>

                    <h2>{props.post}</h2>

                    <div id="center-2">
                        <div>{props.tag1}</div>
                        <div>{props.tag2}</div>
                    </div>
                </div>
                <div id="bottom">
                    <div id="bottom-1">
                        <h2>{props.pay}</h2>
                        <h5>{props.location}</h5>
                    </div>
                    <div id="bottom-2">
                        <button>Apply Now</button>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Card
