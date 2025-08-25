import React from 'react'
import animg from '../assets/image.jpg'

const Herosection = () => {
  return (
    <>
        <div>
            <div id="main">
                <div className="first_section">
                    <h1>BEAUTIFUL DISPLAY LAYOUT</h1>
                    <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Optio, rem odit. Ab modi doloremque sint
                        repellat reprehenderit voluptates iure veniam sequi itaque hic temporibus amet accusantium rem
                        numquam suscipit non eos quo explicabo fugiat natus, molestias dignissimos consequuntur facere fuga?
                        Molestias nisi nesciunt porro laudantium eius tenetur aut quos voluptas?</p>
                    <button className="btn">LEARN MORE</button>
                </div>
                <div className="second_section">
                    <img src={animg} alt="" />
                </div>
            </div>
        </div>
    </>
  )
}

export default Herosection
