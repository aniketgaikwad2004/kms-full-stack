import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { assets } from '../../assets/assets'
import { AppContext } from '../../context/AppContext'

const ProjectCategoryCard = ({ domain }) => {
    const { currency, calculateRating } = useContext(AppContext)

    // Default values for domain data
    const {
        _id,
        name = 'Unnamed Domain',
        description = 'Explore projects in this category',
        icon = '🚀',
        projectCount = 0,
        difficulty = 'Beginner',
        categoryThumbnail = assets.default_thumbnail // Fallback thumbnail
    } = domain || {}

    return (
        <Link 
            onClick={() => scrollTo(0, 0)} 
            to={'/domain/' + _id} 
            className="pb-6 overflow-hidden rounded-lg"
        >
            {/* Category Thumbnail */}
            <img 
                className="w-full h-48 object-cover" 
                src={categoryThumbnail} 
                alt={name} 
            />
            
            <div className="p-3 text-left border border-solid border-gray-200 rounded-b-lg">
                {/* Category Name */}
                <h3 className="text-base font-semibold text-gray-800 mb-1">
                    {name}
                </h3>
                
                {/* Description */}
                <p className="text-gray-500 text-sm mb-2 line-clamp-2">
                    {description}
                </p>
                
                {/* Difficulty Level */}
                <div className="flex items-center space-x-2 mb-2">
                    <span className="text-xs font-medium text-blue-600 bg-blue-100 px-2 py-1 rounded">
                        {difficulty}
                    </span>
                </div>
                
                {/* Project Count */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                        <img 
                            className="w-4 h-4" 
                            src={assets.project_icon} // You can add a project icon to assets
                            alt="Projects" 
                        />
                        <p className="text-gray-600 text-sm">
                            {projectCount} {projectCount === 1 ? 'Project' : 'Projects'}
                        </p>
                    </div>
                    
                    {/* Category Icon */}
                    <div className="text-2xl">
                        {icon}
                    </div>
                </div>
            </div>
        </Link>
    )
}

export default ProjectCategoryCard