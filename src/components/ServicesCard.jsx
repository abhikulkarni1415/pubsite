import React, { useRef, useState } from "react";
import { motion } from "framer-motion";


const ServicesCard = ({service, index}) => {

    const [position, setPosition] = useState({x: 0, y: 0})
    const [visible, setVisible] = useState(false);

    const divRef = useRef(null)

    const handelMouseMove = (e) => {
        const bounds = divRef.current.getBoundingClientRect();
        setPosition({x: e.clientX - bounds.left, y: e.clientY - bounds.top})
    }

  return (
    <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay: index * 0.2 }}
    viewport={{once: true}}
    whileHover={{ scale: 1.02 }}
    className="relative overflow-hidden max-w-lg m-2 sm:m-4 card hover:shadow-xl transition-all duration-300" 
    onMouseEnter={()=> setVisible(true)} 
    onMouseLeave={()=> setVisible(false)} 
    ref={divRef} 
    onMouseMove={handelMouseMove}>
         
         <div className={`pointer-events-none blur-2xl rounded-full bg-gradient-to-r from-primary/20 via-primary/30 to-primary/20 w-[300px] h-[300px] absolute z-0 transition-opacity duration-500 mix-blend-lighten ${visible ? 'opacity-50' : 'opacity-0'} `} style={{ top: position.y - 150, left: position.x - 150}} />

            <div className="flex items-start gap-6 card-padding transition-all bg-white dark:bg-gray-800 z-10 relative">

                <div className="bg-primary-light dark:bg-primary/20 rounded-xl w-16 h-16 flex-shrink-0 flex items-center justify-center">
                    {service.iconClass ? (
                        <i className={`${service.iconClass} text-3xl text-primary`}></i>
                    ) : (
                        <img src={service.icon} alt="" className="w-12 h-12"/>
                    )}
                </div>
                <div className="flex-1">
                    <h3 className="text-h5 font-semibold text-gray-900 dark:text-white mb-2">{service.title}</h3>
                    <p className="text-body-sm text-gray-600 dark:text-gray-300">{service.description}</p>
                </div>
            </div>
    </motion.div>
  );
};

export default ServicesCard;
