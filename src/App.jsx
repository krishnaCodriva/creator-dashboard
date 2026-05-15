// src/App.jsx

import {
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
} from "react"

import Sidebar from "./components/dashboard/Sidebar"
import Navbar from "./components/dashboard/Navbar"
import StatsCard from "./components/dashboard/StatsCard"
import ProfileCard from "./components/dashboard/ProfileCard"
import NotificationDropdown from "./components/dashboard/NotificationDropdown"
import UserList from "./components/dashboard/UserList"
import CreatorCard from "./components/dashboard/CreatorCard"
import Footer from "./components/dashboard/Footer"

import Modal from "./components/ui/Modal"

import { ThemeContext } from "./context/ThemeContext"

function App() {
  const { darkMode } =
    useContext(ThemeContext)

  const modalRef = useRef(null)

  const [selectedCreator, setSelectedCreator] =
    useState(null)

  // PAGINATION
  const [currentPage, setCurrentPage] =
    useState(1)

  const creatorsPerPage = 4

  // CREATORS DATA
  const creators = [
    {
      id: 1,
      name: "Krishna Awasthi",
      username: "krishna.dev",
      email: "krishna@gmail.com",
      followers: "410K",
      blogs: 128,
      revenue: "$22K",
      engagement: "9.5%",
      likes: "12K",
      dislikes: "200",
      niche: "Tech",
      status: "Platform Owner",
      image:
        "https://i.pravatar.cc/150?img=12",
    },

    {
      id: 2,
      name: "Rahul Sharma",
      username: "rahul.creates",
      email: "rahul@gmail.com",
      followers: "240K",
      blogs: 92,
      revenue: "$12K",
      engagement: "8.5%",
      likes: "8K",
      dislikes: "120",
      niche: "Gaming",
      status: "Active",
      image:
        "https://i.pravatar.cc/150?img=15",
    },

    {
      id: 3,
      name: "Priya Singh",
      username: "priya.vlogs",
      email: "priya@gmail.com",
      followers: "180K",
      blogs: 76,
      revenue: "$9K",
      engagement: "7.2%",
      likes: "6K",
      dislikes: "90",
      niche: "Lifestyle",
      status: "Growing",
      image:
        "https://i.pravatar.cc/150?img=32",
    },

    {
      id: 4,
      name: "Ankit Verma",
      username: "ankit.tech",
      email: "ankit@gmail.com",
      followers: "320K",
      blogs: 143,
      revenue: "$18K",
      engagement: "9.8%",
      likes: "10K",
      dislikes: "150",
      niche: "Tech",
      status: "Top Creator",
      image:
        "https://i.pravatar.cc/150?img=22",
    },

    {
      id: 5,
      name: "Neha Kapoor",
      username: "neha.learns",
      email: "neha@gmail.com",
      followers: "150K",
      blogs: 61,
      revenue: "$7K",
      engagement: "6.9%",
      likes: "4K",
      dislikes: "70",
      niche: "Education",
      status: "Active",
      image:
        "https://i.pravatar.cc/150?img=45",
    },

    {
      id: 6,
      name: "Aman Yadav",
      username: "aman.code",
      email: "aman@gmail.com",
      followers: "500K",
      blogs: 210,
      revenue: "$26K",
      engagement: "10.2%",
      likes: "15K",
      dislikes: "180",
      niche: "Programming",
      status: "Trending",
      image:
        "https://i.pravatar.cc/150?img=50",
    },

    {
      id: 7,
      name: "Sneha Patel",
      username: "sneha.design",
      email: "sneha@gmail.com",
      followers: "270K",
      blogs: 118,
      revenue: "$14K",
      engagement: "8.1%",
      likes: "7K",
      dislikes: "110",
      niche: "Design",
      status: "Popular",
      image:
        "https://i.pravatar.cc/150?img=35",
    },

    {
      id: 8,
      name: "Rohit Kumar",
      username: "rohit.gaming",
      email: "rohit@gmail.com",
      followers: "620K",
      blogs: 260,
      revenue: "$35K",
      engagement: "11.4%",
      likes: "18K",
      dislikes: "240",
      niche: "Gaming",
      status: "Top Creator",
      image:
        "https://i.pravatar.cc/150?img=18",
    },
  ]

  // CURRENT LOGGED-IN CREATOR
  const currentCreator = creators[0]

  // PAGINATION LOGIC
  const totalPages = Math.ceil(
    creators.length / creatorsPerPage
  )

  const startIndex =
    (currentPage - 1) * creatorsPerPage

  const paginatedCreators =
    creators.slice(
      startIndex,
      startIndex + creatorsPerPage
    )

  // STATS DATA
  const stats = useMemo(() => {
    return [
      {
        id: 1,
        title: "Total Creators",
        value: creators.length,
        growth: "+12%",
      },

      {
        id: 2,
        title: "Total Followers",
        value: "2.6M",
        growth: "+18%",
      },

      {
        id: 3,
        title: "Monthly Revenue",
        value: "$143K",
        growth: "+10%",
      },

      {
        id: 4,
        title: "Total Blogs",
        value: "1088",
        growth: "+22%",
      },
    ]
  }, [creators])

  // OPEN MODAL
  const openCreatorModal =
    useCallback((creator) => {
      setSelectedCreator(creator)

      modalRef.current.showModal()
    }, [])

  return (
    <div
      className={`min-h-screen flex transition-all duration-300 ${darkMode
        ? "bg-gray-900 text-white"
        : "bg-gray-100 text-black"
        }`}
    >
      {/* Sidebar */}
      <Sidebar />

      {/* Main */}
      <main className="flex-1 p-6 overflow-hidden">
        {/* Navbar */}
        <Navbar />

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mt-6">
          {stats.map((item) => (
            <StatsCard
              key={item.id}
              title={item.title}
              value={item.value}
              growth={item.growth}
            />
          ))}
        </div>

        {/* Profile + Notifications */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mt-6">
          <ProfileCard
            creator={currentCreator}
          />

          <NotificationDropdown />
        </div>

        {/* Featured Creators */}
        <div className="mt-8">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-2xl font-bold">
                Featured Creators
              </h2>

              <p
                className={`mt-1 ${darkMode
                  ? "text-gray-300"
                  : "text-gray-500"
                  }`}
              >
                Top performing creators on
                the platform
              </p>
            </div>

            <button className="px-4 py-2 rounded-xl bg-blue-500 hover:bg-blue-600 text-white transition-all duration-300">
              Explore More
            </button>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
            {paginatedCreators.map(
              (creator) => (
                <div
                  key={creator.id}
                  onClick={() =>
                    openCreatorModal(
                      creator
                    )
                  }
                >
                  <CreatorCard
                    creator={creator}
                  />
                </div>
              )
            )}
          </div>

          {/* Pagination */}
          <div className="flex justify-center gap-3 mt-8">
            <button
              onClick={() =>
                setCurrentPage((prev) =>
                  prev > 1
                    ? prev - 1
                    : prev
                )
              }
              className="px-4 py-2 rounded-lg bg-gray-700 text-white hover:bg-gray-600 transition-all duration-300"
            >
              Prev
            </button>

            {[...Array(totalPages)].map(
              (_, index) => (
                <button
                  key={index}
                  onClick={() =>
                    setCurrentPage(index + 1)
                  }
                  className={`w-10 h-10 rounded-lg transition-all duration-300 ${currentPage ===
                    index + 1
                    ? "bg-blue-500 text-white"
                    : darkMode
                      ? "bg-gray-700 text-white"
                      : "bg-white text-black"
                    }`}
                >
                  {index + 1}
                </button>
              )
            )}

            <button
              onClick={() =>
                setCurrentPage((prev) =>
                  prev < totalPages
                    ? prev + 1
                    : prev
                )
              }
              className="px-4 py-2 rounded-lg bg-gray-700 text-white hover:bg-gray-600 transition-all duration-300"
            >
              Next
            </button>
          </div>
        </div>

        {/* Top Creators */}
        <div className="mt-8">
          <UserList
            darkMode={darkMode}
          />
        </div>

        {/* Footer */}
        <Footer />
      </main>

      {/* Modal */}
      <Modal ref={modalRef}>
        {selectedCreator && (
          <div>
            {/* Top */}
            <div className="flex items-center gap-4 mb-6">
              <img
                src={selectedCreator.image}
                alt={
                  selectedCreator.name
                }
                className="w-20 h-20 rounded-2xl object-cover"
              />

              <div>
                <h2 className="text-2xl font-bold">
                  {
                    selectedCreator.name
                  }
                </h2>

                <p className="text-gray-500">
                  @
                  {
                    selectedCreator.username
                  }
                </p>
              </div>
            </div>

            {/* Details */}
            <div className="space-y-3">
              <p>
                <strong>Email:</strong>{" "}
                {
                  selectedCreator.email
                }
              </p>

              <p>
                <strong>
                  Followers:
                </strong>{" "}
                {
                  selectedCreator.followers
                }
              </p>

              <p>
                <strong>
                  Blogs Created:
                </strong>{" "}
                {
                  selectedCreator.blogs
                }
              </p>

              <p>
                <strong>Likes:</strong>{" "}
                {
                  selectedCreator.likes
                }
              </p>

              <p>
                <strong>
                  Dislikes:
                </strong>{" "}
                {
                  selectedCreator.dislikes
                }
              </p>

              <p>
                <strong>
                  Engagement:
                </strong>{" "}
                {
                  selectedCreator.engagement
                }
              </p>

              <p>
                <strong>Revenue:</strong>{" "}
                {
                  selectedCreator.revenue
                }
              </p>

              <p>
                <strong>Status:</strong>{" "}
                {
                  selectedCreator.status
                }
              </p>

              <p>
                <strong>Niche:</strong>{" "}
                {
                  selectedCreator.niche
                }
              </p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}

export default App

