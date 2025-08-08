import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { ArrowLeft, Code, Briefcase, Wrench, User, UserCheck, Search, Star, CheckCircle, ArrowRight } from 'lucide-react'
import heroBackground from './assets/hero-bg.png'
import './App.css'

const professionData = {
  technical: [
    { name: 'Software Developer', description: 'Build web and mobile applications', rating: 4.9, reviews: 127 },
    { name: 'IT Support Specialist', description: 'Provide technical support and troubleshooting', rating: 4.8, reviews: 89 },
    { name: 'Data Analyst', description: 'Analyze data and create insights', rating: 4.7, reviews: 156 },
    { name: 'Cybersecurity Expert', description: 'Protect systems from security threats', rating: 4.9, reviews: 203 },
    { name: 'Network Administrator', description: 'Manage and maintain network infrastructure', rating: 4.6, reviews: 78 },
    { name: 'UX/UI Designer', description: 'Design user interfaces and experiences', rating: 4.8, reviews: 142 }
  ],
  nonTechnical: [
    { name: 'Lawyer', description: 'Provide legal advice and representation', rating: 4.9, reviews: 234 },
    { name: 'Architect', description: 'Design buildings and structures', rating: 4.7, reviews: 167 },
    { name: 'Accountant', description: 'Manage financial records and taxes', rating: 4.8, reviews: 198 },
    { name: 'Marketing Consultant', description: 'Develop marketing strategies', rating: 4.6, reviews: 145 },
    { name: 'Business Analyst', description: 'Analyze business processes and requirements', rating: 4.7, reviews: 112 },
    { name: 'Project Manager', description: 'Coordinate and manage projects', rating: 4.8, reviews: 189 }
  ],
  fieldServices: [
    { name: 'Plumber', description: 'Install and repair plumbing systems', rating: 4.8, reviews: 267 },
    { name: 'Electrician', description: 'Install and maintain electrical systems', rating: 4.9, reviews: 298 },
    { name: 'HVAC Technician', description: 'Install and repair heating/cooling systems', rating: 4.7, reviews: 178 },
    { name: 'Carpenter', description: 'Build and repair wooden structures', rating: 4.8, reviews: 156 },
    { name: 'Landscaper', description: 'Design and maintain outdoor spaces', rating: 4.6, reviews: 134 },
    { name: 'Auto Mechanic', description: 'Repair and maintain vehicles', rating: 4.7, reviews: 223 }
  ]
}

const categories = [
  {
    id: 'technical',
    title: 'Technical',
    description: 'IT professionals, developers, and tech specialists',
    icon: Code,
    gradient: 'from-blue-500 to-blue-600',
    hoverGradient: 'from-blue-600 to-blue-700',
    iconBg: 'bg-blue-100',
    iconColor: 'text-blue-600',
    count: '500+'
  },
  {
    id: 'nonTechnical',
    title: 'Non-Technical',
    description: 'Business professionals, consultants, and advisors',
    icon: Briefcase,
    gradient: 'from-green-500 to-green-600',
    hoverGradient: 'from-green-600 to-green-700',
    iconBg: 'bg-green-100',
    iconColor: 'text-green-600',
    count: '750+'
  },
  {
    id: 'fieldServices',
    title: 'Field Services',
    description: 'Skilled tradespeople and service providers',
    icon: Wrench,
    gradient: 'from-orange-500 to-orange-600',
    hoverGradient: 'from-orange-600 to-orange-700',
    iconBg: 'bg-orange-100',
    iconColor: 'text-orange-600',
    count: '300+'
  }
]

