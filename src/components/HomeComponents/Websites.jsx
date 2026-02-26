import { Button } from '@mantine/core'
import React from 'react'
import { Link } from 'react-router-dom'

const Websites = () => {
  return (
    <div style={{marginTop:"20px", display:"flex", justifyContent:"center", flexDirection:"column", gap:"20px", marginBottom:"100px"}}>
        <h2 style={{color:"#2c4b80", fontWeight:"500", fontSize:"40px"}}>Introduction of Websites</h2>
        <div style={{display:"flex", flexDirection:"row", flexWrap:"wrap", gap:"10px", width:"1300px",}}>
          <Link to="/education">
          <Button variant="default" color="violet" radius="xl" style={{width:"100%"}}>Education</Button>
          </Link>
          <Link to="/education">
          <Button variant="default" color="violet" radius="xl" style={{width:"100%"}}>Education</Button>
          </Link>
          <Link to="/education">
          <Button variant="default" color="violet" radius="xl" style={{width:"100%"}}>Education</Button>
          </Link>
          <Link to="/education">
          <Button variant="default" color="violet" radius="xl" style={{width:"100%"}}>Education</Button>
          </Link>
          <Link to="/education">
          <Button variant="default" color="violet" radius="xl" style={{width:"100%"}}>Education</Button>
          </Link>
          <Link to="/education">
          <Button variant="default" color="violet" radius="xl" style={{width:"100%"}}>Education</Button>
          </Link>
          <Link to="/education">
          <Button variant="default" color="violet" radius="xl" style={{width:"100%"}}>Education</Button>
          </Link>
          <Link to="/education">
          <Button variant="default" color="violet" radius="xl" style={{width:"100%"}}>Education</Button>
          </Link>
          <Link to="/education">
          <Button variant="default" color="violet" radius="xl" style={{width:"100%"}}>Education</Button>
          </Link>
          <Link to="/education">
          <Button variant="default" color="violet" radius="xl" style={{width:"100%"}}>Education</Button>
          </Link>
          <Link to="/education">
          <Button variant="default" color="violet" radius="xl" style={{width:"100%"}}>Education</Button>
          </Link>
          <Link to="/education">
          <Button variant="default" color="violet" radius="xl" style={{width:"100%"}}>Education</Button>
          </Link>
          <Link to="/education">
          <Button variant="default" color="violet" radius="xl" style={{width:"100%"}}>Education</Button>
          </Link>
          <Link to="/education">
          <Button variant="default" color="violet" radius="xl" style={{width:"100%"}}>Education</Button>
          </Link>
          <Link to="/education">
          <Button variant="default" color="violet" radius="xl" style={{width:"100%"}}>Education</Button>
          </Link>
        </div>
    </div>
  )
}

export default Websites