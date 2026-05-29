import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';

const OurStoryPage = () => {
  const [teamMembers, setTeamMembers] = useState([]);

  useEffect(() => {
    const fetchTeam = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/teams");
        setTeamMembers(res.data);
      } catch (err) {
        console.error("Error fetching team members:", err);
      }
    };
    fetchTeam();
  }, []);

  return (
    <div className="min-h-screen" id='about'>
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-blue-800/80 z-0"></div>
        <div className="absolute top-0 right-0 w-full h-full opacity-10">
          <div className="absolute top-20 right-40 w-60 h-60 bg-yellow-400 rounded-full mix-blend-soft-light animate-pulse"></div>
          <div className="absolute bottom-10 left-20 w-80 h-80 bg-blue-500 rounded-full mix-blend-soft-light animate-ping-slow"></div>
        </div>
        
        
      </div>

      {/* Our Beginning */}
      <SectionWithAnimation title="Our Humble" highlight="Beginnings" delay={0.2}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative mt-10"
            >
              <div className="absolute -inset-4 bg-yellow-400 rounded-2xl transform rotate-3 z-0"></div>
              <img alt='' src='https://move-central.com/wp-content/uploads/2020/07/How-do-I-hire-a-good-moving-company.jpg' className="bg-gray-200 border-2 border-dashed rounded-2xl w-full h-96 relative z-10"></img>
            </motion.div>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2"
          >
            <h3 className="text-2xl font-bold text-blue-900 mb-4">The Garage Days</h3>
            <p className="text-gray-600 mb-6">
              In 2010, our founder Dishant Lathiya started Movzy with a single truck and a vision to transform 
              the moving industry. Working from his small garage in Ahmedabad, he personally handled every 
              move, learning the intricacies of relocation firsthand.
            </p>
            <p className="text-gray-600 mb-6">
              What began as a one-man operation quickly grew through word-of-mouth recommendations. 
              Dishant's commitment to treating every customer's belongings as his own set a new standard 
              in the industry.
            </p>
            <div className="flex items-center">
              <img alt='' src='/founder.png' className=" border-2 border-dashed rounded-xl w-20 h-20 object-cover"></img>
              <div className="ml-4">
                <h4 className="font-bold text-blue-900">Dishant Lathiya</h4>
                <p className="text-gray-600">Founder & CEO</p>
              </div>
            </div>
          </motion.div>
        </div>
      </SectionWithAnimation>

      {/* Growth Section */}
      <div className="py-20 bg-gradient-to-r from-blue-50 to-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <SectionTitle title="Our Growth" highlight='Journey' delay={0.4} />
          
          <div className="mt-16 relative">
            {/* Timeline */}
            <div className="absolute left-0 md:left-1/2 top-0 h-full w-1 bg-gradient-to-b from-blue-900 to-yellow-500 transform -translate-x-1/2 z-0"></div>
            
            <div className="relative space-y-12">
              <TimelineItem 
                year="2012"
                title="First Office"
                description="Opened our first official office in Ahmedabad with 5 employees and 3 trucks."
                side="left"
                delay={0.2}
              />
              <TimelineItem 
                year="2015"
                title="Expanded Services"
                description="Launched packing and unpacking services, becoming a full-service provider."
                side="right"
                delay={0.4}
              />
              <TimelineItem 
                year="2018"
                title="National Presence"
                description="Expanded operations to 5 major cities across Gujarat and Maharashtra."
                side="left"
                delay={0.6}
              />
              <TimelineItem 
                year="2020"
                title="Digital Transformation"
                description="Launched our app and online booking system, making moving easier than ever."
                side="right"
                delay={0.8}
              />
              <TimelineItem 
                year="2023"
                title="International Expansion"
                description="Started offering international relocation services to 10+ countries."
                side="left"
                delay={1.0}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Values Section */}
      <SectionWithAnimation title="Our Core" highlight="Values" delay={0.6}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          <ValueCard 
            title="Customer First"
            description="Every decision is made with our customers' best interests at heart."
            icon="❤️"
            color="bg-red-100"
            delay={0.2}
          />
          <ValueCard 
            title="Integrity"
            description="We do what's right, even when no one is watching."
            icon="🔒"
            color="bg-blue-100"
            delay={0.4}
          />
          <ValueCard 
            title="Excellence"
            description="We strive for perfection in every move we handle."
            icon="🏆"
            color="bg-yellow-100"
            delay={0.6}
          />
          <ValueCard 
            title="Innovation"
            description="Constantly improving our processes and services."
            icon="💡"
            color="bg-purple-100"
            delay={0.8}
          />
          <ValueCard 
            title="Teamwork"
            description="Together we achieve more than any individual could alone."
            icon="🤝"
            color="bg-green-100"
            delay={1.0}
          />
          <ValueCard 
            title="Community"
            description="Giving back to the communities that support us."
            icon="🌍"
            color="bg-teal-100"
            delay={1.2}
          />
        </div>
      </SectionWithAnimation>

      {/* Team Section */}
      <div className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <SectionTitle title="Meet Our" highlight="Leadership" delay={0.2} />
            <p className="text-lg text-gray-600 max-w-7xl mx-auto text-center mt-5">
            The passionate team driving Movzy's vision forward
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
            {teamMembers.length > 0 ? (
              teamMembers.map((member) => (
                <TeamMember
                  key={member._id}
                  name={member.name}
                  role={member.role}
                  delay={member.delay}
                  image={member.image}
                />
              ))
            ) : (
              <div className="col-span-4 text-center">
                 <p className="text-gray-500">Loading team members...</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Future Vision */}
      <SectionWithAnimation title="Our Vision for" highlight="The Future" delay={0.8}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mt-12">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl font-bold text-blue-900 mb-4">Moving Forward Together</h3>
            <p className="text-gray-600 mb-6">
              Our journey is far from over. As we look to the future, we're committed to revolutionizing 
              the moving experience through technology and exceptional service.
            </p>
            <p className="text-gray-600 mb-6">
              By 2025, we aim to become India's most trusted moving partner, expanding to 20+ cities 
              while maintaining the personal touch that started it all.
            </p>
            <p className="text-gray-600">
              We're investing in sustainable practices, electric vehicles, and AI-powered logistics to 
              reduce our environmental impact while improving efficiency.
            </p>
          </motion.div>
          
          <div className="relative">
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-yellow-400 rounded-2xl transform rotate-3 z-0"></div>
              <img alt='' src='https://img-s-msn-com.akamaized.net/tenant/amp/entityid/AA1AnhCD.img?w=1860&h=1200&m=4&q=74' className="bg-gray-200 border-2 border-dashed rounded-2xl w-full h-80 lg:h-96 relative z-10"></img>
            </motion.div>
          </div>
        </div>
      </SectionWithAnimation>

    
    </div>
  );
};