function App() {
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [currentView, setCurrentView] = useState('home') // home, login, register

  const handleCategoryClick = (categoryId) => {
    setSelectedCategory(categoryId)
  }

  const handleBackToCategories = () => {
    setSelectedCategory(null)
  }

  const renderNavigation = () => (
    <nav className="bg-white/95 backdrop-blur-sm shadow-sm border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent cursor-pointer" onClick={() => {
              setCurrentView('home')
              setSelectedCategory(null)
            }}>
              ProFinder
            </h1>
          </div>
          <div className="flex items-center space-x-2">
            <Button 
              variant="ghost" 
              onClick={() => {
                setCurrentView('home')
                setSelectedCategory(null)
              }}
              className={`transition-all duration-200 ${currentView === 'home' ? 'bg-blue-50 text-blue-600' : 'hover:bg-gray-50'}`}
            >
              Home
            </Button>
            <Button 
              variant="ghost" 
              onClick={() => setCurrentView('login')}
              className={`transition-all duration-200 ${currentView === 'login' ? 'bg-blue-50 text-blue-600' : 'hover:bg-gray-50'}`}
            >
              Login
            </Button>
            <Button 
              variant="default" 
              onClick={() => setCurrentView('register')}
              className={`bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white transition-all duration-200 ${currentView === 'register' ? 'ring-2 ring-blue-300' : ''}`}
            >
              Get Started
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )

  const renderHeroSection = () => (
    <div 
      className="relative min-h-[70vh] bg-cover bg-center bg-no-repeat flex items-center"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${heroBackground})`
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
          Find the Perfect
          <span className="block bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Professional
          </span>
        </h1>
        <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto leading-relaxed">
          Connect with skilled professionals across different categories. From technical experts to field service providers, find the right talent for your needs.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button 
            size="lg" 
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 text-lg font-semibold transition-all duration-300 transform hover:scale-105"
          >
            <Search className="w-5 h-5 mr-2" />
            Explore Services
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="border-white text-white hover:bg-white hover:text-gray-900 px-8 py-4 text-lg font-semibold transition-all duration-300"
          >
            How It Works
          </Button>
        </div>
        
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="text-3xl font-bold mb-2">1000+</div>
            <div className="text-lg opacity-90">Verified Professionals</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold mb-2">50k+</div>
            <div className="text-lg opacity-90">Completed Projects</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold mb-2">4.9★</div>
            <div className="text-lg opacity-90">Average Rating</div>
          </div>
        </div>
      </div>
    </div>
  )

  const renderCategoryCards = () => (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {renderNavigation()}
      {renderHeroSection()}
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Choose Your Category
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Browse through our carefully curated categories to find the perfect professional for your specific needs.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((category) => {
            const IconComponent = category.icon
            return (
              <Card 
                key={category.id}
                className="group cursor-pointer transition-all duration-500 hover:shadow-2xl hover:scale-105 border-0 bg-white/80 backdrop-blur-sm overflow-hidden"
                onClick={() => handleCategoryClick(category.id)}
              >
                <CardHeader className="text-center pb-4 relative">
                  <div className={`w-20 h-20 ${category.iconBg} rounded-2xl flex items-center justify-center mx-auto mb-6 transition-all duration-300 group-hover:scale-110`}>
                    <IconComponent className={`w-10 h-10 ${category.iconColor}`} />
                  </div>
                  <CardTitle className="text-2xl font-bold text-gray-900 mb-2">
                    {category.title}
                  </CardTitle>
                  <CardDescription className="text-gray-600 text-base leading-relaxed">
                    {category.description}
                  </CardDescription>
                  <Badge variant="secondary" className="mt-4 mx-auto">
                    {category.count} professionals
                  </Badge>
                </CardHeader>
                <CardContent className="text-center pt-0">
                  <Button className={`w-full bg-gradient-to-r ${category.gradient} hover:bg-gradient-to-r hover:${category.hoverGradient} text-white transition-all duration-300 group-hover:shadow-lg`}>
                    Explore {category.title}
                    <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </div>
  )

  const renderProfessionList = () => {
    const category = categories.find(cat => cat.id === selectedCategory)
    const professions = professionData[selectedCategory] || []
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
        {renderNavigation()}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="mb-8">
            <Button 
              variant="outline" 
              onClick={handleBackToCategories}
              className="mb-6 hover:bg-gray-50 transition-all duration-200"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Categories
            </Button>
            <div className="text-center">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                {category?.title} Professionals
              </h2>
              <p className="text-xl text-gray-600 mb-2">
                {category?.description}
              </p>
              <Badge variant="secondary" className="text-lg px-4 py-2">
                {professions.length} professionals available
              </Badge>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {professions.map((profession, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 hover:scale-105 bg-white/80 backdrop-blur-sm border-0">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-xl text-gray-900 flex items-center mb-2">
                        <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mr-3">
                          <User className="w-6 h-6 text-white" />
                        </div>
                        {profession.name}
                      </CardTitle>
                      <CardDescription className="text-gray-600 mb-3">
                        {profession.description}
                      </CardDescription>
                      <div className="flex items-center space-x-4 text-sm">
                        <div className="flex items-center">
                          <Star className="w-4 h-4 text-yellow-400 fill-current mr-1" />
                          <span className="font-semibold">{profession.rating}</span>
                        </div>
                        <div className="text-gray-500">
                          {profession.reviews} reviews
                        </div>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                      <Badge variant="secondary" className="text-sm">
                        Available
                      </Badge>
                    </div>
                    <Button size="sm" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white transition-all duration-200">
                      Contact
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    )
  }

  const renderLoginForm = () => {
    const [loginType, setLoginType] = useState('user')
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
        {renderNavigation()}
        <div className="max-w-md mx-auto px-4 py-12">
          <Card className="shadow-2xl bg-white/90 backdrop-blur-sm border-0">
            <CardHeader className="text-center">
              <CardTitle className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Welcome Back
              </CardTitle>
              <CardDescription className="text-gray-600 text-lg">
                Sign in to your account
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex space-x-2 mb-6">
                <Button 
                  variant={loginType === 'user' ? 'default' : 'outline'}
                  className={`flex-1 flex items-center justify-center transition-all duration-200 ${
                    loginType === 'user' ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white' : 'hover:bg-gray-50'
                  }`}
                  onClick={() => setLoginType('user')}
                >
                  <User className="w-4 h-4 mr-2" />
                  User
                </Button>
                <Button 
                  variant={loginType === 'professional' ? 'default' : 'outline'}
                  className={`flex-1 flex items-center justify-center transition-all duration-200 ${
                    loginType === 'professional' ? 'bg-gradient-to-r from-green-600 to-green-700 text-white' : 'hover:bg-gray-50'
                  }`}
                  onClick={() => setLoginType('professional')}
                >
                  <UserCheck className="w-4 h-4 mr-2" />
                  Professional
                </Button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <input 
                    type="email" 
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                    placeholder={`Enter your ${loginType} email`}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Password
                  </label>
                  <input 
                    type="password" 
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                    placeholder="Enter your password"
                  />
                </div>
                
                <Button className={`w-full py-3 text-lg font-semibold transition-all duration-200 ${
                  loginType === 'user' ? 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700' : 'bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800'
                } text-white`}>
                  Sign In as {loginType === 'user' ? 'User' : 'Professional'}
                </Button>
                
                <p className="text-center text-sm text-gray-600">
                  Don't have an account?{' '}
                  <button 
                    onClick={() => setCurrentView('register')}
                    className="text-blue-600 hover:text-blue-700 font-medium transition-colors duration-200"
                  >
                    Sign up
                  </button>
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  const renderRegisterForm = () => {
    const [selectedCategory, setSelectedCategory] = useState('')
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
        {renderNavigation()}
        <div className="max-w-md mx-auto px-4 py-12">
          <Card className="shadow-2xl bg-white/90 backdrop-blur-sm border-0">
            <CardHeader className="text-center">
              <CardTitle className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Join ProFinder
              </CardTitle>
              <CardDescription className="text-gray-600 text-lg">
                Create your professional account
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name
                </label>
                <input 
                  type="text" 
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  placeholder="Enter your full name"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input 
                  type="email" 
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  placeholder="Enter your email"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <input 
                  type="password" 
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  placeholder="Create a password"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Category
                </label>
                <select 
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                >
                  <option value="">Select your category</option>
                  <option value="technical">Technical</option>
                  <option value="nonTechnical">Non-Technical</option>
                  <option value="fieldServices">Field Services</option>
                </select>
                {selectedCategory && (
                  <p className="text-sm text-gray-600 mt-2 p-3 bg-blue-50 rounded-lg">
                    {selectedCategory === 'technical' && 'IT professionals, developers, and tech specialists'}
                    {selectedCategory === 'nonTechnical' && 'Business professionals, consultants, and advisors'}
                    {selectedCategory === 'fieldServices' && 'Skilled tradespeople and service providers'}
                  </p>
                )}
              </div>
              
              <Button 
                className="w-full py-3 text-lg font-semibold bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white transition-all duration-200"
                disabled={!selectedCategory}
              >
                Create Account
              </Button>
              
              <p className="text-center text-sm text-gray-600">
                Already have an account?{' '}
                <button 
                  onClick={() => setCurrentView('login')}
                  className="text-blue-600 hover:text-blue-700 font-medium transition-colors duration-200"
                >
                  Sign in
                </button>
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  // Main render logic
  if (currentView === 'login') {
    return renderLoginForm()
  }
  
  if (currentView === 'register') {
    return renderRegisterForm()
  }
  
  if (selectedCategory) {
    return renderProfessionList()
  }
  
  return renderCategoryCards()
}

export default App

