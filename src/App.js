import React, { useState } from "react";
import {
  ArrowRight,
  Users,
  Package,
  Heart,
  Shield,
  TrendingUp,
  Menu,
  X,
  Eye,
  EyeOff,
  Building2,
  Mail,
  Lock,
  User,
  Phone,
  MapPin,
  Globe,
  CheckCircle,
  Star,
  MessageCircle,
  Calendar,
  Clock,
} from "lucide-react";

// Main application component for the NGO Resource Exchange platform.
// This component manages all state and renders the full website UI.
const NGOResourceExchange = () => {
  // State variables to manage UI elements and form data.
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authType, setAuthType] = useState(""); // 'donor' or 'ngo'
  const [authMode, setAuthMode] = useState("login"); // 'login' or 'register'
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userType, setUserType] = useState("");
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    name: "",
    organization: "",
    phone: "",
    location: "",
    website: "",
  });

  // Handles opening the authentication modal for a specific user type.
  const handleAuth = (type, mode = "login") => {
    setAuthType(type);
    setAuthMode(mode);
    setIsAuthOpen(true);
    setIsMenuOpen(false);
  };

  // Handles the form submission for login/register.
  // This is currently a mock function and doesn't handle real authentication.
  const handleAuthSubmit = (e) => {
    e.preventDefault();
    // In a real application, you would handle API calls for authentication here.
    setIsLoggedIn(true);
    setUserType(authType);
    setIsAuthOpen(false);
    setFormData({
      email: "",
      password: "",
      confirmPassword: "",
      name: "",
      organization: "",
      phone: "",
      location: "",
      website: "",
    });
  };

  // Handles user logout.
  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserType("");
  };

  // Handles changes in form input fields.
  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Data for the impact statistics section.
  const stats = [
    {
      number: "500+",
      label: "Partner NGOs",
      icon: Users,
      gradient: "from-yellow-400 to-pink-400",
    },
    {
      number: "$2.3M",
      label: "Resources Saved",
      icon: TrendingUp,
      gradient: "from-pink-400 to-yellow-400",
    },
    {
      number: "15K+",
      label: "Items Exchanged",
      icon: Package,
      gradient: "from-yellow-300 to-pink-300",
    },
    {
      number: "98%",
      label: "Success Rate",
      icon: Shield,
      gradient: "from-pink-300 to-yellow-300",
    },
  ];

  // Data for the platform features section.
  const features = [
    {
      title: "Real-Time Matching",
      description:
        "Intelligent algorithms match your idle resources with urgent needs across partner NGOs instantly.",
      gradient: "from-yellow-400 via-pink-300 to-yellow-300",
      icon: TrendingUp,
    },
    {
      title: "Verified Partners",
      description:
        "Multi-layer verification ensures all participating organizations are legitimate and trustworthy.",
      gradient: "from-pink-400 via-yellow-300 to-pink-300",
      icon: Shield,
    },
    {
      title: "Impact Tracking",
      description:
        "Comprehensive ledger tracks waste reduction, cost savings, and environmental impact metrics.",
      gradient: "from-yellow-300 via-pink-400 to-yellow-400",
      icon: Package,
    },
  ];

  // Data for the user testimonials section.
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Director, Global Health Initiative",
      content:
        "ResourceShare helped us redistribute 500+ medical supplies to rural clinics. The impact has been transformational.",
      rating: 5,
      avatar: "�‍⚕",
    },
    {
      name: "Michael Chen",
      role: "Founder, Education Bridge",
      content:
        "We found educational materials worth $50K through this platform. It's revolutionizing how we collaborate.",
      rating: 5,
      avatar: "👨‍🏫",
    },
    {
      name: "Maria Rodriguez",
      role: "Operations Lead, Food Security Network",
      content:
        "The verification process gives us confidence, and the matching algorithm is incredibly accurate.",
      rating: 5,
      avatar: "👩‍🌾",
    },
  ];

  // Data for the recent exchanges section.
  const recentExchanges = [
    {
      from: "Health First Foundation",
      to: "Rural Medical Aid",
      item: "Medical Equipment Set",
      value: "$12,500",
      time: "2 hours ago",
      type: "medical",
    },
    {
      from: "Education Bridge",
      to: "Children's Learning Center",
      item: "Laptops & Tablets",
      value: "$8,200",
      time: "5 hours ago",
      type: "education",
    },
    {
      from: "Community Builders",
      to: "Disaster Relief Network",
      item: "Emergency Supplies",
      value: "$15,600",
      time: "1 day ago",
      type: "emergency",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50/30 via-pink-50/20 to-white font-sans">
      {/* Navigation Bar */}
      <nav className="bg-white/95 backdrop-blur-md border-b border-pink-100/50 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-18 py-4">
            {/* Logo and site title */}
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-yellow-300 via-pink-300 to-yellow-400 rounded-2xl flex items-center justify-center shadow-lg">
                <Package className="h-7 w-7 text-white" />
              </div>
              <div>
                <span className="text-xl font-bold bg-gradient-to-r from-yellow-700 via-pink-600 to-yellow-800 bg-clip-text text-transparent">
                  ResourceShare
                </span>
                <p className="text-xs text-gray-500 font-medium">
                  NGO Resource Exchange
                </p>
              </div>
            </div>

            {/* Desktop Navigation Links and Auth Buttons */}
            <div className="hidden lg:flex items-center space-x-8">
              <a
                href="#features"
                className="text-gray-600 hover:text-pink-500 transition-all duration-300 font-medium text-sm"
              >
                Features
              </a>
              <a
                href="#impact"
                className="text-gray-600 hover:text-pink-500 transition-all duration-300 font-medium text-sm"
              >
                Impact
              </a>
              <a
                href="#about"
                className="text-gray-600 hover:text-pink-500 transition-all duration-300 font-medium text-sm"
              >
                About
              </a>

              {isLoggedIn ? (
                // Logged-in state view
                <div className="flex items-center space-x-4 bg-gradient-to-r from-yellow-50/50 to-pink-50/50 px-4 py-2 rounded-2xl border border-pink-100">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-yellow-300 to-pink-300 rounded-2xl flex items-center justify-center shadow-md">
                      {userType === "donor" ? (
                        <Heart className="h-5 w-5 text-white" />
                      ) : (
                        <Building2 className="h-5 w-5 text-white" />
                      )}
                    </div>
                    <div>
                      <span className="text-sm text-gray-700 font-semibold">
                        {userType === "donor"
                          ? "Donor Portal"
                          : "NGO Dashboard"}
                      </span>
                      <p className="text-xs text-gray-500">Welcome back!</p>
                    </div>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="bg-gradient-to-r from-gray-50 to-gray-100 text-gray-600 px-4 py-2 rounded-xl hover:from-gray-100 hover:to-gray-200 transition-all transform hover:scale-105 shadow-sm border border-gray-200 text-sm font-medium"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                // Logged-out state view
                <div className="flex items-center space-x-8">
                  {/* Donor Access section */}
                  <div className="flex items-center space-x-4 bg-gradient-to-r from-pink-50/70 to-yellow-50/70 px-4 py-2 rounded-2xl border border-pink-100/50">
                    <div className="flex items-center space-x-2">
                      <Heart className="h-4 w-4 text-pink-400" />
                      <span className="text-sm font-semibold text-gray-700">
                        Donor
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleAuth("donor", "login")}
                        className="text-pink-500 hover:text-pink-600 transition-colors font-medium text-sm"
                      >
                        Login
                      </button>
                      <span className="text-gray-300 text-sm">•</span>
                      <button
                        onClick={() => handleAuth("donor", "register")}
                        className="text-gray-600 hover:text-pink-500 transition-colors font-medium text-sm"
                      >
                        Sign Up
                      </button>
                    </div>
                  </div>

                  {/* NGO Access section */}
                  <div className="flex items-center space-x-4 bg-gradient-to-r from-yellow-50/70 to-pink-50/70 px-4 py-2 rounded-2xl border border-yellow-100/50">
                    <div className="flex items-center space-x-2">
                      <Building2 className="h-4 w-4 text-yellow-500" />
                      <span className="text-sm font-semibold text-gray-700">
                        NGO
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleAuth("ngo", "login")}
                        className="text-yellow-600 hover:text-yellow-700 transition-colors font-medium text-sm"
                      >
                        Login
                      </button>
                      <span className="text-gray-300 text-sm">•</span>
                      <button
                        onClick={() => handleAuth("ngo", "register")}
                        className="bg-gradient-to-r from-yellow-300 via-pink-300 to-yellow-400 text-white px-3 py-1.5 rounded-lg hover:from-yellow-400 hover:via-pink-400 hover:to-yellow-500 transition-all transform hover:scale-105 shadow-md font-medium text-sm"
                      >
                        Join Network
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-3 rounded-xl text-gray-500 hover:text-pink-500 hover:bg-pink-50/50 transition-all border border-gray-100"
            >
              {isMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>

          {/* Mobile Navigation Menu */}
          {isMenuOpen && (
            <div className="lg:hidden py-6 border-t border-pink-100/50 bg-white/98 backdrop-blur-md rounded-b-2xl">
              <div className="flex flex-col space-y-6">
                <a
                  href="#features"
                  className="text-gray-600 hover:text-pink-500 transition-all px-4 py-2 rounded-lg hover:bg-pink-50/50"
                >
                  Features
                </a>
                <a
                  href="#impact"
                  className="text-gray-600 hover:text-pink-500 transition-all px-4 py-2 rounded-lg hover:bg-pink-50/50"
                >
                  Impact
                </a>
                <a
                  href="#about"
                  className="text-gray-600 hover:text-pink-500 transition-all px-4 py-2 rounded-lg hover:bg-pink-50/50"
                >
                  About
                </a>

                {isLoggedIn ? (
                  // Mobile logged-in view
                  <div className="px-4 space-y-4 pt-2 border-t border-pink-100/50">
                    <div className="flex items-center space-x-3 bg-gradient-to-r from-yellow-50/80 to-pink-50/80 p-4 rounded-2xl">
                      <div className="w-10 h-10 bg-gradient-to-br from-yellow-300 to-pink-300 rounded-2xl flex items-center justify-center shadow-md">
                        {userType === "donor" ? (
                          <Heart className="h-5 w-5 text-white" />
                        ) : (
                          <Building2 className="h-5 w-5 text-white" />
                        )}
                      </div>
                      <div>
                        <span className="text-sm text-gray-700 font-semibold block">
                          {userType === "donor"
                            ? "Donor Portal"
                            : "NGO Dashboard"}
                        </span>
                        <span className="text-xs text-gray-500">
                          Welcome back!
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={handleLogout}
                      className="w-full bg-gradient-to-r from-gray-50 to-gray-100 text-gray-600 px-4 py-3 rounded-2xl hover:from-gray-100 hover:to-gray-200 transition-all border border-gray-200 font-medium"
                    >
                      Logout
                    </button>
                  </div>
                ) : (
                  // Mobile logged-out view
                  <div className="px-4 space-y-6 pt-2 border-t border-pink-100/50">
                    {/* Donor Mobile Section */}
                    <div className="space-y-3">
                      <div className="flex items-center space-x-2">
                        <Heart className="h-4 w-4 text-pink-400" />
                        <span className="text-sm font-semibold text-gray-700">
                          Donor Access
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          onClick={() => handleAuth("donor", "login")}
                          className="text-pink-500 hover:text-pink-600 transition-colors font-medium py-2 text-center border border-pink-200 rounded-lg hover:bg-pink-50 text-sm"
                        >
                          Login
                        </button>
                        <button
                          onClick={() => handleAuth("donor", "register")}
                          className="text-gray-600 hover:text-pink-500 transition-colors font-medium py-2 text-center border border-gray-200 rounded-lg hover:bg-gray-50 text-sm"
                        >
                          Sign Up
                        </button>
                      </div>
                    </div>

                    {/* NGO Mobile Section */}
                    <div className="space-y-3">
                      <div className="flex items-center space-x-2">
                        <Building2 className="h-4 w-4 text-yellow-500" />
                        <span className="text-sm font-semibold text-gray-700">
                          NGO Access
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          onClick={() => handleAuth("ngo", "login")}
                          className="text-yellow-600 hover:text-yellow-700 transition-colors font-medium py-2 text-center border border-yellow-200 rounded-lg hover:bg-yellow-50 text-sm"
                        >
                          Login
                        </button>
                        <button
                          onClick={() => handleAuth("ngo", "register")}
                          className="bg-gradient-to-r from-yellow-300 via-pink-300 to-yellow-400 text-white py-2 rounded-lg hover:from-yellow-400 hover:via-pink-400 hover:to-yellow-500 transition-all font-medium text-sm"
                        >
                          Join Network
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20">
          <div className="text-center max-w-5xl mx-auto">
            <div className="inline-flex items-center space-x-3 bg-gradient-to-r from-yellow-100/80 via-pink-100/60 to-yellow-100/80 text-gray-700 px-8 py-4 rounded-full text-sm font-medium mb-10 shadow-sm border border-pink-100/50">
              <Heart className="h-4 w-4 text-pink-400" />
              <span>Supporting SDGs 12 & 17 • Empowering Global Impact</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 mb-8 leading-tight">
              Transform Idle Resources into
              <span className="bg-gradient-to-r from-yellow-500 via-pink-500 to-yellow-600 bg-clip-text text-transparent block mt-2">
                Shared Impact
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-4xl mx-auto leading-relaxed font-light">
              Connect NGOs worldwide through our intelligent resource exchange
              platform. Turn your unused supplies, equipment, and volunteer
              hours into another organization's breakthrough.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <button
                onClick={() => handleAuth("ngo", "register")}
                className="group bg-gradient-to-r from-yellow-400 via-pink-400 to-yellow-500 text-white px-10 py-5 rounded-2xl hover:from-yellow-500 hover:via-pink-500 hover:to-yellow-600 transition-all transform hover:scale-105 shadow-2xl font-bold text-xl flex items-center space-x-3"
              >
                <Building2 className="h-6 w-6" />
                <span>Join as NGO Partner</span>
                <ArrowRight className="h-6 w-6 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => handleAuth("donor", "register")}
                className="bg-white text-gray-700 px-10 py-5 rounded-2xl border-2 border-pink-300 hover:border-pink-400 hover:bg-gradient-to-r hover:from-pink-50 hover:to-yellow-50 transition-all font-bold text-xl shadow-lg flex items-center space-x-3"
              >
                <Heart className="h-6 w-6 text-pink-500" />
                <span>Become a Donor</span>
              </button>
            </div>
          </div>
        </div>

        {/* Floating background elements for visual effect */}
        <div className="absolute top-20 left-10 w-24 h-24 bg-gradient-to-br from-yellow-300 to-pink-300 rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute top-40 right-20 w-32 h-32 bg-gradient-to-br from-pink-300 to-yellow-300 rounded-full opacity-15 animate-pulse delay-700"></div>
        <div className="absolute bottom-20 left-1/4 w-20 h-20 bg-gradient-to-br from-yellow-400 to-pink-400 rounded-full opacity-25 animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 right-10 w-16 h-16 bg-gradient-to-br from-pink-400 to-yellow-400 rounded-full opacity-10 animate-pulse delay-500"></div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-gradient-to-r from-white/80 via-pink-50/40 to-yellow-50/40 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              Making a Real Difference
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our impact speaks for itself through meaningful connections and
              sustainable resource sharing
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-10">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <div
                  key={index}
                  className="text-center group hover:scale-110 transition-all duration-500"
                >
                  {/* Corrected template literal syntax */}
                  <div
                    className={`inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br ${stat.gradient} rounded-3xl mb-8 shadow-xl group-hover:shadow-2xl transition-all duration-500 group-hover:rotate-6`}
                  >
                    <IconComponent className="h-12 w-12 text-white" />
                  </div>
                  <div className="text-4xl md:text-6xl font-bold text-gray-800 mb-4">
                    {stat.number}
                  </div>
                  <div className="text-gray-600 font-medium text-lg">
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Revolutionizing Resource Sharing
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Our platform bridges the gap between surplus and scarcity,
              creating a sustainable ecosystem of mutual support among global
              NGOs.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <div key={index} className="group relative">
                  {/* Corrected template literal syntax */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} rounded-3xl opacity-0 group-hover:opacity-10 transition-all duration-500 transform group-hover:scale-105`}
                  ></div>
                  <div className="relative bg-white border border-gray-100 rounded-3xl p-10 group-hover:border-transparent transition-all duration-500 shadow-lg group-hover:shadow-2xl">
                    {/* Corrected template literal syntax */}
                    <div
                      className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${feature.gradient} rounded-2xl mb-8 shadow-lg group-hover:shadow-xl transition-all duration-500 group-hover:rotate-6`}
                    >
                      <IconComponent className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-6 group-hover:text-gray-700 transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed text-lg">
                      {feature.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Recent Exchanges Section */}
      <section className="py-24 bg-gradient-to-br from-gray-50/50 to-pink-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Recent Resource Exchanges
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              See real-time impact as organizations share resources and create
              positive change together
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {recentExchanges.map((exchange, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
              >
                <div className="flex items-center justify-between mb-4">
                  <div
                    className={`w-3 h-3 rounded-full ${
                      exchange.type === "medical"
                        ? "bg-red-400"
                        : exchange.type === "education"
                        ? "bg-blue-400"
                        : "bg-orange-400"
                    }`}
                  ></div>
                  <span className="text-xs text-gray-500 flex items-center">
                    <Clock className="h-3 w-3 mr-1" />
                    {exchange.time}
                  </span>
                </div>

                <div className="space-y-3 mb-4">
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide">
                      From
                    </p>
                    <p className="font-semibold text-gray-800">
                      {exchange.from}
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-gray-400 mx-auto" />
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide">
                      To
                    </p>
                    <p className="font-semibold text-gray-800">{exchange.to}</p>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-yellow-50 to-pink-50 rounded-xl p-4">
                  <p className="font-bold text-gray-900">{exchange.item}</p>
                  <p className="text-lg font-bold text-green-600">
                    {exchange.value}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="impact" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Voices of Impact
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Hear from the NGO leaders who are transforming their communities
              through collaborative resource sharing
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="group relative">
                <div className="absolute inset-0 bg-gradient-to-br from-yellow-100/50 to-pink-100/50 rounded-3xl opacity-0 group-hover:opacity-100 transition-all duration-500 transform group-hover:scale-105"></div>
                <div className="relative bg-white border border-gray-100 rounded-3xl p-8 group-hover:border-transparent transition-all duration-500 shadow-lg group-hover:shadow-2xl">
                  <div className="flex items-center space-x-1 mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-5 w-5 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>

                  <p className="text-gray-600 leading-relaxed text-lg mb-8">
                    "{testimonial.content}"
                  </p>

                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-yellow-300 to-pink-300 rounded-2xl flex items-center justify-center text-2xl">
                      {testimonial.avatar}
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">
                        {testimonial.name}
                      </p>
                      <p className="text-gray-500 text-sm">
                        {testimonial.role}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        id="about"
        className="py-24 bg-gradient-to-br from-yellow-400/10 via-pink-400/10 to-yellow-400/10"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-8">
            Ready to Amplify Your Impact?
          </h2>
          <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-4xl mx-auto leading-relaxed">
            Join thousands of NGOs already transforming communities through
            intelligent resource sharing. Together, we create a world where no
            resource goes to waste and every organization thrives.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <button
              onClick={() => handleAuth("ngo", "register")}
              className="group bg-gradient-to-r from-yellow-400 via-pink-400 to-yellow-500 text-white px-12 py-6 rounded-2xl hover:from-yellow-500 hover:via-pink-500 hover:to-yellow-600 transition-all transform hover:scale-105 shadow-2xl font-bold text-xl flex items-center space-x-3"
            >
              <Building2 className="h-6 w-6" />
              <span>Start Your Journey</span>
              <ArrowRight className="h-6 w-6 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => handleAuth("donor", "register")}
              className="bg-white text-gray-700 px-12 py-6 rounded-2xl border-2 border-pink-300 hover:border-pink-400 hover:bg-gradient-to-r hover:from-pink-50 hover:to-yellow-50 transition-all font-bold text-xl shadow-lg flex items-center space-x-3"
            >
              <Heart className="h-6 w-6 text-pink-500" />
              <span>Support the Cause</span>
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12">
            <div className="col-span-2">
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-yellow-300 via-pink-300 to-yellow-400 rounded-2xl flex items-center justify-center shadow-lg">
                  <Package className="h-7 w-7 text-white" />
                </div>
                <div>
                  <span className="text-2xl font-bold bg-gradient-to-r from-yellow-400 via-pink-400 to-yellow-500 bg-clip-text text-transparent">
                    ResourceShare
                  </span>
                  <p className="text-gray-400 text-sm">NGO Resource Exchange</p>
                </div>
              </div>
              <p className="text-gray-400 text-lg leading-relaxed max-w-md">
                Connecting NGOs worldwide to transform idle resources into
                shared impact. Building a sustainable future through
                collaborative resource sharing.
              </p>
            </div>

            <div>
              <h3 className="text-white font-bold text-lg mb-6">Platform</h3>
              <ul className="space-y-4 text-gray-400">
                <li>
                  <a
                    href="#features"
                    className="hover:text-pink-400 transition-colors"
                  >
                    Features
                  </a>
                </li>
                <li>
                  <a
                    href="#impact"
                    className="hover:text-pink-400 transition-colors"
                  >
                    Impact Stories
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-pink-400 transition-colors">
                    How It Works
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-pink-400 transition-colors">
                    Verification
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-bold text-lg mb-6">Support</h3>
              <ul className="space-y-4 text-gray-400">
                <li>
                  <a href="#" className="hover:text-pink-400 transition-colors">
                    Help Center
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-pink-400 transition-colors">
                    Contact Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-pink-400 transition-colors">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-pink-400 transition-colors">
                    Terms of Service
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>
              &copy; 2025 ResourceShare. Empowering NGOs to create lasting
              impact through collaborative resource sharing.
            </p>
          </div>
        </div>
      </footer>

      {/* Authentication Modal */}
      {isAuthOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden">
            <div className="bg-gradient-to-r from-yellow-400 via-pink-400 to-yellow-500 p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  {authType === "donor" ? (
                    <Heart className="h-6 w-6 text-white" />
                  ) : (
                    <Building2 className="h-6 w-6 text-white" />
                  )}
                  <h2 className="text-2xl font-bold text-white">
                    {authMode === "login" ? "Welcome Back" : "Join Us"}
                  </h2>
                </div>
                <button
                  onClick={() => setIsAuthOpen(false)}
                  className="text-white hover:text-gray-200 transition-colors p-1"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
              <p className="text-white/90 mt-2">
                {authType === "donor"
                  ? "Support meaningful causes"
                  : "Connect with partner NGOs"}
              </p>
            </div>

            <form onSubmit={handleAuthSubmit} className="p-8 space-y-6">
              {authMode === "register" && (
                <>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      {authType === "donor" ? "Full Name" : "Organization Name"}
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                      <input
                        type="text"
                        name={authType === "donor" ? "name" : "organization"}
                        value={
                          authType === "donor"
                            ? formData.name
                            : formData.organization
                        }
                        onChange={handleInputChange}
                        className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-pink-400 focus:border-transparent transition-all"
                        placeholder={
                          authType === "donor"
                            ? "Enter your full name"
                            : "Enter organization name"
                        }
                        required
                      />
                    </div>
                  </div>

                  {authType === "ngo" && (
                    <>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Phone Number
                        </label>
                        <div className="relative">
                          <Phone className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                          <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleInputChange}
                            className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-pink-400 focus:border-transparent transition-all"
                            placeholder="Enter phone number"
                            required
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Location
                        </label>
                        <div className="relative">
                          <MapPin className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                          <input
                            type="text"
                            name="location"
                            value={formData.location}
                            onChange={handleInputChange}
                            className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-pink-400 focus:border-transparent transition-all"
                            placeholder="City, Country"
                            required
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Website (Optional)
                        </label>
                        <div className="relative">
                          <Globe className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                          <input
                            type="url"
                            name="website"
                            value={formData.website}
                            onChange={handleInputChange}
                            className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-pink-400 focus:border-transparent transition-all"
                            placeholder="https://yourwebsite.org"
                          />
                        </div>
                      </div>
                    </>
                  )}
                </>
              )}

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-pink-400 focus:border-transparent transition-all"
                    placeholder="Enter your email"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    className="w-full pl-12 pr-12 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-pink-400 focus:border-transparent transition-all"
                    placeholder="Enter your password"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3 text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    {showPassword ? (
                      <EyeOff className="h-5 w-5" />
                    ) : (
                      <Eye className="h-5 w-5" />
                    )}
                  </button>
                </div>
              </div>

              {authMode === "register" && (
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleInputChange}
                      className="w-full pl-12 pr-12 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-pink-400 focus:border-transparent transition-all"
                      placeholder="Confirm your password"
                      required
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                      className="absolute right-3 top-3 text-gray-400 hover:text-gray-600 transition-colors"
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="h-5 w-5" />
                      ) : (
                        <Eye className="h-5 w-5" />
                      )}
                    </button>
                  </div>
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-yellow-400 via-pink-400 to-yellow-500 text-white py-4 rounded-xl hover:from-yellow-500 hover:via-pink-500 hover:to-yellow-600 transition-all transform hover:scale-105 shadow-lg font-bold text-lg"
              >
                {authMode === "login" ? "Sign In" : "Create Account"}
              </button>

              <div className="text-center">
                <button
                  type="button"
                  onClick={() =>
                    setAuthMode(authMode === "login" ? "register" : "login")
                  }
                  className="text-pink-500 hover:text-pink-600 transition-colors font-medium"
                >
                  {/* Corrected ternary operator syntax */}
                  {authMode === "login"
                    ? "Don't have an account? Sign up"
                    : "Already have an account? Sign in"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default NGOResourceExchange;
