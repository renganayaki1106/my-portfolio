'use client'
import Head from 'next/head';
import Link from 'next/link';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from 'next-themes';
import { SunIcon, MoonIcon } from '@heroicons/react/24/solid';

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formStatus, setFormStatus] = useState('');
  const { theme, setTheme } = useTheme();

  // Animation variants for sections
  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  // Animation variants for list items
  const listItemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      transition: { delay: i * 0.2, duration: 0.4 },
    }),
  };

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setFormStatus('Please fill out all fields.');
      return;
    }
    try {
      console.log('Form submitted:', formData);
      setFormStatus('Message sent successfully!');
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      setFormStatus('Failed to send message. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-teal-50 to-blue-100 dark:from-gray-900 dark:to-gray-800 text-gray-900 dark:text-white font-sans transition-colors duration-300">
      <Head>
        <title>Renganayaki Subbiah - Full Stack Developer</title>
        <meta name="description" content="Portfolio of Renganayaki Subbiah, a Full Stack Developer specializing in MERN stack, Next.js, and cloud technologies." />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* Navigation */}
      <nav className="bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-800 dark:to-gray-800 shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <motion.h1
            className="text-xl sm:text-2xl font-bold text-white"
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            Renganayaki Subbiah
          </motion.h1>
          <div className="hidden md:flex space-x-4 lg:space-x-6 items-center">
            {['about', 'projects', 'experience', 'skills', 'education', 'contact'].map((item, index) => (
              <Link
                key={item}
                href={`#${item}`}
                className="text-white hover:text-yellow-300 dark:hover:text-yellow-400 transition-transform duration-300 hover:scale-110 text-sm lg:text-base"
              >
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </Link>
            ))}
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2 rounded-full hover:bg-indigo-500 dark:hover:bg-gray-700"
            >
              {theme === 'dark' ? <SunIcon className="w-5 h-5 text-yellow-300" /> : <MoonIcon className="w-5 h-5 text-white" />}
            </button>
          </div>
          <button
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          </button>
        </div>
        {isMenuOpen && (
          <motion.div
            className="md:hidden px-4 py-2 flex flex-col space-y-2 bg-indigo-600 dark:bg-gray-800"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            transition={{ duration: 0.3 }}
          >
            {['about', 'projects', 'experience', 'skills', 'education', 'contact'].map((item) => (
              <Link
                key={item}
                href={`#${item}`}
                className="text-white hover:text-yellow-300 dark:hover:text-yellow-400 transition-transform duration-300 hover:scale-105 text-base"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </Link>
            ))}
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2 rounded-full hover:bg-indigo-500 dark:hover:bg-gray-700 text-left text-white"
            >
              {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
            </button>
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <motion.section
        className="bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 dark:from-purple-800 dark:via-indigo-800 dark:to-gray-900 text-white py-16 sm:py-20 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h1
            className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            Renganayaki Subbiah
          </motion.h1>
          <motion.p
            className="text-lg sm:text-xl md:text-2xl mb-6"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            Full Stack Developer (MERN)
          </motion.p>
          <motion.p
            className="text-base sm:text-lg max-w-xl sm:max-w-2xl mx-auto"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.6 }}
          >
            Specializing in Next.js, React, Node.js, MongoDB, and Cloud Technologies
          </motion.p>
          <motion.a
            href="#contact"
            className="mt-6 inline-block bg-yellow-400 text-gray-900 dark:bg-yellow-500 dark:text-gray-900 py-2 px-6 rounded-full hover:bg-yellow-300 dark:hover:bg-yellow-400 transition-transform duration-300"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            Get in Touch
          </motion.a>
        </div>
      </motion.section>

      {/* About Section */}
      <motion.section
        id="about"
        className="py-12 sm:py-16 bg-white dark:bg-gray-800"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8 text-center text-indigo-600 dark:text-indigo-400">Professional Summary</h2>
          <div className="max-w-3xl mx-auto">
            <p className="mb-4 text-sm sm:text-base">With over 7 years of experience as a Full Stack Developer, I specialize in the MERN stack (MongoDB, Express.js, React.js, Node.js) and Next.js for building high-performance, SEO-optimized web applications.</p>
            <ul className="list-disc list-inside space-y-2 text-sm sm:text-base">
              {[
                'Expertise in AWS and Azure for deploying and managing applications, setting up CI/CD pipelines, and leveraging cloud services like EC2, S3, and Azure Blob.',
                'Delivered end-to-end e-commerce solutions for fashion retail, including catalogs, checkout flows, and payment integrations.',
                'Built SaaS products for automotive clients, creating dealer-facing storefronts and dynamic vehicle inventory systems.',
                'Proficient in RESTful API development, secure authentication (JWT, RBAC), and MongoDB data modeling.',
                'Skilled in React Hooks, Redux, and Tailwind CSS for responsive, scalable front-end architecture.',
                'Focused on clean code, performance optimization, and Agile methodologies.',
              ].map((item, index) => (
                <motion.li
                  key={index}
                  variants={listItemVariants}
                  initial="hidden"
                  whileInView="visible"
                  custom={index}
                  viewport={{ once: true }}
                  className="text-gray-700 dark:text-gray-300"
                >
                  {item}
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </motion.section>

      {/* Projects Section */}
      <motion.section
        id="projects"
        className="py-12 sm:py-16 bg-teal-50 dark:bg-gray-900"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8 text-center text-indigo-600 dark:text-indigo-400">Built Projects</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {[
              {
                title: 'E-commerce Platform for Fashion Retail',
                description: 'Developed end-to-end e-commerce solutions with Next.js, Node.js, and MongoDB. Features include server-side rendered product listings, cart and checkout flows, and payment integrations with Stripe and Adyen. Optimized for SEO and performance with code-splitting and lazy loading.',
                technologies: 'Next.js, React, Node.js, Express, MongoDB, Stripe, Adyen, AWS S3',
                period: 'Freelance, 2023-2025',
              },
              {
                title: 'Automotive SaaS for Dealer Storefronts',
                description: 'Built dealer-facing SaaS platforms with vehicle inventory sync, dynamic product pages, and admin dashboards. Integrated with DMS/CRM systems for real-time stock updates and implemented vehicle configurators with dynamic pricing and finance calculators.',
                technologies: 'Next.js, React, Node.js, Express, MongoDB, AWS, Redux',
                period: 'Freelance, 2023-2025',
              },
              {
                title: 'E-commerce Web App for Rajaa Studio',
                description: 'Developed a scalable e-commerce platform using the MERN stack, integrating Redux for state management and AWS Route 53 for DNS management. Built product catalog management and secure payment gateways for seamless user experience.',
                technologies: 'React, Node.js, Express, MongoDB, Redux, AWS Route 53',
                period: '2019-2020',
              },
            ].map((project, index) => (
              <motion.div
                key={index}
                className="bg-white dark:bg-gray-800 p-4 sm:p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 border-l-4 border-indigo-500"
                variants={listItemVariants}
                initial="hidden"
                whileInView="visible"
                custom={index}
                viewport={{ once: true }}
              >
                <h3 className="text-lg sm:text-xl font-semibold text-indigo-600 dark:text-indigo-400">{project.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">{project.period}</p>
                <p className="mb-2 text-sm sm:text-base">{project.description}</p>
                <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">Technologies: {project.technologies}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Experience Section */}
      <motion.section
        id="experience"
        className="py-12 sm:py-16 bg-white dark:bg-gray-800"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8 text-center text-indigo-600 dark:text-indigo-400">Professional Experience</h2>
          <div className="space-y-6 sm:space-y-8">
            {[
              {
                title: 'Full Stack Developer (MERN + Next.js) - Infoston Systems Pvt. Ltd.',
                period: 'Sep 2020 – Present',
                responsibilities: [
                  'Developed responsive, SEO-optimized web apps using Next.js and React.js with Tailwind CSS.',
                  'Built RESTful APIs and microservices with Express.js, implementing JWT-based authentication.',
                  'Managed MongoDB schemas, optimized queries, and set up CI/CD pipelines on AWS and Azure.',
                  'Integrated payment gateways (Razorpay, PayPal) and third-party services (Twilio, AWS S3).',
                ],
              },
              {
                title: 'Freelance Full-Stack (MERN) Developer - UK and Europe Clients',
                period: 'Feb 2023 – Jul 2025',
                responsibilities: [
                  'Built e-commerce platforms with Next.js, Node.js, and MongoDB, focusing on SSR and SEO.',
                  'Designed product catalog models and implemented cursor-based pagination for large datasets.',
                  'Developed vehicle configurators and admin dashboards for automotive clients.',
                  'Optimized performance with code-splitting, lazy loading, and query tuning.',
                ],
              },
              {
                title: 'Full Stack Developer (MERN) - Rajaa Studio',
                period: 'Jun 2019 – Aug 2020',
                responsibilities: [
                  'Developed e-commerce web apps with MERN stack, integrating Redux for state management.',
                  'Built and tested RESTful APIs using Node.js, Express.js, and Postman.',
                  'Managed DNS records with AWS Route 53 for reliable domain routing.',
                ],
              },
              {
                title: 'Junior Web Developer - Uniq Technologies',
                period: 'Jun 2018 – May 2019',
                responsibilities: [
                  'Designed responsive websites using HTML, CSS, Bootstrap, and JavaScript ES6.',
                  'Developed backend logic with PHP and MS SQL Server, creating RESTful APIs.',
                  'Implemented database schemas and optimized SQL queries.',
                ],
              },
            ].map((job, index) => (
              <motion.div
                key={index}
                className="bg-white dark:bg-gray-700 p-4 sm:p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 border-l-4 border-teal-500"
                variants={sectionVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <h3 className="text-lg sm:text-xl font-semibold text-indigo-600 dark:text-indigo-400">{job.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">{job.period}</p>
                <ul className="list-disc list-inside mt-2 space-y-1 text-sm sm:text-base">
                  {job.responsibilities.map((responsibility, i) => (
                    <motion.li
                      key={i}
                      variants={listItemVariants}
                      initial="hidden"
                      whileInView="visible"
                      custom={i}
                      viewport={{ once: true }}
                      className="text-gray-700 dark:text-gray-300"
                    >
                      {responsibility}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Skills Section */}
      <motion.section
        id="skills"
        className="py-12 sm:py-16 bg-teal-50 dark:bg-gray-900"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8 text-center text-indigo-600 dark:text-indigo-400">Technical Skills</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {[
              { category: 'Frontend', skills: 'HTML, CSS, JavaScript, Bootstrap, Tailwind CSS, React.js, Next.js, React Hooks, Redux' },
              { category: 'Backend', skills: 'Node.js, Express.js, RESTful APIs' },
              { category: 'Database', skills: 'MongoDB, PostgreSQL' },
              { category: 'Cloud', skills: 'AWS (EC2, S3, Lambda, Amplify, CodePipeline, Route 53), Azure (Blob, VM, Workspace)' },
              { category: 'Tools & Others', skills: 'Git, GitHub, GitHub Actions, Maven, Nginx, Postman, JUnit' },
              { category: 'Security & Methodologies', skills: 'JWT, OAuth, RBAC, Agile' },
            ].map((skill, index) => (
              <motion.div
                key={index}
                className="bg-white dark:bg-gray-700 p-4 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 border-l-4 border-yellow-400"
                variants={listItemVariants}
                initial="hidden"
                whileInView="visible"
                custom={index}
                viewport={{ once: true }}
              >
                <h3 className="font-semibold text-lg text-indigo-600 dark:text-indigo-400">{skill.category}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">{skill.skills}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Education Section */}
      <motion.section
        id="education"
        className="py-12 sm:py-16 bg-white dark:bg-gray-800"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8 text-center text-indigo-600 dark:text-indigo-400">Education</h2>
          <motion.div
            className="max-w-3xl mx-auto bg-white dark:bg-gray-700 p-4 sm:p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 border-l-4 border-teal-500"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h3 className="text-lg sm:text-xl font-semibold text-indigo-600 dark:text-indigo-400">Bachelor of Engineering (Computer Science)</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">Anna University, Chennai | 2014 – 2018</p>
          </motion.div>
        </div>
      </motion.section>

      {/* Contact Section */}
      <motion.section
        id="contact"
        className="py-12 sm:py-16 bg-teal-50 dark:bg-gray-900"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8 text-center text-indigo-600 dark:text-indigo-400">Get in Touch</h2>
          <div className="max-w-lg mx-auto">
            <motion.form
              onSubmit={handleSubmit}
              className="bg-white dark:bg-gray-700 p-4 sm:p-6 rounded-lg shadow-md"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <div className="mb-4">
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="mt-1 p-2 w-full border rounded focus:outline-none focus:ring-2 focus:ring-indigo-600 dark:bg-gray-800 dark:border-gray-600 dark:text-white"
                  required
                />
              </div>
              <div className="mb-4">
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="mt-1 p-2 w-full border rounded focus:outline-none focus:ring-2 focus:ring-indigo-600 dark:bg-gray-800 dark:border-gray-600 dark:text-white"
                  required
                />
              </div>
              <div className="mb-4">
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  className="mt-1 p-2 w-full border rounded focus:outline-none focus:ring-2 focus:ring-indigo-600 dark:bg-gray-800 dark:border-gray-600 dark:text-white"
                  rows="4"
                  required
                ></textarea>
              </div>
              <motion.button
                type="submit"
                className="w-full bg-indigo-600 text-white py-2 px-4 rounded hover:bg-indigo-700 dark:hover:bg-indigo-500 transition-transform duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Send Message
              </motion.button>
              {formStatus && (
                <p className={`mt-4 text-center ${formStatus.includes('success') ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                  {formStatus}
                </p>
              )}
            </motion.form>
            <div className="mt-6 text-center text-sm sm:text-base">
              <p className="mb-2">Phone: +91-7010712137</p>
              <p className="mb-2">Email: renganayakisubbiah@gmail.com</p>
              <p className="mb-2">
                LinkedIn:{' '}
                <a
                  href="https://linkedin.com/in/renganayaki-subbiah"
                  className="text-indigo-600 dark:text-indigo-400 hover:underline transition-transform duration-300 hover:scale-105"
                >
                  linkedin.com/in/renganayaki-subbiah
                </a>
              </p>
              <p>References available upon request.</p>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-800 dark:to-gray-800 text-white py-4 text-center">
        <p>&copy; 2025 Renganayaki Subbiah. All rights reserved.</p>
      </footer>
    </div>
  );
}