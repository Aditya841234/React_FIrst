import React from 'react'
import Section1 from './components/Section1/Section1'
import Section2 from './components/Section2/Section2'



const App = () => {

  const users = [
    {
      img:'https://images.unsplash.com/photo-1541560052-5e137f229371?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro:'',
      color:'black',
      tag:'Satisfied'
    },
    {
       img:'https://images.unsplash.com/photo-1635766854982-fc151c6e9278?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
       intro:'',
       color:'gray',
       tag:'underserved'
    },
    {
       img:'https://images.unsplash.com/photo-1542767352-e98201e84ed8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHdvcmtpbmclMjBwcm9mZXNzaW9uYWx8ZW58MHx8MHx8fDA%3D',
       intro:'',
       color:'gray',
       tag:'underBanked'
    },
     {
       img:'https://plus.unsplash.com/premium_photo-1722859456176-4ae0457e58e2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjl8fHdvcmtpbmclMjBwcm9mZXNzaW9uYWx8ZW58MHx8MHx8fDA%3D',
       intro:'',
       color:'black',
       tag:'underBanked'
    },
    {
       img:'https://images.unsplash.com/photo-1701794713505-fd5f8fcc3abf?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzR8fHdvcmtpbmclMjBwcm9mZXNzaW9uYWx8ZW58MHx8MHx8fDA%3D',
       intro:'',
       color:'black',
       tag:'underBanked'
    },
    {
       img:'https://media.istockphoto.com/id/1369746033/photo/portrait-of-a-handsome-young-businessman-working-in-office.webp?a=1&b=1&s=612x612&w=0&k=20&c=JepBOGOGiPwRF2z0pwiADeUZhsk6eFt4eKliWjzDGHo=',
       intro:'',
       color:'gray',
       tag:'underBanked'
    },
    {
       img:'https://images.unsplash.com/photo-1570717173024-ec8081c8f8e9?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
       intro:'',
       color:'gray',
       tag:'underBanked'
    },
    {
       img:'https://media.istockphoto.com/id/2148327938/photo/woman-uses-laptop-successful-curly-haired-hispanic-or-brazilian-woman-in-stylish-elegant.webp?a=1&b=1&s=612x612&w=0&k=20&c=1qD2SMcR8vclz3ghewFFj_afVbi9u3Gra3-j2JNhJpg=',
       intro:'',
       color:'black',
       tag:'underBanked'
    },
  ]
  return (
    <div>
      <Section1 users={users}/>
      <Section2 />
    </div>
  )
}

export default App
