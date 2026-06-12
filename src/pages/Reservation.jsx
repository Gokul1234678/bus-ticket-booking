import React, { useState, useEffect } from "react";

function Reservation() {

    // State to track the selected seat
    const [selectedSeat, setSelectedSeat] = useState(null);

    // States for form inputs
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");

    // State to track booked seats
    const [bookedSeats, setBookedSeats] = useState([]);

    // This line creates an array of seat numbers from 1 to 40.
    const seats = Array.from({ length: 40 }, (_, index) => index + 1);
// console.log(seats);

    useEffect(() => {// Load booked seats from localStorage on component mount
        const reservations =
            JSON.parse(localStorage.getItem("reservations")) || [];

        setBookedSeats(
            reservations.map((reservation) => reservation.seatNumber)
        );
    }, []);

    const handleBooking = () => {
        if (!selectedSeat) {
            alert("Please select a seat.");
            return;
        }

        if (!firstName || !lastName || !email) {
            alert("Please fill all fields.");
            return;
        }

        // this block retrieves existing reservations from localStorage, creates a new reservation object with the user's input and the selected seat, and then saves the updated list of reservations back to localStorage. It also updates the bookedSeats state to reflect the newly booked seat and resets the form fields.
        const reservations = JSON.parse(localStorage.getItem("reservations")) || [];

        const newReservation = {
            firstName,
            lastName,
            email,
            seatNumber: selectedSeat,
            bookingDate: new Date().toLocaleDateString(),
        };

        reservations.push(newReservation);

        localStorage.setItem(
            "reservations",
            JSON.stringify(reservations)
        );

        // Update booked seats state
        setBookedSeats([...bookedSeats, selectedSeat]);

        setSelectedSeat(null);
        setFirstName("");
        setLastName("");
        setEmail("");

        alert("Ticket booked successfully!");
    };

    return (
        <div className="container">
            <h1>Reserve Your Seat</h1>

            <p>Select an available seat to book your ticket.</p>

            <div className="reservation-layout">

                {/* Left side seats*/}
                <div className="seat-section">
                    <div className="front-bus">FRONT OF BUS</div>

                    <h2>Lower Deck</h2>

                    <div className="seat-grid">
                        
                        {seats.slice(0, 20).map((seat) => (
                            <button
                                key={seat}
                                // The className is dynamically set based on whether the seat is booked or selected. If the seat is in the bookedSeats array, it gets the "booked-seat" class. If it's the currently selected seat, it gets the "selected-seat" class. Otherwise, it has no additional class.
                                className={`seat ${bookedSeats.includes(seat)
                                    ? "booked-seat"
                                    : selectedSeat === seat
                                        ? "selected-seat"
                                        : ""
                                    }`}
                                onClick={() => {
                                    if (!bookedSeats.includes(seat)) {
                                        setSelectedSeat(seat);
                                    }
                                }}
                            >
                                {seat}
                            </button>
                        ))}
                    </div>

                    <hr />

                    <h2>Upper Deck</h2>

                    <div className="seat-grid">
                        {seats.slice(20).map((seat) => (
                            <button
                                key={seat}
                                className={`seat ${bookedSeats.includes(seat)
                                    ? "booked-seat"
                                    : selectedSeat === seat
                                        ? "selected-seat"
                                        : ""
                                    }`}
                                onClick={() => {
                                    if (!bookedSeats.includes(seat)) {
                                        setSelectedSeat(seat);
                                    }
                                }}
                            >
                                {seat}
                            </button>
                        ))}
                    </div>

                    <div className="legend">
                        <div className="legend-item">
                            <div className="legend-seat available"></div>
                            <span>Available</span>
                        </div>

                        <div className="legend-item">
                            <div className="legend-seat selected"></div>
                            <span>Selected</span>
                        </div>

                        <div className="legend-item">
                            <div className="legend-seat booked"></div>
                            <span>Booked</span>
                        </div>
                    </div>
                </div>


                {/* Right side form */}
                <div className="booking-form">
                    <h2>Booking Details</h2>

                    <div className="selected-seat-card">
                        <p>Selected Seat</p>

                        <h1>{selectedSeat || "--"}</h1>
                    </div>

                    <div className="form-group">
                        <label>First Name</label>

                        <input
                            type="text"
                            placeholder="Enter first name"
                            value={firstName}
                            onChange={(e) => setFirstName(e.target.value)}
                        />
                    </div>

                    <div className="form-group">
                        <label>Last Name</label>

                        <input
                            type="text"
                            placeholder="Enter last name"
                            value={lastName}
                            onChange={(e) => setLastName(e.target.value)}
                        />
                    </div>

                    <div className="form-group">
                        <label>Email</label>

                        <input
                            type="email"
                            placeholder="Enter email address"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>

                    <button
                        className="book-btn"
                        onClick={handleBooking}
                    >
                        Book Ticket
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Reservation;