// Reusable Components
const SectionTitle = ({ title, highlight, light = false, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.8 }}
      className="text-center"
    >
      <h2 className={`text-3xl md:text-4xl font-bold ${light ? 'text-white' : 'text-blue-900'} mb-4`}>
        {title}{" "}
        <span className="text-yellow-500">{highlight}</span>
      </h2>
      <div className="w-24 h-1 bg-gradient-to-r from-blue-900 to-yellow-500 mx-auto rounded-full"></div>
    </motion.div>
  );
};


const SectionWithAnimation = ({ title, highlight, children, delay = 0 }) => {
  return (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-4">
        <SectionTitle title={title} delay={delay} highlight={highlight}/>
        {children}
      </div>
    </div>
  );
};

const TimelineItem = ({ year, title, description, side, delay }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, x: side === 'left' ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.8 }}
      className={`relative flex ${side === 'left' ? 'md:flex-row-reverse' : ''}`}
    >
      <div className="hidden md:block md:w-1/2"></div>
      
      <div className={`w-full md:w-1/2 ${side === 'left' ? 'md:pr-14 md:text-right' : 'md:pl-14'}`}>
        <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 relative">
          
          <div className={`flex items-center ${side === 'left' ? 'md:justify-end' : ''} mb-2`}>
            <span className="text-yellow-500 font-bold text-xl">{year}</span>
          </div>
          
          <h3 className="text-xl font-bold text-blue-900 mb-2">{title}</h3>
          <p className="text-gray-600">{description}</p>
        </div>
      </div>
    </motion.div>
  );
};

const ValueCard = ({ title, description, icon, color, delay }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.6 }}
      className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-all duration-300"
    >
      <div className={`w-16 h-16 ${color} rounded-2xl flex items-center justify-center text-3xl mb-4`}>
        {icon}
      </div>
      <h3 className="text-xl font-bold text-blue-900 mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </motion.div>
  );
};

const TeamMember = ({ name, role, delay, image }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.6 }}
      className="text-center"
    >
      <img  alt='' src={image} className="bg-gray-200 border-2 border-dashed rounded-full w-40 h-40 mx-auto mb-6 object-cover"></img>
      <h3 className="text-xl font-bold text-blue-900">{name}</h3>
      <p className="text-gray-600">{role}</p>
      <div className="flex justify-center mt-4 space-x-4">
        <button className="w-8 h-8 bg-blue-700 rounded-full flex items-center justify-center text-white">
          in
        </button>
        <button className="w-8 h-8 bg-blue-700 rounded-full flex items-center justify-center text-white">
          f
        </button>
      </div>
    </motion.div>
  );
};

export default OurStoryPage;