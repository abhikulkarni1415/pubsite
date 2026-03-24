import React from 'react'
import assets from '../assets/assets'
import Title from './Title'
import ServicesCard from './ServicesCard'
import { motion } from "framer-motion";

const Services = () => {

    const servicesData = [
        {
            title: 'Dedicated Team Model',
            description: 'Instead of hiring a single SDR, you get access to a dedicated team of specialists across multiple B2B sales and marketing disciplines.',
            iconClass: 'fas fa-users-cog'
        },
        {
            title: 'Goal-Oriented Sales That Delivers',
            description: 'We offer our reps fulfilling careers backed by meaningful growth opportunities within the organization, translating to highly motivated and effective teams for you.',
            iconClass: 'fas fa-bullseye'
        },
        {
            title: 'Fast, Reliable Outcomes',
            description: 'We launch your outbound sales campaigns quickly, so you start seeing results without delay, ensuring a rapid return on your investment.',
            iconClass: 'fas fa-rocket'
        },
        {
            title: 'Try Before You Commit',
            description: 'We offer risk-free onboarding for every client because we want you to feel 100% confident in our approach and the value we bring, minimizing your upfront risk.',
            iconClass: 'fas fa-handshake'
        }
    ]

  return (
    <motion.div 
    initial="hidden"
    whileInView="visible"
    viewport={{once: true}}
    transition={{staggerChildren: 0.2}}
    
    id='services' className='section-padding container-custom text-gray-700 dark:text-white bg-white dark:bg-gray-900 transition-colors'>
      <div className="z-10">
        <Title title='Why Choose Us?' desc='Discover the core principles that set us apart and drive exceptional results for your business.' />
      </div>
      <div className="flex flex-col md:grid grid-cols-2">
        {servicesData.map((service, index)=>(
            <ServicesCard key={index} service={service} index={index}/>
        ))}
      </div>
    </motion.div>
  )
}

export default Services
