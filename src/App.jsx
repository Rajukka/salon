import { useState, useEffect } from "react"

import {
  FaWhatsapp,
  FaHome,
  FaCut,
  FaImages,
  FaPhone
} from "react-icons/fa"

import haircut1 from "./assets/haircut1.jpg"
import haircut2 from "./assets/haircut2.jpg"
import beard from "./assets/beard.jpg"
import salon from "./assets/salon.jpg"

import { db } from "./firebase"

import {
  collection,
  addDoc,
  onSnapshot,
  deleteDoc,
  doc,
  updateDoc
} from "firebase/firestore"

function App() {

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "",
    date: "",
    time: "",
  })

  const [bookings, setBookings] = useState([])

  const [searchTerm, setSearchTerm] = useState("")

  const [filterStatus, setFilterStatus] = useState("All")

  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false)

  const [adminData, setAdminData] = useState({
    username: "",
    password: "",
  })

  const timeSlots = [
    "10:00 AM",
    "11:00 AM",
    "12:00 PM",
    "01:00 PM",
    "03:00 PM",
    "05:00 PM",
  ]

  const bookedSlots = bookings
    .filter(
      (booking) =>
        booking.date === formData.date
    )
    .map((booking) => booking.time)

  const filteredBookings = bookings.filter((booking) => {

    const matchesSearch =

      booking.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||

      booking.phone.includes(searchTerm)

    const matchesFilter =

      filterStatus === "All" ||
      booking.status === filterStatus

    return matchesSearch && matchesFilter
  })

  useEffect(() => {

    const unsubscribe = onSnapshot(

      collection(db, "bookings"),

      (snapshot) => {

        const bookingData = snapshot.docs.map((doc) => ({
          firebaseId: doc.id,
          ...doc.data(),
        }))

        setBookings(bookingData)
      }
    )

    const adminLoginStatus =
      localStorage.getItem("adminLoggedIn")

    if (adminLoginStatus === "true") {
      setIsAdminLoggedIn(true)
    }

    return () => unsubscribe()

  }, [])

  const handleBooking = async () => {

    if (
      !formData.name ||
      !formData.phone ||
      !formData.service ||
      !formData.date ||
      !formData.time
    ) {
      alert("Please fill all details")
      return
    }

    const newBooking = {
      ...formData,
      status: "Pending",
    }

    try {

      await addDoc(
        collection(db, "bookings"),
        newBooking
      )

      const whatsappMessage =

`Hello, New Booking Received!

Name: ${formData.name}
Phone: ${formData.phone}
Service: ${formData.service}
Date: ${formData.date}
Time: ${formData.time}`

      const whatsappURL =

`https://wa.me/919876543210?text=${encodeURIComponent(whatsappMessage)}`

      window.open(whatsappURL, "_blank")

      alert("Appointment Booked Successfully ✅")

      setFormData({
        name: "",
        phone: "",
        service: "",
        date: "",
        time: "",
      })

    } catch (error) {

      console.log(error)

      alert("Something went wrong")
    }
  }

  const deleteBooking = async (firebaseId) => {

    try {

      await deleteDoc(
        doc(db, "bookings", firebaseId)
      )

      alert("Booking Deleted ✅")

    } catch (error) {

      console.log(error)

      alert("Delete failed")
    }
  }

  const toggleStatus = async (booking) => {

    try {

      const updatedStatus =

        booking.status === "Pending"
          ? "Completed"
          : "Pending"

      await updateDoc(

        doc(db, "bookings", booking.firebaseId),

        {
          status: updatedStatus
        }
      )

    } catch (error) {

      console.log(error)

      alert("Status update failed")
    }
  }

  const handleAdminLogin = () => {

    if (
      adminData.username === "admin" &&
      adminData.password === "1234"
    ) {

      setIsAdminLoggedIn(true)

      localStorage.setItem("adminLoggedIn", "true")

      alert("Admin Login Successful ✅")

    } else {

      alert("Wrong Username or Password")
    }
  }

  const handleLogout = () => {

    setIsAdminLoggedIn(false)

    localStorage.removeItem("adminLoggedIn")

    alert("Logged Out Successfully")
  }

  return (
    <div className="bg-black text-white min-h-screen">

      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 py-4 border-b border-gray-800 sticky top-0 bg-black z-50">

        <h1 className="text-2xl font-bold text-yellow-400">
          Royal Salon
        </h1>

        <div className="hidden md:flex gap-6 text-sm">

          <a
            href="#home"
            className="hover:text-yellow-400 transition"
          >
            Home
          </a>

          <a
            href="#services"
            className="hover:text-yellow-400 transition"
          >
            Services
          </a>

          <a
            href="#gallery"
            className="hover:text-yellow-400 transition"
          >
            Gallery
          </a>

          <a
            href="#booking"
            className="hover:text-yellow-400 transition"
          >
            Booking
          </a>

          <a
            href="#contact"
            className="hover:text-yellow-400 transition"
          >
            Contact
          </a>

        </div>

      </nav>

      {/* Hero */}
      <section
        id="home"
        className="text-center px-6 py-24"
      >

        <p className="text-yellow-400 uppercase tracking-widest mb-3">
          Modern Unisex Salon
        </p>

        <h1 className="text-5xl md:text-7xl font-bold">
          Style That Defines You
        </h1>

        <p className="text-gray-400 mt-6">
          Premium haircut, beard styling and spa services.
        </p>

      </section>

      {/* Services */}
      <section
        id="services"
        className="px-6 py-16"
      >

        <h2 className="text-4xl font-bold text-center text-yellow-400 mb-12">
          Our Services
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-zinc-900 p-6 rounded-3xl">

            <h3 className="text-2xl font-bold mb-3">
              Hair Cut
            </h3>

            <p className="text-gray-400">
              Professional stylish haircut.
            </p>

            <p className="text-yellow-400 mt-4 font-bold">
              ₹60
            </p>

          </div>

          <div className="bg-zinc-900 p-6 rounded-3xl">

            <h3 className="text-2xl font-bold mb-3">
              Beard Styling
            </h3>

            <p className="text-gray-400">
              Modern beard styling service.
            </p>

            <p className="text-yellow-400 mt-4 font-bold">
              ₹50
            </p>

          </div>

          <div className="bg-zinc-900 p-6 rounded-3xl">

            <h3 className="text-2xl font-bold mb-3">
              Facial & Spa
            </h3>

            <p className="text-gray-400">
              Relaxing spa treatment.
            </p>

            <p className="text-yellow-400 mt-4 font-bold">
              ₹499
            </p>

          </div>

        </div>

      </section>

      {/* Gallery */}
      <section
        id="gallery"
        className="px-6 py-20 bg-zinc-950"
      >

        <h2 className="text-4xl font-bold text-center text-yellow-400 mb-12">
          Our Gallery
        </h2>

        <div className="grid md:grid-cols-4 gap-6">

          <img
            src={haircut1}
            alt=""
            className="rounded-3xl h-72 w-full object-cover"
          />

          <img
            src={haircut2}
            alt=""
            className="rounded-3xl h-72 w-full object-cover"
          />

          <img
            src={beard}
            alt=""
            className="rounded-3xl h-72 w-full object-cover"
          />

          <img
            src={salon}
            alt=""
            className="rounded-3xl h-72 w-full object-cover"
          />

        </div>

      </section>

      {/* Reviews */}
      <section className="px-6 py-20">

        <h2 className="text-4xl font-bold text-center text-yellow-400 mb-12">
          Customer Reviews
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-zinc-900 p-6 rounded-3xl">

            <h3 className="text-xl font-bold mb-3">
              Rahul Sharma
            </h3>

            <p className="text-gray-400">
              Best haircut service and professional staff.
            </p>

          </div>

          <div className="bg-zinc-900 p-6 rounded-3xl">

            <h3 className="text-xl font-bold mb-3">
              Aman Verma
            </h3>

            <p className="text-gray-400">
              Amazing beard styling experience.
            </p>

          </div>

          <div className="bg-zinc-900 p-6 rounded-3xl">

            <h3 className="text-xl font-bold mb-3">
              Priya Singh
            </h3>

            <p className="text-gray-400">
              Loved the facial and spa service.
            </p>

          </div>

        </div>

      </section>

      {/* Booking */}
      <section
        id="booking"
        className="px-6 py-20 bg-zinc-950"
      >

        <h2 className="text-4xl font-bold text-center text-yellow-400 mb-12">
          Book Appointment
        </h2>

        <div className="max-w-3xl mx-auto bg-zinc-900 p-8 rounded-3xl">

          <div className="grid md:grid-cols-2 gap-6">

            <input
              type="text"
              placeholder="Full Name"
              value={formData.name}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  name: e.target.value
                })
              }
              className="bg-black border border-zinc-700 rounded-xl px-4 py-3"
            />

            <input
              type="tel"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  phone: e.target.value
                })
              }
              className="bg-black border border-zinc-700 rounded-xl px-4 py-3"
            />

            <select
              value={formData.service}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  service: e.target.value
                })
              }
              className="bg-black border border-zinc-700 rounded-xl px-4 py-3"
            >

              <option value="">
                Choose Service
              </option>

              <option>
                Hair Cut
              </option>

              <option>
                Beard Styling
              </option>

              <option>
                Facial & Spa
              </option>

            </select>

            <input
              type="date"
              value={formData.date}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  date: e.target.value
                })
              }
              className="bg-black border border-zinc-700 rounded-xl px-4 py-3"
            />

            <div className="md:col-span-2">

              <select
                value={formData.time}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    time: e.target.value
                  })
                }
                className="w-full bg-black border border-zinc-700 rounded-xl px-4 py-3"
              >

                <option value="">
                  Choose Time
                </option>

                {timeSlots.map((slot) => (

                  <option
                    key={slot}
                    value={slot}
                    disabled={bookedSlots.includes(slot)}
                  >
                    {slot}
                    {bookedSlots.includes(slot)
                      ? " (Booked)"
                      : ""}
                  </option>

                ))}

              </select>

            </div>

          </div>

          <button
            onClick={handleBooking}
            className="w-full mt-8 bg-yellow-400 text-black py-4 rounded-2xl font-bold"
          >
            Confirm Booking
          </button>

        </div>

      </section>

      {/* Admin Panel */}
      {isAdminLoggedIn ? (

        <section className="px-6 py-20">

          <div className="flex justify-between items-center mb-10">

            <h2 className="text-4xl font-bold text-yellow-400">
              Booking Dashboard
            </h2>

            <button
              onClick={handleLogout}
              className="bg-red-500 px-5 py-2 rounded-xl font-semibold"
            >
              Logout
            </button>

          </div>

          {/* Search */}
          <div className="mb-8">

            <input
              type="text"
              placeholder="Search by customer name or phone..."
              value={searchTerm}
              onChange={(e) =>
                setSearchTerm(e.target.value)
              }
              className="w-full bg-zinc-900 border border-zinc-700 rounded-2xl px-4 py-3"
            />

          </div>

          {/* Filter Buttons */}
          <div className="flex gap-4 mb-10">

            <button
              onClick={() =>
                setFilterStatus("All")
              }
              className="bg-yellow-400 text-black px-5 py-2 rounded-xl"
            >
              All
            </button>

            <button
              onClick={() =>
                setFilterStatus("Pending")
              }
              className="bg-zinc-800 px-5 py-2 rounded-xl"
            >
              Pending
            </button>

            <button
              onClick={() =>
                setFilterStatus("Completed")
              }
              className="bg-zinc-800 px-5 py-2 rounded-xl"
            >
              Completed
            </button>

          </div>

          {/* Booking Cards */}
          <div className="grid gap-6">

            {filteredBookings.map((booking) => (

              <div
                key={booking.firebaseId}
                className="bg-zinc-900 p-6 rounded-3xl"
              >

                <div className="grid md:grid-cols-5 gap-4">

                  <div>
                    <p className="text-gray-500 text-sm">
                      Customer
                    </p>

                    <h3 className="font-bold">
                      {booking.name}
                    </h3>
                  </div>

                  <div>
                    <p className="text-gray-500 text-sm">
                      Phone
                    </p>

                    <h3>
                      {booking.phone}
                    </h3>
                  </div>

                  <div>
                    <p className="text-gray-500 text-sm">
                      Service
                    </p>

                    <h3>
                      {booking.service}
                    </h3>
                  </div>

                  <div>
                    <p className="text-gray-500 text-sm">
                      Date & Time
                    </p>

                    <h3>
                      {booking.date}
                    </h3>

                    <p>
                      {booking.time}
                    </p>
                  </div>

                  <div>
                    <p className="text-gray-500 text-sm">
                      Status
                    </p>

                    <span className="bg-yellow-400 text-black px-3 py-1 rounded-full text-sm">
                      {booking.status}
                    </span>
                  </div>

                </div>

                <div className="flex gap-4 mt-6">

                  <button
                    onClick={() =>
                      toggleStatus(booking)
                    }
                    className="bg-green-500 px-4 py-2 rounded-xl"
                  >
                    Toggle Status
                  </button>

                  <button
                    onClick={() =>
                      deleteBooking(
                        booking.firebaseId
                      )
                    }
                    className="bg-red-500 px-4 py-2 rounded-xl"
                  >
                    Delete
                  </button>

                </div>

              </div>

            ))}

          </div>

        </section>

      ) : (

        <section className="px-6 py-20">

          <h2 className="text-4xl font-bold text-center text-yellow-400 mb-12">
            Admin Login
          </h2>

          <div className="max-w-md mx-auto bg-zinc-900 p-8 rounded-3xl">

            <div className="space-y-6">

              <input
                type="text"
                placeholder="Username"
                value={adminData.username}
                onChange={(e) =>
                  setAdminData({
                    ...adminData,
                    username: e.target.value,
                  })
                }
                className="w-full bg-black border border-zinc-700 rounded-xl px-4 py-3"
              />

              <input
                type="password"
                placeholder="Password"
                value={adminData.password}
                onChange={(e) =>
                  setAdminData({
                    ...adminData,
                    password: e.target.value,
                  })
                }
                className="w-full bg-black border border-zinc-700 rounded-xl px-4 py-3"
              />

              <button
                onClick={handleAdminLogin}
                className="w-full bg-yellow-400 text-black py-3 rounded-2xl font-bold"
              >
                Login
              </button>

            </div>

          </div>

        </section>

      )}

      {/* Contact Section */}
      <section
        id="contact"
        className="px-6 py-20"
      >

        <h2 className="text-4xl font-bold text-center text-yellow-400 mb-12">
          Contact Us
        </h2>

        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10">

          <div className="bg-zinc-900 p-8 rounded-3xl">

            <h3 className="text-2xl font-bold mb-6">
              Royal Salon
            </h3>

            <p className="mb-4">
              👨‍💼 Shop Owner:
              <br />
              Raju Kumar
            </p>

            <p className="mb-4">
              📍 Address:
              <br />
              under ground of redtape,
              Near Metro Station,
              Pari Chowk,
              Uttar Pradesh
            </p>

            <p className="mb-4">
              📞 Contact Number:
              <br />
              +91 9608503359
            </p>

            <p className="mb-4">
              ✉ Email:
              <br />
              rajukka91@gmail.com
            </p>

          </div>

          <div className="bg-zinc-900 p-8 rounded-3xl">

            <h3 className="text-2xl font-bold mb-6">
              Opening Hours
            </h3>

            <div className="space-y-4">

              <p>
                Monday - Friday :
                10 AM - 9 PM
              </p>

              <p>
                Saturday :
                10 AM - 10 PM
              </p>

              <p>
                Sunday :
                11 AM - 8 PM
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800 mt-20 py-8 text-center text-gray-400 mb-20 md:mb-0">

        <p>
          © 2026 Royal Salon.
          All rights reserved.
        </p>

        <p className="mt-2 text-sm">
          Developed by Raju |
          Contact: +91 9608503359
        </p>

      </footer>

      {/* WhatsApp */}
      <a
        href="https://wa.me/919608503359"
        target="_blank"
        className="fixed bottom-24 md:bottom-6 right-6 bg-green-500 p-4 rounded-full text-white text-3xl shadow-lg z-50"
      >
        <FaWhatsapp />
      </a>

      {/* Mobile Bottom Nav */}
            {/* Mobile Bottom Nav */}
      <div className="fixed bottom-0 left-0 w-full bg-zinc-900 border-t border-zinc-800 flex justify-around items-center py-3 md:hidden z-50">

        <a
          href="#home"
          className="flex flex-col items-center text-yellow-400 text-sm"
        >
          <FaHome />
          Home
        </a>

        <a
          href="#services"
          className="flex flex-col items-center text-gray-400 text-sm"
        >
          <FaCut />
          Services
        </a>

        <a
          href="#gallery"
          className="flex flex-col items-center text-gray-400 text-sm"
        >
          <FaImages />
          Gallery
        </a>

        <a
          href="#contact"
          className="flex flex-col items-center text-gray-400 text-sm"
        >
          <FaPhone />
          Contact
        </a>

      </div>

    </div>
  )
}

export default App