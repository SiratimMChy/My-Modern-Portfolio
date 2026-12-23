'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

import ProjectDetail from './ProjectDetail'
import ProjectCard from './ProjectCard'
import ProjectsHeader from './ProjectsHeader'
import ProjectsFilterBar from './ProjectsFilterBar'
import { PROJECTS } from '../../../data/projectsData'

export default function Projects() {
  const [filter, setFilter] = useState('all')
  const [selected, setSelected] = useState(null)

  const filtered = filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter)

  return (
    <section id="projects" className="relative pt-4 pb-8 sm:pt-8 sm:pb-12 overflow-hidden bg-[#F5F5F0] dark:bg-[#07090f] transition-colors duration-300">
      <div className="pointer-events-none absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full bg-sky-200/25 dark:bg-sky-600/8 blur-[110px]" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 w-[400px] h-[400px] rounded-full bg-violet-200/25 dark:bg-violet-700/8 blur-[100px]" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-400/25 to-transparent" />

      <div className="relative z-10 px-4 mx-auto max-w-7xl sm:px-12 lg:px-20">
        <ProjectsHeader />
        <ProjectsFilterBar filter={filter} onFilterChange={setFilter} />

        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="w-full"
          >
            <Swiper
              modules={[Navigation, Pagination, Autoplay]}
              spaceBetween={24}
              slidesPerView={1}
              pagination={{ clickable: true }}
              navigation={true}
              autoplay={{ delay: 5000, disableOnInteraction: false }}
              breakpoints={{ 640: { slidesPerView: 2 }, 1280: { slidesPerView: 3 } }}
              style={{
                '--swiper-pagination-color': '#38bdf8',
                '--swiper-navigation-color': '#38bdf8',
                '--swiper-navigation-size': '14px',
              }}
              className="-mx-4 px-5 sm:mx-0 sm:px-2 pt-6 pb-6 [&_.swiper-wrapper]:!items-stretch [&_.swiper-slide]:!h-auto [&_.swiper-slide]:!flex [&_.swiper-pagination]:!relative [&_.swiper-pagination]:!mt-6 sm:[&_.swiper-pagination]:!mt-8 [&_.swiper-button-next]:!right-0.5 sm:[&_.swiper-button-next]:!right-2.5 [&_.swiper-button-prev]:!left-0.5 sm:[&_.swiper-button-prev]:!left-2.5"
            >
              {filtered.map((project) => (
                <SwiperSlide key={project.id} className="!h-auto !flex">
                  <ProjectCard project={project} onClick={setSelected} />
                </SwiperSlide>
              ))}
            </Swiper>
          </motion.div>
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {selected && <ProjectDetail project={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  )
}
