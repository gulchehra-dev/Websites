import { Button, Divider, Flex, Stack } from '@mantine/core'
import { Facebook, Instagram, Mail, MapPin, Phone, Twitter } from 'lucide-react'
import React from 'react'
import { NavLink } from "react-router-dom"
import './Footer.css'

const Footer = () => {
    return (
        <div className='first-footer'>
            <div className='second-footer'>
                <div className='third-footer'>
                    <Flex gap={8} align="center">
                        <div className='logo-footer'>
                            <span>L </span>
                        </div>
                        <span className='footer-text-logo'>LOGO</span>
                    </Flex>
                    <p className='p-text'>
                        Providing quality education since 1998. Developing knowledge, creativity, and character.
                    </p>
                    <Flex style={{ marginTop: "26px", gap: "16px" }}>
                        <NavLink to='https://www.facebook.com/?locale=ru_RU'>
                            <div style={{ background: "#cab1ea", borderRadius: "50px", width: "40px", height: "40px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                <Facebook color="#52238d" size={20} />
                            </div>
                        </NavLink>
                        <NavLink to='https://www.instagram.com/'>
                            <div style={{ background: "#cab1ea", borderRadius: "50px", width: "40px", height: "40px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                <Instagram color="#52238d" size={20} />
                            </div>
                        </NavLink>
                        <NavLink to='https://twitter.com/'>
                            <div style={{ background: "#cab1ea", borderRadius: "50px", width: "40px", height: "40px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                <Twitter color="#52238d" size={20} />
                            </div>
                        </NavLink>
                    </Flex>
                </div>
                <Stack className='forth-footer'>
                    <h2 style={{ fontWeight: "700", fontSize: "18px" , color:"#0A192F"}}>Quick Links</h2>
                    <Stack style={{ gap: "20px", marginTop: "26px" }}>
                        <NavLink to='/about'><p style={{ fontWeight: "400", color: "#4B5563", fontSize: "16px" }}>About Us</p></NavLink>
                        <NavLink to='/study'><p style={{ fontWeight: "400", color: "#4B5563", fontSize: "16px" }}>Education</p></NavLink>
                        <NavLink to='/news'><p style={{ fontWeight: "400", color: "#4B5563", fontSize: "16px" }}>News & Events</p></NavLink>
                        <NavLink to='/support'><p style={{ fontWeight: "400", color: "#4B5563", fontSize: "16px" }}>Support</p></NavLink>
                        <NavLink to='/rules'><p style={{ fontWeight: "400", color: "#4B5563", fontSize: "16px" }}>Rules & Documents</p></NavLink>
                    </Stack>
                </Stack>
                <Stack className='five-footer'>
                    <h2 style={{ fontWeight: "700", fontSize: "18px", color:"#0A192F" }}>Contact Us</h2>
                    <Stack style={{ gap: "12px", marginTop: "26px" }}>
                        <NavLink>
                            <div style={{ display: "flex", flexDirection: "row", gap: "6px" }}>
                                <Phone color="#52238d" size={20} />
                                <p style={{ fontWeight: "400", color: "#4B5563", fontSize: "16px" }}>+1 234 567 890</p>
                            </div>
                        </NavLink>
                    </Stack>
                </Stack>
                <Stack className='six-floor'>
                    <h2 style={{ fontWeight: "700", fontSize: "18px", color:"#0A192F" }}>Newsletter</h2>
                    <p className='p-floor'>Subscribe to our newsletter to receive updates and news.</p>
                    <input type="text" placeholder='Your email address' className='input-footer' />
                    <Button style={{ background:"var(--button-subscribe-bg)" ,borderRadius: "40px", height: "40px", marginTop: "8px" }}>Subscribe</Button>
                </Stack>
            </div>
        </div>
    )
}

export default Footer