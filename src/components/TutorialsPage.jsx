import React, { useState } from 'react';
import { 
  Play,
  Clock,
  Users,
  Eye,
  ThumbsUp,
  MessageCircle,
  Share2,
  BookOpen,
  Wrench,
  Settings,
  Battery,
  Wind,
  Gauge,
  Droplet,
  Filter,
  Search,
  ChevronRight,
  Star,
  Award,
  Calendar,
  Download,
  Bookmark,
  Volume2,
  Subtitles,
  Disc,
  Hammer,
  Mail,
  MapPin,
  Phone,
  Facebook,
  Twitter,
  Instagram,
  Youtube
} from 'lucide-react';
import { Link } from 'react-router-dom';

const TutorialsPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');

  const categories = [
    { id: 'all', name: 'All Tutorials', icon: BookOpen, count: 24 },
    { id: 'engine', name: 'Engine Repair', icon: Wrench, count: 8 },
    { id: 'brakes', name: 'Brake System', icon: Disc, count: 6 },
    { id: 'electrical', name: 'Electrical', icon: Battery, count: 4 },
    { id: 'ac', name: 'AC & Cooling', icon: Wind, count: 3 },
    { id: 'tires', name: 'Tires & Wheels', icon: Gauge, count: 3 },
  ];

  const difficulties = [
    { id: 'all', name: 'All Levels' },
    { id: 'beginner', name: 'Beginner' },
    { id: 'intermediate', name: 'Intermediate' },
    { id: 'advanced', name: 'Advanced' },
  ];

  const featuredTutorials = [
    {
      id: 1,
      title: 'Complete Engine Oil Change Guide',
      description: 'Learn how to change your engine oil like a professional mechanic',
      thumbnail: 'https://images.pexels.com/photos/6796031/pexels-photo-6796031.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      duration: '15:30',
      views: '45K',
      likes: '2.3K',
      category: 'engine',
      difficulty: 'beginner',
      author: 'John Mukasa',
      authorAvatar: 'https://images.pexels.com/photos/3771070/pexels-photo-3771070.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      date: '2024-01-15',
      rating: 4.8,
      comments: 156
    },
    {
      id: 2,
      title: 'Brake Pad Replacement Tutorial',
      description: 'Step-by-step guide to replacing brake pads on most vehicles',
      thumbnail: 'https://images.pexels.com/photos/16932222/pexels-photo-16932222/free-photo-of-car-brake-discs-and-calipers-on-workshop-bench.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      duration: '22:45',
      views: '32K',
      likes: '1.8K',
      category: 'brakes',
      difficulty: 'intermediate',
      author: 'Sarah Nabatanzi',
      authorAvatar: 'https://images.pexels.com/photos/3771089/pexels-photo-3771089.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      date: '2024-01-10',
      rating: 4.9,
      comments: 98
    },
    {
      id: 3,
      title: 'Battery Testing & Replacement',
      description: 'How to test your car battery and replace it safely',
      thumbnail: 'https://images.pexels.com/photos/4489733/pexels-photo-4489733.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      duration: '12:20',
      views: '28K',
      likes: '1.2K',
      category: 'electrical',
      difficulty: 'beginner',
      author: 'David Okello',
      authorAvatar: 'https://images.pexels.com/photos/3771080/pexels-photo-3771080.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      date: '2024-01-05',
      rating: 4.7,
      comments: 67
    }
  ];

  const allTutorials = [
    {
      id: 4,
      title: 'AC System Diagnostics',
      description: 'Learn to diagnose common AC problems in your vehicle',
      thumbnail: 'https://images.pexels.com/photos/4239022/pexels-photo-4239022.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      duration: '18:45',
      views: '15K',
      likes: '890',
      category: 'ac',
      difficulty: 'intermediate',
      author: 'John Mukasa',
      date: '2023-12-28'
    },
    {
      id: 5,
      title: 'Tire Rotation & Balancing',
      description: 'Proper tire rotation patterns and balancing techniques',
      thumbnail: 'https://images.pexels.com/photos/4489754/pexels-photo-4489754.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      duration: '14:30',
      views: '22K',
      likes: '1.1K',
      category: 'tires',
      difficulty: 'beginner',
      author: 'Grace Achieng',
      date: '2023-12-20'
    },
    {
      id: 6,
      title: 'Engine Diagnostics with Scanner',
      description: 'Using OBD2 scanners to diagnose engine problems',
      thumbnail: 'https://images.pexels.com/photos/3807271/pexels-photo-3807271.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      duration: '25:10',
      views: '18K',
      likes: '950',
      category: 'engine',
      difficulty: 'advanced',
      author: 'David Okello',
      date: '2023-12-15'
    },
    {
      id: 7,
      title: 'Coolant Flush Procedure',
      description: 'Complete guide to flushing and replacing engine coolant',
      thumbnail: 'https://images.pexels.com/photos/13849812/pexels-photo-13849812.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      duration: '16:40',
      views: '12K',
      likes: '670',
      category: 'engine',
      difficulty: 'intermediate',
      author: 'Sarah Nabatanzi',
      date: '2023-12-10'
    },
    {
      id: 8,
      title: 'Brake Fluid Change',
      description: 'How to properly bleed and change brake fluid',
      thumbnail: 'https://images.pexels.com/photos/16932222/pexels-photo-16932222/free-photo-of-car-brake-discs-and-calipers-on-workshop-bench.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      duration: '19:30',
      views: '14K',
      likes: '780',
      category: 'brakes',
      difficulty: 'intermediate',
      author: 'John Mukasa',
      date: '2023-12-05'
    },
    {
      id: 9,
      title: 'Spark Plug Replacement',
      description: 'Step-by-step guide to replacing spark plugs',
      thumbnail: 'https://images.pexels.com/photos/3807271/pexels-photo-3807271.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      duration: '13:20',
      views: '19K',
      likes: '1.0K',
      category: 'engine',
      difficulty: 'beginner',
      author: 'Grace Achieng',
      date: '2023-11-28'
    }
  ];

  const popularTags = [
    'Oil Change', 'Brakes', 'Engine', 'Battery', 'Tires', 'AC Repair',
    'Diagnostics', 'Maintenance', 'Safety Check', 'Winter Prep'
  ];

  const footerLinks = {
    tutorials: [
      { name: 'Engine Repair', path: '/tutorials?category=engine' },
      { name: 'Brake System', path: '/tutorials?category=brakes' },
      { name: 'Electrical', path: '/tutorials?category=electrical' },
      { name: 'AC & Cooling', path: '/tutorials?category=ac' },
      { name: 'Tires & Wheels', path: '/tutorials?category=tires' }
    ],
    company: [
      { name: 'About Us', path: '/about' },
      { name: 'Contact', path: '/contact' },
      { name: 'Blog', path: '/blog' },
      { name: 'Careers', path: '/careers' }
    ],
    support: [
      { name: 'FAQs', path: '/faqs' },
      { name: 'Privacy Policy', path: '/privacy' },
      { name: 'Terms of Service', path: '/terms' },
      { name: 'Help Center', path: '/help' }
    ]
  };

  const filteredTutorials = allTutorials.filter(tutorial => {
    const matchesSearch = tutorial.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tutorial.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || tutorial.category === selectedCategory;
    const matchesDifficulty = selectedDifficulty === 'all' || tutorial.difficulty === selectedDifficulty;
    return matchesSearch && matchesCategory && matchesDifficulty;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="absolute inset-0 text-amber-200 bg-opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Video <span className="text-yellow-300">Tutorials</span>
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8">
              Learn automotive repair skills from expert mechanics
            </p>
            <div className="flex justify-center space-x-4">
              <div className="w-16 h-1 bg-yellow-400 rounded"></div>
              <div className="w-16 h-1 bg-blue-400 rounded"></div>
            </div>
          </div>
        </div>
        
        {/* Wave effect */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 120" className="w-full h-auto">
            <path fill="#f9fafb" fillOpacity="1" d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"></path>
          </svg>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">24+</div>
              <div className="text-gray-600">Video Tutorials</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">150K+</div>
              <div className="text-gray-600">Total Views</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">4.8</div>
              <div className="text-gray-600">Avg Rating</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">6</div>
              <div className="text-gray-600">Expert Instructors</div>
            </div>
          </div>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="py-8 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="grid md:grid-cols-3 gap-4">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search tutorials..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              {/* Category Filter */}
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>

              {/* Difficulty Filter */}
              <select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {difficulties.map(diff => (
                  <option key={diff.id} value={diff.id}>{diff.name}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Tutorials */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
              Featured <span className="text-blue-600">Tutorials</span>
            </h2>
            <button className="text-blue-600 hover:text-blue-700 font-medium flex items-center">
              View All <ChevronRight className="w-4 h-4 ml-1" />
            </button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredTutorials.map((tutorial) => (
              <div key={tutorial.id} className="group cursor-pointer">
                <div className="relative rounded-xl overflow-hidden shadow-lg mb-4">
                  <img 
                    src={tutorial.thumbnail} 
                    alt={tutorial.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-30 transition"></div>
                  
                  {/* Play Button Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center group-hover:scale-110 transition">
                      <Play className="w-8 h-8 text-white ml-1" />
                    </div>
                  </div>

                  {/* Duration Badge */}
                  <div className="absolute bottom-4 right-4 bg-black bg-opacity-75 text-white px-3 py-1 rounded-lg text-sm flex items-center">
                    <Clock className="w-3 h-3 mr-1" />
                    {tutorial.duration}
                  </div>

                  {/* Difficulty Badge */}
                  <div className={`absolute top-4 left-4 px-3 py-1 rounded-lg text-sm font-medium
                    ${tutorial.difficulty === 'beginner' ? 'bg-green-500' : 
                      tutorial.difficulty === 'intermediate' ? 'bg-yellow-500' : 'bg-red-500'} text-white`}>
                    {tutorial.difficulty}
                  </div>
                </div>

                <div className="px-2">
                  <h3 className="font-bold text-lg text-gray-800 mb-2 group-hover:text-blue-600 transition">
                    {tutorial.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-3">{tutorial.description}</p>
                  
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <img 
                        src={tutorial.authorAvatar} 
                        alt={tutorial.author}
                        className="w-8 h-8 rounded-full object-cover"
                      />
                      <span className="text-sm text-gray-700">{tutorial.author}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="text-sm font-medium">{tutorial.rating}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center space-x-3">
                      <span className="flex items-center">
                      </span>
                      <span className="flex items-center">
                      </span>
                      <span className="flex items-center">
                      </span>
                      <span className="flex items-center">
                        
                      
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-8 text-center">
            Browse by <span className="text-blue-600">Category</span>
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.filter(c => c.id !== 'all').map((category) => {
              const Icon = category.icon;
              return (
                <div 
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className="bg-white rounded-xl p-6 text-center cursor-pointer hover:shadow-lg transition border-2 border-transparent hover:border-blue-600"
                >
                  <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Icon className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="font-semibold text-gray-800">{category.name}</h3>
                  <p className="text-sm text-gray-500 mt-1">{category.count} videos</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* All Tutorials Grid */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-8">
            All <span className="text-blue-600">Tutorials</span>
          </h2>

          {filteredTutorials.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTutorials.map((tutorial) => (
                <div key={tutorial.id} className="group cursor-pointer border rounded-lg overflow-hidden hover:shadow-lg transition">
                  <div className="relative">
                    <img 
                      src={tutorial.thumbnail} 
                      alt={tutorial.title}
                      className="w-full h-40 object-cover"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-30 transition"></div>
                    <div className="absolute bottom-2 right-2 bg-black bg-opacity-75 text-white px-2 py-1 rounded text-xs flex items-center">
                      <Clock className="w-3 h-3 mr-1" />
                      {tutorial.duration}
                    </div>
                    <div className="absolute top-2 left-2">
                      <span className={`px-2 py-1 rounded text-xs font-medium
                        ${tutorial.difficulty === 'beginner' ? 'bg-green-500' : 
                          tutorial.difficulty === 'intermediate' ? 'bg-yellow-500' : 'bg-red-500'} text-white`}>
                        {tutorial.difficulty}
                      </span>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-800 mb-2 group-hover:text-blue-600">
                      {tutorial.title}
                    </h3>
                    <p className="text-sm text-gray-600 mb-3">{tutorial.description}</p>
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <span className="flex items-center">
                        <Eye className="w-4 h-4 mr-1" />
                        {tutorial.views}
                      </span>
                      <span className="flex items-center">
                        <ThumbsUp className="w-4 h-4 mr-1" />
                        {tutorial.likes}
                      </span>
                      <span className="text-xs text-gray-400">{tutorial.author}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-700 mb-2">No tutorials found</h3>
              <p className="text-gray-500">Try adjusting your search or filter criteria</p>
            </div>
          )}
        </div>
      </section>

      {/* Popular Tags */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            Popular <span className="text-blue-600">Topics</span>
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            {popularTags.map((tag, index) => (
              <button
                key={index}
                className="px-4 py-2 bg-white rounded-full text-gray-700 hover:bg-blue-600 hover:text-white transition shadow-sm"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 bg-blue-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Get New Tutorials <span className="text-yellow-300">in Your Inbox</span>
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Subscribe to receive notifications when we post new tutorials
          </p>
          <div className="flex max-w-md mx-auto">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 px-6 py-4 rounded-l-lg focus:outline-none"
            />
            <button className="bg-yellow-400 text-blue-900 px-8 py-4 rounded-r-lg font-semibold hover:bg-yellow-300 transition">
              Subscribe
            </button>
          </div>
          <p className="text-sm text-blue-200 mt-4">
            We respect your privacy. Unsubscribe at any time.
          </p>
        </div>
      </section>

      {/* Contact Info Bar */}
            <section className="bg-blue-900 text-white py-8">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-wrap justify-between items-center gap-6">
                  <div className="flex items-center space-x-3">
                    <Phone className="w-6 h-6 text-yellow-300" />
                    <div>
                      <p className="text-sm text-blue-200">Emergency Line</p>
                      <p className="font-bold text-lg">+256 700 123 456</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <MapPin className="w-6 h-6 text-yellow-300" />
                    <div>
                      <p className="text-sm text-blue-200">Visit Us</p>
                      <p className="font-bold">123 Garage Street, Kampala, Uganda</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Clock className="w-6 h-6 text-yellow-300" />
                    <div>
                      <p className="text-sm text-blue-200">Working Hours</p>
                      <p className="font-bold">Mon-Sat: 8AM - 8PM | Sun: Closed</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
    </div>
  );
};

export default TutorialsPage;